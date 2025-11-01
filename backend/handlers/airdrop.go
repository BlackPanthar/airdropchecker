package handlers

import (
	"cosmoskit/models"
	"cosmoskit/services"

	"github.com/gofiber/fiber/v2"
)

func NewCheckHandler(checker *services.AirdropChecker) fiber.Handler {
	return func(c *fiber.Ctx) error {
		var req models.CheckRequest

		if err := c.BodyParser(&req); err != nil {
			return c.Status(400).JSON(fiber.Map{
				"error": "Invalid request body",
			})
		}

		if req.Address == "" {
			return c.Status(400).JSON(fiber.Map{
				"error": "Address is required",
			})
		}

		// Validate Cosmos address format (simplified)
		if len(req.Address) < 40 {
			return c.Status(400).JSON(fiber.Map{
				"error": "Invalid Cosmos address",
			})
		}

		// Check wallet
		result, err := checker.CheckWallet(req.Address)
		if err != nil {
			return c.Status(500).JSON(fiber.Map{
				"error": err.Error(),
			})
		}

		return c.JSON(result)
	}
}

func NewListAirdropsHandler(checker *services.AirdropChecker) fiber.Handler {
	return func(c *fiber.Ctx) error {
		airdrops := checker.GetAirdrops()

		return c.JSON(fiber.Map{
			"airdrops": airdrops,
			"total":    len(airdrops),
		})
	}
}
