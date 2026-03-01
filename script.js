console.log("js connected")

let videos = [
    {
        title: "Ekaki Chapter 1: Presence | ACV Studios",
        channel: "Ashish Chanchlani vines",
        views: "41M views",
        time: "2 months ago",
        duration: "36:37",
        thumbnail: "https://tse3.mm.bing.net/th/id/OIP.QJlxWSkmlHy_L1wOLU_wkQHaFj?pid=Api&P=0&h=180"
    },
    {
        title: "Ekaki Chapter 2: Arrival | ACV Studios",
        channel: "Ashish Chanchlani Vines",
        views: "29M views",
        time: "2 months ago",
        duration: "44:37",
        thumbnail: "https://tse3.mm.bing.net/th/id/OIP.x3RUWLBuZyALcFuLCB6FGwHaEK?pid=Api&P=0&h=180"
    },
     {
        title: "Ekaki Chapter 3: Invasion | ACV Studios",
        channel: "Ashish Chanchlani Vines",
        views: "29M views",
        time: "2 months ago",
        duration: "30:42",
        thumbnail: "https://tse4.mm.bing.net/th/id/OIP.yy4RO_-w_ApGRY1FTOYr6AHaEK?pid=Api&P=0&h=180"
    },
     {
        title: "Ekaki Chapter 4: Skyfall | ACV Studios",
        channel: "Ashish Chanchlani Vines",
        views: "29M views",
        time: "2 months ago",
        duration: "37:19",
        thumbnail: "https://tse2.mm.bing.net/th/id/OIP.Cq0q3VMc6RsV3vDOvDMkLgHaEK?pid=Api&P=0&h=180"
    }
     
];

  let container = document.getElementById("playlist-container");

videos.forEach(function(video) {

  let card = document.createElement("div");
  card.className = "card";

  let img = document.createElement("img");
  img.src = video.thumbnail;

  let infoDiv = document.createElement("div");
  infoDiv.className = "info";

  let title = document.createElement("h3");
  title.textContent = video.title;

  let meta = document.createElement("div");
  meta.className = "meta";

  let channel = document.createElement("h6");
  channel.textContent = video.channel;

  let views = document.createElement("h6");
  views.textContent = video.views;

  let time = document.createElement("h6");
  time.textContent = video.time;

  meta.appendChild(channel);
  meta.appendChild(views);
  meta.appendChild(time);

  infoDiv.appendChild(title);
  infoDiv.appendChild(meta);

  card.appendChild(img);
  card.appendChild(infoDiv);

  container.appendChild(card);

});

  
  

  