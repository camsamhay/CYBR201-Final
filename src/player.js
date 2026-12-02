import * as AsciinemaPlayer from 'asciinema-player';

// asciinema player
const player = document.getElementById('dns-demo');
if (player) {
    AsciinemaPlayer.create('/assets/dns-demo.cast', player, {
        loop: true,
        autoplay: true,
        fit: "both",
        theme: "asciinema"
    })
}