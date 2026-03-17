package webhook

import (
	"encoding/json"
	"io"
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/line/line-bot-sdk-go/v7/linebot"

	"github.com/jemiezler/autie_sa/backend/internal/app/config"
	"github.com/jemiezler/autie_sa/backend/internal/expense"
)

type WebhookHandler struct {
	cfg            *config.Config
	bot            *linebot.Client
	expenseService *expense.ExpenseService
}

func NewWebhookHandler(
	cfg *config.Config,
	bot *linebot.Client,
	expenseService *expense.ExpenseService,
) *WebhookHandler {
	return &WebhookHandler{
		cfg:            cfg,
		bot:            bot,
		expenseService: expenseService,
	}
}

func (h *WebhookHandler) Handle(c *gin.Context) {
	var events []*linebot.Event
	var err error

	// Bypass signature verification in development if header is missing
	if c.GetHeader("X-Line-Signature") == "" && h.cfg.AppEnv != "production" {
		body, err := io.ReadAll(c.Request.Body)
		if err != nil {
			log.Printf("failed to read body: %v", err)
			c.JSON(http.StatusBadRequest, gin.H{"error": "failed to read body"})
			return
		}
		var request struct {
			Events []*linebot.Event `json:"events"`
		}
		if err := json.Unmarshal(body, &request); err != nil {
			log.Printf("failed to unmarshal body: %v", err)
			c.JSON(http.StatusBadRequest, gin.H{"error": "failed to unmarshal body"})
			return
		}
		events = request.Events
	} else {
		events, err = h.bot.ParseRequest(c.Request)
		if err != nil {
			log.Printf("failed to parse request: %v", err)
			if err == linebot.ErrInvalidSignature {
				c.JSON(http.StatusBadRequest, gin.H{"error": "invalid signature"})
				return
			}
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
	}

	for _, event := range events {

		if event.Type != linebot.EventTypeMessage {
			continue
		}

		switch message := event.Message.(type) {

		case *linebot.TextMessage:

			reply := h.expenseService.HandleMessage(message.Text)

			// Mock reply for local testing
			if event.ReplyToken == "test-token" && h.cfg.AppEnv != "production" {
				log.Printf("Mock Reply to %s: %s", event.ReplyToken, reply)
				continue
			}

			_, err := h.bot.ReplyMessage(
				event.ReplyToken,
				linebot.NewTextMessage(reply),
			).Do()

			if err != nil {
				log.Printf("failed to reply message: %v", err)
				c.JSON(http.StatusInternalServerError, gin.H{
					"error": "failed to reply message",
				})
				return
			}
		}
	}
	log.Println("Webhook received successfully")
	c.Status(http.StatusOK)
}
