# ReactJS Event Handlers

In React, an **event handler** is essentially a function that waits for a specific user interaction—like a click, a hover, or a keystroke—and executes a piece of logic in response.

If you’re coming from standard HTML/JS, the logic is the same, but the syntax has a few "React-ified" rules.

---

## 1. The Core Differences

React wraps the browser’s native events into its own system called **SyntheticEvents**. This ensures that events work identically across all browsers (Chrome, Safari, Firefox, etc.).

| Feature | Plain HTML | React |
| --- | --- | --- |
| **Naming** | lowercase (`onclick`) | camelCase (`onClick`) |
| **Value** | String (`"handleClick()"`) | Function reference (`{handleClick}`) |
| **Default Behavior** | `return false` works | Must call `e.preventDefault()` |

---

## 2. Basic Syntax

Instead of calling the function immediately, you pass the **name** of the function.

```javascript
function Button() {
  function handleClick() {
    alert('You clicked me!');
  }

  return (
    <button onClick={handleClick}>
      Click This
    </button>
  );
}

```

> **Note:** Avoid `onClick={handleClick()}`. The parentheses would trigger the function the moment the component renders, rather than waiting for the click!

---

## 3. Common Patterns

### Passing Arguments

If you need to send data to your handler (like an ID), use an arrow function to wrap the call:

```javascript
<button onClick={() => deleteItem(item.id)}>
  Delete Item
</button>

```

### Accessing the Event Object

React automatically passes the `event` object as the first argument. This is useful for getting input values or stopping form submissions.

```javascript
function Form() {
  function handleSubmit(e) {
    e.preventDefault(); // Stops the page from refreshing
    console.log('Form submitted!');
  }

  return (
    <form onSubmit={handleSubmit}>
      <button type="submit">Submit</button>
    </form>
  );
}

```

---

## 4. Best Practices

* **Keep them lean:** If the logic is longer than 2-3 lines, define the handler as a separate function inside your component rather than writing it inline.
* **Naming conventions:** Use the prefix `handle` for the function itself (e.g., `handleButtonClick`) and `on` for the prop name (e.g., `onButtonClick`).
* **Memory Management:** React handles event delegation automatically (attaching listeners to the root), so you don't usually need to worry about removing listeners like you do in vanilla JS.

---
