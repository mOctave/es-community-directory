/*
Endless Sky Community Directory
Copyright (c) 2025 mOctave

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as published
by the Free Software Foundation, either version 3 of the License, or
(at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program.  If not, see <https://www.gnu.org/licenses/>.
*/

import { DIRECTORY, NULL_CARD } from "./directory.js";

// MARK: Templates
const TEMPLATE = `
<div id="$ID$" class="card">
	<div class="left-panel">
		<img src="$AVATAR$" alt="$NAME$'s Profile Picture" class="avatar"/>
		<div class="$STATUS-CLASS$">$STATUS-DESC$</div>
		<div>$PRONOUNS$</div>
		<div>$COUNTRY$</div>
		<div>$GITHUB$</div>
	</div>
	<div class="projects">
		<div class="project-header">Projects:</div>
		$PROJECTS$
	</div>
	<div class="centre-panel">
		<h2 class="name-label">$NAME$<div class="badge-container">$BADGES$</div></h2>
		<div class="aka-labels">$AKA-LABELS$</div>
		<div class="roles">$ROLES$</div>
		<hr/>
		<div class="card-body">
			<div class="description">$DESCRIPTION$</div>
			<div class="quote">$QUOTE$</div>
			<div class="projects-lower">$IMPORTANT-PROJECTS$</div>
		</div>
	</div>
</div>
`;

const NO_PROJECT_TEMPLATE = `
<div id="$ID$" class="card">
	<div class="left-panel">
		<img src="$AVATAR$" alt="$NAME$'s Profile Picture" class="avatar"/>
		<div class="$STATUS-CLASS$">$STATUS-DESC$</div>
		<div>$PRONOUNS$</div>
		<div>$COUNTRY$</div>
		<div>$GITHUB$</div>
	</div>
	<div class="centre-panel">
		<h2 class="name-label">$NAME$<div class="badge-container">$BADGES$</div></h2>
		<div class="aka-labels">$AKA-LABELS$</div>
		<div class="roles">$ROLES$</div>
		<hr/>
		<div class="card-body">
			<div class="description">$DESCRIPTION$</div>
			<div class="quote">$QUOTE$</div>
		</div>
	</div>
</div>
`;

const ROLE_INFO = {
	"Developer": {
		class: "discord-role developer",
		tooltip: "This person has the Developer role on Discord and write access to the GitHub repository."
	},
	"Community Organizer": {
		class: "discord-role community-organizer",
		tooltip: "This person is responsible for organizing and maintaining the community."
	},
	"Moderator": {
		class: "discord-role moderator",
		tooltip: "This person is responsible for moderating the community."
	},
	"Reviewer": {
		class: "discord-role reviewer",
		tooltip: "This person is designated as a reviewer on Discord."
	},
	"Core Member": {
		class: "discord-role core-member",
		tooltip: "This Discord member has been allowed into #the-inner-circle."
	},
	"Privateer (Potato)": {
		class: "discord-role privateer-potato",
		tooltip: "This Discord member is, or once was, *way* too active."
	},
	"Privateer": {
		class: "discord-role privateer",
		tooltip: "This Discord member is familiar with the workings of the server."
	},
	"Merchant": {
		class: "discord-role merchant",
		tooltip: "This person is on the Discord server."
	},
	"Maintainer": {
		class: "github-role maintainer",
		tooltip: "This dev has maintenance access to the GitHub repository."
	},
	"Oathkeeper": {
		class: "github-role oathkeeper",
		tooltip: "This person is a GitHub moderator."
	},
	"Code Patrol": {
		class: "github-role code-patrol",
		tooltip: "This person does code review."
	},
	"Art Patrol": {
		class: "github-role art-patrol",
		tooltip: "This person does art review."
	},
	"Writing Patrol": {
		class: "github-role writing-patrol",
		tooltip: "This person does writing review."
	},
	"Theme Patrol": {
		class: "github-role theme-patrol",
		tooltip: "This person does theme review."
	},
	"Balance Patrol": {
		class: "github-role balance-patrol",
		tooltip: "This person does balance review."
	},
	"Mission Patrol": {
		class: "github-role mission-patrol",
		tooltip: "This person does mission structure review."
	},
	"Discord Admin": {
		class: "admin-role",
		tooltip: "This person has full admin access to the Discord server."
	},
	"GitHub Admin": {
		class: "admin-role",
		tooltip: "This person has full admin access to the GitHub organization."
	},
	"Wiki Admin": {
		class: "admin-role",
		tooltip: "This person is in charge of the Fandom bureaucracy."
	},
	"Android Lead": {
		class: "other-role",
		tooltip: "This person currently maintains the Android port of Endless Sky."
	},
	"Former Member": {
		class: "other-role",
		tooltip: "This person no longer has any roles in the community."
	},
	"Original Developer": {
		class: "other-role",
		tooltip: "This person is to blame for the game existing."
	}
};


const BADGE_TOOLTIPS = {
	"alpha": "This person likes the Alphas.",
	"arach": "This person likes the Arachi.",
	"archon": "This person likes the Archons.",
	"avgi": "This person likes the Avgi.",
	"avgi lead": "This person has done a lot of work on the Avgi.",
	"bunrodea": "This person likes the Bunrodea.",
	"bunrodea lead": "This person has done a lot of work on the Bunrodea.",
	"compass": "This person likes the compass logo?",
	"efret": "This person likes the Kor Efret.",
	"email": "This person likes to abuse the badge system.",
	"exile": "This person likes the Korath Exiles.",
	"exile lead": "This person has done a lot of work on the Korath Exiles.",
	"fw": "This person likes the Free Worlds.",
	"gegno": "This person likes the Gegno.",
	"gegno lead": "This person has done a lot of work on the Gegno.",
	"hai": "This person likes the Hai.",
	"hai lead": "This person has done a lot of work on the Hai.",
	"heliarch": "This person likes the Heliarchs.",
	"heliarch lead": "This person has done a lot of work on the Heliarch.",
	"incipias": "This person likes the Incipias.",
	"incipias lead": "This person has done a lot of work on the Incipias.",
	"ka'het": "This person likes the Ka'het.",
	"ka'het lead": "This person has done a lot of work on the Ka'het.",
	"kimek": "This person likes the Kimek.",
	"merchant": "This person likes human merchants.",
	"mereti": "This person likes the Kor Mereri.",
	"pirate": "This person likes pirates.",
	"pirate lead": "This person has done a lot of work on the pirates.",
	"pug": "This person likes the Pug.",
	"quarg": "This person likes the Quarg.",
	"remnant": "This person likes the Remnant.",
	"remnant lead": "This person has done a lot of work on the Remnant.",
	"republic": "This person likes the Republic.",
	"saryd": "This person likes the Saryds.",
	"sestor": "This person likes the Kor Sestor.",
	"sheragi": "This person likes the Sheragi.",
	"subsidurial": "Subsidurial!!",
	"successor": "This person likes the Successors.",
	"successor lead": "This person has done a lot of work on the Successors.",
	"syndicate": "This person likes the Syndicate.",
	"unfettered": "This person likes the Unfettered Hai.",
	"unfettered lead": "This person has done a lot of work on the Unfettered Hai.",
	"wanderer": "This person likes the Wanderers."
};

const DISCORD_LINK_MAIN = `<a class="badge" href="https://discord.gg/ZeuASSx" linktip="Contact on Endless Sky Community"><img src="https://cdn.discordapp.com/icons/251118043411775489/05594a3abb941d674aff4e6b299f4c72" alt="Link to ESC Discord"/></a>`;

const DISCORD_LINK_S6 = `<a class="badge" href="https://discord.gg/mPxk4JuTPq" linktip="Contact on Swizzle 6"><img src="https://cdn.discordapp.com/icons/844344915454722089/4920da11ee3ba4250c03a5269bad9ae6" alt="Link to Swizzle 6 Discord"/></a>`;

const DISCORD_LINK_MAFIA = `<a class="badge linktip" href="https://discord.gg/cW9tbcPvJ6" linktip="Contact on ES Mafia"><img src="https://cdn.discordapp.com/icons/364791686225985537/fb67eaea7cbd9b19144bf930b8757af1" alt="Link to ES Mafia Discord"/></a>`;


const STATUS_CLASSES = [
	"active",
	"inactive",
	"hiatus",
	"old-member"
];

const STATUS_DESCRIPTORS = [
	"Active",
	"Inactive",
	"On Hiatus",
	"Old Member"
];

// MARK: Global Variables
const COUNTRY_FINDER = new Intl.DisplayNames(["en"], { type: "region", style: "short" });
let standardFilter = {
	search_key: "",
	search_mode: "standard",
	filter_deck: [],
	match_case: false
};



// MARK: Event Listeners
window.addEventListener("load", () => {
	console.log("Page is loaded. Attempting to load directory cards.");
	document.getElementById("search-field").value = "";
	document.getElementById("search-mode").value = "standard";
	loadDirectoryCards();
});

document.getElementById("search-field").addEventListener("input", () => {
	standardFilter.search_key = document.getElementById("search-field").value;
});
document.getElementById("search-field").addEventListener("keyup", ({key}) => {
	if (key === "Enter")
		loadDirectoryCards();
});

document.getElementById("search-mode").addEventListener("input", () => {
	standardFilter.search_mode = document.getElementById("search-mode").value;
});

document.getElementById("search-mode").addEventListener("input", () => {
	standardFilter.search_mode = document.getElementById("search-mode").value;
});

document.getElementById("match-case").addEventListener("input", () => {
	standardFilter.match_case = document.getElementById("match-case").checked;
});



// MARK: Load Cards
function loadDirectoryCards() {
	let noMatch = true;
	document.getElementById("card-container").innerHTML = "";
	for (let person in DIRECTORY) {
		if (!matches(DIRECTORY[person], standardFilter))
			continue;

		noMatch = false;

		document.getElementById("card-container").innerHTML += makeDirectoryCard(DIRECTORY[person], person);
	}

	if (noMatch) {
		document.getElementById("card-container").innerHTML += makeDirectoryCard(NULL_CARD, "null");
	}
}

function makeDirectoryCard(obj, id) {
	let card = obj.projects ? `${TEMPLATE}` : `${NO_PROJECT_TEMPLATE}`;

	// ID
	card = card.replaceAll("$ID$", id);


	// Name
	if (obj.name) {
		card = card.replaceAll("$NAME$", obj.name);
	} else {
		console.warn(`No valid name for "${id}"...`);
		card = card.replaceAll("$NAME$", "???");
	}


	// Avatar
	if (obj.avatar) {
		card = card.replaceAll("$AVATAR$", obj.avatar);
	} else {
		console.warn(`No valid avatar for "${id}"...`);
		card = card.replaceAll("$AVATAR$", "https://placehold.net/7-800x600.png");
	}


	// Status
	let cardStatusClass = STATUS_CLASSES[obj.status];
	let cardStatusDescriptor = STATUS_DESCRIPTORS[obj.status];

	card = card.replaceAll("$STATUS-CLASS$", cardStatusClass).replaceAll("$STATUS-DESC$", cardStatusDescriptor);


	// Pronouns
	if (obj.pronouns) {
		card = card.replaceAll("$PRONOUNS$", obj.pronouns);
	} else {
		console.warn(`No valid pronouns for "${id}"...`);
		card = card.replaceAll("$PRONOUNS$", "they/them");
	}


	// Country
	try {
		const countryName = COUNTRY_FINDER.of(obj.country.toUpperCase());

		if (countryName === "XX") {
			card = card.replaceAll("$COUNTRY$", `🏴‍☠️ Nowhere`);
		} else {
			const flag = Array.from(obj.country.toUpperCase())
				.map(char => String.fromCodePoint(char.charCodeAt(0) + 127397)).join("");

			card = card.replaceAll("$COUNTRY$", `${flag} ${countryName}`);
		}
	} catch (e) {
		if (obj.country)
			console.warn(e);

		card = card.replaceAll("$COUNTRY$", `🌎 Earth`);
	}


	// GitHub Link
	if (obj.github) {
		card = card.replaceAll(
			"$GITHUB$",
			`<a href="${obj.github}">GitHub <span class="fa-solid fa-arrow-up-right-from-square"></span></a>`
		);
	} else {
		card = card.replaceAll("$GITHUB$", "");
	}


	// AKA Labels
	try {
		let akaLabels = "";

		if (obj.aka.name) {
			akaLabels += `<span class="aka-label"><span class="fa-solid fa-user"></span>&nbsp;${obj.aka.name}</span>`;
		}

		if (obj.aka.discord) {
			akaLabels += `<span class="aka-label"><span class="fa-brands fa-discord"></span>&nbsp;${obj.aka.discord}</span>`;
		}

		if (obj.aka.github) {
			akaLabels += `<span class="aka-label"><span class="fa-brands fa-github"></span>&nbsp;${obj.aka.github}</span>`;
		}

		if (obj.aka.reddit) {
			akaLabels += `<span class="aka-label"><span class="fa-brands fa-reddit"></span>&nbsp;${obj.aka.reddit}</span>`;
		}

		if (obj.aka.steam) {
			akaLabels += `<span class="aka-label"><span class="fa-brands fa-steam"></span>&nbsp;${obj.aka.steam}</span>`;
		}

		card = card.replaceAll("$AKA-LABELS$", akaLabels);

	} catch {
		card = card.replaceAll("$AKA-LABELS$", "");
	}


	// Roles
	if (obj.roles) {
		let noRoleAdded = true;
		let roleDesc = "";
		for (let role of obj.roles) {
			const roleClass = ROLE_INFO[role] ? ROLE_INFO[role].class : "other-role";
			const roleTooltip = ROLE_INFO[role] ? ROLE_INFO[role].tooltip
				: "This role is not properly defined! Please report this bug.";
			if (!noRoleAdded)
				roleDesc += " • ";

			roleDesc += `<span class="${roleClass}" tooltip="${roleTooltip}">${role}</span>`;
			noRoleAdded = false;
		}
		card = card.replaceAll("$ROLES$", roleDesc);
	} else {
		console.warn(`No valid roles for "${id}"...`);
		card = card.replaceAll("$ROLES$", "");
	}


	// Description
	if (obj.description) {
		card = card.replaceAll("$DESCRIPTION$", obj.description);
	} else {
		console.warn(`No valid description for "${id}"...`);
		card = card.replaceAll("$DESCRIPTION$", "A member of the Endless Sky community.");
	}


	// Quote
	if (obj.quote) {
		card = card.replaceAll("$QUOTE$", obj.quote);
	} else {
		console.warn(`No valid quote for "${id}"...`);
		card = card.replaceAll("$QUOTE$", "\"There's nothing to see here.\"");
	}


	// Projects
	try {
		if (obj.projects) {
			let noImportantsAdded = true;
			let allProjects = "";
			let importantProjects = "";
			for (let project of obj.projects) {
				const icon = chooseIcon(project.type);
				allProjects += `<div class="project"><a href="${project.url}">${icon} ${project.name}</a></div>`;
				if (project.important) {
					if (!noImportantsAdded)
						importantProjects += " • ";

					importantProjects += `<span class="project"><a href="${project.url}">${project.name}</a></span>`;
					noImportantsAdded = false;
				}
			}
			card = card.replaceAll("$PROJECTS$", allProjects)
				.replaceAll("$IMPORTANT-PROJECTS$", importantProjects);
		}
	} catch (e) {
		console.error(e);
	}

	// Email and Badges
	try {
		let badges = "";

		if (obj.badges) {
			for (let badge of obj.badges) {
				let leaderlessbadge = badge.replace(" lead", "");
				badges += `<span class="badge" linktip="${BADGE_TOOLTIPS[badge]}"><img src="./img/${leaderlessbadge}.png"/></span>`;
			}
		}

		if (obj.email) {
			badges += `<a class="badge" href="mailto:${obj.email}" linktip="Contact by Email"><img src="./img/email.png" alt="[Email]"/></a>`;
		}

		if (obj.discord) {
			switch (obj.discord) {
				case "main":
					badges += DISCORD_LINK_MAIN;
					break;
				case "s6":
					badges += DISCORD_LINK_S6;
					break;
				case "mafia":
					badges += DISCORD_LINK_MAFIA;
					break;
			}
		}

		card = card.replaceAll("$BADGES$", badges);
	} catch (e) {
		console.error(e);
	}

	return card;
}



// MARK: Search
function matches(entry, filter) {
	if (!filter)
		return true;

	if (filter.search_key) {
		let search_match = false;
		const key = searchFormat(filter.search_key);
		switch (filter.search_mode) {
			case "standard":
				if (entry.aka) {
					for (let i in entry.aka) {
						if (searchFormat(entry.aka[i]).includes(key)) {
							search_match = true;
							break;
						}
					}
				}
				// fall through
			case "name-contains":
				if (entry.name && searchFormat(entry.name).includes(key))
					search_match = true;
				break;
			case "name-starts-with":
				if (entry.name && searchFormat(entry.name).startsWith(key))
					search_match = true;
				break;
			case "name-regex":
				if (entry.name && entry.name.search(new RegExp(filter.search_key)) >= 0)
					search_match = true;
				break;
			case "description-contains":
				if (entry.description && searchFormat(entry.description).includes(key))
					search_match = true;
				break;
			case "projects-contain":
				if (entry.projects) {
					for (let i in entry.projects) {
						if (searchFormat(entry.projects[i].name).includes(key)) {
							search_match = true;
							break;
						}
					}
				}
				break;
			default:
				console.warn("Invalid search mode!");
				break;
		}

		if (search_match === false)
			return false;
	}

	return true;
}


function searchFormat(string) {
	let output = string;
	if (!standardFilter.match_case)
		output = output.toUpperCase();

	return output;
}



function chooseIcon(type) {
	switch (type) {
		case "plugin":
			return `<span class="fa-solid fa-plug"></span>`;
		case "fork":
			return `<span class="fa-solid fa-code-fork"></span>`;
		case "tool":
			return `<span class="fa-solid fa-gear"></span>`;
		case "document":
			return `<span class="fa-regular fa-file"></span>`;
		default:
			return `<span class="fa-solid fa-link"></span>`;
	}
}



// MARK: Other Functions
// eslint-disable-next-line no-unused-vars
function toggleSearchOptions() {
	const options = document.getElementById("advanced-search-options");
	const toggle = document.getElementById("search-option-toggle");
	if (options.classList.contains("nodisplay")) {
		options.classList.remove("nodisplay");
		toggle.innerText = "Hide Options";
	} else {
		options.classList.add("nodisplay");
		toggle.innerText = "More Options";
	}

}
