package expense

import (
	"fmt"

	"github.com/jemiezler/autie_sa/backend/internal/nlp"
	"gorm.io/gorm"
)

type ExpenseModel struct {
	gorm.Model
	Item   string
	Amount int
}

type ExpenseService struct {
	db        *gorm.DB
	nlpClient *nlp.Client
}

func NewExpenseService(db *gorm.DB) *ExpenseService {
	// Auto migrate the model
	db.AutoMigrate(&ExpenseModel{})

	return &ExpenseService{
		db:        db,
		nlpClient: nlp.NewClient("http://localhost:9000"),
	}
}

func (s *ExpenseService) HandleMessage(text string) string {

	result, err := s.nlpClient.ParseExpense(text)

	if err == nil && result.Amount > 0 {

		// Save to database
		expense := ExpenseModel{
			Item:   result.Item,
			Amount: result.Amount,
		}
		if err := s.db.Create(&expense).Error; err != nil {
			return "❌ เกิดข้อผิดพลาดในการบันทึกข้อมูล"
		}

		return fmt.Sprintf(
			"บันทึกรายจ่ายแล้ว\n%s %d บาท",
			result.Item,
			result.Amount,
		)
	}

	return "❌ ไม่เข้าใจข้อความ"
}
