require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve estáticos em produção
if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.join(__dirname, '../../frontend')));
}

// ========== ROTAS API ==========

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Analytics globais
app.get('/api/analytics', (req, res) => {
    const period = req.query.period || '7d';
    // Simula dados baseados no período
    const multiplier = period === '7d' ? 1 : period === '30d' ? 4 : 12;

    const data = {
        period,
        totalFollowers: 12847 * multiplier,
        totalEngagement: 45231 * multiplier,
        totalImpressions: 248900 * multiplier,
        engagementRate: 3.4 + (Math.random() * 2 - 1),
        topPlatforms: [
            { platform: 'Instagram', score: 85 },
            { platform: 'TikTok', score: 72 },
            { platform: 'Youtube', score: 65 }
        ]
    };

    res.json(data);
});

// Lista de conteúdos
app.get('/api/content', (req, res) => {
    const platform = req.query.platform || 'all';
    const period = req.query.period || '7d';

    const allContent = [
        {
            id: 1,
            title: "TikTok: Como crescer em 2026",
            platform: "TikTok",
            views: 45231,
            likes: 4230,
            shares: 856,
            comments: 234,
            period: "7d",
            date: "2026-04-07"
        },
        {
            id: 2,
            title: "Instagram Reels: Guia Completo",
            platform: "Instagram",
            views: 32100,
            likes: 2845,
            shares: 432,
            comments: 156,
            period: "7d",
            date: "2026-04-06"
        },
        {
            id: 3,
            title: "Youtube: SEO para Iniciantes",
            platform: "Youtube",
            views: 18234,
            likes: 1567,
            shares: 234,
            comments: 89,
            period: "30d",
            date: "2026-04-01"
        },
        {
            id: 4,
            title: "LinkedIn: Personal Branding",
            platform: "LinkedIn",
            views: 12500,
            likes: 890,
            shares: 567,
            comments: 203,
            period: "90d",
            date: "2026-01-15"
        },
        {
            id: 5,
            title: "Twitter: threads virais",
            platform: "Twitter",
            views: 28900,
            likes: 3420,
            shares: 1234,
            comments: 567,
            period: "7d",
            date: "2026-04-05"
        }
    ];

    let filtered = allContent;

    if (platform !== 'all') {
        filtered = filtered.filter(c => c.platform.toLowerCase() === platform);
    }

    if (period !== 'all') {
        filtered = filtered.filter(c => c.period === period);
    }

    res.json(filtered);
});

// Insights IA (mock)
app.get('/api/insights', async (req, res) => {
    // Simula um delay de processamento
    await new Promise(resolve => setTimeout(resolve, 500));

    const insights = [
        {
            id: 1,
            title: "Melhor horário para postar",
            description: "Seu público está mais ativo entre 19h e 22h. Agende posts neste período para aumentar o alcance em até 35%.",
            confidence: 0.92,
            category: "timing"
        },
        {
            id: 2,
            title: "Tendência de engajamento",
            description: "Vídeos curtos (15-30s) estão performando 2x melhor que posts estáticos. Foque em conteúdo dinâmico.",
            confidence: 0.87,
            category: "content"
        },
        {
            id: 3,
            title: "Recomendação de conteúdo",
            description: "O tópico 'dicas rápidas' gera 40% mais salvamentos. Crie uma série focada nesse formato.",
            confidence: 0.84,
            category: "topic"
        },
        {
            id: 4,
            title: "Alerta de hollow",
            description: "Engajamento abaixo da média nos últimos 3 dias. Considere reverter conteúdo ou promover posts antigos que performaram bem.",
            confidence: 0.78,
            category: "alert"
        },
        {
            id: 5,
            title: "Crescimento de seguidores",
            description: "Média de crescimento: +150/dia. Mantendo esse ritmo, você atingirá 15k em 2 semanas.",
            confidence: 0.91,
            category: "growth"
        }
    ];

    res.json(insights);
});

// ========== SERVIÇO STATIC FRONTEND ==========

// Em produção, servir o frontend para qualquer rota não-API
if (process.env.NODE_ENV === 'production') {
    app.get('*', (req, res) => {
        res.sendFile(path.join(__dirname, '../../frontend/index.html'));
    });
}

// ========== START ==========
app.listen(PORT, () => {
    console.log(`🚀 SocialForge AI Backend rodando em http://localhost:${PORT}`);
    console.log(`📊 API: http://localhost:${PORT}/api`);
    console.log(`🔧 Modo: ${process.env.NODE_ENV || 'development'}`);
});