# 🐾 The Midnight Campus Rescue

> **The story:** It's midnight, and the university campus is full of lost items! A rescue team is trying to return lost belongings to their owners before morning. But their system is a mess — some IDs are numbers, some are strings, and some reports contain completely unexpected data. Your mission is to build a small, type-safe Lost & Found system using TypeScript!

---

## Tasks

### 1️⃣ Types & Variables





### 2️⃣ Interfaces & Objects




### 3️⃣ Functions




### 4️⃣ Arrays & Tuples
- Create an array containing the reported items.

- Log the location of the lost item.

### 5️⃣ Union Types & Type Narrowing
Some students report their IDs in different formats.



### 6️⃣ Generics
Create a generic function called `wrapInResponse<T>()` that takes any value and returns an object containing:
- `success`
- `data`



### 7️⃣ Utility Types
The rescue team sometimes updates only part of an item's information.

- Use `Partial<LostItem>` to create an update object.
- Write a function that updates an existing item without replacing all its properties.

### 8️⃣ Classes & Access Modifiers


---

## 🎯 Bonus Challenge

The rescue team receives unknown data from an external report.

Create a variable of type `unknown`, then use **type guards** to safely check its type before using it.

---

### Expected Result

Your program should be able to report lost items, search for them, update their information, and manage them through a rescue team — while TypeScript catches invalid data before the program runs.

*Run your TypeScript file and save the campus before sunrise! 🌙🐾*
