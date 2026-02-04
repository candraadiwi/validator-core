# @candraadidev/validator-core

Security-first validation library for **Angular Reactive Forms**.

This library allows you to:
- Define validation rules using **decorators** (NestJS-style)
- Attach validators directly to **Angular FormControls**
- Perform **form-level (cross-field) validation**
- Detect, sanitize, and **score malicious user input**
- Apply **security presets** (`basic`, `strict`, `paranoid`)
- Use **expert-grade heuristic detection** (XSS, SQLi, Command, Template Injection)
- Safely handle **Rich Text Editor (HTML) input**
- Share validation & security concepts with **NestJS backend**

> ⚠️ Angular protects the DOM, **not your data**.  
> This library protects the **data before it enters your application state, storage, or sync engine**.

---

## ✨ Why This Library Exists

Angular built-in validators only check **format**, not **intent or security**.

Example:
```html
<input value="<script>alert(1)</script>">
```

Angular:
- ✔ Renders safely
- ❌ Still stores malicious payload in state / DB

This library:
- 🚫 Detects attack patterns early
- 🧹 Sanitizes input automatically
- 🛡️ Applies defense-in-depth at form level
- 🧠 Improves DX with decorators

---

## 📦 Installation

```bash
npm install @candraadidev/validator-core reflect-metadata
```

Add this **once** in `main.ts` or `polyfills.ts`:

```ts
import 'reflect-metadata';
```

---

## 🧩 Core Concepts (IMPORTANT)

This library exposes **two validation layers**:

| Layer | Builder | Purpose |
|-----|--------|--------|
| FormControl | `buildControlValidators()` / `buildSecureControlValidators()` | UI validation & security |
| FormGroup | `buildValidator()` | Cross-field / business rules |

✔ You can use either one  
✔ Best practice: **combine both**

---

## 🧱 Basic Usage

### Model with Decorators

```ts
import { Required, MinLength } from '@candraadidev/validator-core';

export class LoginModel {
  @Required()
  username!: string;

  @Required()
  @MinLength(6)
  password!: string;
}
```

---

## 🧱 FormControl-level Validators (RECOMMENDED)

```ts
import { buildControlValidators } from '@candraadidev/validator-core';

const controls = buildControlValidators(LoginModel);

this.form = this.fb.group({
  username: ['', controls.username],
  password: ['', controls.password],
});
```

Template:

```html
<div *ngIf="form.get('username')?.errors?.required">
  Username is required
</div>
```

---

## 🧱 FormGroup-level Validator (Backward Compatible)

```ts
import { buildValidator } from '@candraadidev/validator-core';

this.form = this.fb.group({
  username: [''],
  password: ['']
}, {
  validators: buildValidator(LoginModel)
});
```

⚠️ Errors appear in `form.errors`  
⚠️ Intended only for **cross-field logic**

---

## ✅ Recommended Pattern

```ts
const controls = buildControlValidators(LoginModel);

this.form = this.fb.group({
  username: ['', controls.username],
  password: ['', controls.password],
}, {
  validators: buildValidator(LoginModel)
});
```

---

## 🏷️ Available Decorators

### Validation Decorators

| Decorator | Description |
|---------|-------------|
| `@Required()` | Field must not be empty |
| `@MinLength(n)` | Minimum string length |
| `@MaxLength(n)` | Maximum string length |
| `@Regex(/pattern/)` | Regex pattern validation |
| `@Custom(fn)` | Custom validation logic |

Example:

```ts
@Custom(v => v !== 'admin')
username!: string;
```

---

## 🔐 Security Decorators

### `@SecureForm(preset)`

```ts
import { SecureForm } from '@candraadidev/validator-core/security';

@SecureForm('paranoid')
export class CommentForm {
  message!: string;
}
```

### Presets

| Preset | Behavior |
|------|---------|
| `basic` | Sanitize input |
| `strict` | Expert detect + warning |
| `paranoid` | Expert detect + block |

---

## 🧠 Expert Detection & Threat Scoring (NEW)

Validator-core now includes **expert-grade heuristic detection**, inspired by WAF-style engines.

Detected attack classes:
- XSS (HTML parsing + attribute analysis)
- SQL Injection (keyword proximity + boolean logic)
- Command Injection
- Template Injection
- Unicode & encoding obfuscation

### Threat Scoring

| Score | Action |
|------|--------|
| `< 30` | Allow |
| `≥ 30` | Warn (`strict`) |
| `≥ 50` | Block (`paranoid`) |

Example blocked payloads:

| Input | Result |
|------|--------|
| `<script>alert(1)</script>` | ❌ XSS |
| `' OR 1=1 --` | ❌ SQL Injection |
| `{{7*7}}` | ❌ Template Injection |
| `; rm -rf /` | ❌ Command Injection |

---

## ✍️ Rich Text Editor Support (NEW)

Rich text editors generate **HTML**, which must be handled differently from plain text.

```ts
import { SecureForm, RichText } from '@candraadidev/validator-core/security';

@SecureForm('basic')
export class ArticleForm {
  @RichText()
  content!: string;
}
```

Behavior:
- HTML is sanitized using **whitelist rules**
- Dangerous tags & attributes are removed
- Content structure is preserved

---

## 🧹 Automatic Sanitization

Sanitization happens **before data enters application state**.

```
Input:  <img src=x onerror=alert(1)>
Stored: img src=x
```

---

## 🔁 Cross-field Validation Example

```ts
@SecureForm('basic')
export class RegisterModel {
  password!: string;
  confirmPassword!: string;
}
```

```ts
buildValidator(RegisterModel)
// password !== confirmPassword
```

---

## 🌍 NestJS Backend Integration

Designed for **defense-in-depth** architectures.

Frontend:
- Early attack detection
- UX-friendly validation errors
- Sanitized payload

Backend (recommended):
- DTO validation
- Prepared statements
- HTML sanitization
- Logging & correlation

Example:

```ts
@SecureForm('strict')
export class CreateUserDto {
  username: string;
  password: string;
}
```

---

## ⚠️ Security Disclaimer

- ❌ Does NOT replace backend validation
- ❌ Does NOT replace prepared statements
- ❌ Does NOT replace authentication or authorization
- ✔ Reduces attack surface early
- ✔ Improves UX & observability

---

## 📄 License

MIT © Candra Adi Winanto