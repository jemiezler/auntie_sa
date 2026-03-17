package router

import (
	"net/http"

	"github.com/gin-gonic/gin"
	line "github.com/jemiezler/autie_sa/backend/internal/line/webhook"
)

func Setup(r *gin.Engine, webhookHandler *line.WebhookHandler) {
	r.GET("/health", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "OK",
		})
	})

	r.POST("/webhook/line", webhookHandler.Handle)
}
