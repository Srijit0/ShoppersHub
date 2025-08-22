# ShoppersHub React Frontend (Notes)

These are my notes for running the React frontend alongside the FastAPI backend.

## Prereqs
- Node 16+
- npm or yarn
- Backend at `http://localhost:8000`

## Run
```bash
cd frontend
npm install
npm start
```
App runs on `http://localhost:3000`. API calls go to `http://localhost:8000`.

## Structure
```
frontend/
  public/
    index.html
  src/
    components/
      styled/Common.js
      Navbar.js
    context/
      AuthContext.js
      CartContext.js
    pages/
      Home.js
      Products.js
      ProductDetail.js
      Cart.js
      Orders.js
      Login.js
      Register.js
      Profile.js
    App.js
    index.js
```

## Config
- If needed, create `frontend/.env`:
```
REACT_APP_API_URL=http://localhost:8000
REACT_APP_APP_NAME=ShoppersHub
```

## Scripts
```bash
npm start        # dev
npm run build    # prod build
npm test         # tests
```

## Troubleshooting
- Backend not running → start FastAPI on port 8000
- CORS issues → check CORS settings in `app/main.py`
- Build errors → `rm -rf node_modules && npm install`
- Auth issues → clear localStorage and login again

That’s it—keeping it simple and to the point.
