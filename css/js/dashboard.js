// Dashboard specific functionality

document.addEventListener('DOMContentLoaded', function() {
    initDashboardCharts();
    initDashboardInteractions();
    initDashboardData();
});

// Initialize placeholder charts
function initDashboardCharts() {
    // This would typically integrate with a charting library like Chart.js
    console.log('Initializing dashboard charts...');
    
    // Placeholder for chart initialization
    const chartPlaceholders = document.querySelectorAll('.chart-placeholder');
    chartPlaceholders.forEach(chart => {
        chart.addEventListener('click', function() {
            this.innerHTML = `
                <div class="chart-message">
                    <i class="fas fa-chart-bar"></i>
                    <p>Interactive chart would appear here</p>
                    <small>Click to view detailed analytics</small>
                </div>
            `;
            
            // Reset after 3 seconds
            setTimeout(() => {
                this.innerHTML = `
                    <i class="fas fa-chart-bar"></i>
                    <p>${this.querySelector('p').textContent}</p>
                `;
            }, 3000);
        });
    });
}

// Dashboard interactions
function initDashboardInteractions() {
    // Quick action buttons
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add loading state
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
            this.disabled = true;
            
            // Simulate API call
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                
                // Show success message
                showNotification('Action completed successfully!', 'success');
            }, 1500);
        });
    });
    
    // Activity items click handlers
    const activityItems = document.querySelectorAll('.activity-item');
    activityItems.forEach(item => {
        item.addEventListener('click', function() {
            this.classList.toggle('expanded');
        });
    });
}

// Initialize dashboard data
function initDashboardData() {
    // Simulate loading real data
    setTimeout(() => {
        updateDashboardStats();
        loadRecentActivity();
    }, 1000);
}

// Update dashboard statistics
function updateDashboardStats() {
    const stats = {
        properties: 12,
        portfolioValue: 4200000,
        annualROI: 18.5,
        activeListings: 8
    };
    
    // Update stat cards
    document.querySelectorAll('.stat-card h3').forEach(stat => {
        const statType = stat.closest('.stat-info').querySelector('p').textContent.toLowerCase();
        if (statType.includes('properties')) {
            stat.textContent = stats.properties;
        } else if (statType.includes('portfolio')) {
            stat.textContent = `$${(stats.portfolioValue / 1000000).toFixed(1)}M`;
        } else if (statType.includes('roi')) {
            stat.textContent = `${stats.annualROI}%`;
        } else if (statType.includes('listings')) {
            stat.textContent = stats.activeListings;
        }
    });
}

// Load recent activity
function loadRecentActivity() {
    const activities = [
        {
            icon: 'fa-home',
            title: 'New Property Added',
            description: 'Luxury Villa in Beverly Hills has been added to your portfolio',
            time: '2 hours ago'
        },
        {
            icon: 'fa-file-contract',
            title: 'Lease Agreement Signed',
            description: 'New tenant signed lease for Downtown Apartment',
            time: '1 day ago'
        },
        {
            icon: 'fa-chart-line',
            title: 'Market Update',
            description: 'Your portfolio value increased by 2.3% this month',
            time: '3 days ago'
        }
    ];
    
    const activityList = document.querySelector('.activity-list');
    if (activityList) {
        activityList.innerHTML = activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas ${activity.icon}"></i>
                </div>
                <div class="activity-content">
                    <h4>${activity.title}</h4>
                    <p>${activity.description}</p>
                    <span class="activity-time">${activity.time}</span>
                </div>
            </div>
        `).join('');
    }
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `dashboard-notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .dashboard-notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: var(--card-bg);
                border-left: 4px solid var(--primary-color);
                padding: 1rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.3);
                display: flex;
                align-items: center;
                gap: 0.5rem;
                z-index: 1000;
                animation: slideInRight 0.3s ease;
                max-width: 300px;
            }
            
            .dashboard-notification.success {
                border-left-color: var(--secondary-color);
            }
            
            .dashboard-notification.error {
                border-left-color: #ef4444;
            }
            
            .dashboard-notification.warning {
                border-left-color: var(--accent-color);
            }
            
            .notification-close {
                background: none;
                border: none;
                color: var(--text-secondary);
                cursor: pointer;
                font-size: 1.2rem;
                margin-left: auto;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.remove();
    }, 5000);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

// Export dashboard data
function exportDashboardData() {
    showNotification('Preparing data export...', 'info');
    
    // Simulate export process
    setTimeout(() => {
        const data = {
            properties: 12,
            portfolioValue: 4200000,
            annualROI: 18.5,
            activeListings: 8,
            exportDate: new Date().toISOString()
        };
        
        const dataStr = JSON.stringify(data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        // Create download link
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `dashboard-export-${new Date().getTime()}.json`;
        link.click();
        
        showNotification('Data exported successfully!', 'success');
    }, 2000);
}

// Refresh dashboard data
function refreshDashboard() {
    showNotification('Refreshing dashboard data...', 'info');
    
    // Simulate API call
    setTimeout(() => {
        updateDashboardStats();
        loadRecentActivity();
        showNotification('Dashboard updated successfully!', 'success');
    }, 1500);
}

// Add global functions to window for button access
window.exportDashboardData = exportDashboardData;
window.refreshDashboard = refreshDashboard;