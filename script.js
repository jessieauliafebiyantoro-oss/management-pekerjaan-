const userSekarang = localStorage.getItem('user_aktif');

if (!userSekarang && !window.location.href.includes('login.html')) {
    window.location.href = 'login.html';
}


let detik = parseInt(localStorage.getItem('detik_simpan')) || 0;
let statusJalan = localStorage.getItem('status_jalan') === 'true';
let intervalWaktu;

const teksTimer = document.getElementById('timer-display');
const teksJam = document.getElementById('jam-sekarang');
const tombolMulai = document.getElementById('btn-timer');
const tombolUlang = document.getElementById('btn-reset');

const formatWaktu = (d) => {
    const j = Math.floor(d / 3600).toString().padStart(2, '0');
    const m = Math.floor((d % 3600) / 60).toString().padStart(2, '0');
    const s = (d % 60).toString().padStart(2, '0');
    return `${j}:${m}:${s}`;
};

const mulaiTimer = () => {
    clearInterval(intervalWaktu);
    intervalWaktu = setInterval(() => {
        detik++;
        localStorage.setItem('detik_simpan', detik);
        if (teksTimer) teksTimer.innerText = `Durasi: ${formatWaktu(detik)}`;
    }, 1000);
};

if (statusJalan) mulaiTimer();

if (tombolMulai) {
    tombolMulai.innerText = statusJalan ? "Berhenti" : "Mulai Kerja";

    tombolMulai.onclick = () => {
        statusJalan = !statusJalan;
        localStorage.setItem('status_jalan', statusJalan);

        if (statusJalan) {
            tombolMulai.innerText = "Berhenti";
            mulaiTimer();
        } else {
            tombolMulai.innerText = "Mulai Kerja";
            clearInterval(intervalWaktu);
        }
    };
}

if (tombolUlang) {
    tombolUlang.onclick = () => {
        if (confirm("Reset waktu?")) {
            localStorage.removeItem('detik_simpan');
            localStorage.setItem('status_jalan', false);
            location.reload();
        }
    };
}


setInterval(() => {
    if (teksJam) {
        teksJam.innerText = new Date().toLocaleTimeString('id-ID');
    }
}, 1000);


const gambarTabel = () => {
    const area = document.getElementById('tabel-proyek');
    if (!area) return;

    const data = JSON.parse(localStorage.getItem('proyek')) || [];
    area.innerHTML = "";

    data.forEach((item, i) => {
        area.innerHTML += `
        <tr>
            <td>${item.tugas}</td>
            <td>${item.pic}</td>
            <td>${item.waktu || '-'}</td>
            <td>
                <button class="btn-edit" onclick="persiapanEdit(${i})">Edit</button>
                <button class="btn-hapus" onclick="hapusData(${i})">Hapus</button>
            </td>
        </tr>`;
    });

    updateDashboard();
};

const simpanTugas = () => {
    const t = document.getElementById('input-tugas');
    const p = document.getElementById('input-pic');

    if (!t || !p || !t.value || !p.value) return alert("Isi dulu!");

    const data = JSON.parse(localStorage.getItem('proyek')) || [];

    data.push({
        tugas: t.value,
        pic: p.value,
        waktu: new Date().toLocaleString('id-ID')
    });

    localStorage.setItem('proyek', JSON.stringify(data));

    t.value = "";
    p.value = "";

    gambarTabel();
};

const persiapanEdit = (i) => {
    const data = JSON.parse(localStorage.getItem('proyek')) || [];

    document.getElementById('input-tugas').value = data[i].tugas;
    document.getElementById('input-pic').value = data[i].pic;

    const btn = document.getElementById('btn-simpan-tugas');
    btn.innerText = "Update";
    btn.onclick = () => simpanPerubahan(i);
};

const simpanPerubahan = (i) => {
    const data = JSON.parse(localStorage.getItem('proyek')) || [];

    data[i] = {
        tugas: document.getElementById('input-tugas').value,
        pic: document.getElementById('input-pic').value,
        waktu: new Date().toLocaleString('id-ID')
    };

    localStorage.setItem('proyek', JSON.stringify(data));

    document.getElementById('input-tugas').value = "";
    document.getElementById('input-pic').value = "";

    const btn = document.getElementById('btn-simpan-tugas');
    btn.innerText = "Simpan";
    btn.onclick = simpanTugas;

    gambarTabel();
};

const hapusData = (i) => {
    const data = JSON.parse(localStorage.getItem('proyek')) || [];
    data.splice(i, 1);
    localStorage.setItem('proyek', JSON.stringify(data));
    gambarTabel();
};


const prosesLogin = () => {
    const n = document.getElementById('l-nama').value;
    const p = document.getElementById('l-pass').value;

    const users = JSON.parse(localStorage.getItem('daftar_user')) || [];
    const user = users.find(u => u.nama === n && u.pass === p);

    if (user) {
        localStorage.setItem('user_aktif', user.nama);
        localStorage.setItem('bagian_aktif', user.bagian);
        window.location.href = 'index.html';
    } else {
        alert("Nama atau Password salah!");
    }
};

const prosesRegis = () => {
    const n = document.getElementById('r-nama').value;
    const p = document.getElementById('r-pass').value;
    const b = document.getElementById('r-bagian').value;

    if (!n || !p) return alert("Isi semua data!");

    const users = JSON.parse(localStorage.getItem('daftar_user')) || [];

    users.push({
        nama: n,
        pass: p,
        bagian: b
    });

    localStorage.setItem('daftar_user', JSON.stringify(users));

    alert("Berhasil daftar!");
};


function uploadFoto(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        localStorage.setItem("foto_" + userSekarang, e.target.result);
        tampilkanFoto();
    };
    reader.readAsDataURL(file);
}

function hapusFoto() {
    localStorage.removeItem("foto_" + userSekarang);
    tampilkanFoto();
}

function tampilkanFoto() {
    const foto = localStorage.getItem("foto_" + userSekarang);

    const img = document.getElementById("profile-photo");
    const initial = document.getElementById("user-initial-big");

    if (!img || !initial) return;

    if (foto) {
        img.src = foto;
        img.style.display = "block";
        initial.style.display = "none";
    } else {
        img.style.display = "none";
        initial.style.display = "flex";
    }
}


function simpanBio() {
    const bio = document.getElementById("bio-user").value;
    localStorage.setItem("bio_" + userSekarang, bio);
    tampilkanBio();
}

function hapusBio() {
    localStorage.removeItem("bio_" + userSekarang);
    tampilkanBio();
}

function tampilkanBio() {
    const bio = localStorage.getItem("bio_" + userSekarang);
    const tampil = document.getElementById("profile-bio");

    if (!tampil) return;
    tampil.innerText = bio || "Belum ada bio";
}


function updateDashboard() {
    const data = JSON.parse(localStorage.getItem('proyek')) || [];

    const stat = document.getElementById('stat-tugas');
    if (stat) stat.innerText = data.length;

    const bar = document.getElementById('p-bar');
    if (bar) bar.style.width = `${Math.min(data.length * 10, 100)}%`;
}

function tampilkanTeam(){

const tabel = document.getElementById("tabel-tim");
if(!tabel) return;

const users = JSON.parse(localStorage.getItem("daftar_user")) || [];

tabel.innerHTML="";

users.forEach(user=>{

const status = localStorage.getItem("status_jalan")==="true"
? "Online"
: "Offline";

const waktu = formatWaktu(parseInt(localStorage.getItem("detik_simpan")) || 0);

tabel.innerHTML = `
<tr>
<td>${user.nama}</td>
<td>${user.bagian}</td>
<td>${status}</td>
<td>${waktu}</td>
</tr>
`;

});

}


function keluarAplikasi() {
    localStorage.removeItem('user_aktif');
    localStorage.removeItem('bagian_aktif');
    window.location.href = 'login.html';
}


window.onload = () => {

    
    const nama = document.getElementById('display-name');
    const inisial = document.getElementById('user-initial-big');

    if (nama && userSekarang) nama.innerText = userSekarang;
    if (inisial && userSekarang) inisial.innerText = userSekarang.charAt(0).toUpperCase();

    tampilkanFoto();
    tampilkanBio();
    gambarTabel();
    updateDashboard();
    tampilkanTeam();

   
};