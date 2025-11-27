// delay possible clicks until page is turned
document.getElementById('book').addEventListener('click', function(e) {
  e = this
  e.style.pointerEvents = "none"
  setTimeout(function(){
    e.style.pointerEvents = ""
  }, 2000)
})

document.addEventListener('DOMContentLoaded', function () {
    particlesJS("particles-js", {
        particles: {
            number: {
                value: 100, // Jumlah partikel
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            shape: {
                type: "image", // Gunakan gambar sebagai bentuk partikel
                image: {
                    src: "love.jpg", // Path ke gambar love.jpg di folder yang sama
                    width: 20, // Lebar gambar
                    height: 20 // Tinggi gambar
                }
            },
            color: {
                value: "#ff0000" // Warna partikel
            },
            opacity: {
                value: 0.7 // Keterlihatan partikel
            },
            size: {
                value: 10, // Ukuran partikel
                random: true // Ukuran acak untuk partikel
            },
            move: {
                enable: true,
                speed: 3,
                direction: "none", // Gerakan acak
                random: true,
                straight: false,
                out_mode: "out",
                bounce: false
            }
        },
        retina_detect: true
    });
});
