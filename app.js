const content = document.getElementById('content');
    const navButtons = document.querySelectorAll('nav button');
    const year = document.getElementById('year');
    year.textContent = new Date().getFullYear();

    let farms = [
      { id: 1, name: "Ife Farm", size: "2 ha", location: "Ife, Osun", status: "Growing" },
      { id: 2, name: "Lagos Hydro", size: "0.5 ha", location: "Lekki, Lagos", status: "Harvesting" }
    ];

    let crops = [
      { id: 1, name: "Maize", price: 25000, unit: "bag (50kg)", stock: 120 },
      { id: 2, name: "Tomato", price: 400, unit: "crate", stock: 340 },
      { id: 3, name: "Cassava", price: 18000, unit: "tonne", stock: 20 }
    ];

    function setActive(buttonId) {
      navButtons.forEach(btn => btn.classList.remove('active'));
      document.getElementById(buttonId).classList.add('active');
    }

    function showDashboard() {
      setActive('nav-dashboard');
      content.innerHTML = `
        <h2>Overview</h2>
        <div class="grid grid-2">
          <div class="card">
            <h3>Total Farms</h3>
            <p><b>${farms.length}</b></p>
            <small>Active farms under management</small>
          </div>
          <div class="card">
            <h3>Marketplace Listings</h3>
            <p><b>${crops.length}</b></p>
            <small>Products available</small>
          </div>
        </div>
        <h3>Recent Farms</h3>
        ${farms.map(f => `
          <div class="card">
            <b>${f.name}</b><br>
            <small>${f.size} • ${f.location}</small>
            <div style="color:green">${f.status}</div>
          </div>`).join('')}
      `;
    }

    function showMarket() {
      setActive('nav-market');
      content.innerHTML = `<h2>Marketplace</h2>
        <input id="search" placeholder="Search produce..." style="padding:0.5rem; width:100%; margin-bottom:1rem;">
        <div id="market-list" class="grid grid-3"></div>`;

      const list = document.getElementById('market-list');
      function render(filter = '') {
        list.innerHTML = crops
          .filter(c => c.name.toLowerCase().includes(filter.toLowerCase()))
          .map(p => `
            <div class="card">
              <b>${p.name}</b><br>
              ₦${p.price.toLocaleString()} / ${p.unit}<br>
              <small>Stock: ${p.stock}</small><br>
              <button class="btn btn-primary">Buy</button>
            </div>
          `).join('');
      }
      render();

      document.getElementById('search').addEventListener('input', e => render(e.target.value));
    }

    function showFarms() {
      setActive('nav-farms');
      content.innerHTML = `<h2>Farms</h2>
        <button class="btn btn-primary" onclick="showAddFarm()">Add Farm</button>
        ${farms.map(f => `
          <div class="card">
            <b>${f.name}</b><br>
            <small>${f.size} • ${f.location}</small><br>
            <button class="btn btn-danger" onclick="deleteFarm(${f.id})">Delete</button>
          </div>`).join('')}`;
    }

    function showAddFarm() {
      content.innerHTML = `<h2>New Farm</h2>
        <form id="farm-form">
          <input name="name" placeholder="Farm name" required style="display:block; margin:0.5rem 0; padding:0.5rem; width:100%;">
          <input name="size" placeholder="Size (e.g. 1 ha)" style="display:block; margin:0.5rem 0; padding:0.5rem; width:100%;">
          <input name="location" placeholder="Location" style="display:block; margin:0.5rem 0; padding:0.5rem; width:100%;">
          <select name="status" style="display:block; margin:0.5rem 0; padding:0.5rem; width:100%;">
            <option>Planted</option>
            <option>Growing</option>
            <option>Harvesting</option>
          </select>
          <button class="btn btn-primary" type="submit">Save</button>
        </form>`;
      document.getElementById('farm-form').addEventListener('submit', e => {
        e.preventDefault();
        const form = e.target;
        const newFarm = {
          id: Date.now(),
          name: form.name.value,
          size: form.size.value,
          location: form.location.value,
          status: form.status.value
        };
        farms.unshift(newFarm);
        showFarms();
      });
    }

    function showWeather() {
      setActive('nav-weather');
      content.innerHTML = `<h2>Weather & Alerts</h2>
        <div class="card">Temp: 28°C</div>
        <div class="card">Rain: 20%</div>
        <div class="card">Wind: 6 m/s</div>`;
    }

    function deleteFarm(id) {
      farms = farms.filter(f => f.id !== id);
      showFarms();
    }

    // attach nav events
    document.getElementById('nav-dashboard').onclick = showDashboard;
    document.getElementById('nav-market').onclick = showMarket;
    document.getElementById('nav-farms').onclick = showFarms;
    document.getElementById('nav-weather').onclick = showWeather;

    // default view
    showDashboard();