package main

import (
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/joho/godotenv"
)

func main() {
	// Try to load .env from parent directory (since this is in scripts/)
	err := godotenv.Load(filepath.Join("..", ".env"))
	if err != nil {
		// Try current directory as fallback
		err = godotenv.Load()
		if err != nil {
			log.Fatalf("Error loading .env file: %v", err)
		}
	}

	token := strings.TrimSpace(os.Getenv("LINE_CHANNEL_TOKEN"))
	if token == "" {
		log.Fatal("LINE_CHANNEL_TOKEN is not set in .env")
	}

	fmt.Printf("Verifying token (length: %d)...\n", len(token))

	req, err := http.NewRequest("GET", "https://api.line.me/v2/bot/info", nil)
	if err != nil {
		log.Fatalf("Error creating request: %v", err)
	}

	req.Header.Set("Authorization", "Bearer "+token)

	client := &http.Client{}
	resp, err := client.Do(req)
	if err != nil {
		log.Fatalf("Error making request: %v", err)
	}
	defer resp.Body.Close()

	body, err := io.ReadAll(resp.Body)
	if err != nil {
		log.Fatalf("Error reading response body: %v", err)
	}

	fmt.Printf("HTTP Status: %s\n", resp.Status)
	fmt.Printf("Response Body: %s\n", string(body))

	if resp.StatusCode == http.StatusOK {
		fmt.Println("\nSUCCESS: Token is valid!")
	} else {
		fmt.Println("\nFAILURE: Token is invalid or has insufficient permissions.")
	}
}
