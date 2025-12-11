# Lab04 — Filmy i oceny

System rankingowy filmów z możliwością dodawania filmów i oceniania ich w skali 1-5.

## Start

```bash
npm install
npm run reset:db  # Inicjalizacja bazy danych z przykładowymi filmami
npm run dev
# http://localhost:3000/dashboard/lab4
```

Baza danych tworzy się automatycznie z przykładowymi filmami i ocenami.

## Reset bazy

```bash
npm run reset:db && npm run dev
```

## Model danych

### Movies
- `id` - identyfikator filmu
- `title` - tytuł filmu
- `year` - rok produkcji
- `createdAt` - data dodania
- `updatedAt` - data aktualizacji

### Ratings
- `id` - identyfikator oceny
- `movie_id` - relacja do filmu
- `score` - ocena (1-5)
- `createdAt` - data dodania

## Kontrakt API

### GET /api/lab4/movies
Zwraca ranking filmów z obliczoną średnią oceną (2 miejsca po przecinku) i liczbą głosów, posortowane malejąco po avg_score.

**Parametry opcjonalne:**
- `year` - filtrowanie po roku produkcji
- `limit` - ograniczenie liczby wyników

**Przykład:**
```
GET /api/lab4/movies?year=2014&limit=5
```

**Odpowiedź:**
```json
[
  {
    "id": "movie_id",
    "title": "Interstellar",
    "year": 2014,
    "avg_score": 4.85,
    "votes": 15
  }
]
```

### POST /api/lab4/movies
Dodaje nowy film do bazy.

**Body:**
```json
{
  "title": "Nazwa filmu",
  "year": 2024
}
```

**Odpowiedź:** 201 Created

### POST /api/lab4/ratings
Dodaje nową ocenę do filmu.

**Body:**
```json
{
  "movie_id": "id_filmu",
  "score": 5
}
```

**Walidacja:**
- `score` musi być w zakresie 1-5
- `movie_id` musi wskazywać na istniejący film

**Odpowiedź:** 201 Created

### GET /api/lab4/movies/top (BONUS)
Zwraca top filmy z opcjonalnym filtrowaniem po roku.

**Parametry:**
- `limit` - liczba filmów (domyślnie 5)
- `year` - opcjonalne filtrowanie po roku

**Przykład:**
```
GET /api/lab4/movies/top?limit=10&year=2019
```

## UI

### Strona główna (/dashboard/lab4/movies)
- Lista filmów z rankingiem (avg_score i votes)
- Wizualizacja ocen za pomocą gwiazdek
- Przycisk "Oceń film" przy każdym filmie
- Dialog z formularzem oceny (wybór oceny 1-5)
- Filtrowanie filmów po roku produkcji
- Automatyczna aktualizacja średniej i liczby głosów po dodaniu oceny

### Dodawanie filmu (/dashboard/lab4/add-movie)
- Formularz dodawania nowego filmu
- Pola: tytuł, rok produkcji
- Walidacja roku (1800 - rok bieżący + 5 lat)

## Funkcjonalności

✅ Dodanie oceny aktualizuje średnią i liczbę głosów bez restartu (liczone zapytaniem)  
✅ Ocena walidowana do zakresu 1-5  
✅ GET /api/lab4/movies/top?limit=5 (opcjonalnie &year=YYYY)  
✅ Filtrowanie roku w UI  
✅ Wizualizacja ocen gwiazdkami (Material-UI Rating)  
✅ Dialog do oceniania filmów  
✅ Automatyczne odświeżanie danych po dodaniu filmu/oceny  

## Technologie

- Next.js 15
- Prisma ORM (MongoDB)
- Material-UI
- SWR (cache i rewalidacja danych)
- TypeScript
- React Hook Form
