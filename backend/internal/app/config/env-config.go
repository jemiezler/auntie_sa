package config

import (
	"log"
	"os"

	"strings"
	"github.com/joho/godotenv"
)

func LoadEnv() {
	err := godotenv.Load()
	if err != nil {
		log.Fatal("Error loading .env file")
	}
}

type Config struct {
	AppEnv            string
	LineChannelSecret string
	LineChannelToken  string
	DBHost            string
	DBPort            string
	DBUser            string
	DBPassword        string
	DBName            string
}

func GetConfig() *Config {
	secret := strings.TrimSpace(os.Getenv("LINE_CHANNEL_SECRET"))
	token := strings.TrimSpace(os.Getenv("LINE_CHANNEL_TOKEN"))

	log.Printf("[DEBUG] LINE_CHANNEL_SECRET: length=%d, prefix=%s, suffix=%s",
		len(secret), maskString(secret), suffixString(secret))
	log.Printf("[DEBUG] LINE_CHANNEL_TOKEN: length=%d, prefix=%s, suffix=%s",
		len(token), maskString(token), suffixString(token))

	return &Config{
		AppEnv:            os.Getenv("APP_ENV"),
		LineChannelSecret: secret,
		LineChannelToken:  token,
		DBHost:            os.Getenv("DB_HOST"),
		DBPort:            os.Getenv("DB_PORT"),
		DBUser:            os.Getenv("DB_USER"),
		DBPassword:        os.Getenv("DB_PASSWORD"),
		DBName:            os.Getenv("DB_NAME"),
	}
}

func maskString(s string) string {
	if len(s) < 4 {
		return s
	}
	return s[:4]
}

func suffixString(s string) string {
	if len(s) < 4 {
		return s
	}
	return s[len(s)-4:]
}
