# PHP & Laravel Visualized

**[Open the interactive course ↗](https://mohammadjafari4786.github.io/PHP-Laravel-Visualized/)** · [فارسی](README.fa.md) · **English**

An interactive course and searchable cheat sheet for **PHP 8.4 and Laravel 12**, available in English and Persian. Change an input, step through an isometric 3D diagram, and predict what the code will print. Then run the same example locally to check your reasoning.

**80 lessons** across **18 chapters** · **208 cheat sheet cards** · **80 challenges** · **160 quiz questions**

![Lesson 9 shows a minimum price of 20, the two array entries that survive filtering, and a final total of 100.](docs/arrays-en.png)

## Run a local copy

1. Download the repository using **Code → Download ZIP** and extract it, or clone it.
2. Open [`index.html`](index.html) in a modern browser. Keep `labs.zip` and `task-api.zip` beside it so the download links work.
3. Choose **EN** or **FA** in the top bar. Start at lesson 1, or press `/` to search lessons and code.

The course runs in a single HTML file with plain JavaScript and SVG. You can explore it without installing PHP, running a server, or creating an account. Progress is stored in your browser’s local storage and stays on that device.

## Try lesson 9

What happens to the keys when `array_filter` removes the first item?

```php
$min = 20;
$prices = [10, 20, 30];
$keep = array_filter($prices, fn($p) => $p >= $min);
$cost = array_map(fn($p) => 2 * $p, $keep);
echo array_sum($cost);
```

Open **Filter, transform and sum** and set the input to `20`. Select the middle stack in the diagram. The prices `20` and `30` still have keys `1` and `2`. Buying two of each gives `100`. Now change the input to `40` and predict the result before advancing to the last step.

## Learning path

| Chapters | What you will build or explore |
| --- | --- |
| 1–4 | Write your first script, transform arrays, and work with functions, JSON, dates, and files. |
| 5–8 | Handle form submissions, model objects, catch exceptions, and use PDO for joins and transactions. |
| 9–12 | Follow a Laravel request, validate input, render Blade templates, and diagnose N+1 queries in Eloquent. |
| 13–17 | Inject dependencies, authorize API requests, coordinate queued jobs, and test and deploy an application. |
| 18 | Build a task management API with migrations, validation, CRUD endpoints, and five feature tests. |

## Run the examples locally

The browser simulates each example step by step. The downloadable files let you execute real PHP from your terminal.

- **[Practice labs](labs.zip)** include 56 labs with three inputs each, for 168 runnable examples. Extract the archive and check `examples.md` for the expected results.
- **[Task API solution](task-api.zip)** contains the project files for chapter 18. Follow the [setup guide](tests/task-api.md) in a fresh Laravel 12 installation. The practice API has no authentication and is intended for local use.

For the PHP labs, use PHP 8.4 with `mbstring` and `pdo_sqlite`. From the extracted labs directory, run the example pictured above.

```sh
php PHP/arrays-2.php
```

For the Laravel labs, use Composer to create a fresh Laravel 12 project with development dependencies. Copy a lab file such as `Laravel/settings-1.php` beside `artisan` and run `php settings-1.php`. The labs use in-memory SQLite and simulate external HTTP requests, notifications, and queue operations. The archive includes the full setup instructions.

## Check the course

With Node.js installed, run `node tests/check.cjs` from the repository root to validate the syllabus, quiz options, challenge targets, and SVG scenes in both languages.

With PHP on your path, `node tests/labs.cjs` checks the standalone PHP examples. To include the Laravel examples, run `node tests/labs.cjs /path/to/fresh-laravel-12`.
