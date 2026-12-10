const channelsAPI ="https://iptv-org.github.io/api/channels.json";

const grid = document.getElementById("grid");
const count = document.getElementById("count");
const category = document.getElementById("category");

async function fetchChannels() {
    const response = await fetch(channelsAPI);
    const data = await response.json();
    
    const indianChannels = data.filter(channel => {
        return channel.country === "IN";
    });
    console.log(indianChannels);

    let categoryList = indianChannels.flatMap(channel => channel.categories);
    category.innerHTML = [...new Set(categoryList)].map(cat => `<option value="${cat}">${cat}</option>`).join('');
    
    let numberOfChannels = data.length;
    count.innerHTML = `Total Channels: ${numberOfChannels}`;
}


fetchChannels();