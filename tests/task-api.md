# پروژهٔ مدیریت کارها با Laravel 12

این بسته پاسخ چهار درس آخر است. فایل‌ها را فقط روی **پروژهٔ تازه و خالی** کپی کن.
برای اجرای محلی از PHP 8.4 با افزونهٔ pdo_sqlite و Composer استفاده کن.
اگر درس‌ها را دستی انجام داده‌ای، برای مقایسه از پروژهٔ جداگانه استفاده کن تا مایگریشن تکراری نشود.

```sh
composer create-project laravel/laravel task-api "12.*"
cd task-api
```

پوشه‌های app و bootstrap و database و routes و tests داخل بسته را در ریشهٔ پروژه کنار artisan کپی کن.
فایل bootstrap/app.php در پروژهٔ تازه با نسخهٔ داخل بسته جایگزین می‌شود.
تنظیم DB_CONNECTION در .env باید sqlite باشد. در phpunit.xml نیز اتصال sqlite و دیتابیس `:memory:` را برای تست حفظ کن.

```sh
php artisan migrate
php artisan route:list --path=api/tasks
php artisan test --filter=Task
php artisan serve
```

پنج تست باید سبز شوند. آدرس http://127.0.0.1:8000/api/tasks را باز کن. فهرست اولیه خالی است.
این نمونه ورود و کنترل مجوز ندارد و فقط برای تمرین محلی است.

## Local setup

This archive contains the solution files for the last four lessons. Create a fresh Laravel 12 installation using the first command block. Copy the five directories into that installation beside artisan, replacing bootstrap/app.php. Keep SQLite for development and in-memory SQLite for tests. Run the second command block. Expect five passing tests. Use only locally as the routes have no authentication.

| Request | JSON body | Expected |
|---|---|---|
| POST /api/tasks | `{"title":"Read"}` | 201, use data.id below |
| POST /api/tasks | `{}` | 422 |
| GET /api/tasks | | 200 |
| PATCH /api/tasks/{id} | `{"done":true}` | 200 |
| DELETE /api/tasks/{id} | | 204 |
| GET /api/tasks/{id} after deletion | | 404 |

Use `Accept: application/json` and send JSON bodies with `Content-Type: application/json`.
