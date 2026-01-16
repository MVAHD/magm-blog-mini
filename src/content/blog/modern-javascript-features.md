---
title: "Modern JavaScript Features You Should Be Using"
description: "Explore the latest JavaScript features that make your code cleaner, more readable, and more maintainable."
pubDate: 2024-01-01
tags: ["javascript", "web-development", "programming"]
author: "Your Name"
---

JavaScript continues to evolve rapidly. Here are modern features that will improve your code quality.

## Optional Chaining (?.)

Safely access nested properties without explicit null checks:

```javascript
// Before
const street = user && user.address && user.address.street;

// After
const street = user?.address?.street;

// Works with methods too
const result = object.method?.();
```

## Nullish Coalescing (??)

Provide defaults only for `null` or `undefined`:

```javascript
// Before (problem: 0 and '' are falsy)
const count = value || 10;

// After (only replaces null/undefined)
const count = value ?? 10;

// 0 ?? 10 = 0
// '' ?? 'default' = ''
// null ?? 10 = 10
```

## Array Methods

### Array.at()

Access elements from the end with negative indices:

```javascript
const arr = [1, 2, 3, 4, 5];

arr.at(-1);  // 5 (last element)
arr.at(-2);  // 4 (second to last)
```

### Array.findLast()

Find the last matching element:

```javascript
const numbers = [1, 2, 3, 4, 3, 2, 1];

numbers.findLast(n => n > 2);  // 3
numbers.findLastIndex(n => n > 2);  // 4
```

## Object Methods

### Object.hasOwn()

Safer way to check own properties:

```javascript
// Before
Object.prototype.hasOwnProperty.call(obj, 'prop');

// After
Object.hasOwn(obj, 'prop');
```

### Object.fromEntries()

Create objects from key-value pairs:

```javascript
const entries = [['name', 'Alice'], ['age', 30]];
const obj = Object.fromEntries(entries);
// { name: 'Alice', age: 30 }
```

## String Methods

### replaceAll()

Replace all occurrences without regex:

```javascript
const str = 'hello world world';

str.replaceAll('world', 'there');
// 'hello there there'
```

### trimStart() / trimEnd()

Trim whitespace from specific ends:

```javascript
const str = '  hello  ';

str.trimStart();  // 'hello  '
str.trimEnd();    // '  hello'
```

## Logical Assignment Operators

Combine logical operations with assignment:

```javascript
// Nullish assignment (??=)
let a = null;
a ??= 'default';  // a = 'default'

// And assignment (&&=)
let b = true;
b &&= 'value';  // b = 'value'

// Or assignment (||=)
let c = false;
c ||= 'fallback';  // c = 'fallback'
```

## Promise Improvements

### Promise.allSettled()

Wait for all promises regardless of outcome:

```javascript
const results = await Promise.allSettled([
  fetch('/api/users'),
  fetch('/api/posts'),
  fetch('/api/comments'),
]);

results.forEach(result => {
  if (result.status === 'fulfilled') {
    console.log(result.value);
  } else {
    console.error(result.reason);
  }
});
```

### Promise.any()

Resolve with the first successful promise:

```javascript
const first = await Promise.any([
  fetch('https://api1.com'),
  fetch('https://api2.com'),
  fetch('https://api3.com'),
]);
```

## Top-Level Await

Use await at the module level:

```javascript
// config.js
const response = await fetch('/api/config');
export const config = await response.json();

// main.js
import { config } from './config.js';
// config is already resolved!
```

## Conclusion

These modern JavaScript features make your code more expressive and safer. Start incorporating them into your projects today!
