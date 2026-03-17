package expense

type CreateExpenseRequest struct {
	Text string `json:"text"`
}

type Expense struct {
	ID     string `json:"id"`
	UserID string `json:"user_id"`
	Item   string `json:"item"`
	Amount int    `json:"amount"`
}
