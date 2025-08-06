const axios = require('axios');
 
const BASE_URL = 'https://deckofcardsapi.com';
 
describe('Card Game API Tests', () => {
  let deckId = '';
  let player1 = [];
  let player2 = [];
 
  test('01 - API should be up', async () => {
    const res = await axios.get(BASE_URL);
    expect(res.status).toBe(200);
  });
 
  test('02 - Should create a new deck', async () => {
    const res = await axios.get(`${BASE_URL}/api/deck/new/`);
    expect(res.status).toBe(200);
    expect(res.data.success).toBe(true);
    deckId = res.data.deck_id;
    expect(deckId).toBeDefined();
  });
 
  test('03 - Should shuffle the deck', async () => {
    const res = await axios.get(`${BASE_URL}/api/deck/${deckId}/shuffle/`);
    expect(res.status).toBe(200);
    expect(res.data.shuffled).toBe(true);
  });
 
  test('04 - Should draw 6 cards (3 per player)', async () => {
    const res = await axios.get(`${BASE_URL}/api/deck/${deckId}/draw/?count=6`);
    expect(res.status).toBe(200);
const cards = res.data.cards;
    expect(cards.length).toBe(6);
 
    player1 = cards.slice(0, 3);
    player2 = cards.slice(3, 6);
 
    console.log('Player 1 Cards:', player1.map(c => `${c.value} of ${c.suit}`));
    console.log('Player 2 Cards:', player2.map(c => `${c.value} of ${c.suit}`));
  });
 
  test('05 - Check for Blackjack', () => {
    function hasBlackjack(hand) {
      const values = hand.map(card => card.value);
      return (
        values.includes('ACE') &&
        values.some(val => ['10', 'JACK', 'QUEEN', 'KING'].includes(val))
      );
    }
 
    const p1Blackjack = hasBlackjack(player1);
    const p2Blackjack = hasBlackjack(player2);
 
    if (p1Blackjack) {
      console.log('🎉 Player 1 has Blackjack!');
    }
    if (p2Blackjack) {
      console.log('🎉 Player 2 has Blackjack!');
    }
 
    if (!p1Blackjack && !p2Blackjack) {
      console.log('No Blackjack this round.');
    }
 
    // Not asserting here as it's probabilistic
  });
});