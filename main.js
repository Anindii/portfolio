function toggleDetails(button) {
    // Cari card parent dari button yang diklik
    const card = button.closest('.project-card');
    
    // Cari elemen details di dalam card
    const details = card.querySelector('.card-details');
    
    // Toggle class 'active' untuk show/hide
    details.classList.toggle('active');
    
    // Ganti text button
    if (details.classList.contains('active')) {
        button.textContent = 'Show Less';
    } else {
        button.textContent = 'Learn More';
    }
}