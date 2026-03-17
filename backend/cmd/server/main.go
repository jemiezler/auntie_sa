package main

import (
	"github.com/jemiezler/autie_sa/backend/internal/app"
	"github.com/jemiezler/autie_sa/backend/internal/app/config"
)

func main() {
	config.LoadEnv()
	app.Start()
}
