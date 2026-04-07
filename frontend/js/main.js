// SocialForge AI - Main Application

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

async function initApp() {
    // Render initial stats
    renderStats();
    renderContentItems(Dashboard.content);

    // Setup filters
    document.getElementById('content-filter').addEventListener('change', filterContent);
    document.getElementById('period-filter').addEventListener('change', filterContent);

    // Setup AI Insights button
    const btn = document.getElementById('generate-insights-btn');
    btn.addEventListener('click', generateInsights);

    // Show loading state initially
    renderInsights([{ title: 'Carregando...', description: 'Buscando dados do servidor...' }]);
}

async function generateInsights() {
    const btn = document.getElementById('generate-insights-btn');
    const container = document.getElementById('ai-insights-content');

    btn.disabled = true;
    btn.textContent = 'Gerando...';

    try {
        // Simulate API call (replace with real API when backend ready)
        const insights = await mockGetInsights();
        renderInsights(insights);
    } catch (error) {
        container.innerHTML = `
            <div class="insight-item" style="border-color: #ef4444;">
                <div class="insight-title" style="color: #ef4444;">Erro</div>
                <div class="insight-text">Não foi possível gerar insights: ${error.message}</div>
            </div>
        `;
    } finally {
        btn.disabled = false;
        btn.textContent = 'Gerar Insights IA';
    }
}

async function mockGetInsights() {
    // Simulate async API call
    await new Promise(resolve => setTimeout(resolve, 800));

    const insights = [
        {
            title: 'Melhor horário para postar',
            description: 'Seu público está mais ativo entre 19h e 22h. Agende posts neste período para aumentar o alcance em até 35%.'
        },
        {
            title: 'Tendência de engajamento',
            description: 'Vídeos curtos (15-30s) estão performando 2x melhor que posts estáticos. Foque em conteúdo dinâmico.'
        },
        {
            title: 'Recomendação de conteúdo',
            description: 'O tópico "dicas rápidas" gera 40% mais salvamentos. Crie uma série focada nesse formato.'
        },
        {
            title: 'Alerta de hollow',
            description: 'Engajamento abaixo da média nos últimos 3 dias. Considere reverter conteúdo ou promover posts antigos que performaram bem.'
        }
    ];

    return insights;
}

// Fallback for static mode (when API not available)
function initStaticMode() {
    console.log('Running in static mode without API');
    renderInsights([
        { title: 'Modo Offline', description: 'API backend não disponível. Execute o backend Node.js em http://localhost:3000 para habilitar insights.' }
    ]);
}