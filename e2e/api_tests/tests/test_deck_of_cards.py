import httpx

SUITS = ["HEARTS", "DIAMONDS", "CLUBS", "SPADES"]
VALUES = ["ACE", "2", "3", "4", "5", "6", "7", "8", "9", "10", "JACK", "QUEEN", "KING"]


def test_create_deck():
    response = httpx.get("https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1")
    assert response.status_code == 200
    assert response.json()["deck_id"] is not None
    assert response.json()["remaining"] == 52


def test_draw_cards(new_deck: str):
    response = httpx.get(f"https://deckofcardsapi.com/api/deck/{new_deck}/draw/?count=2")
    assert response.status_code == 200
    assert response.json()["remaining"] == 50
    assert len(response.json()["cards"]) == 2
    assert response.json()["cards"][0]["suit"] in SUITS
    assert response.json()["cards"][0]["value"] in VALUES
    assert response.json()["cards"][1]["suit"] in SUITS
    assert response.json()["cards"][1]["value"] in VALUES


def test_invalid_deck_id():
    response = httpx.get("https://deckofcardsapi.com/api/deck/invaliddeckid/draw/?count=2")
    assert response.status_code == 404
    assert response.json()["success"] == False
    assert response.json()["error"] == "Deck ID does not exist."
