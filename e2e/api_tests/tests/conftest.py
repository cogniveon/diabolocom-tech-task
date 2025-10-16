import pytest
import httpx

@pytest.fixture
def new_deck() -> str:
    response = httpx.get("https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1")
    assert response.status_code == 200
    assert response.json()["deck_id"] is not None
    assert response.json()["remaining"] == 52
    return response.json()["deck_id"]