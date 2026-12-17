window.address = location.hostname + (location.port ? ':' + location.port : '');
window.origin = location.protocol + '//' + window.address;

function toBool (data)
{
    if (data > 0)
    {
        return "Yes";
    }

    return "No";
}

function getFfType (data)
{
    // The server sends dvar values as strings
    switch(Number(data))
    {
        case 0:
            return "Disabled";
        case 1:
            return "Enabled";
        case 2:
            return "Reflected";
        case 3:
            return "Shared";
        default:
            return "Disabled";
    }
}

// Text only, never HTML (since player names are user controlled)
function addCell(row, value)
{
    var cell = row.insertCell();
    cell.textContent = value;
    return cell;
}

function addLabeledCell(row, label, value)
{
    var cell = row.insertCell();
    var bold = document.createElement("b");
    bold.textContent = label + ":";
    cell.appendChild(bold);
    cell.appendChild(document.createTextNode(" " + value));
    return cell;
}

function getServerInfo(status, countPlayers)
{
    var mod = status.fs_game;

    if (!mod)
    {
        mod = "";
    }

    var table = document.getElementById("serverinfo");
    var body = table.tBodies[0] || table.createTBody();

    var row = body.insertRow();
    addLabeledCell(row, "Map", status.mapname);
    addLabeledCell(row, "Gametype", status.g_gametype);
    addLabeledCell(row, "Players", countPlayers + "/" + status.sv_maxclients);

    row = body.insertRow();
    addLabeledCell(row, "Mod", mod.replace(/^mods\//g, ""));
    addLabeledCell(row, "Security Level", status.sv_securityLevel);
    addLabeledCell(row, "Password Protected", toBool(status.isPrivate));

    row = body.insertRow();
    addLabeledCell(row, "Hardcore Mode", toBool(status.g_hardcore));
    addLabeledCell(row, "KillCam", toBool(status.scr_game_allowkillcam));
    addLabeledCell(row, "Friendly Fire", getFfType(status.scr_team_fftype));
}

function buildPlayerList(players)
{
    var body = document.getElementById("players");

    for (var i = 0; i < players.length; ++i)
    {
        var row = body.insertRow();
        addCell(row, players[i].name);
        addCell(row, players[i].test_client);
        addCell(row, players[i].score);
        addCell(row, players[i].ping);
    }

    if (players.length == 0)
    {
        document.getElementById("playertable").style.display = "none";
    }
}

function buildPage(data)
{
    // Get dvar sv_hostname and remove color codes
    var hostname = (data["status"]["sv_hostname"]).replace(/\^[0-9:;c]/g, "");

    // Set title
    document.title = hostname
    document.getElementById("servername").textContent = document.title;

    getServerInfo(data["status"], data["players"].length);
    buildPlayerList(data["players"]);

    // The stylesheet hides the body until the page is built
    document.body.style.display = "block";
    document.body.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
}

document.addEventListener("DOMContentLoaded", function()
{
    document.getElementById("connect").addEventListener("click", function()
    {
        location.replace("iw4x://" + window.address);
    });

    fetch(origin + "/info")
        .then(function(response)
        {
            if (!response.ok)
            {
                throw new Error("HTTP " + response.status);
            }

            return response.json();
        })
        .then(function(data)
        {
            console.log(data);
            setTimeout(buildPage.bind(undefined, data), 10);
        })
        .catch(function()
        {
            alert("An error occured while updating the server information!");
        });

    document.getElementById("footer").addEventListener("click", function()
    {
        location.replace("https://iw4x.io/");
    });
});
