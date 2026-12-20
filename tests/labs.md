# آزمایشگاه PHP 8.4 و Laravel 12

هر درس سه فایل مستقل دارد. شمارهٔ انتهای نام فایل، شمارهٔ ورودی در فهرست شبیه‌ساز است.
فایل [examples.md](examples.md) نام ورودی و خروجی مورد انتظار هر ۱۶۸ نمونه را نشان می‌دهد.

## شروع با PHP

۱. محتویات ZIP را در یک پوشهٔ تمرینی استخراج کن و ترمینال را همان‌جا باز کن.
۲. نسخه و افزونه‌ها را بررسی کن. برای متن فارسی به mbstring و برای دیتابیس به pdo_sqlite نیاز داری.
۳. فایل‌های PHP را جداگانه اجرا کن. پیش از اجرای ورودی سوم نتیجه را حدس بزن.

```sh
php -v
php -m
php PHP/hello-1.php
php PHP/hello-2.php
php PHP/hello-3.php
```

برای نمونهٔ اول باید `Hi Mina` ببینی. اگر ترمینال PHP را نمی‌شناسد [راهنمای نصب PHP](https://www.php.net/manual/en/install.php) را ببین.

## آماده‌سازی لاراول

فقط در یک پروژهٔ تازه و محلی تمرین کن. [Composer](https://getcomposer.org/download/) و PHP 8.4 لازم‌اند.
در پوشهٔ والد دستور زیر را اجرا کن و نصب وابستگی‌های توسعه را فعال نگه دار.

```sh
composer create-project laravel/laravel store "12.*"
cd store
php artisan about
```

فایل نمونهٔ انتخابی از پوشهٔ Laravel را مستقیم کنار artisan داخل store کپی کن.
برای مثال، `Laravel/settings-1.php` باید به شکل `store/settings-1.php` قرار بگیرد.

```sh
php settings-1.php
```

پاسخ این نمونه `fa` است. نمونه‌ها از خود فریم‌ورک و دیتابیس موقت SQLite در حافظه استفاده می‌کنند.
در این تمرین‌ها درخواست خارجی، صف و اعلان شبیه‌سازی می‌شوند. نمونهٔ دیسک روی پوشهٔ تست اختصاصی course_reports کار می‌کند.
فایل‌ها برای خط فرمان طراحی شده‌اند و نباید در public قرار گیرند.

## تمرین پیشنهادی

- ابتدا دو ورودی را در شکل سه‌بعدی مقایسه کن و مرحله‌ای را که خروجی در آن عوض می‌شود پیدا کن.
- نمونه را اجرا کن و با جواب مقایسه کن.
- برای هر درس یک ورودی چهارم خودت طراحی کن. صفر، مقدار خالی و مرزهای شرط را امتحان کن.
- برای یادگیری مسیر کامل درخواست تا دیتابیس، پروژهٔ مدیریت کارها در فصل آخر دوره را تکمیل کن.

## English

Each lab has three independent command-line files. The suffix follows the order of the input selector. See [examples.md](examples.md) for all expected results. Run the PHP examples with PHP 8.4, mbstring and pdo_sqlite. For Laravel use the Composer command above to create a disposable Laravel 12 project including development dependencies. Copy a selected file from Laravel directly beside artisan and execute it with PHP. Use a fresh project only. The labs use in-memory SQLite, test doubles and a local test storage disk. Keep scripts outside the public directory.
