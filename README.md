# User Management CRUD App

Simple React app for managing users (create, read, update, delete). I built this with a config-driven approach so adding new form fields is super easy — just add one object to an array and you're done.

## Tech I Used

- **React 19** — frontend
- **Material UI** — for the UI components
- **json-server** — fake REST API since no real backend was provided
- **react-toastify** — for showing success/error messages
- **uuid** — to generate unique user IDs

## How to Run

Make sure you have Node.js installed (v16+).

```bash
# install everything
npm install

# run both the mock api and react app together
npm run dev
```

This starts json-server on port 3001 and React on port 3000. Open http://localhost:3000 in your browser.

If you want to run them separately for some reason:

```bash
# in one terminal
npm run server

# in another
npm start
```

## Project Structure

```
src/
  config/
    fieldConfig.js    <-- this is where you define form fields
    apiConfig.js      <-- api base url
  components/
    DynamicField.js   <-- renders a single field from config
    UserForm.js       <-- the create/edit form
    UserTable.js      <-- displays all users
    ConfirmDialog.js  <-- popup before deleting
    Loader.js         <-- skeleton loading state
  services/
    userService.js    <-- all the fetch/create/update/delete calls
  utils/
    validate.js       <-- form validation logic
  App.js              <-- main app, ties everything together
db.json               <-- mock database for json-server
```

## How to Add a New Field

This was the main design goal — making it easy to extend. Say you want to add "Date of Birth":

**1.** Open `src/config/fieldConfig.js` and add this to the array:

```js
{
  name: "dob",
  label: "Date of Birth",
  type: "date",
  required: false,
  gridSize: 6,
  validate: (val) => "",
},
```

**2.** Optionally add `"dob": "1995-06-15"` to existing records in `db.json`.

That's literally it. The form picks it up, the table shows a new column, validation works. No need to touch any component files.

## Design Decisions

- **Config-driven forms**: I went with a single `fieldConfig` array that defines every field's name, type, label, validation, etc. The form and table both loop over this array, so they stay in sync automatically.
- **json-server**: Since there was no API provided, I used json-server which gives you a full REST API from a JSON file. Easy to swap out later.
- **Validation approach**: Errors only show after the user hits submit for the first time, then it validates live as they type. This way you don't get annoying red errors while someone is still filling things out.
- **Dark mode**: Added a toggle because why not. Small touch but makes it feel more polished.
- **uuid for IDs**: Used uuid instead of auto-increment numbers since that's more realistic for a real app.

## Scripts

- `npm run dev` — starts everything (react + json-server)
- `npm start` — just the react app
- `npm run server` — just the mock api
- `npm run build` — production build
- `npm test` — run tests

## Deployment Notes

For deploying to Vercel or Netlify, you'd need to either:

- Host json-server somewhere separately (like Render or Railway)
- Or replace it with a real backend and set `REACT_APP_API_URL` in your env

---

Made by Rohan Arora for the DSV React task.
