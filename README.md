# Workshop Registration Form

Project 8 of my beginner web projects: a registration form that checks every box before it accepts the details.

**Live site:** https://9666-sandeep.github.io/registration-form/

## What it does

- Asks for full name, email, phone, age, gender, workshop and an "I agree" tick.
- When you click **Register**, JavaScript checks the boxes from top to bottom and shows the first problem in red.
- When everything is correct, it shows a green "Thank you" message and clears the form.

## The checks

| Box | Rule |
|---|---|
| Full name | At least 3 letters |
| Email | Must contain @ and . |
| Phone | Exactly 10 digits |
| Age | Between 15 and 60 |
| Gender | One option chosen |
| Workshop | One workshop chosen |
| I agree | Must be ticked |

## Built with

- **HTML:** form, label, input (text, email, tel, number, radio, checkbox), select
- **CSS:** attribute selectors such as `input[type="email"]`
- **JavaScript:** the submit event, `preventDefault()`, `trim()`, `includes()`, `!` (not), `||` (or), if / else if

## What I learned

- `!email.includes("@")` means "the email does **not** contain @".
- An if / else if chain stops at the first problem, the same way Avni validation rules show one message at a time.
- `novalidate` on the form turns off the browser's own checks, so my JavaScript messages show instead.
The What I learned part also covers the Day 11 task "explain ! and includes in my log".