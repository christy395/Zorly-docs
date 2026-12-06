(() => {
  const sections = [...document.querySelectorAll(".doc-section")];
  const links = [...document.querySelectorAll(".nav-link")];
  const crumb = document.getElementById("crumbCurrent");
  const search = document.getElementById("docSearch");
  const results = document.getElementById("searchResults");
  const sidebar = document.getElementById("sidebar");
  const menuButton = document.getElementById("menuButton");
  document.getElementById("year").textContent = new Date().getFullYear();

  function showSection(id, updateHash = true) {
    const target = sections.find(section => section.id === id) || sections[0];
    sections.forEach(section => section.classList.toggle("active", section === target));
    links.forEach(link => link.classList.toggle("active", link.dataset.section === target.id));
    crumb.textContent = target.dataset.title || "Overview";
    if (updateHash && location.hash !== "#" + target.id) history.pushState(null, "", "#" + target.id);
    sidebar.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    window.scrollTo({top:0,behavior:"smooth"});
  }
  function route() { showSection(location.hash.slice(1) || "overview", false); }
  links.forEach(link => link.addEventListener("click", event => {event.preventDefault();showSection(link.dataset.section);}));
  document.querySelectorAll(".guide-card,.primary-button").forEach(link => link.addEventListener("click", event => {
    const id = link.getAttribute("href").slice(1);
    if (sections.some(section => section.id === id)) {event.preventDefault();showSection(id);}
  }));
  window.addEventListener("popstate", route);
  route();

  menuButton.addEventListener("click", () => {
    const open = sidebar.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", event => {
    if (window.innerWidth <= 680 && sidebar.classList.contains("open") && !sidebar.contains(event.target) && !menuButton.contains(event.target)) {
      sidebar.classList.remove("open"); menuButton.setAttribute("aria-expanded","false");
    }
  });

  const searchable = sections.map(section => ({
    id: section.id, title: section.dataset.title,
    text: section.innerText.toLowerCase()
  }));
  function renderResults(value) {
    const q = value.trim().toLowerCase();
    if (!q) {results.classList.remove("show");results.innerHTML="";return;}
    const matches = searchable.filter(item => (item.title+" "+item.text).includes(q)).slice(0,6);
    results.innerHTML = matches.length
      ? matches.map(item => '<a class="search-result" role="option" href="#'+item.id+'" data-result="'+item.id+'">'+item.title+'<small>Open documentation section</small></a>').join("")
      : '<div class="empty-search">No results found. Try another search.</div>';
    results.classList.add("show");
    results.querySelectorAll("[data-result]").forEach(item => item.addEventListener("click", event => {
      event.preventDefault();showSection(item.dataset.result);search.value="";results.classList.remove("show");
    }));
  }
  search.addEventListener("input", () => renderResults(search.value));
  search.addEventListener("keydown", event => {
    if(event.key==="Enter"){const first=results.querySelector("[data-result]");if(first){event.preventDefault();first.click();}}
    if(event.key==="Escape"){results.classList.remove("show");search.blur();}
  });
  document.addEventListener("click", event => {if(!event.target.closest(".search-wrap"))results.classList.remove("show");});
  document.addEventListener("keydown", event => {
    if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();search.focus();}
    if(event.key==="Escape"&&sidebar.classList.contains("open")){sidebar.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}
  });
})();