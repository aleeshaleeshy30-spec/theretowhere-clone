let currentUser = null;
let destinations = [
    { id: 1, name: "Maldives", price: "From ₹85,000", img: "https://picsum.photos/id/1015/400/250" },
    { id: 2, name: "Bali", price: "From ₹65,000", img: "https://picsum.photos/id/201/400/250" },
    { id: 3, name: "Paris", price: "From ₹1,20,000", img: "https://picsum.photos/id/251/400/250" }
];

function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
    document.getElementById(section + '-section').classList.remove('hidden');
    if (section === 'home') renderDestinations();
}

function renderDestinations() {
    const container = document.getElementById('destinations');
    container.innerHTML = destinations.map(dest => `
        <div onclick="viewDestination(${dest.id})" class="bg-white rounded-3xl overflow-hidden shadow cursor-pointer">
            <img src="${dest.img}" class="w-full h-48 object-cover">
            <div class="p-5">
                <p class="font-semibold">${dest.name}</p>
                <p class="text-blue-600">${dest.price}</p>
            </div>
        </div>
    `).join('');
}

function viewDestination(id) {
    alert("🌍 Trip details and booking options (Demo)");
}

function showLoginModal() {
    document.getElementById('login-modal').classList.remove('hidden');
    document.getElementById('login-modal').classList.add('flex');
}

function closeLoginModal() {
    const modal = document.getElementById('login-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function login() {
    currentUser = "TravelerPK";
    document.getElementById('login-btn').innerHTML = `👋 ${currentUser}`;
    closeLoginModal();
    alert("✅ Logged in successfully!");
}

function searchDestinations() {
    const query = document.getElementById('search-input').value;
    alert(`🔍 Searching for trips to ${query} (Demo)`);
}

function bookTrip() {
    if (!currentUser) {
        alert("Please login first");
        showLoginModal();
        return;
    }
    alert("🎟️ Trip booked successfully! (Demo)");
}

function showPostJob() {
    alert("Post a Trip feature coming soon (Demo)");
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showSection('home');
});