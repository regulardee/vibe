/**
 * VIBE - Wedding Party App
 * Core Application Logic with Dynamic Data Simulation
 */

// Dynamic Data Generator
const VibeData = {
    // Nigerian name pools for realistic user simulation
    firstNames: ['Chinedu', 'Tolu', 'Adebayo', 'Ngozi', 'Emeka', 'Funke', 'Obinna', 'Aisha', 'Kemi', 'Segun', 'Uchenna', 'Bola', 'Chidi', 'Amaka', 'Yemi', 'Ifeanyi', 'Chioma', 'Damilola', 'Olumide', 'Nkechi'],
    lastNames: ['Okeke', 'Adeyemi', 'Okonkwo', 'Ibrahim', 'Eze', 'Okafor', 'Williams', 'Johnson', 'Abubakar', 'Nnamdi', 'Oluwaseun', 'Chukwu', 'Adeleke', 'Balogun', 'Obi'],
    titles: ['Chief', 'Dr.', 'Engr.', 'Pastor', 'Alhaji', 'Madam', 'Mr.', 'Mrs.', 'Sir', 'Lady', 'Big', 'VIP', 'Uncle', 'Aunty', ''],

    // Activity types with emojis
    activities: [
        { emoji: '🌫️', action: 'triggered the Fog Blast!', effect: 'fog' },
        { emoji: '🫧', action: 'sent a Bubble Storm!', effect: 'bubbles' },
        { emoji: '📢', action: 'hit the Hype Horn!', effect: 'horn' },
        { emoji: '🎉', action: 'contributed to Confetti!', effect: 'confetti' },
        { emoji: '💰', action: 'bought the Chairman Pack!', effect: 'purchase' },
        { emoji: '🔥', action: 'bought the Big Boy Pack!', effect: 'purchase' },
        { emoji: '🎟️', action: 'joined the party!', effect: 'join' },
        { emoji: '🎵', action: 'requested a song from DJ!', effect: 'dj' },
    ],

    // Generate random name
    getRandomName() {
        const useTitle = Math.random() > 0.4;
        const title = useTitle ? this.titles[Math.floor(Math.random() * this.titles.length)] : '';
        const firstName = this.firstNames[Math.floor(Math.random() * this.firstNames.length)];
        const useLast = Math.random() > 0.5;
        const lastName = useLast ? this.lastNames[Math.floor(Math.random() * this.lastNames.length)] : '';
        return `${title} ${firstName} ${lastName}`.trim().replace(/\s+/g, ' ');
    },

    // Generate random score
    getRandomScore(min = 100, max = 15000) {
        return Math.floor(Math.random() * (max - min) + min);
    },

    // Generate leaderboard data
    generateLeaderboard(count = 10) {
        const users = [];
        for (let i = 0; i < count; i++) {
            users.push({
                rank: i + 1,
                name: this.getRandomName(),
                score: this.getRandomScore(15000 - (i * 1200), 15000 - (i * 1000)),
                avatar: ['👑', '🔥', '💎', '⭐', '👤'][Math.min(i, 4)]
            });
        }
        // Sort by score descending
        users.sort((a, b) => b.score - a.score);
        users.forEach((u, i) => u.rank = i + 1);
        return users;
    },

    // Generate random activity
    getRandomActivity() {
        const activity = this.activities[Math.floor(Math.random() * this.activities.length)];
        return {
            ...activity,
            name: this.getRandomName(),
            time: new Date()
        };
    },

    // Generate activity feed
    generateActivityFeed(count = 10) {
        const feed = [];
        for (let i = 0; i < count; i++) {
            feed.push(this.getRandomActivity());
        }
        return feed;
    },

    // Simulate score change
    simulateScoreChange(currentScore) {
        const change = Math.floor(Math.random() * 500) - 100; // -100 to +400
        return Math.max(0, currentScore + change);
    }
};

// Live update manager
const LiveUpdates = {
    leaderboard: [],
    activityFeed: [],
    updateInterval: null,
    marqueeInterval: null,

    // Initialize with data
    init() {
        this.leaderboard = VibeData.generateLeaderboard(10);
        this.activityFeed = VibeData.generateActivityFeed(15);
        this.startUpdates();
    },

    // Start periodic updates
    startUpdates() {
        // Update leaderboard scores every 8-15 seconds
        this.updateInterval = setInterval(() => {
            this.updateScores();
            this.renderLeaderboard();
        }, 8000 + Math.random() * 7000);

        // Add new activity every 3-6 seconds
        this.marqueeInterval = setInterval(() => {
            this.addActivity();
        }, 3000 + Math.random() * 3000);
    },

    // Update random scores
    updateScores() {
        // Randomly update 2-4 users' scores
        const updateCount = Math.floor(Math.random() * 3) + 2;
        for (let i = 0; i < updateCount; i++) {
            const idx = Math.floor(Math.random() * this.leaderboard.length);
            const oldScore = this.leaderboard[idx].score;
            this.leaderboard[idx].score = VibeData.simulateScoreChange(oldScore);
        }
        // Re-sort and re-rank
        this.leaderboard.sort((a, b) => b.score - a.score);
        this.leaderboard.forEach((u, i) => u.rank = i + 1);
    },

    // Add new activity
    addActivity() {
        const newActivity = VibeData.getRandomActivity();
        this.activityFeed.unshift(newActivity);
        if (this.activityFeed.length > 20) {
            this.activityFeed.pop();
        }
        this.renderMarquee();
    },

    // Render leaderboard to DOM
    renderLeaderboard() {
        const listContainer = document.getElementById('top5List');
        if (!listContainer) return;

        // Sort users by coins descending
        // Note: VibeData.users is not defined in the provided context, assuming it should be this.leaderboard
        const topUsers = [...this.leaderboard].sort((a, b) => b.score - a.score).slice(0, 5);

        listContainer.innerHTML = topUsers.map((user, index) => {
            const rankClass = index < 3 ? `rank-${index + 1}` : '';
            const animDelay = `delay-${index + 1}`;
            return `
                <div class="leaderboard-strip animate-enter ${animDelay}">
                    <div class="rank-number ${rankClass}">${index + 1}</div>
                    <div class="user-name-strip">${user.name}</div>
                    <div class="user-score-strip">${user.score.toLocaleString()}</div>
                </div>
            `;
        }).join('');

        // Full leaderboard page - podium
        const name1 = document.getElementById('name1');
        const score1 = document.getElementById('score1');
        const score2 = document.getElementById('score2');
        const score3 = document.getElementById('score3');

        if (name1 && this.leaderboard[0]) {
            name1.textContent = this.leaderboard[0].name;
            score1.textContent = this.leaderboard[0].score.toLocaleString();
        }
        if (name2 && this.leaderboard[1]) {
            name2.textContent = this.leaderboard[1].name;
            score2.textContent = this.leaderboard[1].score.toLocaleString();
        }
        if (name3 && this.leaderboard[2]) {
            name3.textContent = this.leaderboard[2].name;
            score3.textContent = this.leaderboard[2].score.toLocaleString();
        }

        // Leaderboard list (4-10)
        const listEl = document.getElementById('leaderboardList');
        if (listEl) {
            listEl.innerHTML = this.leaderboard.slice(3, 10).map(user => `
                <div class="leaderboard-item">
                    <div class="leaderboard-rank">${user.rank}</div>
                    <div class="leaderboard-name">${user.name}</div>
                    <div class="leaderboard-score">${user.score.toLocaleString()}</div>
                </div>
            `).join('');
        }
    },

    // Render marquee
    renderMarquee() {
        const marquee = document.getElementById('marquee');
        if (marquee) {
            // Duplicate for seamless scroll
            const items = this.activityFeed.slice(0, 10).map(a =>
                `<div class="marquee-item">${a.emoji} <strong>${a.name}</strong> ${a.action}</div>`
            ).join('');
            marquee.innerHTML = items + items;
        }
    },

    // Stop updates
    destroy() {
        if (this.updateInterval) clearInterval(this.updateInterval);
        if (this.marqueeInterval) clearInterval(this.marqueeInterval);
    }
};

const VibeApp = {
    // Storage keys
    STORAGE_KEY: 'vibe_user',
    PARTY_KEY: 'vibe_party',

    // Initialize app
    init() {
        this.bindEvents();
        this.checkAuth();

        // Initialize 3D effects
        this.initTiltEffect();

        // Initialize live updates for dynamic content
        LiveUpdates.init();
        LiveUpdates.renderLeaderboard();
        LiveUpdates.renderMarquee();
    },

    // Bind event listeners
    bindEvents() {
        // Registration form
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => this.handleRegister(e));
        }

        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // How it works toggle
        const howItWorksLink = document.getElementById('howItWorksLink');
        if (howItWorksLink) {
            howItWorksLink.addEventListener('click', (e) => {
                e.preventDefault();
                document.getElementById('howItWorks').classList.toggle('active');
            });
        }

        // Party Pass modal continue button
        const continueBtn = document.getElementById('continueBtn');
        if (continueBtn) {
            continueBtn.addEventListener('click', () => {
                closeModal('passModal');
                window.location.href = 'dashboard.html';
            });
        }

        // Effect cards
        document.querySelectorAll('.effect-card').forEach(card => {
            card.addEventListener('click', () => this.handleEffectClick(card));
        });

        // Engagement buttons
        document.querySelectorAll('.engagement-btn').forEach(btn => {
            btn.addEventListener('click', () => this.handleEngagement(btn.dataset.action));
        });
    },

    // Initialize 3D Tilt Effect
    initTiltEffect() {
        const card = document.querySelector('.user-card-premium');
        if (!card) return;

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            // Limit rotation to 10 degrees
            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transition = 'transform 0.5s ease';
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
            setTimeout(() => {
                card.style.transition = '';
            }, 500);
        });
    },

    // Check authentication status
    checkAuth() {
        const user = this.getUser();
        const path = window.location.pathname;

        // Protected pages
        const protectedPages = ['dashboard.html', 'shop.html'];
        const isProtected = protectedPages.some(page => path.includes(page));

        if (isProtected && !user) {
            window.location.href = 'index.html';
            return;
        }

        // Update UI with user data
        if (user) {
            const userNameEl = document.getElementById('userName');
            const heroNameEl = document.getElementById('heroName');
            const coinBalanceEl = document.getElementById('coinBalance');
            const heroBalanceEl = document.getElementById('heroBalance');
            const userInitialsEl = document.getElementById('userInitials');
            const userRankEl = document.getElementById('userRank');

            if (userNameEl) userNameEl.textContent = user.name;
            if (heroNameEl) heroNameEl.textContent = user.name;
            if (coinBalanceEl) coinBalanceEl.textContent = user.coins;

            if (heroBalanceEl) heroBalanceEl.textContent = user.coins.toLocaleString();
            // Calculate Rank
            let rank = 1;
            if (typeof LiveUpdates !== 'undefined' && LiveUpdates.leaderboard) {
                rank = LiveUpdates.leaderboard.filter(u => u.score > user.coins).length + 1;
            }
            if (userRankEl) userRankEl.textContent = rank;

            // Update Title based on Rank
            const userTitleEl = document.getElementById('userTitle');
            if (userTitleEl) {
                let title = 'Party Starter 🎵';
                if (rank === 1) title = 'VIP 👑';
                else if (rank === 2) title = 'Big Stepper 👟';
                else if (rank === 3) title = 'Stepper 👣';
                userTitleEl.textContent = title;
            }

            // Avatar Image
            const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(user.name)}&backgroundColor=b6e3f4`;

            // Hero Avatar
            const heroAvatarContainer = document.querySelector('.user-avatar-lg');
            if (heroAvatarContainer) {
                const badge = heroAvatarContainer.querySelector('.rank-badge');
                // Create image
                const img = document.createElement('img');
                img.src = avatarUrl;
                img.style.width = '100%';
                img.style.height = '100%';
                img.style.borderRadius = '50%';
                img.style.objectFit = 'cover';

                // Clear and rebuild
                heroAvatarContainer.innerHTML = '';
                heroAvatarContainer.appendChild(img);
                if (badge) heroAvatarContainer.appendChild(badge);

                // Remove border/background if styled by CSS for text
                heroAvatarContainer.style.background = 'transparent';
                heroAvatarContainer.style.border = 'none';
            }

            // Header Avatar
            const headerAvatarEl = document.getElementById('headerAvatar');
            if (headerAvatarEl) {
                headerAvatarEl.innerHTML = '';
                const img = document.createElement('img');
                img.src = avatarUrl;
                img.style.width = '100%';
                img.style.height = '100%';
                img.style.borderRadius = '50%';
                img.style.objectFit = 'cover';
                headerAvatarEl.appendChild(img);
                headerAvatarEl.style.background = 'transparent';
                headerAvatarEl.style.border = 'none';
            }

            this.updateEffectStates();
        }
    },

    // Handle registration
    handleRegister(e) {
        e.preventDefault();

        const partyCode = document.getElementById('partyCode')?.value.trim().toLowerCase();
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();

        if (!name || !phone) {
            alert('Please fill in all fields');
            return;
        }

        if (partyCode) {
            // Store party code
            localStorage.setItem(this.PARTY_KEY, partyCode);
        }

        showLoading();

        // Simulate API call
        setTimeout(() => {
            // Generate PIN
            const pin = this.generatePin();

            // Create user
            const user = {
                name,
                phone,
                pin,
                coins: 50, // Starter coins
                partyCode,
                createdAt: new Date().toISOString()
            };

            // Save user
            this.saveUser(user);

            hideLoading();

            // Show PIN modal
            document.getElementById('generatedPin').textContent = pin;
            openModal('passModal');
        }, 1000);
    },

    // Handle login
    handleLogin(e) {
        e.preventDefault();

        const phone = document.getElementById('phone').value.trim();
        const fullPin = document.getElementById('fullPin').value;

        if (!phone || fullPin.length !== 4) {
            document.getElementById('errorMessage').style.display = 'block';
            return;
        }

        showLoading();

        // Simulate API call
        setTimeout(() => {
            // In production, this would validate against a server
            // For demo, we check localStorage
            const user = this.getUser();

            if (user && user.phone === phone && user.pin === fullPin) {
                hideLoading();
                window.location.href = 'dashboard.html';
            } else {
                hideLoading();
                document.getElementById('errorMessage').style.display = 'block';

                // Clear PIN inputs
                document.querySelectorAll('.pin-input').forEach(input => {
                    input.value = '';
                });
                document.querySelector('.pin-input[data-pin="0"]').focus();
            }
        }, 1000);
    },

    // Handle effect card click
    handleEffectClick(card) {
        const effect = card.dataset.effect;
        const price = parseInt(card.dataset.price);
        const user = this.getUser();

        if (!user) {
            window.location.href = 'index.html';
            return;
        }



        // Check if disabled
        if (card.classList.contains('disabled')) {
            openModal('insufficientModal');
            return;
        }

        // Check balance
        if (user.coins < price) {
            openModal('insufficientModal');
            return;
        }

        // Process effect
        showLoading();

        setTimeout(() => {
            // Deduct coins
            this.deductCoins(price);

            hideLoading();

            // Show success
            const effectNames = {
                fog: 'Fog Blast',
                bubbles: 'Bubble Storm',
                horn: 'Hype Horn',
                confetti: 'Confetti Rain'
            };

            document.getElementById('successTitle').textContent = effectNames[effect] + ' Triggered!';
            document.getElementById('successMessage').textContent = 'Look at the stage! 🎉';
            openModal('successModal');

            // Trigger confetti animation
            this.triggerConfetti();

            // Update UI
            document.getElementById('coinBalance').textContent = this.getUser().coins;
            this.updateEffectStates();
        }, 800);
    },

    // Handle engagement actions
    handleEngagement(action) {
        switch (action) {
            case 'dj':
                openModal('djModal');
                break;
            case 'vote':
                // Would open voting modal
                document.getElementById('successTitle').textContent = 'Coming Soon!';
                document.getElementById('successMessage').textContent = 'Best Dressed voting opens at 9 PM';
                openModal('successModal');
                break;
            case 'confess':
                openModal('confessModal');
                break;
        }
    },

    // Update effect card states based on balance
    updateEffectStates() {
        const user = this.getUser();
        if (!user) return;

        document.querySelectorAll('.effect-card').forEach(card => {
            const price = parseInt(card.dataset.price);

            // Skip confetti (group goal)
            if (card.dataset.effect === 'confetti') return;

            if (user.coins < price) {
                card.classList.add('disabled');
            } else {
                card.classList.remove('disabled');
            }
        });
    },

    // Generate 4-digit PIN
    generatePin() {
        return Math.floor(1000 + Math.random() * 9000).toString();
    },

    // User management
    getUser() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : null;
    },

    saveUser(user) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    },

    // Animate coin counter
    animateCoins(targetValue, elementId = 'coinBalance') {
        const el = document.getElementById(elementId);
        if (!el) return;

        const startValue = parseInt(el.textContent.replace(/,/g, '')) || 0;
        const duration = 600;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Easing function for smooth animation
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.round(startValue + (targetValue - startValue) * easeOut);

            el.textContent = currentValue.toLocaleString();

            // Add pulse effect
            if (progress < 0.3) {
                el.style.transform = `scale(${1 + (0.2 * (1 - progress / 0.3))})`;
                el.style.color = targetValue > startValue ? 'var(--success)' : 'var(--error)';
            } else {
                el.style.transform = 'scale(1)';
                el.style.color = '';
            }

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    },

    addCoins(amount) {
        const user = this.getUser();
        if (user) {
            const oldCoins = user.coins;
            user.coins += amount;
            this.saveUser(user);
            this.animateCoins(user.coins);

            // Also update shop balance if present
            const shopBalance = document.getElementById('currentBalance');
            if (shopBalance) {
                this.animateCoins(user.coins, 'currentBalance');
            }
        }
    },

    deductCoins(amount) {
        const user = this.getUser();
        if (user && user.coins >= amount) {
            user.coins -= amount;
            this.saveUser(user);
            this.animateCoins(user.coins);
            return true;
        }
        return false;
    },

    // Confetti animation
    triggerConfetti() {
        const container = document.getElementById('confettiContainer');
        if (!container) return;

        const colors = ['#D4AF37', '#F4D03F', '#E74C3C', '#2ECC71', '#3498DB', '#9B59B6'];

        for (let i = 0; i < 50; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = Math.random() * 100 + '%';
            piece.style.background = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDelay = Math.random() * 0.5 + 's';
            piece.style.animationDuration = (2 + Math.random() * 2) + 's';
            container.appendChild(piece);

            // Remove after animation
            setTimeout(() => piece.remove(), 4000);
        }
    }
};

// Modal utilities
function openModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function showLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) overlay.classList.add('active');
}

function hideLoading() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) overlay.classList.remove('active');
}

// DJ Request submission
function submitDjRequest() {
    const song = document.getElementById('songRequest').value.trim();
    if (!song) {
        alert('Please enter a song name');
        return;
    }

    showLoading();
    setTimeout(() => {
        hideLoading();
        closeModal('djModal');
        document.getElementById('songRequest').value = '';
        document.getElementById('successTitle').textContent = 'Request Sent!';
        document.getElementById('successMessage').textContent = 'DJ will consider your request 🎵';
        openModal('successModal');
    }, 500);
}

// Confession submission
function submitConfession() {
    const confession = document.getElementById('confession').value.trim();
    if (!confession) {
        alert('Please write something');
        return;
    }

    showLoading();
    setTimeout(() => {
        hideLoading();
        closeModal('confessModal');
        document.getElementById('confession').value = '';
        document.getElementById('successTitle').textContent = 'Confession Sent!';
        document.getElementById('successMessage').textContent = 'It\'s our little secret 🤫';
        openModal('successModal');
    }, 500);
}

// Confetti contribution
function contributeConfetti() {
    const amount = parseInt(document.getElementById('confettiAmount').value);
    const user = VibeApp.getUser();

    if (!amount || amount < 10) {
        alert('Minimum contribution is 10 coins');
        return;
    }

    if (!user || user.coins < amount) {
        closeModal('confettiModal');
        openModal('insufficientModal');
        return;
    }

    showLoading();
    setTimeout(() => {
        VibeApp.deductCoins(amount);
        document.getElementById('coinBalance').textContent = VibeApp.getUser().coins;
        VibeApp.updateEffectStates();

        // Update progress bar
        const progressEl = document.getElementById('confettiProgress');
        const contributedEl = document.getElementById('confettiContributed');
        if (progressEl && contributedEl) {
            const current = parseInt(contributedEl.textContent) + amount;
            contributedEl.textContent = current;
            const percent = Math.min(current / 1000 * 100, 100);
            progressEl.style.width = percent + '%';

            // Check if goal reached
            if (current >= 1000) {
                hideLoading();
                VibeApp.triggerConfetti();
                document.getElementById('successTitle').textContent = 'CONFETTI TIME! 🎉';
                document.getElementById('successMessage').textContent = 'The goal was reached!';
                openModal('successModal');
                return;
            }
        }

        hideLoading();
        closeModal('confettiModal');
        document.getElementById('confettiAmount').value = '';
        document.getElementById('successTitle').textContent = 'Contribution Added!';
        document.getElementById('successMessage').textContent = 'Keep it going! 🎉';
        openModal('successModal');
    }, 500);
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    VibeApp.init();
});
