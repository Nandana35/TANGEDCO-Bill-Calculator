class TangedcoCalculator {
    constructor() {
        this.appliances = JSON.parse(localStorage.getItem('tangedcoAppliances')) || [];
        this.tariffType = localStorage.getItem('tangedcoTariffType') || 'domestic';
        this.currentLanguage = localStorage.getItem('tangedcoLanguage') || 'en';
        
        this.translations = this.initializeTranslations();
        this.initializeElements();
        this.applyLanguage(this.currentLanguage);
        this.loadAppliances();
        this.updateCalculations();
        this.initializeCharts();
        this.setupEventListeners();
    }

    // Regional Language Support
    initializeTranslations() {
        return {
            'en': {
                // Header & General
                'appTitle': 'TANGEDCO Bill Calculator',
                'mainTitle': 'Tamilnadu Electricity Bill Calculator',
                'mainSubtitle': 'Calculate your bill as per TANGEDCO tariff rates with 100 units free scheme',
                
                // Quick Actions
                'shareReport': 'Share Report',
                'savePDF': 'Save as PDF',
                'printReport': 'Print Report',
                
                // Appliance Input
                'addAppliances': 'Add Appliances',
                'applianceName': 'Appliance Name',
                'applianceNamePlaceholder': 'e.g., Fan, TV, Fridge',
                'powerRating': 'Power (Watts)',
                'powerRatingPlaceholder': 'e.g., 50',
                'quantity': 'Quantity',
                'hoursPerDay': 'Hours/Day',
                'hoursPerDayPlaceholder': 'e.g., 8',
                'daysPerWeek': 'Days/Week',
                'addAppliance': 'Add Appliance',
                'quickAdd': 'Quick Add Common Appliances',
                
                // Appliance Names
                'ledBulb': 'LED Bulb',
                'ceilingFan': 'Ceiling Fan',
                'refrigerator': 'Refrigerator',
                'ac': 'AC 1.5 Ton',
                'tv': 'TV LED',
                'laptop': 'Laptop',
                
                // Tariff Settings
                'tariffSettings': 'Tariff Settings',
                'connectionType': 'Connection Type',
                'domestic': 'Domestic',
                'commercial': 'Commercial',
                'tangedcoRates': 'TANGEDCO Rates (Domestic)',
                'units0_100': '0-100 units',
                'units101_200': '101-200 units',
                'units201_400': '201-400 units',
                'units401_500': '401-500 units',
                'units501_600': '501-600 units',
                'units601_plus': '601+ units',
                'free': 'FREE',
                'unit': 'unit',
                'units': 'units',
                
                // Summary
                'monthlyConsumption': 'Monthly Consumption',
                'energyCharge': 'Energy Charge',
                'totalBill': 'Total Bill',
                
                // Appliances List
                'yourAppliances': 'Your Appliances',
                'items': 'items',
                'noAppliances': 'No Appliances Added',
                'addAppliancesPrompt': 'Add appliances using the form above or quick add buttons',
                'clearAll': 'Clear All',
                
                // Bill Breakdown
                'billBreakdown': 'Bill Breakdown',
                'addAppliancesForBill': 'Add appliances to see bill calculation',
                
                // Charts
                'consumptionAnalysis': 'Consumption Analysis',
                'powerDistribution': 'Power Distribution',
                'costBreakdown': 'Cost Breakdown',
                
                // Share Modal
                'copyLink': 'Copy Link',
                'reportPreview': 'Report Preview',
                'shareSuccess': 'Report shared successfully!',
                'copySuccess': 'Link copied to clipboard!',
                'pdfSuccess': 'PDF saved successfully!',
                'printSuccess': 'Printing started!'
            },
            'ta': {
                // Header & General
                'appTitle': 'TANGEDCO பில் கால்குலேட்டர்',
                'mainTitle': 'தமிழ்நாடு மின்சார பில் கால்குலேட்டர்',
                'mainSubtitle': '100 யூனிட் இலவச திட்டத்துடன் TANGEDCO கட்டண விகிதங்களின்படி உங்கள் பில்லைக் கணக்கிடுங்கள்',
                
                // Quick Actions
                'shareReport': 'அறிக்கையைப் பகிரவும்',
                'savePDF': 'PDF ஆக சேமிக்கவும்',
                'printReport': 'அறிக்கையை அச்சிடுக',
                
                // Appliance Input
                'addAppliances': 'பயன்பாடுகளைச் சேர்க்கவும்',
                'applianceName': 'பயன்பாட்டின் பெயர்',
                'applianceNamePlaceholder': 'எ.கா., விசிறி, டிவி, குளிர்சாதனப்பெட்டி',
                'powerRating': 'சக்தி (வாட்ஸ்)',
                'powerRatingPlaceholder': 'எ.கா., 50',
                'quantity': 'அளவு',
                'hoursPerDay': 'மணிநேரம்/நாள்',
                'hoursPerDayPlaceholder': 'எ.கா., 8',
                'daysPerWeek': 'நாட்கள்/வாரம்',
                'addAppliance': 'பயன்பாட்டைச் சேர்க்கவும்',
                'quickAdd': 'பொதுவான பயன்பாடுகளை விரைவாகச் சேர்க்கவும்',
                
                // Appliance Names
                'ledBulb': 'LED விளக்கு',
                'ceilingFan': 'சீலிங் ஃபேன்',
                'refrigerator': 'குளிர்சாதனப்பெட்டி',
                'ac': 'ஏசி 1.5 டன்',
                'tv': 'டிவி LED',
                'laptop': 'லேப்டாப்',
                
                // Tariff Settings
                'tariffSettings': 'கட்டண அமைப்புகள்',
                'connectionType': 'இணைப்பு வகை',
                'domestic': 'வீட்டு',
                'commercial': 'வணிக',
                'tangedcoRates': 'TANGEDCO விகிதங்கள் (வீட்டு)',
                'units0_100': '0-100 யூனிட்கள்',
                'units101_200': '101-200 யூனிட்கள்',
                'units201_400': '201-400 யூனிட்கள்',
                'units401_500': '401-500 யூனிட்கள்',
                'units501_600': '501-600 யூனிட்கள்',
                'units601_plus': '601+ யூனிட்கள்',
                'free': 'இலவசம்',
                'unit': 'யூனிட்',
                'units': 'யூனிட்கள்',
                
                // Summary
                'monthlyConsumption': 'மாதாந்திர நுகர்வு',
                'energyCharge': 'ஆற்றல் கட்டணம்',
                'totalBill': 'மொத்த பில்',
                
                // Appliances List
                'yourAppliances': 'உங்கள் பயன்பாடுகள்',
                'items': 'பொருட்கள்',
                'noAppliances': 'பயன்பாடுகள் எதுவும் சேர்க்கப்படவில்லை',
                'addAppliancesPrompt': 'மேலே உள்ள படிவத்தைப் பயன்படுத்தி அல்லது விரைவு சேர்க்கும் பொத்தான்களைப் பயன்படுத்தி பயன்பாடுகளைச் சேர்க்கவும்',
                'clearAll': 'அனைத்தையும் அழி',
                
                // Bill Breakdown
                'billBreakdown': 'பில் விவரம்',
                'addAppliancesForBill': 'பில் கணக்கீட்டைக் காண பயன்பாடுகளைச் சேர்க்கவும்',
                
                // Charts
                'consumptionAnalysis': 'நுகர்வு பகுப்பாய்வு',
                'powerDistribution': 'சக்தி விநியோகம்',
                'costBreakdown': 'செலவு விவரம்',
                
                // Share Modal
                'copyLink': 'இணைப்பை நகலெடுக்கவும்',
                'reportPreview': 'அறிக்கை முன்னோட்டம்',
                'shareSuccess': 'அறிக்கை வெற்றிகரமாக பகிரப்பட்டது!',
                'copySuccess': 'இணைப்பு கிளிப்போர்டுக்கு நகலெடுக்கப்பட்டது!',
                'pdfSuccess': 'PDF வெற்றிகரமாக சேமிக்கப்பட்டது!',
                'printSuccess': 'அச்சிடுதல் தொடங்கப்பட்டது!'
            },
            'hi': {
                // Header & General
                'appTitle': 'TANGEDCO बिल कैलकुलेटर',
                'mainTitle': 'तमिलनाडु बिजली बिल कैलकुलेटर',
                'mainSubtitle': '100 यूनिट मुफ्त योजना के साथ TANGEDCO टैरिफ दरों के अनुसार अपना बिल कैलकुलेट करें',
                
                // Quick Actions
                'shareReport': 'रिपोर्ट साझा करें',
                'savePDF': 'PDF के रूप में सहेजें',
                'printReport': 'रिपोर्ट प्रिंट करें',
                
                // Appliance Input
                'addAppliances': 'उपकरण जोड़ें',
                'applianceName': 'उपकरण का नाम',
                'applianceNamePlaceholder': 'जैसे, पंखा, टीवी, फ्रिज',
                'powerRating': 'पावर (वाट)',
                'powerRatingPlaceholder': 'जैसे, 50',
                'quantity': 'मात्रा',
                'hoursPerDay': 'घंटे/दिन',
                'hoursPerDayPlaceholder': 'जैसे, 8',
                'daysPerWeek': 'दिन/सप्ताह',
                'addAppliance': 'उपकरण जोड़ें',
                'quickAdd': 'सामान्य उपकरण जल्दी जोड़ें',
                
                // Appliance Names
                'ledBulb': 'LED बल्ब',
                'ceilingFan': 'सीलिंग फैन',
                'refrigerator': 'रेफ्रिजरेटर',
                'ac': 'एसी 1.5 टन',
                'tv': 'टीवी LED',
                'laptop': 'लैपटॉप',
                
                // Tariff Settings
                'tariffSettings': 'टैरिफ सेटिंग्स',
                'connectionType': 'कनेक्शन प्रकार',
                'domestic': 'घरेलू',
                'commercial': 'वाणिज्यिक',
                'tangedcoRates': 'TANGEDCO दरें (घरेलू)',
                'units0_100': '0-100 यूनिट',
                'units101_200': '101-200 यूनिट',
                'units201_400': '201-400 यूनिट',
                'units401_500': '401-500 यूनिट',
                'units501_600': '501-600 यूनिट',
                'units601_plus': '601+ यूनिट',
                'free': 'मुफ्त',
                'unit': 'यूनिट',
                'units': 'यूनिट',
                
                // Summary
                'monthlyConsumption': 'मासिक खपत',
                'energyCharge': 'ऊर्जा शुल्क',
                'totalBill': 'कुल बिल',
                
                // Appliances List
                'yourAppliances': 'आपके उपकरण',
                'items': 'आइटम',
                'noAppliances': 'कोई उपकरण नहीं जोड़ा गया',
                'addAppliancesPrompt': 'उपरोक्त फॉर्म का उपयोग करके या क्विक एड बटन का उपयोग करके उपकरण जोड़ें',
                'clearAll': 'सभी साफ करें',
                
                // Bill Breakdown
                'billBreakdown': 'बिल विवरण',
                'addAppliancesForBill': 'बिल गणना देखने के लिए उपकरण जोड़ें',
                
                // Charts
                'consumptionAnalysis': 'खपत विश्लेषण',
                'powerDistribution': 'बिजली वितरण',
                'costBreakdown': 'लागत विवरण',
                
                // Share Modal
                'copyLink': 'लिंक कॉपी करें',
                'reportPreview': 'रिपोर्ट पूर्वावलोकन',
                'shareSuccess': 'रिपोर्ट सफलतापूर्वक साझा की गई!',
                'copySuccess': 'लिंक क्लिपबोर्ड पर कॉपी हो गया!',
                'pdfSuccess': 'PDF सफलतापूर्वक सहेजा गया!',
                'printSuccess': 'प्रिंटिंग शुरू हो गई!'
            }
        };
    }

    initializeElements() {
        // Input elements
        this.applianceName = document.getElementById('applianceName');
        this.powerRating = document.getElementById('powerRating');
        this.quantity = document.getElementById('quantity');
        this.hoursPerDay = document.getElementById('hoursPerDay');
        this.daysPerWeek = document.getElementById('daysPerWeek');
        this.tariffTypeSelect = document.getElementById('tariffType');
        this.languageSelect = document.getElementById('languageSelect');

        // Buttons
        this.addApplianceBtn = document.getElementById('addAppliance');
        this.clearAllBtn = document.getElementById('clearAll');
        this.shareReportBtn = document.getElementById('shareReport');
        this.savePDFBtn = document.getElementById('savePDF');
        this.printReportBtn = document.getElementById('printReport');

        // Display elements
        this.appliancesList = document.getElementById('appliancesList');
        this.applianceCount = document.getElementById('applianceCount');
        this.totalConsumption = document.getElementById('totalConsumption');
        this.totalCost = document.getElementById('totalCost');
        this.monthlyCost = document.getElementById('monthlyCost');
        this.billBreakdown = document.getElementById('billBreakdown');

        // Modal elements
        this.shareModal = document.getElementById('shareModal');
        this.sharePreview = document.getElementById('sharePreview');

        // Set initial values
        this.tariffTypeSelect.value = this.tariffType;
        this.languageSelect.value = this.currentLanguage;
    }

    // Language Support Functionality
    applyLanguage(language) {
        this.currentLanguage = language;
        localStorage.setItem('tangedcoLanguage', language);
        
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (this.translations[language][key]) {
                element.textContent = this.translations[language][key];
            }
        });

        // Update placeholder texts
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            if (this.translations[language][key]) {
                element.placeholder = this.translations[language][key];
            }
        });

        // Update select options
        document.querySelectorAll('select option').forEach(option => {
            const key = option.getAttribute('data-i18n');
            if (key && this.translations[language][key]) {
                option.textContent = this.translations[language][key];
            }
        });
    }

    setupEventListeners() {
        // Appliance management
        this.addApplianceBtn.addEventListener('click', () => this.addAppliance());
        this.clearAllBtn.addEventListener('click', () => this.clearAllAppliances());

        // Language selector
        this.languageSelect.addEventListener('change', (e) => {
            this.applyLanguage(e.target.value);
            this.updateCalculations();
        });

        // Share functionality
        this.shareReportBtn.addEventListener('click', () => this.showShareModal());
        this.savePDFBtn.addEventListener('click', () => this.saveAsPDF());
        this.printReportBtn.addEventListener('click', () => this.printReport());

        // Modal events
        if (this.shareModal) {
            const closeBtn = this.shareModal.querySelector('.modal-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => this.hideShareModal());
            }
            this.shareModal.addEventListener('click', (e) => {
                if (e.target === this.shareModal) this.hideShareModal();
            });
        }

        // Share options
        document.querySelectorAll('.share-option').forEach(option => {
            option.addEventListener('click', (e) => {
                const platform = e.currentTarget.dataset.platform;
                this.handleShare(platform);
            });
        });

        // Preset buttons
        document.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const preset = JSON.parse(e.target.dataset.preset);
                this.fillPreset(preset);
            });
        });

        // Tariff type change
        this.tariffTypeSelect.addEventListener('change', () => {
            this.tariffType = this.tariffTypeSelect.value;
            localStorage.setItem('tangedcoTariffType', this.tariffType);
            this.updateCalculations();
        });

        // Enter key support
        this.applianceName.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addAppliance();
        });
    }

    // Shareable Reports Functionality
    showShareModal() {
        this.generateSharePreview();
        if (this.shareModal) {
            this.shareModal.classList.add('show');
        }
    }

    hideShareModal() {
        if (this.shareModal) {
            this.shareModal.classList.remove('show');
        }
    }

    generateSharePreview() {
        const monthlyConsumption = this.appliances.reduce((total, app) => 
            total + (this.calculateDailyConsumption(app) * 30), 0
        );
        const bill = this.calculateTangedcoBill(monthlyConsumption);

        const preview = `
🏠 TANGEDCO ELECTRICITY BILL REPORT
📅 Generated on: ${new Date().toLocaleDateString()}

📊 CONSUMPTION SUMMARY:
• Total Monthly Units: ${monthlyConsumption.toFixed(1)} ${this.translations[this.currentLanguage].units}
• Energy Charges: ₹${bill.totalEnergyCharge.toFixed(2)}
• Fixed Charges: ₹${bill.totalFixedCharge.toFixed(2)}
• Electricity Tax: ₹${bill.electricityTax.toFixed(2)}
💵 TOTAL BILL: ₹${bill.totalBill.toFixed(2)}

🔌 YOUR APPLIANCES:
${this.appliances.map(app => {
    const monthly = this.calculateDailyConsumption(app) * 30;
    return `• ${app.name}: ${monthly.toFixed(1)} ${this.translations[this.currentLanguage].units}/month`;
}).join('\n')}

⚡ TARIFF TYPE: ${this.tariffType === 'domestic' ? 'Domestic' : 'Commercial'}
🌍 Generated via TANGEDCO Calculator
        `;

        if (this.sharePreview) {
            this.sharePreview.textContent = preview;
        }
    }

    handleShare(platform) {
        const monthlyConsumption = this.appliances.reduce((total, app) => 
            total + (this.calculateDailyConsumption(app) * 30), 0
        );
        const bill = this.calculateTangedcoBill(monthlyConsumption);

        const shareText = `🏠 TANGEDCO Electricity Bill Report\n` +
                         `📊 Monthly Consumption: ${monthlyConsumption.toFixed(1)} units\n` +
                         `💵 Total Bill: ₹${bill.totalBill.toFixed(2)}\n` +
                         `🔌 ${this.appliances.length} appliances\n` +
                         `📅 ${new Date().toLocaleDateString()}\n` +
                         `🌍 Generated via TANGEDCO Calculator`;

        switch (platform) {
            case 'whatsapp':
                window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank');
                break;
            case 'email':
                const subject = 'My TANGEDCO Electricity Bill Report';
                const body = shareText;
                window.open(`mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
                break;
            case 'link':
                navigator.clipboard.writeText(shareText).then(() => {
                    this.showNotification(this.translations[this.currentLanguage].copySuccess, 'success');
                });
                break;
        }

        this.showNotification(this.translations[this.currentLanguage].shareSuccess, 'success');
        this.hideShareModal();
    }

    async saveAsPDF() {
        try {
            // Initialize jsPDF - FIXED: Check for jsPDF in different ways
            let doc;
            if (typeof jspdf !== 'undefined' && jspdf.jsPDF) {
                doc = new jspdf.jsPDF();
            } else if (typeof jsPDF !== 'undefined') {
                doc = new jsPDF();
            } else {
                this.showNotification('PDF library not available. Please include jsPDF in your HTML.', 'error');
                return;
            }

            let yPosition = 20;

            // HEADER - Hardcoded English
            doc.setFontSize(20);
            doc.setTextColor(37, 99, 235);
            doc.setFont('helvetica', 'bold');
            doc.text('TANGEDCO ELECTRICITY BILL REPORT', 20, yPosition);
            yPosition += 10;

            doc.setFontSize(11);
            doc.setTextColor(100, 100, 100);
            doc.setFont('helvetica', 'normal');
            doc.text('Generated on: ' + new Date().toLocaleDateString(), 20, yPosition);
            yPosition += 15;

            // Separator
            doc.setDrawColor(200, 200, 200);
            doc.line(20, yPosition, 190, yPosition);
            yPosition += 20;

            // Calculate consumption
            let totalMonthlyUnits = 0;
            this.appliances.forEach(appliance => {
                const dailyUsageHours = appliance.hoursPerDay * (appliance.daysPerWeek / 7);
                const dailyConsumption = (appliance.power * appliance.quantity * dailyUsageHours) / 1000;
                totalMonthlyUnits += dailyConsumption * 30;
            });

            // Calculate bill
            const bill = this.calculateTangedcoBill(totalMonthlyUnits);

            // CONSUMPTION SUMMARY - Hardcoded English labels
            doc.setFontSize(16);
            doc.setTextColor(0, 0, 0);
            doc.setFont('helvetica', 'bold');
            doc.text('CONSUMPTION SUMMARY:', 20, yPosition);
            yPosition += 15;

            doc.setFontSize(12);
            doc.setFont('helvetica', 'normal');
            
            // Direct English text - no variables
            doc.text('Total Monthly Units: ' + totalMonthlyUnits.toFixed(1) + ' units', 25, yPosition);
            yPosition += 10;
            
            doc.text('Energy Charges: ₹' + bill.totalEnergyCharge.toFixed(2), 25, yPosition);
            yPosition += 10;
            
            doc.text('Fixed Charges: ₹' + bill.totalFixedCharge.toFixed(2), 25, yPosition);
            yPosition += 10;
            
            doc.text('Electricity Tax: ₹' + bill.electricityTax.toFixed(2), 25, yPosition);
            yPosition += 10;
            
            // Total
            doc.setFont('helvetica', 'bold');
            doc.setTextColor(245, 158, 11);
            doc.text('TOTAL BILL: ₹' + bill.totalBill.toFixed(2), 25, yPosition);
            doc.setTextColor(0, 0, 0);
            doc.setFont('helvetica', 'normal');
            
            yPosition += 20;

            // Separator
            doc.line(20, yPosition, 190, yPosition);
            yPosition += 15;

            // APPLIANCES - Hardcoded English
            if (this.appliances.length > 0) {
                doc.setFontSize(16);
                doc.setFont('helvetica', 'bold');
                doc.text('YOUR APPLIANCES:', 20, yPosition);
                yPosition += 15;

                doc.setFontSize(12);
                doc.setFont('helvetica', 'normal');

                this.appliances.forEach((appliance) => {
                    const dailyUsageHours = appliance.hoursPerDay * (appliance.daysPerWeek / 7);
                    const dailyConsumption = (appliance.power * appliance.quantity * dailyUsageHours) / 1000;
                    const monthlyUnits = dailyConsumption * 30;
                    
                    doc.text('• ' + appliance.name + ': ' + monthlyUnits.toFixed(1) + ' units/month', 25, yPosition);
                    yPosition += 10;

                    if (yPosition > 270) {
                        doc.addPage();
                        yPosition = 20;
                    }
                });
            }

            yPosition += 10;

            // Separator
            doc.line(20, yPosition, 190, yPosition);
            yPosition += 15;

            // TARIFF INFO - Hardcoded English
            doc.setFontSize(12);
            doc.setFont('helvetica', 'bold');
            doc.text('Tariff Type:', 20, yPosition);
            doc.setFont('helvetica', 'normal');
            doc.text(this.tariffType === 'domestic' ? 'Domestic' : 'Commercial', 60, yPosition);

            // FOOTER
            const pageHeight = doc.internal.pageSize.height;
            doc.setFontSize(8);
            doc.setTextColor(150, 150, 150);
            doc.text('Generated via TANGEDCO Calculator', 20, pageHeight - 10);

            // Save
            const dateStr = new Date().toISOString().split('T')[0];
            const filename = `TANGEDCO-Bill-Report-${dateStr}.pdf`;
            doc.save(filename);
            this.showNotification('PDF saved successfully!', 'success');
            
        } catch (error) {
            console.error('PDF Error:', error);
            this.showNotification('PDF generation failed: ' + error.message, 'error');
        }
    }

    printReport() {
        const printWindow = window.open('', '_blank');
        const monthlyConsumption = this.appliances.reduce((total, app) => 
            total + (this.calculateDailyConsumption(app) * 30), 0
        );
        const bill = this.calculateTangedcoBill(monthlyConsumption);

        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>TANGEDCO Bill Report</title>
                <style>
                    body { font-family: Arial, sans-serif; padding: 20px; }
                    .header { text-align: center; color: #2563eb; margin-bottom: 30px; }
                    .section { margin-bottom: 20px; }
                    .total { font-weight: bold; font-size: 1.2em; color: #f59e0b; }
                    .appliance-list { margin-left: 20px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>🏠 TANGEDCO ELECTRICITY BILL REPORT</h1>
                    <p>Generated on: ${new Date().toLocaleDateString()}</p>
                </div>
                
                <div class="section">
                    <h2>📊 CONSUMPTION SUMMARY</h2>
                    <p>Total Monthly Units: ${monthlyConsumption.toFixed(1)} units</p>
                    <p>Energy Charges: ₹${bill.totalEnergyCharge.toFixed(2)}</p>
                    <p>Fixed Charges: ₹${bill.totalFixedCharge.toFixed(2)}</p>
                    <p>Electricity Tax: ₹${bill.electricityTax.toFixed(2)}</p>
                    <p class="total">TOTAL BILL: ₹${bill.totalBill.toFixed(2)}</p>
                </div>
                
                <div class="section">
                    <h2>🔌 YOUR APPLIANCES</h2>
                    <div class="appliance-list">
                        ${this.appliances.map(app => {
                            const monthly = this.calculateDailyConsumption(app) * 30;
                            return `<p>• ${app.name}: ${monthly.toFixed(1)} units/month</p>`;
                        }).join('')}
                    </div>
                </div>
                
                <div class="section">
                    <p><strong>Tariff Type:</strong> ${this.tariffType}</p>
                    <p><em>Generated via TANGEDCO Calculator</em></p>
                </div>
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
        this.showNotification(this.translations[this.currentLanguage].printSuccess, 'success');
    }

    // TANGEDCO Domestic Tariff Structure
    getDomesticRates() {
        return [
            { range: '0-100', units: 100, energyCharge: 0, fixedCharge: 0 },
            { range: '101-200', units: 100, energyCharge: 2.25, fixedCharge: 20 },
            { range: '201-400', units: 200, energyCharge: 4.50, fixedCharge: 30 },
            { range: '401-500', units: 100, energyCharge: 6.00, fixedCharge: 40 },
            { range: '501-600', units: 100, energyCharge: 8.00, fixedCharge: 50 },
            { range: '601+', units: Infinity, energyCharge: 9.00, fixedCharge: 60 }
        ];
    }

    calculateTangedcoBill(monthlyConsumption) {
        const rates = this.getDomesticRates();
        let remainingUnits = monthlyConsumption;
        let totalEnergyCharge = 0;
        let totalFixedCharge = 0;
        let slabDetails = [];

        for (let i = 0; i < rates.length && remainingUnits > 0; i++) {
            const slab = rates[i];
            const unitsInThisSlab = Math.min(remainingUnits, slab.units);
            
            if (unitsInThisSlab > 0) {
                const slabEnergyCharge = unitsInThisSlab * slab.energyCharge;
                totalEnergyCharge += slabEnergyCharge;
                totalFixedCharge = Math.max(totalFixedCharge, slab.fixedCharge);
                
                slabDetails.push({
                    range: slab.range,
                    units: unitsInThisSlab,
                    energyCharge: slabEnergyCharge,
                    fixedCharge: slab.fixedCharge,
                    rate: slab.energyCharge
                });

                remainingUnits -= unitsInThisSlab;
            }
        }

        const electricityTax = totalEnergyCharge * 0.06;
        const totalBill = totalEnergyCharge + totalFixedCharge + electricityTax;

        return {
            totalEnergyCharge,
            totalFixedCharge,
            electricityTax,
            totalBill,
            slabDetails,
            monthlyConsumption
        };
    }

    fillPreset(preset) {
        this.applianceName.value = preset.name;
        this.powerRating.value = preset.power;
        this.hoursPerDay.value = preset.hours;
        this.quantity.value = 1;
        this.daysPerWeek.value = 7;
        this.powerRating.focus();
    }

    addAppliance() {
        const name = this.applianceName.value.trim();
        const power = parseFloat(this.powerRating.value);
        const qty = parseInt(this.quantity.value) || 1;
        const hours = parseFloat(this.hoursPerDay.value);
        const days = parseInt(this.daysPerWeek.value) || 7;

        if (!name) {
            this.showNotification('Please enter appliance name', 'error');
            this.applianceName.focus();
            return;
        }

        if (!power || power <= 0) {
            this.showNotification('Please enter valid power rating', 'error');
            this.powerRating.focus();
            return;
        }

        if (!hours || hours <= 0 || hours > 24) {
            this.showNotification('Please enter valid hours per day', 'error');
            this.hoursPerDay.focus();
            return;
        }

        const appliance = {
            id: Date.now() + Math.random(),
            name,
            power,
            quantity: qty,
            hoursPerDay: hours,
            daysPerWeek: days,
            addedAt: new Date().toISOString()
        };

        this.appliances.push(appliance);
        this.saveAppliances();
        this.loadAppliances();
        this.updateCalculations();
        this.clearForm();

        this.showNotification(`"${name}" added successfully!`, 'success');
    }

    clearForm() {
        this.applianceName.value = '';
        this.powerRating.value = '';
        this.quantity.value = 1;
        this.hoursPerDay.value = '';
        this.daysPerWeek.value = 7;
        this.applianceName.focus();
    }

    deleteAppliance(id) {
        this.appliances = this.appliances.filter(app => app.id !== id);
        this.saveAppliances();
        this.loadAppliances();
        this.updateCalculations();
        this.showNotification('Appliance removed', 'info');
    }

    clearAllAppliances() {
        if (this.appliances.length === 0) {
            this.showNotification('No appliances to clear', 'info');
            return;
        }
        
        if (confirm('Are you sure you want to remove all appliances?')) {
            this.appliances = [];
            this.saveAppliances();
            this.loadAppliances();
            this.updateCalculations();
            this.showNotification('All appliances cleared', 'info');
        }
    }

    loadAppliances() {
        if (this.appliances.length === 0) {
            this.appliancesList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-plug-circle-exclamation"></i>
                    <h3>${this.translations[this.currentLanguage].noAppliances}</h3>
                    <p>${this.translations[this.currentLanguage].addAppliancesPrompt}</p>
                </div>
            `;
            this.applianceCount.textContent = `0 ${this.translations[this.currentLanguage].items}`;
            return;
        }

        this.appliancesList.innerHTML = this.appliances.map(appliance => {
            const dailyConsumption = this.calculateDailyConsumption(appliance);
            const monthlyConsumption = dailyConsumption * 30;

            return `
                <div class="appliance-item">
                    <div class="appliance-info">
                        <h4>${this.escapeHtml(appliance.name)}</h4>
                        <div class="appliance-details">
                            <span>${appliance.power}W × ${appliance.quantity}</span>
                            <span>${appliance.hoursPerDay}h/day</span>
                            <span>${appliance.daysPerWeek} days/week</span>
                        </div>
                    </div>
                    <div class="appliance-stats">
                        <div class="power-value">${dailyConsumption.toFixed(2)} kWh/day</div>
                        <div class="cost-value">${monthlyConsumption.toFixed(1)} ${this.translations[this.currentLanguage].units}/month</div>
                    </div>
                    <button class="delete-btn" onclick="calculator.deleteAppliance(${appliance.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        }).join('');

        this.applianceCount.textContent = `${this.appliances.length} ${this.translations[this.currentLanguage].items}`;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    calculateDailyConsumption(appliance) {
        const dailyUsageHours = appliance.hoursPerDay * (appliance.daysPerWeek / 7);
        return (appliance.power * appliance.quantity * dailyUsageHours) / 1000;
    }

    updateCalculations() {
        let totalMonthlyConsumption = 0;

        this.appliances.forEach(appliance => {
            const dailyConsumption = this.calculateDailyConsumption(appliance);
            totalMonthlyConsumption += dailyConsumption * 30;
        });

        const bill = this.calculateTangedcoBill(totalMonthlyConsumption);

        this.totalConsumption.textContent = `${totalMonthlyConsumption.toFixed(1)} ${this.translations[this.currentLanguage].units}`;
        this.totalCost.textContent = `₹${bill.totalEnergyCharge.toFixed(2)}`;
        this.monthlyCost.textContent = `₹${bill.totalBill.toFixed(2)}`;

        this.updateBillBreakdown(bill);
        this.updateCharts(bill);
    }

    updateBillBreakdown(bill) {
        if (bill.monthlyConsumption === 0) {
            this.billBreakdown.innerHTML = `
                <div class="empty-breakdown">
                    <i class="fas fa-calculator"></i>
                    <p>${this.translations[this.currentLanguage].addAppliancesForBill}</p>
                </div>
            `;
            return;
        }

        let breakdownHTML = `
            <div class="breakdown-header">
                <h4>TANGEDCO ${this.tariffType === 'domestic' ? 'Domestic' : 'Commercial'} Bill</h4>
                <div class="total-units">${bill.monthlyConsumption.toFixed(1)} ${this.translations[this.currentLanguage].units}</div>
            </div>
        `;

        bill.slabDetails.forEach(slab => {
            if (slab.units > 0) {
                const rateDisplay = slab.rate === 0 ? this.translations[this.currentLanguage].free : `₹${slab.rate}/${this.translations[this.currentLanguage].unit}`;
                breakdownHTML += `
                    <div class="breakdown-item">
                        <span>${slab.range} ${this.translations[this.currentLanguage].units} (${rateDisplay})</span>
                        <span>₹${slab.energyCharge.toFixed(2)}</span>
                    </div>
                `;
            }
        });

        breakdownHTML += `
            <div class="breakdown-item">
                <span>Fixed Charges</span>
                <span>₹${bill.totalFixedCharge.toFixed(2)}</span>
            </div>
            <div class="breakdown-item">
                <span>Electricity Tax (6%)</span>
                <span>₹${bill.electricityTax.toFixed(2)}</span>
            </div>
            <div class="breakdown-total">
                <span>${this.translations[this.currentLanguage].totalBill}</span>
                <span>₹${bill.totalBill.toFixed(2)}</span>
            </div>
        `;

        this.billBreakdown.innerHTML = breakdownHTML;
    }

    initializeCharts() {
        const consumptionCtx = document.getElementById('consumptionChart');
        const costCtx = document.getElementById('costBreakdownChart');
        
        if (!consumptionCtx || !costCtx) return;

        this.consumptionChart = new Chart(consumptionCtx.getContext('2d'), {
            type: 'doughnut',
            data: { 
                labels: [this.translations[this.currentLanguage].noAppliances], 
                datasets: [{ 
                    data: [1], 
                    backgroundColor: ['#64748b'],
                    borderWidth: 2,
                    borderColor: '#1e293b'
                }] 
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { 
                        position: 'bottom', 
                        labels: { 
                            color: '#cbd5e1', 
                            font: { family: 'Exo 2' } 
                        } 
                    }
                }
            }
        });

        this.costChart = new Chart(costCtx.getContext('2d'), {
            type: 'pie',
            data: { 
                labels: [this.translations[this.currentLanguage].noAppliances], 
                datasets: [{ 
                    data: [1], 
                    backgroundColor: ['#64748b'],
                    borderWidth: 2,
                    borderColor: '#1e293b'
                }] 
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { 
                        position: 'bottom', 
                        labels: { 
                            color: '#cbd5e1', 
                            font: { family: 'Exo 2' } 
                        } 
                    }
                }
            }
        });
    }

    updateCharts(bill) {
        if (!this.consumptionChart || !this.costChart) return;

        if (this.appliances.length === 0) {
            this.consumptionChart.data.labels = [this.translations[this.currentLanguage].noAppliances];
            this.consumptionChart.data.datasets[0].data = [1];
            this.consumptionChart.data.datasets[0].backgroundColor = ['#64748b'];
            
            this.costChart.data.labels = [this.translations[this.currentLanguage].noAppliances];
            this.costChart.data.datasets[0].data = [1];
            this.costChart.data.datasets[0].backgroundColor = ['#64748b'];
        } else {
            const consumptionData = this.appliances.map(app => this.calculateDailyConsumption(app) * 30);
            const labels = this.appliances.map(app => app.name);

            const colors = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#84cc16'];

            this.consumptionChart.data.labels = labels;
            this.consumptionChart.data.datasets[0].data = consumptionData;
            this.consumptionChart.data.datasets[0].backgroundColor = colors;
            
            if (bill.totalBill > 0) {
                const costLabels = ['Energy Charges', 'Fixed Charges', 'Electricity Tax'];
                const costData = [bill.totalEnergyCharge, bill.totalFixedCharge, bill.electricityTax];
                const costColors = ['#2563eb', '#10b981', '#f59e0b'];

                this.costChart.data.labels = costLabels;
                this.costChart.data.datasets[0].data = costData;
                this.costChart.data.datasets[0].backgroundColor = costColors;
            }
        }

        this.consumptionChart.update();
        this.costChart.update();
    }

    saveAppliances() {
        localStorage.setItem('tangedcoAppliances', JSON.stringify(this.appliances));
    }

    showNotification(message, type = 'info') {
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) existingNotification.remove();

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${this.getNotificationIcon(type)}"></i>
                <span>${message}</span>
            </div>
            <button class="notification-close" onclick="this.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        `;

        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: var(--card-bg);
                    border: 1px solid var(--border);
                    border-radius: 10px;
                    padding: 1rem 1.5rem;
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    z-index: 10000;
                    max-width: 400px;
                    animation: slideIn 0.3s ease;
                    border-left: 4px solid;
                    color: var(--light);
                    backdrop-filter: blur(10px);
                }
                .notification-success { border-color: #10b981; }
                .notification-error { border-color: #ef4444; }
                .notification-info { border-color: #2563eb; }
                .notification-content { display: flex; align-items: center; gap: 0.75rem; }
                .notification-close { background: none; border: none; color: var(--gray-light); cursor: pointer; padding: 0.25rem; border-radius: 4px; }
                .notification-close:hover { background: rgba(255, 255, 255, 0.1); }
                @keyframes slideIn {
                    from { transform: translateX(400px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
            `;
            document.head.appendChild(styles);
        }

        document.body.appendChild(notification);
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 5000);
    }

    getNotificationIcon(type) {
        const icons = { 
            success: 'check-circle', 
            error: 'exclamation-circle', 
            info: 'info-circle' 
        };
        return icons[type] || 'info-circle';
    }
}

// Initialize calculator when page loads
document.addEventListener('DOMContentLoaded', function() {
    window.calculator = new TangedcoCalculator();
});