package app

import (
	"log"

	"github.com/gin-gonic/gin"
	"github.com/jemiezler/autie_sa/backend/internal/app/config"
	"github.com/jemiezler/autie_sa/backend/internal/app/database"
	"github.com/jemiezler/autie_sa/backend/internal/app/router"
	"github.com/jemiezler/autie_sa/backend/internal/expense"
	line "github.com/jemiezler/autie_sa/backend/internal/line/webhook"
	"github.com/line/line-bot-sdk-go/v7/linebot"
)

func Start() {
	cfg := config.GetConfig()

	db, err := database.Connect(cfg)
	if err != nil {
		log.Fatal(err)
	}

	bot, err := linebot.New(cfg.LineChannelSecret, cfg.LineChannelToken)
	if err != nil {
		log.Fatal(err)
	}

	expenseService := expense.NewExpenseService(db)
	webhookHandler := line.NewWebhookHandler(cfg, bot, expenseService)

	r := gin.Default()

	r.Use(gin.LoggerWithFormatter(config.LoggerConfig()))
	router.Setup(r, webhookHandler)

	r.Run(":8080")
}
