# 🇮🇹 Italian Meals App

App mobile realizzata con **Expo / React Native** per il progetto finale del corso di React Native presso ITS, corso in Web & Mobile App Development.

**Autore:** Stefan
**GitHub:** [→ ReactNative](https://github.com/SCodreanu/ReactNative)

---

## Descrizione

Italian Meals App permette di esplorare piatti della cucina italiana tramite l'API [TheMealDB](https://www.themealdb.com/), salvare i preferiti in locale e consultare i dettagli di ogni ricetta. L'accesso avviene tramite login mock con utenti predefiniti.

---

## Installazione e avvio

### Prerequisiti

- [Node.js LTS](https://nodejs.org/)
- [Expo Go](https://expo.dev/go) (per testare su dispositivo fisico)

### Passi

```bash
git clone https://github.com/SCodreanu/ReactNative.git
cd ReactNative
npm install
npx expo start
```

Dopo l'avvio:
- `a` → apre su emulatore Android
- `i` → apre su simulatore iOS
- `w` → apre nel browser
- oppure scansiona il QR code con l'app **Expo Go**

---

## Utenti mock (login di test)

| Email | Password |
|---|---|
| ivan.limbarinu@student.it | Piemonte26! |
| daniele.occhi@student.it | Torino26! |
| stefan.codreanu@student.it | ItsAcademy26! |

L'autenticazione è interamente locale — nessuna API esterna di login, le credenziali sono confrontate con un array mock in `services/auth.ts`.

---

## API utilizzate

Dati forniti da [TheMealDB](https://www.themealdb.com/documentation) (API gratuita per uso didattico, test key `1`).

| Endpoint | Uso |
|---|---|
| `GET /filter.php?a=Italian` | Lista piatti italiani |
| `GET /lookup.php?i={idMeal}` | Dettaglio piatto |

---

##  Deep linking

Path configurato: `meal/:idMeal`, apre direttamente il dettaglio del piatto.

Comando di test (Android, Expo Go):

```bash
npx uri-scheme open "exp://<IP>:8081/--/meal/52772" --android
```

---

## Stato globale

- **`FavoritesContext`** gestisce i preferiti in React Context, così il toggle è sincronizzato immediatamente tra Home e Details senza propagazioni manuali o ricariche da `AsyncStorage`.
- **`AuthContext`** gestisce la sessione utente (dati, avatar, logout), evitando prop-drilling tra le schermate.

---

## Edge case gestiti

- Rete assente o errore API → schermata di errore con pulsante **Riprova**
- Login con credenziali errate → messaggio di errore, nessun crash
- Lista piatti vuota → stato dedicato
- Preferiti persistenti tra riavvii (`AsyncStorage`, chiave `app:v1:favs`)
- Deep link con `idMeal` non valido → gestito senza crash

---

## Tema e stile

Palette e spaziature centralizzate in `src/theme/tokens.ts`, stili condivisi in `src/theme/styles.ts` — nessun colore o valore hardcoded nei componenti.

---

## Struttura del progetto

```text
├── docs/
│   └── ASSIGNMENT.md
├── src/
│   ├── components/
│   │   ├── Avatar.tsx
│   │   ├── Button.tsx
│   │   ├── ErrorView.tsx
│   │   ├── FavoriteBtn.tsx
│   │   ├── LoadingView.tsx
│   │   ├── LogoutButton.tsx
│   │   └── MealCard.tsx
│   ├── context/
│   │   ├── AuthContext.tsx
│   │   └── FavoritesContext.tsx
│   │   └── ThemeContext.tsx
│   ├── hooks/
│   │   └── useMeals.ts
│   ├── screens/
│   │   ├── Details.tsx
│   │   ├── Favorites.tsx
│   │   ├── Home.tsx
│   │   ├── Login.tsx
│   │   └── Settings.tsx
│   ├── services/
│   │   ├── auth.ts
│   │   ├── mealsApi.ts
│   │   └── storage.ts
│   ├── theme/
│   │   ├── styles.ts
│   │   └── tokens.ts
│   └── types/
│       └── meal.ts
├── App.tsx
├── index.ts
├── PROGRESS.md
└── README.md
```
