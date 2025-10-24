// URL da API de geolocalização por IP (ip-api.com)
    const API_URL = 'http://ip-api.com/json?fields=query,city,regionName,country,isp,timezone,status,message';
    
    // Referências dos Elementos
    const statusElement = document.getElementById('status');
    const ipElement = document.getElementById('ip-address');
    const locationElement = document.getElementById('location');
    const ispElement = document.getElementById('isp');
    const timezoneElement = document.getElementById('timezone');
    const localTimeElement = document.getElementById('current-local-time');
    const utcTimeElement = document.getElementById('current-utc-time');
    const osElement = document.getElementById('os-name');
    const browserElement = document.getElementById('browser-name');
    const deviceTypeElement = document.getElementById('device-type');
    const resolutionElement = document.getElementById('screen-resolution');


    // --- Funções de Detecção do Cliente (SO, Navegador, Dispositivo) ---

    function getBrowserAndOS() {
        const userAgent = navigator.userAgent;
        let os = 'Desconhecido';
        let browser = 'Desconhecido';

        // 1. Detectar SO
        if (/Win/.test(userAgent)) os = 'Windows';
        else if (/Mac/.test(userAgent)) os = 'macOS';
        else if (/Linux/.test(userAgent)) os = 'Linux';
        else if (/Android/.test(userAgent)) os = 'Android';
        else if (/iPhone|iPad|iPod/.test(userAgent)) os = 'iOS';
        
        // 2. Detectar Navegador
        if (userAgent.indexOf("Chrome") !== -1 && userAgent.indexOf("Edg") === -1) browser = 'Chrome';
        else if (userAgent.indexOf("Firefox") !== -1) browser = 'Firefox';
        else if (userAgent.indexOf("Edg") !== -1) browser = 'Edge';
        else if (userAgent.indexOf("Safari") !== -1 && userAgent.indexOf("Chrome") === -1) browser = 'Safari';
        else if (userAgent.indexOf("MSIE") !== -1 || userAgent.indexOf("Trident") !== -1) browser = 'IE';
        
        return { os, browser };
    }

    function getDeviceType() {
        const userAgent = navigator.userAgent.toLowerCase();
        
        if (/(tablet|ipad|playbook|silk)|(android(?!.*mobile))/i.test(userAgent)) {
            return "Tablet";
        }
        if (/mobile|iphone|ipod|blackberry|opera mini|windows phone|iemobile|android/i.test(userAgent)) {
            return "Celular";
        }
        return "Desktop/Laptop";
    }

    function getScreenResolution() {
        return `${window.screen.width}x${window.screen.height}`;
    }


    // --- Funções de Horário ---

    function updateLocalTime(timezone) {
        try {
            const now = new Date();
            // Formata a hora para o fuso horário retornado pela API
            const formattedTime = now.toLocaleTimeString('pt-BR', {
                timeZone: timezone,
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            localTimeElement.textContent = formattedTime;
        } catch (e) {
            localTimeElement.textContent = 'Não disponível (fuso inválido)';
        }
    }
    
    function updateUTCTime() {
        const now = new Date();
        const formattedTimeUTC = now.toLocaleTimeString('pt-BR', {
            timeZone: 'UTC',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        }) + ' UTC';
        utcTimeElement.textContent = formattedTimeUTC;
    }


    // --- Função Principal de Carregamento ---

    function loadClientDetails() {
        const { os, browser } = getBrowserAndOS();
        osElement.textContent = os;
        browserElement.textContent = browser;
        deviceTypeElement.textContent = getDeviceType();
        resolutionElement.textContent = getScreenResolution();
        
        // Inicializa o relógio UTC e o mantém atualizado
        updateUTCTime();
        setInterval(updateUTCTime, 1000);
    }
    
    async function getGeolocationDetails() {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();

            if (data.status === 'success') {
                statusElement.textContent = 'Informações obtidas com sucesso!';
                statusElement.classList.remove('loading');
                statusElement.classList.add('success');

                // Exibe Geolocalização
                ipElement.textContent = data.query;
                locationElement.textContent = `${data.city}, ${data.regionName}, ${data.country}`;
                ispElement.textContent = data.isp || 'N/A';
                
                // Exibe e Atualiza o Horário Local
                const timezone = data.timezone;
                timezoneElement.textContent = timezone;
                updateLocalTime(timezone);
                setInterval(() => updateLocalTime(timezone), 1000);

            } else {
                // Erro na API
                statusElement.textContent = 'Erro na API de Geolocalização: ' + (data.message || 'Status de falha.');
                statusElement.classList.remove('loading');
                statusElement.classList.add('error');
            }

        } catch (error) {
            // Erro de Rede/Requisição
            console.error('Erro na requisição da API:', error);
            statusElement.textContent = 'Erro de rede ou na requisição da API.';
            statusElement.classList.remove('loading');
            statusElement.classList.add('error');
        }
    }

    // Chama as funções ao carregar a página
    window.onload = () => {
        loadClientDetails();
        getGeolocationDetails();
    };