// Basic Tab Switching Logic
const tabs = document.querySelectorAll('.tab-btn');
const sections = document.querySelectorAll('.view-section');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Remove active class from all
        tabs.forEach(t => t.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));

        // Add active class to clicked
        tab.classList.add('active');
        const targetId = tab.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});

// Create HTML Card template
function createCardHTML(item) {
    const isPremium = item.premium ? 'premium' : '';
    const imgHtml = item.image ? `<img src="${item.image}" class="image-preview" alt="Cover Image">` : '';
    
    return `
        <div class="card ${isPremium}">
            <div class="card-header">
                <img src="${item.avatar}" class="avatar" alt="Avatar">
                <div class="card-meta">
                    <h3>${item.title}</h3>
                    <p>${item.subtitle}</p>
                </div>
            </div>
            ${imgHtml}
            <div class="card-content">
                ${item.description}
            </div>
            <button class="action-btn btn-whatsapp" onclick="window.open('https://api.whatsapp.com/send?phone=1234567890&text=Hi,%20I%20saw%20your%20post%20on%20Community%20Hub')">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                Contact via WhatsApp
            </button>
        </div>
    `;
}

// MOCK DATA
const noticeBoardData = [
    {
        title: "Kannan Immigration Services",
        subtitle: "Pinned Sponsorship",
        avatar: "https://i.pravatar.cc/100?img=11",
        premium: true,
        description: "Need help extending your work permit or applying for PR in Nova Scotia? We offer free 15-minute consultations for community members."
    },
    {
        title: "Community Picnic - Point Pleasant",
        subtitle: "Event Announcement",
        avatar: "https://i.pravatar.cc/100?img=42",
        image: "https://images.unsplash.com/photo-1541814144490-50d4fb3d3248?w=800&q=80",
        description: "Join us this Saturday for a potluck picnic at Point Pleasant Park! Everyone is welcome."
    }
];

const marketplaceData = [
    {
        title: "Selling Winter Tires (used)",
        subtitle: "Posted by Rahul S.",
        avatar: "https://i.pravatar.cc/100?img=33",
        description: "Selling a set of Michelin X-Ice snow tires. Used for 1 season. $300 OBO."
    },
    {
        title: "Used PS5 for Sale",
        subtitle: "Posted by Arun M.",
        avatar: "https://i.pravatar.cc/100?img=15",
        image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=80",
        description: "Excellent condition PS5 console with 2 controllers. Moving out of province soon."
    }
];

const directoryData = [
    {
        title: "Priya's Home Kitchen",
        subtitle: "Catering & Tiffins",
        avatar: "https://i.pravatar.cc/100?img=5",
        premium: true,
        image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=800&q=80",
        description: "Authentic South Indian meals delivered weekly. Try our famous Chicken Biryani and Mutton Chukka!"
    },
    {
        title: "Math & Physics Tutoring",
        subtitle: "Grade 8-12 Tutors",
        avatar: "https://i.pravatar.cc/100?img=8",
        description: "Online and in-person tutoring available. First session is completely free."
    },
    {
        title: "Halifax Auto Repair",
        subtitle: "Mechanic Services",
        avatar: "https://i.pravatar.cc/100?img=60",
        description: "Honest and reliable car repairs. Quick oil changes and brake replacements. We speak Tamil!"
    }
];

// Initialize UI
document.getElementById('notice-feed').innerHTML = noticeBoardData.map(createCardHTML).join('');
document.getElementById('marketplace-feed').innerHTML = marketplaceData.map(createCardHTML).join('');
document.getElementById('directory-feed').innerHTML = directoryData.map(createCardHTML).join('');

// Directory Search Logic
document.getElementById('directory-search').addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase();
    const filtered = directoryData.filter(item => 
        item.title.toLowerCase().includes(query) || 
        item.description.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query)
    );
    document.getElementById('directory-feed').innerHTML = filtered.map(createCardHTML).join('');
});
