# README Generator CLI

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Google Gemini](https://img.shields.io/badge/Google_Gemini-FF6701?style=for-the-badge&logo=google&logoColor=white)](https://ai.google.dev/models/gemini)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Proje Hakkında

`README Generator CLI`, herhangi bir projenin kaynak kodunu ve dosya yapısını analiz ederek otomatik olarak profesyonel bir `README.md` dosyası oluşturan bir komut satırı aracıdır. Google'ın güçlü Gemini yapay zeka modelini kullanarak projenizin içeriğini derinlemesine anlar ve GitHub standartlarına uygun, kapsamlı ve açıklayıcı bir README belgesi üretir. Geliştiricilerin proje dokümantasyonu oluşturma yükünü hafifletmeyi hedefler.

## Temel Özellikler

*   **Otomatik README Oluşturma**: Google Gemini AI kullanarak projenizin içeriğine göre dinamik olarak README.md dosyası oluşturur.
*   **Akıllı Tarama**: Proje dizinlerini özyinelemeli olarak tarar ve `node_modules`, `.git`, `.env`, `package-lock.json` gibi yaygın geliştirme dosyalarını ve klasörlerini akıllıca yoksayar.
*   **İçerik Analizi**: Kod ve konfigürasyon dosyalarının içeriğini okur, analiz eder ve yapay zeka modeline besler. Uzun dosyaların sadece ilk bölümlerini alarak verimlilik sağlar.
*   **Esnek Kullanım**: Mevcut dizininiz için veya argüman olarak belirtilen herhangi bir proje dizini için README oluşturabilir.
*   **Çıktı Kontrolü**: Üretilen `README.md` dosyası doğrudan hedef dizine kaydedilir.

## Kullanılan Teknolojiler

*   **Node.js**: Uygulamanın çalışma zamanı ortamı.
*   **@google/genai**: Google Gemini API'si ile etkileşim kurmak için kullanılan resmi Node.js istemci kütüphanesi.
*   **dotenv**: Ortam değişkenlerini `.env` dosyasından yüklemek için kullanılır.
*   **fs** (Node.js Dahili): Dosya sistemi işlemleri için.
*   **path** (Node.js Dahili): Dosya ve dizin yollarıyla çalışmak için.

## Kurulum

Bu projeyi yerel makinenizde çalıştırmak için aşağıdaki adımları izleyin.

### Önkoşullar

*   [Node.js](https://nodejs.org/) (v14 veya üzeri önerilir)
*   npm, yarn veya pnpm (Node.js ile birlikte gelir)
*   [Google Gemini API Anahtarı](https://ai.google.dev/models/gemini)

### Adımlar

1.  **Depoyu Klonlayın:**

    ```bash
    git clone https://github.com/KULLANICI_ADINIZ/readme-generator-cli.git
    cd readme-generator-cli
    ```

    > **Not**: `KULLANICI_ADINIZ` yerine bu projenin gerçek sahibinin GitHub kullanıcı adını yazmalısınız. Eğer bu proje sizin tarafınızdan oluşturulmuşsa, kendi kullanıcı adınızı kullanın veya bu satırı kaldırın.

2.  **Bağımlılıkları Yükleyin:**

    ```bash
    npm install
    # veya
    yarn install
    # veya
    pnpm install
    ```

3.  **Ortam Değişkenlerini Ayarlayın:**

    Projenin kök dizininde `.env` adında bir dosya oluşturun ve içine Gemini API anahtarınızı ekleyin:

    ```ini
    GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE
    ```

    `YOUR_GEMINI_API_KEY_HERE` kısmını kendi edindiğiniz Google Gemini API anahtarınızla değiştirin. API anahtarınızı [Google AI Studio](https://ai.google.dev/models/gemini) adresinden edinebilirsiniz.

4.  **CLI Aracını Erişilebilir Yapın (İsteğe Bağlı):**

    Aracı sisteminizde `readme-gen` komutu olarak doğrudan kullanabilmek için bağlamanız önerilir:

    ```bash
    npm link
    ```

    Bu komut, `readme-gen` komutunu sistem genelinde erişilebilir hale getirecektir.

## Çalıştırma (Kullanım)

`readme-gen` komutunu kullanarak herhangi bir projenin `README.md` dosyasını oluşturabilirsiniz.

### Mevcut Dizin İçin README Oluşturma

Aracı, komutu çalıştırdığınız mevcut dizin için bir `README.md` oluşturmak üzere kullanmak için:

```bash
readme-gen
```

Bu komut, bulunduğunuz dizini tarayacak ve analiz edilen bilgilere göre o dizine bir `README.md` dosyası oluşturacaktır.

### Belirli Bir Dizin İçin README Oluşturma

Farklı bir projenin dizini için `README.md` oluşturmak isterseniz, hedef dizinin yolunu argüman olarak belirtin:

```bash
readme-gen /path/to/your/project
# Örnek:
readme-gen ../my-react-app
```

Aracı çalıştırdıktan sonra, belirtilen hedef dizinde (veya mevcut dizinde) otomatik olarak oluşturulmuş bir `README.md` dosyası bulacaksınız.

## Klasör Yapısı

```
.
├── index.js          # Ana uygulama mantığı, dizin tarama, Gemini ile iletişim ve README oluşturma.
├── package.json      # Proje meta verileri, bağımlılıkları ve "readme-gen" CLI komutunun tanımı.
└── .env              # Ortam değişkenleri (örneğin GEMINI_API_KEY) için şablon.
```