// SocialForge AI - Dashboard Controller

const API_BASE = process.env.API_BASE || 'http://localhost:3000/api';

// Data held in this module (separated from JS logic)
const Dashboard = {
    stats: {
        followers: 12847,
        engagement: 45231,
        impressions: 248900,
        engagementRate: 3.4
    },

    content: [
        {
            id: 1,
            title: "TikTok: Como crescer em 2026",
            platform: "TikTok",
            views: 45231,
            likes: 4230,
            shares: 856,
            period: "7d"
        },
        {
            id: 2,
            title: "Instagram Reels: Guia Completo",
            platform: "Instagram",
            views: 32100,
            likes: 2845,
            shares: 432,
            period: "7d"
        },
        {
            id: 3,
            title: "Youtube: SEO para Iniciantes",
            platform: "Youtube",
            views: 18234,
            likes: 1567,
            shares: 234,
            period: "30d"
        }
    ],

    insights: []
};

function renderStats() {
    const formatters = {
        followers: (num) => num.toLocaleString('pt-BR'),
        engagement: (num) => num.toLocaleString('pt-BR'),
        impressions: (num) => num.toLocaleString('pt-BR'),
        engagementRate: (num) => `${num}%`
    };

    Object.keys(formatters).forEach(key => {
        const el = document.getElementById(`total-${key}`);
        if (el) el.textContent = formatters[key](Dashboard.stats[key]);
    });
}

function renderContentItems(items) {
    const grid = document.getElementById('content-grid');
    grid.innerHTML = items.map(item => `
        <div class="content-item" data-id="${item.id}">
            <div class="content-platform">${item.platform}</div>
            <div class="content-title">${item.title}</div>
            <div class="content-stats">
                <span>👁️ ${item.views.toLocaleString('pt-BR')}</span>
                <span>❤️ ${item.likes.toLocaleString('pt-BR')}</span>
                <span>↗️ ${item.shares.toLocaleString('pt-BR')}</span>
            </div>
        </div>
    `).join('');
}

function filterContent() {
    const platform = document.getElementById('content-filter').value;
    const period = document.getElementById('period-filter').value;

    let filtered = Dashboard.content;

    if (platform !== 'all') {
        filtered = filtered.filter(item => item.platform.toLowerCase() === platform);
    }

    if (period !== 'all') {
        filtered = filtered.filter(item => item.period === period);
    }

    renderContentItems(filtered);
}

// Search for insights in the enhanced version
function renderInsights(insights) {
    const container = document.getElementById('ai-insights-content');
    if (!insights || insights.length === 0) {
        container.innerHTML = '<p>Nenhum insight disponível. Clique em "Gerar Insights IA" acima.</p>';
        return;
    }
    container.innerHTML = insights.map(i => `
        <div class="insight-item">
            <div class="insight-title">${i.title}</div>
            <div class="insight-text">${i.description}</div>
        </div>
    `).join('');
}

// Export for use in main.js
window.Dashboard = Dashboard;
window.renderStats = renderStats;
window.renderContentItems = renderContentItems;
window.filterContent = filterContent;
window.renderInsights = renderInsights;