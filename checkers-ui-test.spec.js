//import { test, expect } from '@playwright/test';
const { test, expect } = require('@playwright/test');
test('Make five legal moves as orange in Checkers', async ({ page }) => {
  // 1. Open the Checkers game page
await page.goto('https://www.gamesforthebrain.com/game/checkers/');
 
  // Helper function to move a piece from one square to another
  async function movePiece(from, to) {
await page.click(`[name="space${from}"]`);
await page.click(`[name="space${to}"]`);
    // Optionally, add an assertion to make sure the move was made
    // await expect(page.locator(`[data-square="${to}"] .orange`)).toBeVisible();
  }

  // Five example legal moves as orange (update selectors to match your DOM)
  // Format: ["fromRow-fromCol", "toRow-toCol"]
  const moves = [
    ['50', '41'], // 1st move
    ['52', '43'], // 2nd move
    ['54', '45'], // 3rd move
    ['56', '47'], // 4th move
    ['41', '32'], // 5th move
  ];
 
  for (const [from, to] of moves) {
    await movePiece(from, to);
    // Optionally, wait for a brief period if needed for the UI to update:
    // await page.waitForTimeout(500);
  }
  
  // End of script
  console.log('Five moves performed as orange.');
 });