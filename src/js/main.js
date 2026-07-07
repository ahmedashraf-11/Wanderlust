class AppConfig {
    static TM_KEY = "VwECw2OiAzxVzIqnwmKJUG41FbeXJk1y";
    static UNSPLASH_KEY = "ettHKfVK4KzXl2OoacHCMmHCl3042ioKkCgZ8OsIYIo";
    static API_DATE = "https://date.nager.at/api/v3";
    static API_WEATHER = "https://api.open-meteo.com/v1";
    static API_CURRENCY = "https://v6.exchangerate-api.com/v6/805842951e5953ad31497176/latest";
    static API_COUNTRY = "https://restcountries.com/v3.1";
    static API_SUN = "https://api.sunrise-sunset.org/json";
    static API_UNSPLASH = "https://api.unsplash.com";

    static FALLBACK_IMAGES = {
        music: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400&h=250&fit=crop",
        sports: "https://images.unsplash.com/photo-1461896836934-aba008cd3e95?w=400&h=250&fit=crop",
        arts: "https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?w=400&h=250&fit=crop",
        default: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&h=250&fit=crop"
    };

    static FEATURED_PLACES = [
        { name: "Paris", country: "France", query: "paris eiffel tower", code: "FR" },
        { name: "Tokyo", country: "Japan", query: "tokyo japan city", code: "JP" },
        { name: "New York", country: "USA", query: "new york skyline", code: "US" },
        { name: "Rome", country: "Italy", query: "rome colosseum italy", code: "IT" }
    ];

    static CITY_MAP = {
        US: [{name: "New York", lat: 40.7128, lon: -74.006}, {name: "Los Angeles", lat: 34.0522, lon: -118.2437}, {name: "Chicago", lat: 41.8781, lon: -87.6298}, {name: "Miami", lat: 25.7617, lon: -80.1918}, {name: "San Francisco", lat: 37.7749, lon: -122.4194}],
        GB: [{name: "London", lat: 51.5074, lon: -0.1278}, {name: "Manchester", lat: 53.4808, lon: -2.2426}, {name: "Edinburgh", lat: 55.9533, lon: -3.1883}, {name: "Birmingham", lat: 52.4862, lon: -1.8904}, {name: "Liverpool", lat: 53.4084, lon: -2.9916}],
        DE: [{name: "Berlin", lat: 52.52, lon: 13.405}, {name: "Munich", lat: 48.1351, lon: 11.582}, {name: "Frankfurt", lat: 50.1109, lon: 8.6821}, {name: "Hamburg", lat: 53.5511, lon: 9.9937}, {name: "Cologne", lat: 50.9375, lon: 6.9603}],
        FR: [{name: "Paris", lat: 48.8566, lon: 2.3522}, {name: "Lyon", lat: 45.764, lon: 4.8357}, {name: "Marseille", lat: 43.2965, lon: 5.3698}, {name: "Nice", lat: 43.7102, lon: 7.262}, {name: "Bordeaux", lat: 44.8378, lon: -0.5792}],
        IT: [{name: "Rome", lat: 41.9028, lon: 12.4964}, {name: "Milan", lat: 45.4642, lon: 9.19}, {name: "Florence", lat: 43.7696, lon: 11.2558}, {name: "Venice", lat: 45.4408, lon: 12.3155}, {name: "Naples", lat: 40.8518, lon: 14.2681}],
        ES: [{name: "Madrid", lat: 40.4168, lon: -3.7038}, {name: "Barcelona", lat: 41.3851, lon: 2.1734}, {name: "Seville", lat: 37.3891, lon: -5.9845}, {name: "Valencia", lat: 39.4699, lon: -0.3763}, {name: "Bilbao", lat: 43.263, lon: -2.935}],
        NL: [{name: "Amsterdam", lat: 52.3676, lon: 4.9041}, {name: "Rotterdam", lat: 51.9244, lon: 4.4777}, {name: "The Hague", lat: 52.0705, lon: 4.3007}, {name: "Utrecht", lat: 52.0907, lon: 5.1214}],
        PT: [{name: "Lisbon", lat: 38.7223, lon: -9.1393}, {name: "Porto", lat: 41.1579, lon: -8.6291}, {name: "Faro", lat: 37.0194, lon: -7.9322}],
        AT: [{name: "Vienna", lat: 48.2082, lon: 16.3738}, {name: "Salzburg", lat: 47.8095, lon: 13.055}, {name: "Innsbruck", lat: 47.2692, lon: 11.4041}],
        CH: [{name: "Zurich", lat: 47.3769, lon: 8.5417}, {name: "Geneva", lat: 46.2044, lon: 6.1432}, {name: "Bern", lat: 46.948, lon: 7.4474}],
        BE: [{name: "Brussels", lat: 50.8503, lon: 4.3517}, {name: "Antwerp", lat: 51.2194, lon: 4.4025}, {name: "Bruges", lat: 51.2093, lon: 3.2247}],
        SE: [{name: "Stockholm", lat: 59.3293, lon: 18.0686}, {name: "Gothenburg", lat: 57.7089, lon: 11.9746}, {name: "Malmo", lat: 55.6059, lon: 13.0007}],
        NO: [{name: "Oslo", lat: 59.9139, lon: 10.7522}, {name: "Bergen", lat: 60.3913, lon: 5.3221}],
        DK: [{name: "Copenhagen", lat: 55.6761, lon: 12.5683}, {name: "Aarhus", lat: 56.1629, lon: 10.2039}],
        PL: [{name: "Warsaw", lat: 52.2297, lon: 21.0122}, {name: "Krakow", lat: 50.0647, lon: 19.945}, {name: "Gdansk", lat: 54.352, lon: 18.6466}],
        CZ: [{name: "Prague", lat: 50.0755, lon: 14.4378}, {name: "Brno", lat: 49.1951, lon: 16.6068}],
        GR: [{name: "Athens", lat: 37.9838, lon: 23.7275}, {name: "Thessaloniki", lat: 40.6401, lon: 22.9444}],
        JP: [{name: "Tokyo", lat: 35.6762, lon: 139.6503}, {name: "Osaka", lat: 34.6937, lon: 135.5023}, {name: "Kyoto", lat: 35.0116, lon: 135.7681}],
        AU: [{name: "Sydney", lat: -33.8688, lon: 151.2093}, {name: "Melbourne", lat: -37.8136, lon: 144.9631}, {name: "Brisbane", lat: -27.4698, lon: 153.0251}],
        CA: [{name: "Toronto", lat: 43.6532, lon: -79.3832}, {name: "Vancouver", lat: 49.2827, lon: -123.1207}, {name: "Montreal", lat: 45.5017, lon: -73.5673}],
        BR: [{name: "São Paulo", lat: -23.5505, lon: -46.6333}, {name: "Rio de Janeiro", lat: -22.9068, lon: -43.1729}],
        MX: [{name: "Mexico City", lat: 19.4326, lon: -99.1332}, {name: "Cancun", lat: 21.1619, lon: -86.8515}],
        EG: [{name: "Cairo", lat: 30.0444, lon: 31.2357}, {name: "Alexandria", lat: 31.2001, lon: 29.9187}],
        IE: [{name: "Dublin", lat: 53.3498, lon: -6.2603}, {name: "Cork", lat: 51.8985, lon: -8.4756}],
        FI: [{name: "Helsinki", lat: 60.1699, lon: 24.9384}]
    };

    static CURRENCY_NAMES = {
        USD: "US Dollar", EUR: "Euro", GBP: "British Pound", JPY: "Japanese Yen", AUD: "Australian Dollar",
        CAD: "Canadian Dollar", CHF: "Swiss Franc", CNY: "Chinese Yuan", INR: "Indian Rupee", EGP: "Egyptian Pound",
        AED: "UAE Dirham", SAR: "Saudi Riyal", KWD: "Kuwaiti Dinar", BHD: "Bahraini Dinar", OMR: "Omani Rial",
        QAR: "Qatari Riyal", JOD: "Jordanian Dinar", LBP: "Lebanese Pound", MAD: "Moroccan Dirham", TND: "Tunisian Dinar",
        DZD: "Algerian Dinar", LYD: "Libyan Dinar", SDG: "Sudanese Pound", IQD: "Iraqi Dinar", SYP: "Syrian Pound",
        YER: "Yemeni Rial", TRY: "Turkish Lira", ZAR: "South African Rand", NGN: "Nigerian Naira", KES: "Kenyan Shilling",
        GHS: "Ghanaian Cedi", BRL: "Brazilian Real", MXN: "Mexican Peso", ARS: "Argentine Peso", CLP: "Chilean Peso",
        COP: "Colombian Peso", PEN: "Peruvian Sol", NZD: "New Zealand Dollar", SGD: "Singapore Dollar", HKD: "Hong Kong Dollar",
        TWD: "Taiwan Dollar", KRW: "South Korean Won", THB: "Thai Baht", MYR: "Malaysian Ringgit", IDR: "Indonesian Rupiah",
        PHP: "Philippine Peso", VND: "Vietnamese Dong", PKR: "Pakistani Rupee", BDT: "Bangladeshi Taka", LKR: "Sri Lankan Rupee",
        NPR: "Nepalese Rupee", RUB: "Russian Ruble", UAH: "Ukrainian Hryvnia", PLN: "Polish Zloty", CZK: "Czech Koruna",
        HUF: "Hungarian Forint", RON: "Romanian Leu", BGN: "Bulgarian Lev", HRK: "Croatian Kuna", RSD: "Serbian Dinar",
        SEK: "Swedish Krona", NOK: "Norwegian Krone", DKK: "Danish Krone", ISK: "Icelandic Krona"
    };

    static VIEW_TITLES = {
        dashboard: { title: "Dashboard", subtitle: "Welcome back! Ready to plan your next adventure?" },
        holidays: { title: "Holidays", subtitle: "Explore public holidays around the world" },
        events: { title: "Events", subtitle: "Find concerts, sports, and entertainment" },
        weather: { title: "Weather", subtitle: "Check forecasts for any destination" },
        "long-weekends": { title: "Long Weekends", subtitle: "Find the perfect mini-trip opportunities" },
        "my-plans": { title: "My Plans", subtitle: "Your saved holidays and events" },
        currency: { title: "Currency", subtitle: "Convert currencies with live exchange rates" },
        "sun-times": { title: "Sun Times", subtitle: "Check sunrise and sunset times worldwide" }
    };
}

class UtilityService {
    static getFlagUrl(code) {
        return `https://flagcdn.com/w40/${code.toLowerCase()}.png`;
    }

    static formatDate(dateString) {
        return new Date(dateString).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    }

    static getISODateString(date) {
        return date.toISOString().split("T")[0];
    }

    static getWeekdayName(dateString) {
        return new Date(dateString).toLocaleDateString("en-US", { weekday: "long" });
    }

    static convertWindDir(degrees) {
        const points = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
        return points[Math.round(degrees / 22.5) % 16];
    }

    static calculateSunProgress(sunriseStr, sunsetStr) {
        if (!sunriseStr || !sunsetStr) return 50;
        const now = new Date();
        const rise = new Date(sunriseStr);
        const set = new Date(sunsetStr);
        if (now < rise) return 0;
        if (now > set) return 100;
        return Math.round(((now - rise) / (set - rise)) * 100);
    }

    static formatTime12(timeInput) {
        return new Date(timeInput).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
    }

    static formatHourAMPM(hour) {
        return hour === 0 ? "12 AM" : hour === 12 ? "12 PM" : hour > 12 ? `${hour - 12} PM` : `${hour} AM`;
    }

    static extractUVCategory(index) {
        if (index <= 2) return { text: "Low", class: "low" };
        if (index <= 5) return { text: "Moderate", class: "moderate" };
        if (index <= 7) return { text: "High", class: "high" };
        if (index <= 10) return { text: "Very High", class: "very-high" };
        return { text: "Extreme", class: "extreme" };
    }

    static mapWeatherCode(code) {
        const mapping = {
            0: { icon: "fa-sun", color: "text-yellow-400", desc: "Clear sky" },
            1: { icon: "fa-sun", color: "text-yellow-400", desc: "Mainly clear" },
            2: { icon: "fa-cloud-sun", color: "text-gray-400", desc: "Partly cloudy" },
            3: { icon: "fa-cloud", color: "text-gray-500", desc: "Overcast" },
            45: { icon: "fa-smog", color: "text-gray-400", desc: "Foggy" },
            48: { icon: "fa-smog", color: "text-gray-400", desc: "Rime fog" },
            51: { icon: "fa-cloud-rain", color: "text-blue-300", desc: "Light drizzle" },
            53: { icon: "fa-cloud-rain", color: "text-blue-400", desc: "Drizzle" },
            55: { icon: "fa-cloud-rain", color: "text-blue-500", desc: "Dense drizzle" },
            61: { icon: "fa-cloud-showers-heavy", color: "text-blue-400", desc: "Slight rain" },
            63: { icon: "fa-cloud-showers-heavy", color: "text-blue-500", desc: "Rain" },
            65: { icon: "fa-cloud-showers-heavy", color: "text-blue-600", desc: "Heavy rain" },
            71: { icon: "fa-snowflake", color: "text-blue-200", desc: "Slight snow" },
            73: { icon: "fa-snowflake", color: "text-blue-300", desc: "Snow" },
            75: { icon: "fa-snowflake", color: "text-blue-400", desc: "Heavy snow" },
            80: { icon: "fa-cloud-rain", color: "text-blue-400", desc: "Rain showers" },
            81: { icon: "fa-cloud-showers-heavy", color: "text-blue-500", desc: "Moderate showers" },
            82: { icon: "fa-cloud-showers-heavy", color: "text-blue-600", desc: "Violent showers" },
            95: { icon: "fa-bolt", color: "text-yellow-500", desc: "Thunderstorm" },
            96: { icon: "fa-cloud-bolt", color: "text-yellow-600", desc: "Thunderstorm + hail" },
            99: { icon: "fa-cloud-bolt", color: "text-yellow-600", desc: "Heavy thunderstorm" }
        };
        return mapping[code] || { icon: "fa-cloud", color: "text-gray-400", desc: "Unknown" };
    }
}

class HttpProvider {
    static async fetchJson(url) {
        const res = await fetch(url);
        if (!res.ok) throw new Error("HTTP Fetch Error");
        return res.json();
    }
}

class LocalStorageController {
    static getKey() { return "wanderlust_plans"; }
    
    static fetchPlans() {
        return JSON.parse(localStorage.getItem(this.getKey()) || "[]");
    }

    static persistPlans(plans) {
        localStorage.setItem(this.getKey(), JSON.stringify(plans));
    }

    static downloadPlans(plans) {
        const blob = new Blob([JSON.stringify(plans, null, 2)], { type: "application/json" });
        const urlObj = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = urlObj;
        a.download = "wanderlust-plans.json";
        a.click();
        URL.revokeObjectURL(urlObj);
    }
}

class NotificationUI {
    static trigger(msg, severity = "info") {
        const wrapper = document.getElementById("toast-container");
        if (!wrapper) return;
        const icns = { success: "fa-check-circle", error: "fa-exclamation-circle", info: "fa-info-circle" };
        const el = document.createElement("div");
        el.className = `toast ${severity}`;
        el.innerHTML = `
            <i class="fa-solid ${icns[severity] || icns.info}"></i>
            <span>${msg}</span>
            <button class="toast-close" onclick="this.parentElement.remove()">
                <i class="fa-solid fa-xmark"></i>
            </button>
        `;
        wrapper.appendChild(el);
        setTimeout(() => {
            el.style.animation = "slideIn 0.3s ease reverse";
            setTimeout(() => el.remove(), 300);
        }, 4000);
    }

    static beginLoader(txt = "Loading...") {
        const ol = document.getElementById("loading-overlay");
        const tl = document.getElementById("loading-text");
        if (tl) tl.textContent = txt;
        if (ol) ol.classList.remove("hidden");
    }

    static endLoader() {
        const ol = document.getElementById("loading-overlay");
        if (ol) ol.classList.add("hidden");
    }
}

class Router {
    constructor(appContext) {
        this.ctx = appContext;
        window.addEventListener("hashchange", () => this.syncRoute());
        document.querySelectorAll(".nav-item").forEach(node => {
            node.addEventListener("click", ev => {
                ev.preventDefault();
                const routeId = node.dataset.view;
                if (routeId) window.location.hash = routeId;
            });
        });
    }

    syncRoute() {
        const targetView = window.location.hash.replace("#", "") || "dashboard";
        
        document.querySelectorAll(".nav-item").forEach(el => {
            el.classList.toggle("active", el.dataset.view === targetView);
        });
        
        document.querySelectorAll(".view").forEach(el => {
            el.classList.remove("active");
        });
        
        const activeContainer = document.getElementById(`${targetView}-view`);
        if (activeContainer) activeContainer.classList.add("active");
        
        this.updateHeader(targetView);
        this.ctx.closeMobileMenu();
        
        if (this.ctx.appState.countryCode) {
            this.ctx.refreshViewData(targetView);
        }
        
        if (targetView === "my-plans") {
            this.ctx.plansManager.updateCounters();
            this.ctx.plansManager.renderAll();
        }
    }

    updateHeader(route) {
        const meta = AppConfig.VIEW_TITLES[route];
        const tNode = document.getElementById("page-title");
        const sNode = document.getElementById("page-subtitle");
        if (meta && tNode && sNode) {
            tNode.textContent = meta.title;
            sNode.textContent = meta.subtitle;
        }
    }

    forceRoute(route) {
        window.location.hash = route;
    }
}

class DropdownSystem {
    constructor(appContext) {
        this.ctx = appContext;
        this.countryRegistries = {};
        this.standardRegistries = {};
        this.currencyRegistries = {};
        document.addEventListener("click", () => {
            Object.keys(this.countryRegistries).forEach(k => this.closeCountryDropdown(k));
            Object.keys(this.standardRegistries).forEach(k => this.closeStandardDropdown(k));
            Object.keys(this.currencyRegistries).forEach(k => this.closeCurrencyDropdown(k));
        });
    }

    buildCountryDropdown(selectNode, conf) {
        selectNode.style.display = "none";
        const wrapper = document.createElement("div");
        wrapper.className = "custom-select-wrapper";
        wrapper.id = `${conf.id}-custom`;
        
        const trig = document.createElement("div");
        trig.className = "custom-select-trigger";
        trig.innerHTML = `
            <span class="flag"></span>
            <span class="selected-text placeholder">${conf.placeholder}</span>
            <i class="fa-solid fa-chevron-down arrow"></i>
        `;
        
        const drop = document.createElement("div");
        drop.className = "custom-select-dropdown";
        drop.innerHTML = `
            <div class="custom-select-search">
                <i class="fa-solid fa-search"></i>
                <input type="text" placeholder="Search countries..." autocomplete="off">
            </div>
            <div class="custom-select-options"></div>
        `;
        
        wrapper.appendChild(trig);
        wrapper.appendChild(drop);
        selectNode.parentNode.insertBefore(wrapper, selectNode.nextSibling);
        
        selectNode.innerHTML = '<option value="">Select Country</option>' + 
            this.ctx.globalCountries.map(x => `<option value="${x.countryCode}">${x.name}</option>`).join("");
            
        const optsContainer = drop.querySelector(".custom-select-options");
        this.populateCountryList(optsContainer, this.ctx.globalCountries);
        
        this.countryRegistries[conf.id] = { wrapper, trigger: trig, dropdown: drop, originalSelect: selectNode, config: conf, selectedValue: "" };
        this.bindCountryEvents(conf.id);
    }

    populateCountryList(container, dataset, filterTerm = "") {
        const matched = filterTerm ? dataset.filter(x => x.name.toLowerCase().includes(filterTerm.toLowerCase()) || x.countryCode.toLowerCase().includes(filterTerm.toLowerCase())) : dataset;
        if (matched.length === 0) {
            container.innerHTML = '<div class="custom-select-option no-results">No countries found</div>';
            return;
        }
        container.innerHTML = matched.map(o => `
            <div class="custom-select-option" data-value="${o.countryCode}" data-name="${o.name}">
                <img src="${UtilityService.getFlagUrl(o.countryCode)}" alt="${o.countryCode}" class="flag-img" onerror="this.style.display='none'">
                <span class="country-name">${o.name}</span>
                <span class="country-code">${o.countryCode}</span>
            </div>
        `).join("");
    }

    bindCountryEvents(cid) {
        const reg = this.countryRegistries[cid];
        if (!reg) return;
        reg.trigger.addEventListener("click", ev => {
            ev.stopPropagation();
            Object.keys(this.countryRegistries).forEach(k => { if (k !== cid) this.closeCountryDropdown(k); });
            Object.keys(this.standardRegistries).forEach(k => this.closeStandardDropdown(k));
            if (reg.dropdown.classList.contains("open")) this.closeCountryDropdown(cid);
            else this.openCountryDropdown(cid);
        });
        reg.dropdown.querySelector("input").addEventListener("input", ev => {
            this.populateCountryList(reg.dropdown.querySelector(".custom-select-options"), this.ctx.globalCountries, ev.target.value);
            this.bindCountryItems(cid);
        });
        reg.dropdown.addEventListener("click", ev => ev.stopPropagation());
        this.bindCountryItems(cid);
    }

    bindCountryItems(cid) {
        const reg = this.countryRegistries[cid];
        if (!reg) return;
        reg.dropdown.querySelectorAll(".custom-select-option:not(.no-results)").forEach(node => {
            node.addEventListener("click", () => {
                this.selectCountryValue(cid, node.dataset.value, node.dataset.name);
            });
        });
    }

    openCountryDropdown(cid) {
        const reg = this.countryRegistries[cid];
        reg.trigger.classList.add("open");
        reg.dropdown.classList.add("open");
        setTimeout(() => reg.dropdown.querySelector("input").focus(), 100);
    }

    closeCountryDropdown(cid) {
        const reg = this.countryRegistries[cid];
        reg.trigger.classList.remove("open");
        reg.dropdown.classList.remove("open");
        reg.dropdown.querySelector("input").value = "";
        this.populateCountryList(reg.dropdown.querySelector(".custom-select-options"), this.ctx.globalCountries);
        this.bindCountryItems(cid);
    }

    selectCountryValue(cid, valCode, valName) {
        const reg = this.countryRegistries[cid];
        const flg = reg.trigger.querySelector(".flag");
        const txt = reg.trigger.querySelector(".selected-text");
        
        flg.innerHTML = `<img src="${UtilityService.getFlagUrl(valCode)}" alt="${valCode}" class="flag-img" onerror="this.style.display='none'">`;
        txt.textContent = valName;
        txt.classList.remove("placeholder");
        reg.originalSelect.value = valCode;
        
        reg.dropdown.querySelectorAll(".custom-select-option").forEach(n => {
            n.classList.toggle("selected", n.dataset.value === valCode);
        });
        reg.selectedValue = valCode;
        this.closeCountryDropdown(cid);
        if (reg.config.cityId) this.ctx.populateCityDropdown(valCode, reg.config.cityId);
    }

    buildStandardDropdown(selectNode, conf) {
        selectNode.style.display = "none";
        const wrapper = document.createElement("div");
        wrapper.className = "simple-select-wrapper";
        wrapper.id = `${conf.id}-simple`;
        
        const trig = document.createElement("div");
        trig.className = "simple-select-trigger";
        
        const hasOptions = selectNode.options.length > 1 || (selectNode.options.length === 1 && selectNode.options[0].value);
        let activeTxt = conf.placeholder;
        let isPlaceholder = true;
        
        if (conf.defaultValue && hasOptions) {
            const found = Array.from(selectNode.options).find(o => o.value === conf.defaultValue);
            if (found) {
                activeTxt = found.textContent;
                isPlaceholder = false;
                selectNode.value = conf.defaultValue;
            }
        }
        
        trig.innerHTML = `
            <span class="select-icon"><i class="fa-solid ${conf.icon || "fa-list"}"></i></span>
            <span class="selected-text ${isPlaceholder ? "placeholder" : ""}">${activeTxt}</span>
            <i class="fa-solid fa-chevron-down arrow"></i>
        `;
        
        const drop = document.createElement("div");
        drop.className = "simple-select-dropdown";
        
        wrapper.appendChild(trig);
        wrapper.appendChild(drop);
        selectNode.parentNode.insertBefore(wrapper, selectNode.nextSibling);
        
        this.renderStandardItems(drop, selectNode, conf);
        this.standardRegistries[conf.id] = { wrapper, trigger: trig, dropdown: drop, originalSelect: selectNode, config: conf, selectedValue: conf.defaultValue || "" };
        this.bindStandardEvents(conf.id);
    }

    renderStandardItems(container, sNode, conf) {
        const arr = Array.from(sNode.options);
        if (arr.length === 0 || (arr.length === 1 && !arr[0].value)) {
            container.innerHTML = `<div class="simple-select-option no-results">${conf.emptyText || "No options available"}</div>`;
            return;
        }
        container.innerHTML = arr.map(o => `
            <div class="simple-select-option ${o.selected && o.value ? "selected" : ""}" 
                 data-value="${o.value}" 
                 data-lat="${o.dataset?.lat || ""}" 
                 data-lon="${o.dataset?.lon || ""}">
                ${o.textContent}
            </div>
        `).join("");
    }

    bindStandardEvents(cid) {
        const reg = this.standardRegistries[cid];
        if (!reg) return;
        reg.trigger.addEventListener("click", ev => {
            ev.stopPropagation();
            if (reg.trigger.classList.contains("disabled")) return;
            Object.keys(this.standardRegistries).forEach(k => { if (k !== cid) this.closeStandardDropdown(k); });
            Object.keys(this.countryRegistries).forEach(k => this.closeCountryDropdown(k));
            if (reg.dropdown.classList.contains("open")) this.closeStandardDropdown(cid);
            else this.openStandardDropdown(cid);
        });
        reg.dropdown.addEventListener("click", ev => ev.stopPropagation());
        this.bindStandardItems(cid);
    }

    bindStandardItems(cid) {
        const reg = this.standardRegistries[cid];
        reg.dropdown.querySelectorAll(".simple-select-option:not(.no-results):not(.loading)").forEach(node => {
            node.addEventListener("click", () => {
                this.applyStandardSelection(cid, node.dataset.value, node.textContent.trim(), node.dataset.lat, node.dataset.lon);
            });
        });
    }

    openStandardDropdown(cid) {
        const reg = this.standardRegistries[cid];
        reg.trigger.classList.add("open");
        reg.dropdown.classList.add("open");
    }

    closeStandardDropdown(cid) {
        const reg = this.standardRegistries[cid];
        reg.trigger.classList.remove("open");
        reg.dropdown.classList.remove("open");
    }

    applyStandardSelection(cid, val, txt, lat, lon) {
        const reg = this.standardRegistries[cid];
        const txtNode = reg.trigger.querySelector(".selected-text");
        txtNode.textContent = txt;
        txtNode.classList.toggle("placeholder", !val);
        reg.originalSelect.value = val;
        
        if (lat && lon) {
            const tgt = reg.originalSelect.querySelector(`option[value="${val}"]`);
            if (tgt) { tgt.dataset.lat = lat; tgt.dataset.lon = lon; }
        }
        
        reg.dropdown.querySelectorAll(".simple-select-option").forEach(n => {
            n.classList.toggle("selected", n.dataset.value === val);
        });
        reg.selectedValue = val;
        this.closeStandardDropdown(cid);
        reg.originalSelect.dispatchEvent(new Event("change"));
        
        if (cid === "global-year") {
            this.ctx.appState.year = parseInt(val);
        }
    }

    updateStandardData(cid, dataArr, flags = {}) {
        const reg = this.standardRegistries[cid];
        if (!reg) return;
        const txtNode = reg.trigger.querySelector(".selected-text");
        
        if (flags.loading) {
            reg.dropdown.innerHTML = '<div class="simple-select-option loading"><i class="fa-solid fa-spinner fa-spin"></i> Loading...</div>';
            txtNode.textContent = "Loading...";
            txtNode.classList.add("placeholder");
            reg.trigger.classList.add("disabled");
            return;
        }
        
        reg.trigger.classList.remove("disabled");
        reg.originalSelect.innerHTML = dataArr.map(x => `<option value="${x.value}" data-lat="${x.lat || ""}" data-lon="${x.lon || ""}">${x.text}</option>`).join("");
        
        if (dataArr.length === 0) {
            reg.dropdown.innerHTML = `<div class="simple-select-option no-results">${flags.emptyText || reg.config.emptyText || "No options available"}</div>`;
            txtNode.textContent = flags.emptyText || reg.config.placeholder;
            txtNode.classList.add("placeholder");
        } else {
            reg.dropdown.innerHTML = dataArr.map((x, idx) => `
                <div class="simple-select-option ${flags.autoSelect && idx === 0 ? "selected" : ""}" 
                     data-value="${x.value}" 
                     data-lat="${x.lat || ""}" 
                     data-lon="${x.lon || ""}">
                    ${x.text}
                </div>
            `).join("");
            
            if (flags.autoSelect && dataArr.length > 0) {
                const first = dataArr[0];
                txtNode.textContent = first.text;
                txtNode.classList.remove("placeholder");
                reg.originalSelect.value = first.value;
                reg.selectedValue = first.value;
                reg.originalSelect.dispatchEvent(new Event("change"));
            } else if (!flags.keepSelection) {
                txtNode.textContent = reg.config.placeholder;
                txtNode.classList.add("placeholder");
                reg.selectedValue = "";
            }
        }
        this.bindStandardItems(cid);
    }

    buildCurrencyDropdown(selectNode, confId) {
        const wrapper = document.createElement("div");
        wrapper.className = "currency-custom-select";
        wrapper.id = `${confId}-custom`;
        
        const initialDef = this.ctx.currencyList.find(c => c.code === selectNode.value) || this.ctx.currencyList[0];
        
        const trig = document.createElement("div");
        trig.className = "currency-custom-trigger";
        trig.innerHTML = `
            <span class="currency-code">${initialDef.code}</span>
            <span class="currency-name">${initialDef.name}</span>
            <i class="fa-solid fa-chevron-down arrow"></i>
        `;
        
        const drop = document.createElement("div");
        drop.className = "currency-custom-dropdown";
        drop.innerHTML = `
            <div class="currency-custom-search">
                <i class="fa-solid fa-search"></i>
                <input type="text" placeholder="Search currency..." autocomplete="off">
            </div>
            <div class="currency-custom-options"></div>
        `;
        
        wrapper.appendChild(trig);
        wrapper.appendChild(drop);
        selectNode.parentNode.appendChild(wrapper);
        
        this.populateCurrencyList(drop.querySelector(".currency-custom-options"), this.ctx.currencyList, selectNode.value);
        this.currencyRegistries[confId] = { wrapper, trigger: trig, dropdown: drop, originalSelect: selectNode };
        this.bindCurrencyEvents(confId);
    }

    populateCurrencyList(container, dataset, activeCode, filterTerm = "") {
        const matched = filterTerm ? dataset.filter(x => x.code.toLowerCase().includes(filterTerm.toLowerCase()) || x.name.toLowerCase().includes(filterTerm.toLowerCase())) : dataset;
        if (matched.length === 0) {
            container.innerHTML = '<div class="currency-custom-option no-results">No currencies found</div>';
            return;
        }
        container.innerHTML = matched.map(x => `
            <div class="currency-custom-option ${x.code === activeCode ? "selected" : ""}" data-value="${x.code}" data-name="${x.name}">
                <span class="code">${x.code}</span>
                <span class="name">${x.name}</span>
            </div>
        `).join("");
    }

    bindCurrencyEvents(cid) {
        const reg = this.currencyRegistries[cid];
        if (!reg) return;
        reg.trigger.addEventListener("click", ev => {
            ev.stopPropagation();
            Object.keys(this.currencyRegistries).forEach(k => { if (k !== cid) this.closeCurrencyDropdown(k); });
            if (reg.dropdown.classList.contains("open")) this.closeCurrencyDropdown(cid);
            else this.openCurrencyDropdown(cid);
        });
        reg.dropdown.querySelector("input").addEventListener("input", ev => {
            this.populateCurrencyList(reg.dropdown.querySelector(".currency-custom-options"), this.ctx.currencyList, reg.originalSelect.value, ev.target.value);
            this.bindCurrencyItems(cid);
        });
        reg.dropdown.addEventListener("click", ev => ev.stopPropagation());
        this.bindCurrencyItems(cid);
    }

    bindCurrencyItems(cid) {
        const reg = this.currencyRegistries[cid];
        reg.dropdown.querySelectorAll(".currency-custom-option:not(.no-results)").forEach(node => {
            node.addEventListener("click", () => {
                const cCode = node.dataset.value;
                const cName = node.dataset.name;
                reg.originalSelect.value = cCode;
                reg.trigger.querySelector(".currency-code").textContent = cCode;
                reg.trigger.querySelector(".currency-name").textContent = cName;
                reg.dropdown.querySelectorAll(".currency-custom-option").forEach(n => n.classList.remove("selected"));
                node.classList.add("selected");
                this.closeCurrencyDropdown(cid);
            });
        });
    }

    openCurrencyDropdown(cid) {
        const reg = this.currencyRegistries[cid];
        reg.trigger.classList.add("open");
        reg.dropdown.classList.add("open");
        reg.dropdown.querySelector("input").value = "";
        reg.dropdown.querySelector("input").focus();
        this.populateCurrencyList(reg.dropdown.querySelector(".currency-custom-options"), this.ctx.currencyList, reg.originalSelect.value);
        this.bindCurrencyItems(cid);
    }

    closeCurrencyDropdown(cid) {
        const reg = this.currencyRegistries[cid];
        reg.trigger.classList.remove("open");
        reg.dropdown.classList.remove("open");
    }

    forceCurrencySelection(cid, valCode) {
        const reg = this.currencyRegistries[cid];
        if (!reg) return;
        const def = this.ctx.currencyList.find(x => x.code === valCode);
        if (def) {
            reg.trigger.querySelector(".currency-code").textContent = def.code;
            reg.trigger.querySelector(".currency-name").textContent = def.name;
            reg.originalSelect.value = valCode;
        }
    }
}

class DashboardManager {
    constructor(appContext) {
        this.ctx = appContext;
        this.clockInterval = null;
    }

    async renderCountryProfile() {
        const panel = document.getElementById("dashboard-country-info");
        if (!panel) return;
        
        if (this.clockInterval) {
            clearInterval(this.clockInterval);
            this.clockInterval = null;
        }
        
        if (!this.ctx.appState.countryCode) {
            panel.innerHTML = `
                <div class="country-info-placeholder">
                    <div class="placeholder-icon">
                        <i class="fa-solid fa-globe"></i>
                    </div>
                    <p>Select a country to view detailed information</p>
                </div>
            `;
            return;
        }
        
        panel.innerHTML = `
            <div class="country-info-loading">
                <i class="fa-solid fa-spinner fa-spin"></i>
                <span>Loading country information...</span>
            </div>
        `;
        
        try {
            if (this.ctx.countryCache[this.ctx.appState.countryCode]) {
                this.buildProfileMarkup(this.ctx.countryCache[this.ctx.appState.countryCode]);
                return;
            }
            const data = await HttpProvider.fetchJson(`${AppConfig.API_COUNTRY}/alpha/${this.ctx.appState.countryCode}`);
            if (data && data.length > 0) {
                this.ctx.countryCache[this.ctx.appState.countryCode] = data[0];
                this.buildProfileMarkup(data[0]);
            }
        } catch (e) {
            panel.innerHTML = `
                <div class="country-info-placeholder">
                    <div class="placeholder-icon error">
                        <i class="fa-solid fa-exclamation-triangle"></i>
                    </div>
                    <p>Failed to load country information. Please try again.</p>
                </div>
            `;
        }
    }

    buildProfileMarkup(dataset) {
        const panel = document.getElementById("dashboard-country-info");
        if (!panel) return;
        
        if (this.clockInterval) clearInterval(this.clockInterval);
        
        const cmnName = dataset.name?.common || "N/A";
        const offName = dataset.name?.official || cmnName;
        const cap = dataset.capital?.[0] || "N/A";
        const pop = dataset.population?.toLocaleString() || "N/A";
        const area = dataset.area?.toLocaleString() || "N/A";
        const reg = dataset.region || "N/A";
        const subreg = dataset.subregion || "";
        const langs = dataset.languages ? Object.values(dataset.languages) : [];
        const currs = dataset.currencies ? Object.entries(dataset.currencies) : [];
        const tzones = dataset.timezones || [];
        const dial = dataset.idd ? `${dataset.idd.root}${dataset.idd.suffixes?.[0] || ""}` : "N/A";
        const flgImg = dataset.flags?.svg || dataset.flags?.png || "";
        const borders = dataset.borders || [];
        const mapLnk = dataset.maps?.googleMaps || "#";
        const cont = dataset.continents?.[0] || reg;
        const carSide = dataset.car?.side ? dataset.car.side.charAt(0).toUpperCase() + dataset.car.side.slice(1) : "N/A";
        const weekStart = dataset.startOfWeek ? dataset.startOfWeek.charAt(0).toUpperCase() + dataset.startOfWeek.slice(1) : "N/A";
        const primeTz = tzones[0] || "UTC";

        const getClock = () => {
            const now = new Date();
            try {
                if (primeTz.includes("UTC")) {
                    const parts = primeTz.match(/UTC([+-])(\d{2}):?(\d{2})?/);
                    if (parts) {
                        const sgn = parts[1] === "+" ? 1 : -1;
                        const hr = parseInt(parts[2]) || 0;
                        const mn = parseInt(parts[3]) || 0;
                        const ms = now.getTime() + now.getTimezoneOffset() * 60000;
                        return new Date(ms + sgn * (hr * 3600000 + mn * 60000)).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
                    }
                }
                return now.toLocaleTimeString("en-US", { timeZone: primeTz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
            } catch {
                return now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true });
            }
        };

        panel.innerHTML = `
            <div class="dashboard-country-header">
                <img src="${flgImg}" alt="${cmnName}" class="dashboard-country-flag">
                <div class="dashboard-country-title">
                    <h3>${cmnName}</h3>
                    <p class="official-name">${offName}</p>
                    <span class="region"><i class="fa-solid fa-location-dot"></i> ${reg}${subreg ? ` • ${subreg}` : ""}</span>
                </div>
            </div>
            
            <div class="dashboard-local-time">
                <div class="local-time-display">
                    <i class="fa-solid fa-clock"></i>
                    <span class="local-time-value" id="country-local-time">${getClock()}</span>
                    <span class="local-time-zone">${primeTz}</span>
                </div>
            </div>
            
            <div class="dashboard-country-grid">
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-building-columns"></i>
                    <span class="label">Capital</span>
                    <span class="value">${cap}</span>
                </div>
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-users"></i>
                    <span class="label">Population</span>
                    <span class="value">${pop}</span>
                </div>
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-ruler-combined"></i>
                    <span class="label">Area</span>
                    <span class="value">${area} km²</span>
                </div>
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-globe"></i>
                    <span class="label">Continent</span>
                    <span class="value">${cont}</span>
                </div>
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-phone"></i>
                    <span class="label">Calling Code</span>
                    <span class="value">${dial}</span>
                </div>
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-car"></i>
                    <span class="label">Driving Side</span>
                    <span class="value">${carSide}</span>
                </div>
                <div class="dashboard-country-detail">
                    <i class="fa-solid fa-calendar-week"></i>
                    <span class="label">Week Starts</span>
                    <span class="value">${weekStart}</span>
                </div>
            </div>
            
            <div class="dashboard-country-extras">
                ${currs.length > 0 ? `
                    <div class="dashboard-country-extra">
                        <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                        <div class="extra-tags">
                            ${currs.map(([code, dta]) => `<span class="extra-tag">${dta.name} (${code}${dta.symbol ? " " + dta.symbol : ""})</span>`).join("")}
                        </div>
                    </div>
                ` : ""}
                ${langs.length > 0 ? `
                    <div class="dashboard-country-extra">
                        <h4><i class="fa-solid fa-language"></i> Languages</h4>
                        <div class="extra-tags">
                            ${langs.map(l => `<span class="extra-tag">${l}</span>`).join("")}
                        </div>
                    </div>
                ` : ""}
                ${borders.length > 0 ? `
                    <div class="dashboard-country-extra">
                        <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
                        <div class="extra-tags">
                            ${borders.map(b => `<span class="extra-tag border-tag" onclick="window.AppInstance.dashboardManager.loadBorderCountry('${b}')">${b}</span>`).join("")}
                        </div>
                    </div>
                ` : ""}
            </div>
            
            <div class="dashboard-country-actions">
                <a href="${mapLnk}" target="_blank" rel="noopener" class="btn-map-link">
                    <i class="fa-solid fa-map"></i> View on Google Maps
                </a>
            </div>
        `;
        
        this.clockInterval = setInterval(() => {
            const timeNode = document.getElementById("country-local-time");
            if (timeNode) timeNode.textContent = getClock();
        }, 1000);
    }

    async loadBorderCountry(bCode) {
        const panel = document.getElementById("dashboard-country-info");
        if (panel) {
            panel.innerHTML = `
                <div class="country-info-loading">
                    <i class="fa-solid fa-spinner fa-spin"></i>
                    <span>Loading country information...</span>
                </div>
            `;
            try {
                const data = await HttpProvider.fetchJson(`${AppConfig.API_COUNTRY}/alpha/${bCode}`);
                if (data && data.length > 0) {
                    this.ctx.countryCache[bCode] = data[0];
                    const matchedRef = this.ctx.globalCountries.find(x => x.countryCode.toLowerCase() === bCode.toLowerCase());
                    if (matchedRef) {
                        this.ctx.appState.countryCode = matchedRef.countryCode;
                        this.ctx.appState.countryName = matchedRef.name;
                        this.ctx.appState.cityName = null;
                        this.ctx.appState.cityLat = null;
                        this.ctx.appState.cityLon = null;
                        
                        this.ctx.dropdowns.selectCountryValue("global-country", matchedRef.countryCode, matchedRef.name);
                        this.ctx.populateCityDropdown(matchedRef.countryCode, "global-city");
                        this.ctx.reflectGlobalSelection();
                    }
                    this.buildProfileMarkup(data[0]);
                }
            } catch (err) {
                panel.innerHTML = `
                    <div class="country-info-placeholder">
                        <div class="placeholder-icon error">
                            <i class="fa-solid fa-exclamation-triangle"></i>
                        </div>
                        <p>Failed to load country information. Please try again.</p>
                    </div>
                `;
            }
        }
    }
}

class ImageService {
    constructor() {
        this.memo = new Map();
    }

    async requestUnsplashImage(query, w = 400, h = 250) {
        const k = `${query}-${w}-${h}`;
        if (this.memo.has(k)) return this.memo.get(k);
        try {
            const data = await HttpProvider.fetchJson(`${AppConfig.API_UNSPLASH}/photos/random?query=${encodeURIComponent(query)}&orientation=landscape&client_id=${AppConfig.UNSPLASH_KEY}`);
            const finUrl = `${data.urls.raw}&w=${w}&h=${h}&fit=crop&q=80`;
            this.memo.set(k, finUrl);
            return finUrl;
        } catch {
            return null;
        }
    }

    getFallback(category) {
        return AppConfig.FALLBACK_IMAGES[category] || AppConfig.FALLBACK_IMAGES.music;
    }
}

class PlansManager {
    constructor(appContext) {
        this.ctx = appContext;
    }

    updateCounters() {
        const cntEl = document.getElementById("plans-count");
        const statEl = document.getElementById("stat-saved");
        
        if (cntEl) {
            if (this.ctx.savedItineraries.length > 0) {
                cntEl.textContent = this.ctx.savedItineraries.length;
                cntEl.classList.remove("hidden");
            } else {
                cntEl.classList.add("hidden");
            }
        }
        if (statEl) statEl.textContent = this.ctx.savedItineraries.length;
        
        const counts = {
            all: this.ctx.savedItineraries.length,
            holiday: this.ctx.savedItineraries.filter(i => i.type === "holiday").length,
            event: this.ctx.savedItineraries.filter(i => i.type === "event").length,
            longweekend: this.ctx.savedItineraries.filter(i => i.type === "longweekend").length
        };
        Object.entries(counts).forEach(([k, val]) => {
            const n = document.getElementById(`filter-${k === "longweekend" ? "lw" : k}-count`);
            if (n) n.textContent = val;
        });
    }

    filterUI(type) {
        document.querySelectorAll(".plan-filter").forEach(el => {
            el.classList.toggle("active", el.dataset.filter === type);
        });
        this.renderAll(type);
    }

    renderAll(type = "all") {
        const box = document.getElementById("plans-content");
        if (!box) return;
        const set = type === "all" ? this.ctx.savedItineraries : this.ctx.savedItineraries.filter(x => x.type === type);
        
        if (set.length === 0) {
            box.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon"><i class="fa-solid fa-heart-crack"></i></div>
                    <h3>No Saved Plans Yet</h3>
                    <p>Start exploring and save holidays, events, or long weekends you like!</p>
                    <button class="btn-primary" onclick="window.AppInstance.router.forceRoute('discover')">
                        <i class="fa-solid fa-compass"></i>
                        Start Exploring
                    </button>
                </div>
            `;
            return;
        }

        const labels = { holiday: "Holiday", event: "Event", longweekend: "Long Weekend" };
        
        box.innerHTML = set.map(item => {
            let detailHtml = "";
            if (item.type === "holiday") {
                detailHtml = `
                    <h4>${item.data.localName}</h4>
                    <div class="plan-card-details">
                        <div><i class="fa-regular fa-calendar"></i>${UtilityService.formatDate(item.data.date)}</div>
                        <div><i class="fa-solid fa-info-circle"></i>${item.data.name}</div>
                    </div>
                `;
            } else if (item.type === "event") {
                const venueName = item.data._embedded?.venues?.[0]?.name || "TBA";
                const evDate = item.data.dates?.start?.localDate || "";
                detailHtml = `
                    <h4>${item.data.name}</h4>
                    <div class="plan-card-details">
                        <div><i class="fa-regular fa-calendar"></i>${UtilityService.formatDate(evDate)}</div>
                        <div><i class="fa-solid fa-location-dot"></i>${venueName}</div>
                    </div>
                `;
            } else if (item.type === "longweekend") {
                detailHtml = `
                    <h4>${item.data.dayCount} Day Long Weekend</h4>
                    <div class="plan-card-details">
                        <div><i class="fa-regular fa-calendar"></i>${UtilityService.formatDate(item.data.startDate)} - ${UtilityService.formatDate(item.data.endDate)}</div>
                        <div><i class="fa-solid fa-info-circle"></i>${item.data.needBridgeDay ? "Bridge day needed" : "No extra days needed"}</div>
                    </div>
                `;
            }
            return `
                <div class="plan-card">
                    <span class="plan-card-type ${item.type}">${labels[item.type]}</span>
                    <div class="plan-card-content">
                        ${detailHtml}
                        <div class="plan-card-actions">
                            <button class="btn-plan-remove" onclick="window.AppInstance.plansManager.removeNode(${item.id})">
                                <i class="fa-solid fa-trash"></i> Remove
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }

    addPlan(type, payload) {
        const exist = this.ctx.savedItineraries.some(o => {
            if (type === "holiday") return o.type === "holiday" && o.data.date === payload.date && o.data.name === payload.name;
            if (type === "event") return o.type === "event" && o.data.id === payload.id;
            if (type === "longweekend") return o.type === "longweekend" && o.data.startDate === payload.startDate;
            return false;
        });
        
        if (exist) {
            NotificationUI.trigger("Already saved!", "info");
            return;
        }
        
        this.ctx.savedItineraries.push({
            id: Date.now(),
            type,
            data: payload,
            savedAt: new Date().toISOString()
        });
        
        LocalStorageController.persistPlans(this.ctx.savedItineraries);
        this.updateCounters();
        NotificationUI.trigger("Saved to My Plans!", "success");
        
        if (window.location.hash.includes("my-plans")) this.renderAll();
        
        if (type === "holiday") window.AppInstance.executeHolidays();
        if (type === "event") window.AppInstance.executeEvents();
        if (type === "longweekend") window.AppInstance.executeLongWeekends();
    }

    removeNode(pid) {
        Swal.fire({
            title: "Remove Plan?",
            text: "Are you sure you want to remove this plan?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#64748b",
            confirmButtonText: "Yes, remove it!",
            cancelButtonText: "Cancel"
        }).then(res => {
            if (res.isConfirmed) {
                this.ctx.savedItineraries = this.ctx.savedItineraries.filter(x => x.id !== pid);
                LocalStorageController.persistPlans(this.ctx.savedItineraries);
                this.updateCounters();
                this.renderAll();
                Swal.fire({ title: "Removed!", text: "The plan has been removed.", icon: "success", timer: 1500, showConfirmButton: false });
            }
        });
    }

    clearWorkspace() {
        if (this.ctx.savedItineraries.length === 0) {
            Swal.fire({ title: "No Plans", text: "There are no saved plans to clear.", icon: "info", confirmButtonColor: "#3b82f6" });
            return;
        }
        Swal.fire({
            title: "Clear All Plans?",
            text: "This will permanently delete all your saved plans. This action cannot be undone!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#64748b",
            confirmButtonText: "Yes, clear all!",
            cancelButtonText: "Cancel"
        }).then(res => {
            if (res.isConfirmed) {
                this.ctx.savedItineraries = [];
                LocalStorageController.persistPlans(this.ctx.savedItineraries);
                this.updateCounters();
                this.renderAll();
                Swal.fire({ title: "Cleared!", text: "All your plans have been removed.", icon: "success", timer: 1500, showConfirmButton: false });
            }
        });
    }
}

class MainApplication {
    constructor() {
        this.globalCountries = [];
        this.currencyList = [];
        this.eventList = [];
        this.savedItineraries = LocalStorageController.fetchPlans();
        this.searchTarget = null;
        this.countryCache = {};
        this.appState = {
            countryCode: null,
            countryName: null,
            cityName: null,
            cityLat: null,
            cityLon: null,
            year: new Date().getFullYear()
        };

        this.dropdowns = new DropdownSystem(this);
        this.dashboardManager = new DashboardManager(this);
        this.imageManager = new ImageService();
        this.plansManager = new PlansManager(this);
        this.router = new Router(this);
    }

    async bootstrap() {
        this.setupEventListeners();
        this.startClock();
        setInterval(() => this.startClock(), 60000);
        await this.loadCountryDirectory();
        this.setupGlobalForms();
        this.updateStatsBar();
        this.loadFeatured();
        this.loadUpcoming();
        this.loadWeatherTidbits();
        this.setupSearchDates();
        this.router.syncRoute();
        this.initCurrencies();
        
        window.AppInstance = this;
    }

    setupEventListeners() {
        const mbBtn = document.getElementById("mobile-menu-btn");
        const sBar = document.getElementById("sidebar");
        const sOvl = document.getElementById("sidebar-overlay");
        
        if (mbBtn) {
            mbBtn.addEventListener("click", () => {
                sBar.classList.toggle("open");
                sOvl.classList.toggle("hidden");
                sOvl.classList.toggle("active");
            });
        }
        if (sOvl) sOvl.addEventListener("click", () => this.closeMobileMenu());
        
        document.addEventListener("keydown", ev => {
            if (ev.key === "Escape") {
                const mo = document.getElementById("modal-overlay");
                if (mo) mo.classList.add("hidden");
                this.closeMobileMenu();
            }
        });
    }

    closeMobileMenu() {
        const sBar = document.getElementById("sidebar");
        const sOvl = document.getElementById("sidebar-overlay");
        if (sBar) sBar.classList.remove("open");
        if (sOvl) {
            sOvl.classList.add("hidden");
            sOvl.classList.remove("active");
        }
    }

    startClock() {
        const tk = document.getElementById("current-datetime");
        if (tk) tk.textContent = new Date().toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    }

    setupSearchDates() {
        const start = new Date();
        const end = new Date(start);
        end.setMonth(end.getMonth() + 1);
        const stNode = document.getElementById("search-start-date");
        const edNode = document.getElementById("search-end-date");
        if (stNode) stNode.value = UtilityService.getISODateString(start);
        if (edNode) edNode.value = UtilityService.getISODateString(end);
    }

    async loadCountryDirectory() {
        try {
            this.globalCountries = await HttpProvider.fetchJson(`${AppConfig.API_DATE}/AvailableCountries`);
            this.globalCountries.sort((a, b) => a.name.localeCompare(b.name));
        } catch {
            NotificationUI.trigger("Failed to load countries", "error");
        }
    }

    setupGlobalForms() {
        const gCntry = document.getElementById("global-country");
        const gCty = document.getElementById("global-city");
        const gYr = document.getElementById("global-year");
        
        if (!gCntry) return;
        
        this.dropdowns.buildCountryDropdown(gCntry, { id: "global-country", cityId: "global-city", placeholder: "Select Country" });
        if (gCty) this.dropdowns.buildStandardDropdown(gCty, { id: "global-city", placeholder: "Select City", icon: "fa-city", emptyText: "Select a country first" });
        
        const cy = new Date().getFullYear();
        const yrs = [cy, cy + 1, cy + 2];
        if (gYr) {
            gYr.innerHTML = yrs.map(y => `<option value="${y}" ${y === cy ? "selected" : ""}>${y}</option>`).join("");
            this.dropdowns.buildStandardDropdown(gYr, { id: "global-year", placeholder: "Select Year", icon: "fa-calendar", defaultValue: cy.toString() });
        }
        
        gCntry.addEventListener("change", () => this.syncGlobalSelection());
        if (gCty) gCty.addEventListener("change", () => this.syncGlobalSelection());
        
        const gBtn = document.getElementById("global-search-btn");
        if (gBtn) gBtn.addEventListener("click", () => this.triggerExploration());
        
        const mut = new MutationObserver(() => this.syncGlobalSelection());
        const cusWrap = document.getElementById("global-country-custom");
        if (cusWrap) mut.observe(cusWrap, { subtree: true, attributes: true, attributeFilter: ["class"] });
    }

    syncGlobalSelection() {
        const gCntry = document.getElementById("global-country");
        const gCty = document.getElementById("global-city");
        const gYr = document.getElementById("global-year");
        
        const cVal = gCntry?.value;
        const ctyVal = gCty?.value;
        const yrVal = gYr?.value;
        
        if (cVal) {
            const m = this.globalCountries.find(x => x.countryCode === cVal);
            this.appState.countryCode = cVal;
            this.appState.countryName = m?.name || cVal;
            this.appState.year = yrVal ? parseInt(yrVal) : new Date().getFullYear();
            
            if (ctyVal) {
                const opt = Array.from(gCty.options).find(x => x.value === ctyVal);
                if (opt && opt.dataset.lat && opt.dataset.lon) {
                    this.appState.cityName = ctyVal;
                    this.appState.cityLat = parseFloat(opt.dataset.lat);
                    this.appState.cityLon = parseFloat(opt.dataset.lon);
                } else {
                    this.appState.cityName = ctyVal;
                    this.appState.cityLat = null;
                    this.appState.cityLon = null;
                }
            } else {
                this.appState.cityName = null;
                this.appState.cityLat = null;
                this.appState.cityLon = null;
            }
            this.reflectGlobalSelection();
            this.syncViewContexts();
        } else {
            this.resetGlobalState();
        }
    }

    reflectGlobalSelection() {
        const destBox = document.getElementById("selected-destination");
        const flg = document.getElementById("selected-country-flag");
        const nNode = document.getElementById("selected-country-name");
        const cNode = document.getElementById("selected-city-name");
        
        if (destBox && this.appState.countryCode) {
            flg.src = UtilityService.getFlagUrl(this.appState.countryCode);
            flg.alt = this.appState.countryCode;
            nNode.textContent = this.appState.countryName;
            cNode.textContent = this.appState.cityName ? `• ${this.appState.cityName}` : "";
            destBox.classList.remove("hidden");
        }
    }

    resetGlobalState() {
        this.appState = { countryCode: null, countryName: null, cityName: null, cityLat: null, cityLon: null, year: new Date().getFullYear() };
        this.dashboardManager.renderCountryProfile();
        const box = document.getElementById("selected-destination");
        if (box) box.classList.add("hidden");
    }

    clearGlobalSelections() {
        this.resetGlobalState();
        const gC = document.getElementById("global-country");
        const gCty = document.getElementById("global-city");
        if (gC) gC.value = "";
        if (gCty) gCty.innerHTML = '<option value="">Select City</option>';
        
        const regC = this.dropdowns.countryRegistries["global-country"];
        if (regC) {
            regC.trigger.querySelector(".flag").innerHTML = "";
            regC.trigger.querySelector(".selected-text").textContent = "Select Country";
            regC.trigger.querySelector(".selected-text").classList.add("placeholder");
        }
        
        const regCty = this.dropdowns.standardRegistries["global-city"];
        if (regCty) {
            regCty.trigger.querySelector(".selected-text").textContent = "Select City";
            regCty.trigger.querySelector(".selected-text").classList.add("placeholder");
            regCty.dropdown.innerHTML = '<div class="simple-select-option no-results">Select a country first</div>';
        }
        
        const box = document.getElementById("selected-destination");
        if (box) box.classList.add("hidden");
        this.syncViewContexts();
        NotificationUI.trigger("Selection cleared", "info");
    }

    async triggerExploration() {
        this.syncGlobalSelection();
        if (!this.appState.countryCode) {
            NotificationUI.trigger("Please select a country first", "warning");
            return;
        }
        NotificationUI.trigger(`Exploring ${this.appState.countryName}${this.appState.cityName ? ", " + this.appState.cityName : ""}!`, "success");
        await this.dashboardManager.renderCountryProfile();
    }

    updateStatsBar() {
        const cNode = document.getElementById("stat-countries");
        const sNode = document.getElementById("stat-saved");
        if (cNode) cNode.textContent = "90+";
        if (sNode) sNode.textContent = this.savedItineraries.length;
        this.fetchStatHolidays();
    }

    async fetchStatHolidays() {
        try {
            const yr = new Date().getFullYear();
            const hs = await HttpProvider.fetchJson(`${AppConfig.API_DATE}/PublicHolidays/${yr}/US`);
            const hNode = document.getElementById("stat-holidays");
            if (hNode) hNode.textContent = hs.length;
        } catch {
            const hNode = document.getElementById("stat-holidays");
            if (hNode) hNode.textContent = "15+";
        }
    }

    async loadFeatured() {
        const wrapper = document.getElementById("featured-destinations");
        if (!wrapper) return;
        
        wrapper.innerHTML = AppConfig.FEATURED_PLACES.map(p => `
            <div class="destination-card" onclick="window.AppInstance.jumpToDestination('${p.code}', '${p.name}')">
                <div class="destination-image-placeholder"></div>
                <div class="destination-overlay">
                    <h4>${p.name}</h4>
                    <p>${p.country}</p>
                </div>
            </div>
        `).join("");
        
        for (let i = 0; i < AppConfig.FEATURED_PLACES.length; i++) {
            const itm = AppConfig.FEATURED_PLACES[i];
            const imgUrl = await this.imageManager.requestUnsplashImage(itm.query, 400, 300);
            const nd = wrapper.children[i];
            if (nd && imgUrl) {
                const ph = nd.querySelector(".destination-image-placeholder");
                if (ph) {
                    const img = document.createElement("img");
                    img.src = imgUrl; img.alt = itm.name; img.loading = "lazy";
                    ph.replaceWith(img);
                }
            } else if (nd) {
                const ph = nd.querySelector(".destination-image-placeholder");
                if (ph) {
                    const img = document.createElement("img");
                    img.src = AppConfig.FALLBACK_IMAGES.default; img.alt = itm.name; img.loading = "lazy";
                    ph.replaceWith(img);
                }
            }
        }
    }

    jumpToDestination(code, cityName) {
        const found = this.globalCountries.find(x => x.countryCode === code);
        if (!found) return;
        
        this.appState.countryCode = code;
        this.appState.countryName = found.name;
        
        const cities = AppConfig.CITY_MAP[code] || [];
        const cityMatch = cities.find(x => x.name === cityName);
        if (cityMatch) {
            this.appState.cityName = cityMatch.name;
            this.appState.cityLat = cityMatch.lat;
            this.appState.cityLon = cityMatch.lon;
        }
        
        const gc = document.getElementById("global-country");
        const gcty = document.getElementById("global-city");
        
        if (gc) {
            gc.value = code;
            if (this.dropdowns.countryRegistries["global-country"]) {
                this.dropdowns.selectCountryValue("global-country", code, found.name);
            }
            this.populateCityDropdown(code, "global-city");
            setTimeout(() => {
                if (gcty && cityName) gcty.value = cityName;
                this.reflectGlobalSelection();
            }, 100);
        }
        NotificationUI.trigger(`Selected: ${found.name}${cityName ? ` - ${cityName}` : ""}`, "success");
    }

    async loadUpcoming() {
        const wrapper = document.getElementById("upcoming-holidays");
        if (!wrapper) return;
        try {
            const yr = new Date().getFullYear();
            const hs = await HttpProvider.fetchJson(`${AppConfig.API_DATE}/PublicHolidays/${yr}/US`);
            const n = new Date();
            const limit = hs.filter(x => new Date(x.date) >= n).slice(0, 5);
            
            if (limit.length === 0) {
                wrapper.innerHTML = '<p class="text-center" style="padding: 20px; color: var(--slate-500);">No upcoming holidays</p>';
                return;
            }
            wrapper.innerHTML = limit.map(h => {
                const d = new Date(h.date);
                return `
                    <div class="upcoming-item" onclick='window.AppInstance.plansManager.addPlan("holiday", ${JSON.stringify(h).replace(/"/g, "&quot;")})'>
                        <div class="upcoming-date">
                            <span class="day">${d.getDate()}</span>
                            <span class="month">${d.toLocaleString("en-US", { month: "short" })}</span>
                        </div>
                        <div class="upcoming-info">
                            <h4>${h.localName}</h4>
                            <p>${h.name}</p>
                        </div>
                        <div class="upcoming-action">
                            <i class="fa-regular fa-heart"></i>
                        </div>
                    </div>
                `;
            }).join("");
        } catch {
            wrapper.innerHTML = '<p class="text-center" style="padding: 20px; color: var(--slate-500);">Failed to load holidays</p>';
        }
    }

    async loadWeatherTidbits() {
        const wrapper = document.getElementById("weather-preview");
        if (!wrapper) return;
        
        const previewSet = [
            { name: "New York", lat: 40.7128, lon: -74.006 },
            { name: "London", lat: 51.5074, lon: -0.1278 },
            { name: "Tokyo", lat: 35.6762, lon: 139.6503 },
            { name: "Paris", lat: 48.8566, lon: 2.3522 },
            { name: "Sydney", lat: -33.8688, lon: 151.2093 }
        ];
        
        wrapper.innerHTML = previewSet.map(c => `
            <div class="weather-preview-card">
                <div class="city">${c.name}</div>
                <div class="weather-icon"><i class="fa-solid fa-spinner fa-spin"></i></div>
                <div class="temp">--°</div>
                <div class="condition">Loading...</div>
            </div>
        `).join("");
        
        for (let i = 0; i < previewSet.length; i++) {
            const loc = previewSet[i];
            try {
                const resp = await HttpProvider.fetchJson(`${AppConfig.API_WEATHER}/forecast?latitude=${loc.lat}&longitude=${loc.lon}&daily=weather_code,temperature_2m_max&timezone=auto`);
                if (resp && resp.daily) {
                    const wc = UtilityService.mapWeatherCode(resp.daily.weather_code[0]);
                    const tm = Math.round(resp.daily.temperature_2m_max[0]);
                    const nd = wrapper.children[i];
                    nd.querySelector(".weather-icon").innerHTML = `<i class="fa-solid ${wc.icon} ${wc.color}"></i>`;
                    nd.querySelector(".temp").textContent = `${tm}°C`;
                    nd.querySelector(".condition").textContent = wc.desc;
                }
            } catch (e) {
                console.error(e);
            }
        }
    }

    async populateCityDropdown(code, targetId) {
        const nativeNode = document.getElementById(targetId);
        if (!nativeNode) return;
        const isCustom = !!this.dropdowns.standardRegistries[targetId];
        const knownCities = AppConfig.CITY_MAP[code] || [];
        
        if (knownCities.length === 0) {
            if (isCustom) this.dropdowns.updateStandardData(targetId, [], { loading: true });
            else nativeNode.innerHTML = '<option value="">Loading capital city...</option>';
            
            try {
                const cap = await this.resolveCapital(code);
                if (cap) {
                    const arr = [{ value: cap.name, text: `${cap.name} (Capital)`, lat: cap.lat, lon: cap.lon }];
                    if (isCustom) this.dropdowns.updateStandardData(targetId, arr, { autoSelect: true });
                    else {
                        nativeNode.innerHTML = `<option value="${cap.name}" data-lat="${cap.lat}" data-lon="${cap.lon}">${cap.name} (Capital)</option>`;
                        nativeNode.selectedIndex = 0;
                        nativeNode.dispatchEvent(new Event("change"));
                    }
                } else {
                    if (isCustom) this.dropdowns.updateStandardData(targetId, [], { emptyText: "No city data available" });
                    else nativeNode.innerHTML = '<option value="">No city data available</option>';
                }
            } catch {
                if (isCustom) this.dropdowns.updateStandardData(targetId, [], { emptyText: "No city data available" });
                else nativeNode.innerHTML = '<option value="">No city data available</option>';
            }
        } else {
            const arr = [{ value: "", text: "Select City", lat: "", lon: "" }, ...knownCities.map(c => ({ value: c.name, text: c.name, lat: c.lat, lon: c.lon }))];
            if (isCustom) this.dropdowns.updateStandardData(targetId, arr);
            else nativeNode.innerHTML = '<option value="">Select City</option>' + knownCities.map(c => `<option value="${c.name}" data-lat="${c.lat}" data-lon="${c.lon}">${c.name}</option>`).join("");
        }
    }

    async resolveCapital(cCode) {
        try {
            if (this.countryCache[cCode]) {
                const src = this.countryCache[cCode];
                if (src.capitalInfo?.latlng) {
                    return { name: src.capital?.[0] || "Capital", lat: src.capitalInfo.latlng[0], lon: src.capitalInfo.latlng[1] };
                }
            }
            const src = await HttpProvider.fetchJson(`${AppConfig.API_COUNTRY}/alpha/${cCode}`);
            if (src && src.length > 0) {
                this.countryCache[cCode] = src[0];
                if (src[0].capitalInfo?.latlng) {
                    return { name: src[0].capital?.[0] || "Capital", lat: src[0].capitalInfo.latlng[0], lon: src[0].capitalInfo.latlng[1] };
                }
            }
            return null;
        } catch {
            return null;
        }
    }

    syncViewContexts() {
        ["holidays", "events", "weather", "long-weekends", "sun-times"].forEach(v => {
            const mapping = {
                holidays: { sel: "holidays-selection", flg: "holidays-flag", nm: "holidays-country-name", cty: null, yr: "holidays-year-display" },
                events: { sel: "events-selection", flg: "events-flag", nm: "events-country-name", cty: "events-city-name", yr: null },
                weather: { sel: "weather-selection", flg: "weather-flag", nm: "weather-country-name", cty: "weather-city-name", yr: null },
                "long-weekends": { sel: "lw-selection", flg: "lw-flag", nm: "lw-country-name", cty: null, yr: "lw-year-display" },
                "sun-times": { sel: "sun-selection", flg: "sun-flag", nm: "sun-country-name", cty: "sun-city-name", yr: null }
            }[v];
            
            if (!mapping) return;
            const bSel = document.getElementById(mapping.sel);
            const bFlg = document.getElementById(mapping.flg);
            const bNm = document.getElementById(mapping.nm);
            const bCty = mapping.cty ? document.getElementById(mapping.cty) : null;
            const bYr = mapping.yr ? document.getElementById(mapping.yr) : null;
            
            if (this.appState.countryCode) {
                if (bSel) bSel.style.display = "flex";
                if (bFlg) { bFlg.src = UtilityService.getFlagUrl(this.appState.countryCode); bFlg.style.display = "block"; }
                if (bNm) bNm.textContent = this.appState.countryName;
                if (bCty) bCty.textContent = this.appState.cityName || "";
                if (bYr) bYr.textContent = this.appState.year;
            } else {
                if (bSel) bSel.style.display = "none";
            }
        });
    }

    async refreshViewData(viewId) {
        this.syncViewContexts();
        if (["events", "weather", "sun-times"].includes(viewId)) {
            await this.ensureCityCoord();
        }
        if (viewId === "holidays") await this.executeHolidays();
        else if (viewId === "events" && this.appState.cityLat && this.appState.cityLon) await this.executeEvents();
        else if (viewId === "weather" && this.appState.cityLat && this.appState.cityLon) await this.executeWeather();
        else if (viewId === "long-weekends") await this.executeLongWeekends();
        else if (viewId === "sun-times" && this.appState.cityLat && this.appState.cityLon) await this.executeSunTimes();
    }

    async ensureCityCoord() {
        if ((this.appState.cityLat && this.appState.cityLon) || !this.appState.countryCode) return;
        const res = await this.resolveCapital(this.appState.countryCode);
        if (res) {
            this.appState.cityName = res.name + " (Capital)";
            this.appState.cityLat = res.lat;
            this.appState.cityLon = res.lon;
            this.reflectGlobalSelection();
            this.syncViewContexts();
        }
    }

    async discoverDestinations() {
        const inCountry = document.getElementById("search-country").value;
        const inCitySel = document.getElementById("search-city");
        const inStart = document.getElementById("search-start-date").value;
        const inEnd = document.getElementById("search-end-date").value;
        
        if (!inCountry) {
            NotificationUI.trigger("Please select a country", "error");
            return;
        }
        
        NotificationUI.beginLoader("Searching destinations...");
        try {
            const rangeHolidays = await this.getHolidayRange(inCountry, inStart, inEnd);
            this.renderHolidaySearch(rangeHolidays);
            
            const tgtOpt = inCitySel.options[inCitySel.selectedIndex];
            if (tgtOpt && tgtOpt.value) {
                const cLat = tgtOpt.dataset.lat;
                const cLon = tgtOpt.dataset.lon;
                this.searchTarget = { name: tgtOpt.value, lat: parseFloat(cLat), lon: parseFloat(cLon) };
                
                const wData = await HttpProvider.fetchJson(`${AppConfig.API_WEATHER}/forecast?latitude=${cLat}&longitude=${cLon}&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`);
                this.renderWeatherSearch(wData);
                
                const eData = await this.fetchTicketmasterEvents(tgtOpt.value, inCountry);
                this.eventList = eData;
                this.renderEventsSearch(eData);
            } else {
                document.getElementById("weather-result-list").innerHTML = this.searchEmptyNode("Select a city for weather");
                document.getElementById("events-result-list").innerHTML = this.searchEmptyNode("Select a city for events");
            }
            
            document.getElementById("search-results").classList.remove("hidden");
            const cNameRef = this.globalCountries.find(x => x.countryCode === inCountry)?.name || inCountry;
            document.getElementById("results-title").textContent = `Results for ${cNameRef}`;
            
        } catch (e) {
            NotificationUI.trigger("Search failed. Please try again.", "error");
        }
        NotificationUI.endLoader();
    }

    async getHolidayRange(cc, dStart, dEnd) {
        const yStart = new Date(dStart).getFullYear();
        const yEnd = new Date(dEnd).getFullYear();
        let bulk = [];
        for (let y = yStart; y <= yEnd; y++) {
            try {
                const pts = await HttpProvider.fetchJson(`${AppConfig.API_DATE}/PublicHolidays/${y}/${cc}`);
                bulk = bulk.concat(pts);
            } catch (e) {}
        }
        const sTime = new Date(dStart);
        const eTime = new Date(dEnd);
        return bulk.filter(x => {
            const ch = new Date(x.date);
            return ch >= sTime && ch <= eTime;
        });
    }

    searchEmptyNode(txt) {
        return `
            <div style="text-align: center; padding: 30px; color: var(--slate-400);">
                <i class="fa-solid fa-inbox" style="font-size: 24px; margin-bottom: 8px;"></i>
                <p>${txt}</p>
            </div>
        `;
    }

    renderHolidaySearch(list) {
        const box = document.getElementById("holidays-result-list");
        document.getElementById("holidays-result-count").textContent = list.length;
        if (list.length === 0) {
            box.innerHTML = this.searchEmptyNode("No holidays in this range");
            return;
        }
        box.innerHTML = list.map(item => `
            <div class="result-item" onclick='window.AppInstance.plansManager.addPlan("holiday", ${JSON.stringify(item).replace(/"/g, "&quot;")})'>
                <div class="result-item-icon holiday">
                    <i class="fa-solid fa-calendar-check"></i>
                </div>
                <div class="result-item-content">
                    <h5>${item.localName}</h5>
                    <p>${UtilityService.formatDate(item.date)} • ${UtilityService.getWeekdayName(item.date)}</p>
                </div>
                <div class="result-item-action">
                    <i class="fa-regular fa-heart"></i>
                </div>
            </div>
        `).join("");
    }

    renderWeatherSearch(data) {
        const box = document.getElementById("weather-result-list");
        if (!data || !data.daily) {
            box.innerHTML = this.searchEmptyNode("Weather unavailable");
            return;
        }
        box.innerHTML = data.daily.time.slice(0, 7).map((t, idx) => {
            const wc = UtilityService.mapWeatherCode(data.daily.weather_code[idx]);
            const hi = Math.round(data.daily.temperature_2m_max[idx]);
            const lo = Math.round(data.daily.temperature_2m_min[idx]);
            return `
                <div class="result-item">
                    <div class="result-item-icon weather">
                        <i class="fa-solid ${wc.icon}" style="color: var(--primary-500);"></i>
                    </div>
                    <div class="result-item-content">
                        <h5>${UtilityService.getWeekdayName(t)}</h5>
                        <p>${wc.desc}</p>
                    </div>
                    <div class="result-item-meta">
                        <span class="result-item-temp">${hi}°</span>
                        <span style="color: var(--slate-400); font-size: 14px;">${lo}°</span>
                    </div>
                </div>
            `;
        }).join("");
    }

    renderEventsSearch(list) {
        const box = document.getElementById("events-result-list");
        document.getElementById("events-result-count").textContent = list.length;
        if (list.length === 0) {
            box.innerHTML = this.searchEmptyNode("No events found");
            return;
        }
        box.innerHTML = list.slice(0, 8).map(item => {
            const cat = item.classifications?.[0]?.segment?.name?.toLowerCase() || "other";
            const dt = item.dates?.start?.localDate || "";
            const vn = item._embedded?.venues?.[0]?.name || "TBA";
            return `
                <div class="result-item event-item" data-category="${cat}" onclick='window.AppInstance.plansManager.addPlan("event", ${JSON.stringify(item).replace(/"/g, "&quot;")})'>
                    <div class="result-item-icon event">
                        <i class="fa-solid fa-ticket"></i>
                    </div>
                    <div class="result-item-content">
                        <h5>${item.name}</h5>
                        <p>${UtilityService.formatDate(dt)} • ${vn}</p>
                    </div>
                    <div class="result-item-meta">
                        <span class="result-item-badge badge-${cat}">${cat}</span>
                    </div>
                </div>
            `;
        }).join("");
    }

    async fetchTicketmasterEvents(city, cCode, seg = "") {
        try {
            let u = `https://app.ticketmaster.com/discovery/v2/events.json?apikey=${AppConfig.TM_KEY}&city=${encodeURIComponent(city)}&countryCode=${cCode}&size=20`;
            if (seg) u += `&segmentId=${seg}`;
            const rx = await HttpProvider.fetchJson(u);
            return rx._embedded?.events || [];
        } catch {
            return await this.generateMockEvents(city);
        }
    }

    async generateMockEvents(city) {
        const cats = ["music", "sports", "arts"];
        const dict = {
            music: ["Jazz Night Live", "Rock Festival", "Symphony Orchestra", "Electronic Dance Party", "Blues Concert", "World Music Celebration", "Indie Band Showcase", "Hip Hop Night"],
            sports: ["Football Match", "Basketball Game", "Tennis Tournament", "Ice Hockey Night", "Rugby Championship", "Marathon Race", "Boxing Championship", "Soccer Derby"],
            arts: ["Theatre Play", "Ballet Performance", "Comedy Show", "Opera Night", "Art Exhibition", "Stand-up Comedy", "Film Festival", "Dance Recital"]
        };
        const qry = {
            music: ["concert crowd", "live music performance", "jazz band", "rock concert", "orchestra symphony"],
            sports: ["football stadium", "basketball game", "tennis match", "sports arena", "athletic event"],
            arts: ["theatre stage", "ballet dancer", "comedy show", "opera performance", "art gallery"]
        };
        const vns = {
            music: ["Music Hall", "Concert Arena", "Live House", "Amphitheater", "Jazz Club"],
            sports: ["Sports Stadium", "Arena", "Olympic Center", "Athletic Complex", "Sports Park"],
            arts: ["Theatre", "Opera House", "Cultural Center", "Art Gallery", "Playhouse"]
        };
        const now = new Date();
        const base = city.split("").reduce((a, b) => a + b.charCodeAt(0), 0);
        const imgHash = {};
        for (const c of cats) {
            const idx = base % qry[c].length;
            const im = await this.imageManager.requestUnsplashImage(qry[c][idx]);
            imgHash[c] = im || AppConfig.FALLBACK_IMAGES[c];
        }
        
        return Array(8).fill(null).map((_, i) => {
            const evD = new Date(now);
            evD.setDate(evD.getDate() + ((i + base) % 14) + 1);
            const mCat = cats[(i + base) % 3];
            return {
                id: `mock-${i}-${base}`,
                name: `${dict[mCat][(i + base) % dict[mCat].length]} in ${city}`,
                dates: { start: { localDate: evD.toISOString().split("T")[0], localTime: `${18 + (i % 4)}:00:00` } },
                _embedded: { venues: [{ name: `${city} ${vns[mCat][(i + base) % vns[mCat].length]}`, city: { name: city } }] },
                classifications: [{ segment: { name: mCat.charAt(0).toUpperCase() + mCat.slice(1) } }],
                images: [{ url: imgHash[mCat] }],
                priceRanges: [{ min: 25 + ((i + base) % 50), max: 100 + ((i + base) % 100) }],
                url: "#"
            };
        });
    }

    async executeHolidays() {
        if (!this.appState.countryCode) {
            NotificationUI.trigger("Please select a country from the dashboard", "warning");
            return;
        }
        NotificationUI.beginLoader("Loading holidays...");
        try {
            const data = await HttpProvider.fetchJson(`${AppConfig.API_DATE}/PublicHolidays/${this.appState.year}/${this.appState.countryCode}`);
            this.renderHolidaysPage(data);
        } catch {
            NotificationUI.trigger("Failed to load holidays", "error");
        }
        NotificationUI.endLoader();
    }

    renderHolidaysPage(list) {
        const box = document.getElementById("holidays-content");
        if (list.length === 0) {
            box.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon"><i class="fa-solid fa-calendar-xmark"></i></div>
                    <h3>No Holidays Found</h3>
                    <p>No public holidays found for ${this.appState.year}</p>
                </div>
            `;
            return;
        }
        box.innerHTML = list.map(itm => {
            const d = new Date(itm.date);
            const isSaved = this.savedItineraries.some(x => x.type === "holiday" && x.data.date === itm.date && x.data.name === itm.name);
            return `
                <div class="holiday-card">
                    <div class="holiday-card-header">
                        <div class="holiday-date-box">
                            <span class="day">${d.getDate()}</span>
                            <span class="month">${d.toLocaleString("en-US", { month: "short" })}</span>
                        </div>
                        <div class="holiday-card-actions">
                            <button class="holiday-action-btn ${isSaved ? "saved" : ""}" onclick='window.AppInstance.plansManager.addPlan("holiday", ${JSON.stringify(itm).replace(/"/g, "&quot;")})'>
                                <i class="fa-${isSaved ? "solid" : "regular"} fa-heart"></i>
                            </button>
                        </div>
                    </div>
                    <h3>${itm.localName}</h3>
                    <p class="holiday-name">${itm.name}</p>
                    <div class="holiday-card-footer">
                        <span class="holiday-day-badge">
                            <i class="fa-regular fa-calendar"></i>
                            ${UtilityService.getWeekdayName(itm.date)}
                        </span>
                        ${itm.types ? `
                            <div class="holiday-types">
                                ${itm.types.slice(0, 2).map(t => `<span class="holiday-type-badge">${t}</span>`).join("")}
                            </div>
                        ` : ""}
                    </div>
                </div>
            `;
        }).join("");
    }

    async executeEvents() {
        if (!this.appState.countryCode) { NotificationUI.trigger("Please select a country from the dashboard", "warning"); return; }
        if (!this.appState.cityName) { NotificationUI.trigger("Could not determine city location", "warning"); return; }
        NotificationUI.beginLoader("Loading events...");
        try {
            const data = await this.fetchTicketmasterEvents(this.appState.cityName.replace(" (Capital)", ""), this.appState.countryCode, "");
            this.eventList = data;
            this.renderEventsPage(data);
        } catch {
            NotificationUI.trigger("Failed to load events", "error");
        }
        NotificationUI.endLoader();
    }

    renderEventsPage(list) {
        const box = document.getElementById("events-content");
        if (list.length === 0) {
            box.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon"><i class="fa-solid fa-ticket"></i></div>
                    <h3>No Events Found</h3>
                    <p>No events found for this location</p>
                </div>
            `;
            return;
        }
        box.innerHTML = list.map(itm => {
            const cat = item.classifications?.[0]?.segment?.name || "Event";
            const vn = itm._embedded?.venues?.[0]?.name || "TBA";
            const vc = itm._embedded?.venues?.[0]?.city?.name || "";
            const dt = itm.dates?.start?.localDate || "";
            const tm = itm.dates?.start?.localTime?.slice(0, 5) || "";
            const img = itm.images?.find(x => x.width > 300)?.url || itm.images?.[0]?.url || this.imageManager.getFallback(cat.toLowerCase());
            const isSaved = this.savedItineraries.some(x => x.type === "event" && x.data.id === itm.id);
            const lnk = itm.url || "#";
            return `
                <div class="event-card">
                    <div class="event-card-image">
                        <img src="${img}" alt="${itm.name}" loading="lazy">
                        <span class="event-card-category">${cat}</span>
                        <button class="event-card-save ${isSaved ? "saved" : ""}" onclick='window.AppInstance.plansManager.addPlan("event", ${JSON.stringify(itm).replace(/"/g, "&quot;")})'>
                            <i class="fa-${isSaved ? "solid" : "regular"} fa-heart"></i>
                        </button>
                    </div>
                    <div class="event-card-body">
                        <h3>${itm.name}</h3>
                        <div class="event-card-info">
                            <div><i class="fa-regular fa-calendar"></i>${UtilityService.formatDate(dt)}${tm ? ` at ${tm}` : ""}</div>
                            <div><i class="fa-solid fa-location-dot"></i>${vn}${vc ? `, ${vc}` : ""}</div>
                        </div>
                        <div class="event-card-footer">
                            <button class="btn-event" onclick='window.AppInstance.plansManager.addPlan("event", ${JSON.stringify(itm).replace(/"/g, "&quot;")})'>
                                <i class="fa-regular fa-heart"></i> Save
                            </button>
                            <a href="${lnk}" target="_blank" rel="noopener noreferrer" class="btn-buy-ticket" ${lnk === "#" ? `onclick="event.preventDefault(); window.AppInstance.toast('Ticket link not available', 'info')"` : ""}>
                                <i class="fa-solid fa-ticket"></i> Buy Tickets
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }

    async executeWeather() {
        if (!this.appState.countryCode) { NotificationUI.trigger("Please select a country from the dashboard", "warning"); return; }
        if (!this.appState.cityLat || !this.appState.cityLon) { NotificationUI.trigger("Could not determine city location", "warning"); return; }
        NotificationUI.beginLoader("Loading weather...");
        try {
            const data = await HttpProvider.fetchJson(`${AppConfig.API_WEATHER}/forecast?latitude=${this.appState.cityLat}&longitude=${this.appState.cityLon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=auto`);
            this.renderWeatherPage(data);
        } catch {
            NotificationUI.trigger("Failed to load weather", "error");
        }
        NotificationUI.endLoader();
    }

    renderWeatherPage(data) {
        const box = document.getElementById("weather-content");
        if (!data || !data.daily) {
            box.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon"><i class="fa-solid fa-cloud-question"></i></div>
                    <h3>Weather Unavailable</h3>
                    <p>Could not load weather data</p>
                </div>
            `;
            return;
        }
        const { current: cur, daily: dal, hourly: hr } = data;
        const mainWc = UtilityService.mapWeatherCode(cur?.weather_code || dal.weather_code[0]);
        const mainTm = Math.round(cur?.temperature_2m || dal.temperature_2m_max[0]);
        const flTm = Math.round(cur?.apparent_temperature || dal.apparent_temperature_max?.[0] || mainTm);
        const hum = cur?.relative_humidity_2m || "N/A";
        const wnd = Math.round(cur?.wind_speed_10m || dal.wind_speed_10m_max[0]);
        const wndDir = UtilityService.convertWindDir(cur?.wind_direction_10m || dal.wind_direction_10m_dominant?.[0] || 0);
        const uvi = cur?.uv_index || dal.uv_index_max?.[0] || 0;
        const hi = Math.round(dal.temperature_2m_max[0]);
        const lo = Math.round(dal.temperature_2m_min[0]);
        const prcp = dal.precipitation_sum?.[0] || 0;
        const pop = dal.precipitation_probability_max[0] || 0;
        
        const sRise = dal.sunrise?.[0] ? UtilityService.formatTime12(dal.sunrise[0]) : "N/A";
        const sSet = dal.sunset?.[0] ? UtilityService.formatTime12(dal.sunset[0]) : "N/A";
        
        const nowHr = new Date().getHours();
        const hrTimes = hr?.time?.slice(nowHr, nowHr + 24) || [];
        const hrTemps = hr?.temperature_2m?.slice(nowHr, nowHr + 24) || [];
        const hrCodes = hr?.weather_code?.slice(nowHr, nowHr + 24) || [];
        const hrPops = hr?.precipitation_probability?.slice(nowHr, nowHr + 24) || [];
        
        const themeMap = c => {
            if ([0, 1].includes(c)) return "weather-sunny";
            if ([2, 3].includes(c)) return "weather-cloudy";
            if ([45, 48].includes(c)) return "weather-foggy";
            if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(c)) return "weather-rainy";
            if ([71, 73, 75].includes(c)) return "weather-snowy";
            if ([95, 96, 99].includes(c)) return "weather-stormy";
            return "weather-default";
        };

        const theme = themeMap(cur?.weather_code || dal.weather_code[0]);
        const uvCat = UtilityService.extractUVCategory(uvi);

        box.innerHTML = `
            <div class="weather-hero-card ${theme}">
                <div class="weather-hero-bg"></div>
                <div class="weather-hero-content">
                    <div class="weather-location">
                        <i class="fa-solid fa-location-dot"></i>
                        <span>${(this.appState.cityName || "").replace(" (Capital)", "") || "Unknown Location"}</span>
                        <span class="weather-time">${new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}</span>
                    </div>
                    <div class="weather-hero-main">
                        <div class="weather-hero-left">
                            <div class="weather-hero-icon"><i class="fa-solid ${mainWc.icon}"></i></div>
                            <div class="weather-hero-temp">
                                <span class="temp-value">${mainTm}</span>
                                <span class="temp-unit">°C</span>
                            </div>
                        </div>
                        <div class="weather-hero-right">
                            <div class="weather-condition">${mainWc.desc}</div>
                            <div class="weather-feels">Feels like ${flTm}°C</div>
                            <div class="weather-high-low">
                                <span class="high"><i class="fa-solid fa-arrow-up"></i> ${hi}°</span>
                                <span class="low"><i class="fa-solid fa-arrow-down"></i> ${lo}°</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="weather-details-grid">
                <div class="weather-detail-card">
                    <div class="detail-icon humidity"><i class="fa-solid fa-droplet"></i></div>
                    <div class="detail-info">
                        <span class="detail-label">Humidity</span>
                        <span class="detail-value">${hum}%</span>
                    </div>
                    <div class="detail-bar"><div class="detail-bar-fill" style="width: ${hum}%"></div></div>
                </div>
                <div class="weather-detail-card">
                    <div class="detail-icon wind"><i class="fa-solid fa-wind"></i></div>
                    <div class="detail-info">
                        <span class="detail-label">Wind</span>
                        <span class="detail-value">${wnd} km/h</span>
                    </div>
                    <div class="detail-extra">${wndDir}</div>
                </div>
                <div class="weather-detail-card">
                    <div class="detail-icon uv"><i class="fa-solid fa-sun"></i></div>
                    <div class="detail-info">
                        <span class="detail-label">UV Index</span>
                        <span class="detail-value">${Math.round(uvi)}</span>
                    </div>
                    <div class="detail-extra uv-level ${uvCat.class}">${uvCat.text}</div>
                </div>
                <div class="weather-detail-card">
                    <div class="detail-icon precip"><i class="fa-solid fa-cloud-rain"></i></div>
                    <div class="detail-info">
                        <span class="detail-label">Precipitation</span>
                        <span class="detail-value">${pop}%</span>
                    </div>
                    <div class="detail-extra">${prcp}mm expected</div>
                </div>
                <div class="weather-detail-card sunrise-sunset">
                    <div class="sun-times-visual">
                        <div class="sun-time sunrise">
                            <i class="fa-solid fa-sunrise"></i>
                            <span class="sun-label">Sunrise</span>
                            <span class="sun-value">${sRise}</span>
                        </div>
                        <div class="sun-arc">
                            <div class="sun-arc-path"></div>
                            <div class="sun-position" style="--sun-progress: ${UtilityService.calculateSunProgress(dal.sunrise?.[0], dal.sunset?.[0])}%"></div>
                        </div>
                        <div class="sun-time sunset">
                            <i class="fa-solid fa-sunset"></i>
                            <span class="sun-label">Sunset</span>
                            <span class="sun-value">${sSet}</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="weather-section">
                <h3 class="weather-section-title"><i class="fa-solid fa-clock"></i> Hourly Forecast</h3>
                <div class="hourly-scroll">
                    ${hrTimes.slice(0, 24).map((tmStr, ix) => {
                        const isNow = ix === 0;
                        const hrNum = new Date(tmStr).getHours();
                        const wcO = UtilityService.mapWeatherCode(hrCodes[ix] || 0);
                        const tO = Math.round(hrTemps[ix] || 0);
                        const pO = hrPops[ix] || 0;
                        return `
                            <div class="hourly-item ${isNow ? "now" : ""}">
                                <span class="hourly-time">${isNow ? "Now" : UtilityService.formatHourAMPM(hrNum)}</span>
                                <div class="hourly-icon"><i class="fa-solid ${wcO.icon}"></i></div>
                                <span class="hourly-temp">${tO}°</span>
                                ${pO > 0 ? `<span class="hourly-precip"><i class="fa-solid fa-droplet"></i> ${pO}%</span>` : ""}
                            </div>
                        `;
                    }).join("")}
                </div>
            </div>
            
            <div class="weather-section">
                <h3 class="weather-section-title"><i class="fa-solid fa-calendar-week"></i> 7-Day Forecast</h3>
                <div class="forecast-list">
                    ${dal.time.map((tmStr, ix) => {
                        const isToday = ix === 0;
                        const dtObj = new Date(tmStr);
                        const wcD = UtilityService.mapWeatherCode(dal.weather_code[ix]);
                        const hiD = Math.round(dal.temperature_2m_max[ix]);
                        const loD = Math.round(dal.temperature_2m_min[ix]);
                        const popD = dal.precipitation_probability_max[ix] || 0;
                        return `
                            <div class="forecast-day ${isToday ? "today" : ""}">
                                <div class="forecast-day-name">
                                    <span class="day-label">${isToday ? "Today" : dtObj.toLocaleDateString("en-US", { weekday: "short" })}</span>
                                    <span class="day-date">${dtObj.getDate()} ${dtObj.toLocaleDateString("en-US", { month: "short" })}</span>
                                </div>
                                <div class="forecast-icon"><i class="fa-solid ${wcD.icon}"></i></div>
                                <div class="forecast-temps">
                                    <span class="temp-max">${hiD}°</span>
                                    <span class="temp-min">${loD}°</span>
                                </div>
                                <div class="forecast-precip">
                                    ${popD > 0 ? `<i class="fa-solid fa-droplet"></i><span>${popD}%</span>` : ""}
                                </div>
                            </div>
                        `;
                    }).join("")}
                </div>
            </div>
        `;
    }

    async executeLongWeekends() {
        if (!this.appState.countryCode) { NotificationUI.trigger("Please select a country from the dashboard", "warning"); return; }
        NotificationUI.beginLoader("Finding long weekends...");
        try {
            const data = await HttpProvider.fetchJson(`${AppConfig.API_DATE}/LongWeekend/${this.appState.year}/${this.appState.countryCode}`);
            this.renderLongWeekendsPage(data);
        } catch {
            NotificationUI.trigger("Failed to load long weekends", "error");
        }
        NotificationUI.endLoader();
    }

    renderLongWeekendsPage(list) {
        const box = document.getElementById("lw-content");
        if (list.length === 0) {
            box.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon"><i class="fa-solid fa-umbrella-beach"></i></div>
                    <h3>No Long Weekends</h3>
                    <p>No long weekends found for ${this.appState.year}</p>
                </div>
            `;
            return;
        }
        box.innerHTML = list.map((itm, ix) => {
            const isSaved = this.savedItineraries.some(x => x.type === "longweekend" && x.data.startDate === itm.startDate);
            
            const renderDays = () => {
                const arr = [];
                const d = new Date(itm.startDate);
                for (let i = 0; i < Math.min(itm.dayCount, 5); i++) {
                    const pd = new Date(d);
                    pd.setDate(pd.getDate() + i);
                    const n = pd.toLocaleDateString("en-US", { weekday: "short" });
                    const dt = pd.getDate();
                    const wk = pd.getDay();
                    const isWk = wk === 0 || wk === 6;
                    arr.push(`
                        <div class="lw-day ${isWk ? "weekend" : ""}">
                            <span class="name">${n}</span>
                            <span class="num">${dt}</span>
                        </div>
                    `);
                }
                return arr.join("");
            };

            return `
                <div class="lw-card">
                    <div class="lw-card-header">
                        <span class="lw-badge">
                            <i class="fa-solid fa-calendar-days"></i>
                            ${itm.dayCount} Days
                        </span>
                        <button class="holiday-action-btn ${isSaved ? "saved" : ""}" onclick='window.AppInstance.plansManager.addPlan("longweekend", ${JSON.stringify(itm).replace(/"/g, "&quot;")})'>
                            <i class="fa-${isSaved ? "solid" : "regular"} fa-heart"></i>
                        </button>
                    </div>
                    <h3>Long Weekend #${ix + 1}</h3>
                    <div class="lw-dates">
                        <i class="fa-regular fa-calendar"></i>
                        ${UtilityService.formatDate(itm.startDate)} - ${UtilityService.formatDate(itm.endDate)}
                    </div>
                    <div class="lw-info-box ${itm.needBridgeDay ? "warning" : "success"}">
                        <i class="fa-solid ${itm.needBridgeDay ? "fa-info-circle" : "fa-check-circle"}"></i>
                        ${itm.needBridgeDay ? "Requires taking a bridge day off" : "No extra days off needed!"}
                    </div>
                    <div class="lw-days-visual">
                        ${renderDays()}
                    </div>
                </div>
            `;
        }).join("");
    }

    async executeSunTimes() {
        if (!this.appState.countryCode) { NotificationUI.trigger("Please select a country from the dashboard", "warning"); return; }
        if (!this.appState.cityLat || !this.appState.cityLon) { NotificationUI.trigger("Could not determine city location", "warning"); return; }
        const dtStr = UtilityService.getISODateString(new Date());
        NotificationUI.beginLoader("Getting sun times...");
        try {
            const rx = await HttpProvider.fetchJson(`${AppConfig.API_SUN}?lat=${this.appState.cityLat}&lng=${this.appState.cityLon}&date=${dtStr}&formatted=0`);
            if (rx.status === "OK" && rx.results) {
                this.renderSunTimesPage(rx.results, this.appState.cityName, dtStr);
            } else {
                NotificationUI.trigger("Failed to get sun times", "error");
            }
        } catch {
            NotificationUI.trigger("Failed to load sun times", "error");
        }
        NotificationUI.endLoader();
    }

    renderSunTimesPage(data, cityLabel, dStr) {
        const box = document.getElementById("sun-times-content");
        if (!box) return;
        
        const tr = d => new Date(d).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
        const sr = tr(data.sunrise);
        const ss = tr(data.sunset);
        const sn = tr(data.solar_noon);
        const ctb = tr(data.civil_twilight_begin);
        const cte = tr(data.civil_twilight_end);
        
        const dl = data.day_length;
        const hr = Math.floor(dl / 3600);
        const mn = Math.floor((dl % 3600) / 60);
        const pct = (dl / 86400) * 100;
        
        const dd = new Date(dStr);
        const lngD = dd.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
        const dayN = dd.toLocaleDateString("en-US", { weekday: "long" });
        
        box.innerHTML = `
            <div class="sun-main-card">
                <div class="sun-main-header">
                    <div class="sun-location">
                        <h2><i class="fa-solid fa-location-dot"></i> ${cityLabel}</h2>
                        <p>Sun times for your selected location</p>
                    </div>
                    <div class="sun-date-display">
                        <div class="date">${lngD}</div>
                        <div class="day">${dayN}</div>
                    </div>
                </div>
                
                <div class="sun-times-grid">
                    <div class="sun-time-card dawn">
                        <div class="icon"><i class="fa-solid fa-moon"></i></div>
                        <div class="label">Dawn</div>
                        <div class="time">${ctb}</div>
                        <div class="sub-label">Civil Twilight</div>
                    </div>
                    <div class="sun-time-card sunrise">
                        <div class="icon"><i class="fa-solid fa-sun"></i></div>
                        <div class="label">Sunrise</div>
                        <div class="time">${sr}</div>
                        <div class="sub-label">Golden Hour Start</div>
                    </div>
                    <div class="sun-time-card noon">
                        <div class="icon"><i class="fa-solid fa-sun"></i></div>
                        <div class="label">Solar Noon</div>
                        <div class="time">${sn}</div>
                        <div class="sub-label">Sun at Highest</div>
                    </div>
                    <div class="sun-time-card sunset">
                        <div class="icon"><i class="fa-solid fa-sun"></i></div>
                        <div class="label">Sunset</div>
                        <div class="time">${ss}</div>
                        <div class="sub-label">Golden Hour End</div>
                    </div>
                    <div class="sun-time-card dusk">
                        <div class="icon"><i class="fa-solid fa-moon"></i></div>
                        <div class="label">Dusk</div>
                        <div class="time">${cte}</div>
                        <div class="sub-label">Civil Twilight</div>
                    </div>
                    <div class="sun-time-card daylight">
                        <div class="icon"><i class="fa-solid fa-hourglass-half"></i></div>
                        <div class="label">Day Length</div>
                        <div class="time">${hr}h ${mn}m</div>
                        <div class="sub-label">Total Daylight</div>
                    </div>
                </div>
            </div>
            
            <div class="day-length-card">
                <h3><i class="fa-solid fa-chart-pie"></i> Daylight Distribution</h3>
                <div class="day-progress">
                    <div class="day-progress-bar">
                        <div class="day-progress-fill" style="width: ${pct}%"></div>
                    </div>
                </div>
                <div class="day-length-stats">
                    <div class="day-stat">
                        <div class="value">${hr}h ${mn}m</div>
                        <div class="label">Daylight</div>
                    </div>
                    <div class="day-stat">
                        <div class="value">${pct.toFixed(1)}%</div>
                        <div class="label">of 24 Hours</div>
                    </div>
                    <div class="day-stat">
                        <div class="value">${24 - hr}h ${60 - mn}m</div>
                        <div class="label">Darkness</div>
                    </div>
                </div>
            </div>
        `;
    }

    async initCurrencies() {
        try {
            const rx = await HttpProvider.fetchJson(`${AppConfig.API_CURRENCY}/USD`);
            if (rx.conversion_rates) {
                this.currencyList = Object.keys(rx.conversion_rates).map(k => ({ code: k, name: AppConfig.CURRENCY_NAMES[k] || k }));
                this.currencyList.sort((a, b) => a.code.localeCompare(b.code));
            }
            
            const fN = document.getElementById("currency-from");
            const tN = document.getElementById("currency-to");
            if (fN && tN) {
                const mks = this.currencyList.map(c => `<option value="${c.code}">${c.code} - ${c.name}</option>`).join("");
                fN.innerHTML = mks;
                tN.innerHTML = mks;
                fN.value = "USD";
                tN.value = "EUR";
                this.dropdowns.buildCurrencyDropdown(fN, "currency-from");
                this.dropdowns.buildCurrencyDropdown(tN, "currency-to");
            }
            this.renderPopularCurrencies(rx);
        } catch {
            console.error("Currency init failed");
        }
    }

    renderPopularCurrencies(baseRates) {
        const pBox = document.getElementById("popular-currencies");
        if (!pBox) return;
        const popArr = [
            { code: "EUR", name: "Euro", flag: "eu" },
            { code: "GBP", name: "British Pound", flag: "gb" },
            { code: "EGP", name: "Egyptian Pound", flag: "eg" },
            { code: "AED", name: "UAE Dirham", flag: "ae" },
            { code: "SAR", name: "Saudi Riyal", flag: "sa" },
            { code: "JPY", name: "Japanese Yen", flag: "jp" },
            { code: "CAD", name: "Canadian Dollar", flag: "ca" },
            { code: "INR", name: "Indian Rupee", flag: "in" }
        ];
        if (baseRates.conversion_rates) {
            pBox.innerHTML = popArr.map(p => {
                const r = baseRates.conversion_rates[p.code];
                return `
                    <div class="popular-currency-card" onclick="window.AppInstance.triggerQuickConvert('${p.code}')">
                        <img src="https://flagcdn.com/w40/${p.flag}.png" alt="${p.code}" class="flag">
                        <div class="info">
                            <div class="code">${p.code}</div>
                            <div class="name">${p.name}</div>
                        </div>
                        <div class="rate">${r ? r.toFixed(4) : "-"}</div>
                    </div>
                `;
            }).join("");
        } else {
            pBox.innerHTML = '<p style="text-align: center; color: var(--slate-500); padding: 20px;">Failed to load rates</p>';
        }
    }

    async processConversion() {
        const amt = parseFloat(document.getElementById("currency-amount").value);
        const fc = document.getElementById("currency-from").value;
        const tc = document.getElementById("currency-to").value;
        
        if (!amt || !fc || !tc) { NotificationUI.trigger("Please fill in all fields", "error"); return; }
        NotificationUI.beginLoader("Converting...");
        try {
            const rx = await HttpProvider.fetchJson(`${AppConfig.API_CURRENCY}/${fc}`);
            if (rx.conversion_rates && rx.conversion_rates[tc]) {
                const rr = rx.conversion_rates[tc];
                const rt = amt * rr;
                document.getElementById("result-from-amount").textContent = amt.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                document.getElementById("result-from-code").textContent = fc;
                document.getElementById("result-to-amount").textContent = rt.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
                document.getElementById("result-to-code").textContent = tc;
                document.getElementById("rate-from").textContent = fc;
                document.getElementById("rate-value").textContent = rr.toFixed(6);
                document.getElementById("rate-to").textContent = tc;
                document.getElementById("rate-date").textContent = `Last updated: ${rx.time_last_update_utc ? new Date(rx.time_last_update_utc).toLocaleDateString() : "Today"}`;
                document.getElementById("currency-result").classList.remove("hidden");
            } else {
                NotificationUI.trigger("Currency not supported", "error");
            }
        } catch {
            NotificationUI.trigger("Failed to convert currency", "error");
        }
        NotificationUI.endLoader();
    }

    flipCurrencies() {
        const fcNode = document.getElementById("currency-from");
        const tcNode = document.getElementById("currency-to");
        const fv = fcNode.value;
        const tv = tcNode.value;
        fcNode.value = tv;
        tcNode.value = fv;
        this.dropdowns.forceCurrencySelection("currency-from", tv);
        this.dropdowns.forceCurrencySelection("currency-to", fv);
    }

    triggerQuickConvert(code) {
        const tcNode = document.getElementById("currency-to");
        tcNode.value = code;
        this.dropdowns.forceCurrencySelection("currency-to", code);
        this.processConversion();
    }

    exposeGlobals() {
        window.clearGlobalSelection = () => this.clearGlobalSelections();
        window.performSearch = () => this.discoverDestinations();
        window.loadHolidays = () => this.executeHolidays();
        window.loadEvents = () => this.executeEvents();
        window.loadWeather = () => this.executeWeather();
        window.loadLongWeekends = () => this.executeLongWeekends();
        window.filterDiscoverEvents = (fl) => {
            document.querySelectorAll(".events-filters .filter-chip").forEach(el => el.classList.toggle("active", el.dataset.filter === fl));
            document.querySelectorAll(".event-item").forEach(el => {
                if (fl === "all" || el.dataset.category === fl) el.style.display = "flex";
                else el.style.display = "none";
            });
        };
        window.filterResultsTab = (tb) => {
            document.querySelectorAll(".result-tab").forEach(el => el.classList.toggle("active", el.dataset.tab === tb));
            document.querySelectorAll(".result-column").forEach(el => {
                if (tb === "all") el.style.display = "block";
                else el.style.display = el.dataset.type === tb ? "block" : "none";
            });
        };
        window.savePlan = (t, d) => this.plansManager.addPlan(t, d);
        window.removePlan = (i) => this.plansManager.removeNode(i);
        window.clearAllPlans = () => this.plansManager.clearWorkspace();
        window.exportPlans = () => {
            if (this.savedItineraries.length === 0) { NotificationUI.trigger("No plans to export", "error"); return; }
            LocalStorageController.downloadPlans(this.savedItineraries);
            NotificationUI.trigger("Plans exported!", "success");
        };
        window.filterPlans = (fl) => this.plansManager.filterUI(fl);
        window.closeModal = () => {
            const m = document.getElementById("modal-overlay");
            if (m) m.classList.add("hidden");
        };
        window.convertCurrency = () => this.processConversion();
        window.swapCurrencies = () => this.flipCurrencies();
        window.quickConvert = (c) => this.triggerQuickConvert(c);
        window.loadDashboardBorderCountry = (c) => this.dashboardManager.loadBorderCountry(c);
        window.loadSunTimes = () => this.executeSunTimes();
        window.searchDestination = (c, ct) => this.jumpToDestination(c, ct);
        window.toast = (msg, severity) => NotificationUI.trigger(msg, severity);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const app = new MainApplication();
    app.exposeGlobals();
    app.bootstrap();
});