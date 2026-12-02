let getName = document.querySelector(".input-name");
let btn = document.querySelector(".btn");
let showRepos = document.querySelector(".show-repos");
//
btn.addEventListener("click", getRepos);

function getRepos() {
  if (getName.value !== "") {
    showRepos.innerHTML = "";
    fetch(`https://api.github.com/users/${getName.value}/repos`)
      .then((response) => response.json())
      .then((repos) => {
        repos.forEach((repo) => {
          let rowRepo = document.createElement("div");
          rowRepo.classList.add("row-repo");
          let rowName = document.createElement("div");
          rowName.textContent = repo.name;
          rowRepo.appendChild(rowName);
          let detailsRepo = document.createElement("div");
          let urlRepo = document.createElement("a");
          urlRepo.textContent = "Vist";
          urlRepo.href = `https://github.com/${getName.value}/${repo.name}`;
          console.log(repo.name);
          urlRepo.target = "_blank";
          let starsRepo = document.createElement("span");
          starsRepo.textContent = `Stars ${repo.stargazers_count}`;
          detailsRepo.appendChild(urlRepo);
          detailsRepo.appendChild(starsRepo);
          rowRepo.appendChild(detailsRepo);
          showRepos.appendChild(rowRepo);
        });
      });
  } else {
    showRepos.innerHTML = `<span>Please Write Github Username</span>`;
  }
}
