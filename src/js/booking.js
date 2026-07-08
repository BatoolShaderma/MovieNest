/* BOOKING FORM */

const bookingForm = document.querySelector('.booking-form');

if (bookingForm) {
    const dateSelect = document.getElementById('dateSelect');
    if (dateSelect) {
        const today = new Date().toISOString().split('T')[0];
        dateSelect.setAttribute('min', today);
    }

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (typeof requireLogin === 'function' && !requireLogin()) {
            return;
        }

        const movie = document.getElementById('movieSelect').value;
        const date = document.getElementById('dateSelect').value;
        const time = document.getElementById('timeSelect').value;
        const seats = document.getElementById('seatsSelect').value;

        if (!movie || !date || !time || !seats) {
            Swal.fire({
                icon: 'warning',
                title: 'Missing Fields',
                text: 'Please fill all fields!',
                confirmButtonColor: '#ff7b00',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        const selectedDate = new Date(date + 'T00:00:00');
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            Swal.fire({
                icon: 'error',
                title: 'Invalid Date',
                text: 'Please select a future date!',
                confirmButtonColor: '#ff7b00',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        const seatsNum = parseInt(seats, 10);
        if (seatsNum < 1 || seatsNum > 10) {
            Swal.fire({
                icon: 'error',
                title: 'Invalid Seats',
                text: 'Please select between 1 and 10 seats!',
                confirmButtonColor: '#ff7b00',
                background: '#1a1a1a',
                color: '#fff'
            });
            return;
        }

        const movieSelect = document.getElementById('movieSelect');
        const movieTitle = movieSelect.options[movieSelect.selectedIndex].text;

        Swal.fire({
            icon: 'success',
            title: 'Booking Confirmed!',
            html: `<div style="text-align: left; line-height: 2;">
                <strong>Movie:</strong> ${movieTitle}<br>
                <strong>Date:</strong> ${date}<br>
                <strong>Time:</strong> ${time}<br>
                <strong>Seats:</strong> ${seats}
            </div>`,
            confirmButtonText: 'Great!',
            confirmButtonColor: '#ff7b00',
            background: '#1a1a1a',
            color: '#fff',
            footer: '<span style="color: #888;">Thank you for choosing MovieNest!</span>'
        });

        bookingForm.reset();
    });
}