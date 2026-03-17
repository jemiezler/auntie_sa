package nlp

import (
	"bytes"
	"encoding/json"
	"net/http"
)

type Request struct {
	Text string `json:"text"`
}

type Response struct {
	Item   string `json:"item"`
	Amount int    `json:"amount"`
}

type Client struct {
	BaseURL string
}

func NewClient(url string) *Client {
	return &Client{
		BaseURL: url,
	}
}

func (c *Client) ParseExpense(text string) (*Response, error) {

	reqBody := Request{
		Text: text,
	}

	jsonData, err := json.Marshal(reqBody)
	if err != nil {
		return nil, err
	}

	resp, err := http.Post(
		c.BaseURL+"/parse-expense",
		"application/json",
		bytes.NewBuffer(jsonData),
	)

	if err != nil {
		return nil, err
	}

	defer resp.Body.Close()

	var result Response

	err = json.NewDecoder(resp.Body).Decode(&result)
	if err != nil {
		return nil, err
	}

	return &result, nil
}
