// ============================================
// CONTATO / REDES SOCIAIS - NEXUS TRADER
// CSS EMBUTIDO NO JAVASCRIPT
// ============================================

function loadContactSection() {
    const container = document.getElementById('contactSection');
    if (!container) return;
    
    // CSS embutido
    const styles = `
        <style>
            .contact-container {
                max-width: 1200px;
                margin: 0 auto;
                animation: fadeInContact 0.5s ease;
            }
            
            @keyframes fadeInContact {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            /* Header */
            .contact-header {
                text-align: center;
                margin-bottom: 2rem;
            }
            
            .contact-header h2 {
                font-size: 2rem;
                background: linear-gradient(135deg, #c084fc, #3b82f6);
                -webkit-background-clip: text;
                background-clip: text;
                color: transparent;
                display: inline-flex;
                align-items: center;
                gap: 12px;
            }
            
            .contact-header p {
                color: #8ca3cf;
                margin-top: 0.5rem;
            }
            
            /* Cards de Redes Sociais */
            .social-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                gap: 1.5rem;
                margin-bottom: 2rem;
            }
            
            .social-card {
                background: rgba(18, 25, 45, 0.7);
                backdrop-filter: blur(10px);
                border-radius: 24px;
                padding: 1.5rem;
                text-align: center;
                border: 1px solid rgba(59, 130, 246, 0.3);
                transition: all 0.3s ease;
                cursor: pointer;
                position: relative;
                overflow: hidden;
            }
            
            .social-card:hover {
                transform: translateY(-5px) scale(1.02);
                border-color: #3b82f6;
                box-shadow: 0 15px 35px -10px rgba(59, 130, 246, 0.4);
            }
            
            .social-card::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: radial-gradient(circle at 30% 10%, rgba(255,255,255,0.1) 0%, transparent 80%);
                pointer-events: none;
            }
            
            .social-icon {
                width: 70px;
                height: 70px;
                margin: 0 auto 1rem;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 20px;
                font-size: 2rem;
                transition: all 0.3s;
            }
            
            .social-card:hover .social-icon {
                transform: scale(1.1);
            }
            
            .social-card h3 {
                font-size: 1.2rem;
                margin-bottom: 0.5rem;
                color: #cbd5e6;
            }
            
            .social-card p {
                color: #94a3b8;
                font-size: 0.8rem;
                margin-bottom: 1rem;
            }
            
            .social-followers {
                display: inline-block;
                background: rgba(34, 197, 94, 0.2);
                color: #4ade80;
                padding: 0.2rem 0.8rem;
                border-radius: 20px;
                font-size: 0.7rem;
                font-weight: 600;
            }
            
            /* Cores específicas das redes */
            .social-icon.github { background: linear-gradient(135deg, #1e293b, #0f172a); color: #ffffff; border: 1px solid #334155; }
            .social-icon.linkedin { background: linear-gradient(135deg, #0077b5, #005582); color: white; }
            .social-icon.twitter { background: linear-gradient(135deg, #1DA1F2, #0d8bd9); color: white; }
            .social-icon.instagram { background: linear-gradient(135deg, #833AB4, #E4405F, #F77737); color: white; }
            .social-icon.discord { background: linear-gradient(135deg, #5865F2, #4752c4); color: white; }
            .social-icon.telegram { background: linear-gradient(135deg, #26A5E4, #1e8bc3); color: white; }
            .social-icon.whatsapp { background: linear-gradient(135deg, #25D366, #128C7E); color: white; }
            .social-icon.youtube { background: linear-gradient(135deg, #FF0000, #cc0000); color: white; }
            .social-icon.email { background: linear-gradient(135deg, #ea4335, #c5221f); color: white; }
            
            /* Cards de Informações de Contato */
            .info-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
                gap: 1rem;
                margin-bottom: 2rem;
            }
            
            .info-card {
                background: linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.05));
                border-radius: 20px;
                padding: 1.2rem;
                text-align: center;
                border: 1px solid rgba(59, 130, 246, 0.2);
                transition: all 0.3s;
            }
            
            .info-card:hover {
                transform: translateY(-3px);
                border-color: #3b82f6;
            }
            
            .info-icon {
                font-size: 2rem;
                color: #3b82f6;
                margin-bottom: 0.5rem;
            }
            
            .info-card h4 {
                color: #cbd5e6;
                margin-bottom: 0.3rem;
            }
            
            .info-card p, .info-card a {
                color: #94a3b8;
                font-size: 0.85rem;
                text-decoration: none;
                transition: color 0.2s;
            }
            
            .info-card a:hover {
                color: #3b82f6;
            }
            
            /* Newsletter */
            .newsletter-card {
                background: linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(139, 92, 246, 0.1));
                border-radius: 24px;
                padding: 1.5rem;
                text-align: center;
                border: 1px solid rgba(59, 130, 246, 0.3);
                margin-bottom: 1.5rem;
            }
            
            .newsletter-card h3 {
                color: #cbd5e6;
                margin-bottom: 0.5rem;
            }
            
            .newsletter-card p {
                color: #94a3b8;
                font-size: 0.85rem;
                margin-bottom: 1rem;
            }
            
            .newsletter-input-group {
                display: flex;
                gap: 0.5rem;
                max-width: 400px;
                margin: 0 auto;
            }
            
            .newsletter-input {
                flex: 1;
                background: #0f172a;
                border: 1px solid #2d3a5e;
                border-radius: 40px;
                padding: 0.8rem 1.2rem;
                color: white;
                outline: none;
            }
            
            .newsletter-input:focus {
                border-color: #3b82f6;
            }
            
            .newsletter-btn {
                background: linear-gradient(95deg, #3b82f6, #8b5cf6);
                border: none;
                padding: 0.8rem 1.5rem;
                border-radius: 40px;
                color: white;
                cursor: pointer;
                transition: all 0.2s;
            }
            
            .newsletter-btn:hover {
                transform: scale(1.02);
            }
            
            /* Mapa de Localização */
            .map-card {
                background: rgba(18, 25, 45, 0.7);
                border-radius: 24px;
                padding: 1rem;
                border: 1px solid rgba(59, 130, 246, 0.3);
                margin-bottom: 1.5rem;
            }
            
            .map-placeholder {
                background: linear-gradient(135deg, #0f172a, #020617);
                border-radius: 20px;
                height: 200px;
                display: flex;
                align-items: center;
                justify-content: center;
                color: #8ca3cf;
                gap: 10px;
                font-size: 0.9rem;
            }
            
            /* Footer da seção */
            .contact-footer {
                text-align: center;
                padding: 1rem;
                color: #4a5b83;
                font-size: 0.7rem;
            }
            
            /* Responsivo */
            @media (max-width: 768px) {
                .newsletter-input-group {
                    flex-direction: column;
                }
                
                .social-grid {
                    grid-template-columns: 1fr;
                }
            }
        </style>
    `;
    
    // HTML da seção
    const html = `
        ${styles}
        
        <div class="contact-container">
            <div class="contact-header">
                <h2>
                    <i class="fas fa-share-alt"></i>
                    Conecte-se Conosco
                </h2>
                <p>Redes sociais, contatos e informações da Nexus Trader</p>
            </div>
            
            <!-- Cards de Redes Sociais -->
            <div class="social-grid">
                <div class="social-card" onclick="window.open('https://github.com/nexustrader', '_blank')">
                    <div class="social-icon github"><i class="fab fa-github"></i></div>
                    <h3>GitHub</h3>
                    <p>Código aberto, projetos e contribuições</p>
                    <span class="social-followers"><i class="fas fa-star"></i> Star no repositório</span>
                </div>
                
                <div class="social-card" onclick="window.open('https://linkedin.com/company/nexustrader', '_blank')">
                    <div class="social-icon linkedin"><i class="fab fa-linkedin-in"></i></div>
                    <h3>LinkedIn</h3>
                    <p>Networking profissional e oportunidades</p>
                    <span class="social-followers"><i class="fas fa-building"></i> Empresa</span>
                </div>
                
                <div class="social-card" onclick="window.open('https://twitter.com/nexustrader', '_blank')">
                    <div class="social-icon twitter"><i class="fab fa-twitter"></i></div>
                    <h3>Twitter/X</h3>
                    <p>Notícias, análises e atualizações em tempo real</p>
                    <span class="social-followers"><i class="fas fa-chart-line"></i> Análises diárias</span>
                </div>
                
                <div class="social-card" onclick="window.open('https://instagram.com/nexustrader', '_blank')">
                    <div class="social-icon instagram"><i class="fab fa-instagram"></i></div>
                    <h3>Instagram</h3>
                    <p>Conteúdo visual e bastidores</p>
                    <span class="social-followers"><i class="fas fa-chart-simple"></i> Dicas rápidas</span>
                </div>
                
                <div class="social-card" onclick="window.open('https://discord.gg/nexustrader', '_blank')">
                    <div class="social-icon discord"><i class="fab fa-discord"></i></div>
                    <h3>Discord</h3>
                    <p>Comunidade exclusiva para traders</p>
                    <span class="social-followers"><i class="fas fa-users"></i> +1.500 membros</span>
                </div>
                
                <div class="social-card" onclick="window.open('https://t.me/nexustrader', '_blank')">
                    <div class="social-icon telegram"><i class="fab fa-telegram-plane"></i></div>
                    <h3>Telegram</h3>
                    <p>Sinais e alertas em tempo real</p>
                    <span class="social-followers"><i class="fas fa-bell"></i> Canal oficial</span>
                </div>
                
                <div class="social-card" onclick="window.open('https://wa.me/5511999999999', '_blank')">
                    <div class="social-icon whatsapp"><i class="fab fa-whatsapp"></i></div>
                    <h3>WhatsApp</h3>
                    <p>Suporte rápido e atendimento comercial</p>
                    <span class="social-followers"><i class="fas fa-headset"></i> Resposta rápida</span>
                </div>
                
                <div class="social-card" onclick="window.open('https://youtube.com/@nexustrader', '_blank')">
                    <div class="social-icon youtube"><i class="fab fa-youtube"></i></div>
                    <h3>YouTube</h3>
                    <p>Tutoriais, webinars e mentorias</p>
                    <span class="social-followers"><i class="fas fa-video"></i> Inscreva-se</span>
                </div>
            </div>
            
            <!-- Cards de Informações de Contato -->
            <div class="info-grid">
                <div class="info-card">
                    <div class="info-icon"><i class="fas fa-envelope"></i></div>
                    <h4>Email Comercial</h4>
                    <a href="mailto:comercial@nexustrader.com">comercial@nexustrader.com</a>
                </div>
                <div class="info-card">
                    <div class="info-icon"><i class="fas fa-headset"></i></div>
                    <h4>Suporte Técnico</h4>
                    <a href="mailto:suporte@nexustrader.com">suporte@nexustrader.com</a>
                </div>
                <div class="info-card">
                    <div class="info-icon"><i class="fas fa-phone-alt"></i></div>
                    <h4>Telefone</h4>
                    <p>+55 (11) 99999-9999</p>
                </div>
                <div class="info-card">
                    <div class="info-icon"><i class="fas fa-map-marker-alt"></i></div>
                    <h4>Endereço</h4>
                    <p>São Paulo - SP, Brasil</p>
                </div>
            </div>
            
            <!-- Newsletter -->
            <div class="newsletter-card">
                <h3><i class="fas fa-newspaper"></i> Receba Nossa Newsletter</h3>
                <p>Inscreva-se para receber dicas exclusivas, análises de mercado e novidades</p>
                <div class="newsletter-input-group">
                    <input type="email" id="newsletterEmail" class="newsletter-input" placeholder="Seu melhor email">
                    <button class="newsletter-btn" onclick="subscribeNewsletter()">
                        <i class="fas fa-paper-plane"></i> Inscrever
                    </button>
                </div>
            </div>
            
            <!-- Mapa de Localização -->
            <div class="map-card">
                <div class="map-placeholder">
                    <i class="fas fa-map-marker-alt" style="color: #ef4444; font-size: 1.5rem;"></i>
                    <span>São Paulo - SP, Brasil</span>
                    <i class="fas fa-building" style="color: #3b82f6;"></i>
                </div>
            </div>
            
            
        </div>
    `;
    
    container.innerHTML = html;
}

// Função para newsletter
function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail')?.value;
    
    if (!email || !email.includes('@')) {
        toast.warning('Digite um email válido!');
        return;
    }
    
    // Salvar no localStorage (simulação)
    const subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
    if (!subscribers.includes(email)) {
        subscribers.push(email);
        localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
        toast.success(`✅ Email ${email} inscrito com sucesso!`);
        document.getElementById('newsletterEmail').value = '';
    } else {
        toast.info('Este email já está inscrito!');
    }
}

// Função para compartilhar
function shareDashboard() {
    if (navigator.share) {
        navigator.share({
            title: 'Nexus Trader Dashboard',
            text: 'Venha conhecer o melhor dashboard para day trade!',
            url: window.location.href
        });
    } else {
        navigator.clipboard.writeText(window.location.href);
        toast.success('Link copiado! Compartilhe com seus amigos.');
    }
}

// Inicializar
function setupContact() {
    loadContactSection();
}

// Exportar funções
window.setupContact = setupContact;
window.subscribeNewsletter = subscribeNewsletter;
window.shareDashboard = shareDashboard;