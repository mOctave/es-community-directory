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
<div class="card">
	<div id="$ID$" class="card-anchor"></div>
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
		<h3 class="name-label">$NAME$<div class="badge-container">$BADGES$</div></h2>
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
<div class="card">
	<div id="$ID$" class="card-anchor"></div>
	<div class="left-panel">
		<img src="$AVATAR$" alt="$NAME$'s Profile Picture" class="avatar"/>
		<div class="$STATUS-CLASS$">$STATUS-DESC$</div>
		<div>$PRONOUNS$</div>
		<div>$COUNTRY$</div>
		<div>$GITHUB$</div>
	</div>
	<div class="centre-panel">
		<h3 class="name-label">$NAME$<div class="badge-container">$BADGES$</div></h2>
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
		tooltip: "This person is one of the users in charge of the Fandom bureaucracy."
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

const DISCORD_DESCS = {
	main: `<a class="badge" href="https://discord.gg/ZeuASSx"`
		+ `linktip="Contact on Endless Sky Community">`
		+ `<img src="https://cdn.discordapp.com/icons/251118043411775489/05594a3abb941d674aff4e6b299f4c72"`
		+ `alt="Link to ESC Discord"/></a>`,
	s6: `<a class="badge" href="https://discord.gg/mPxk4JuTPq"`
		+ `linktip="Contact on Swizzle 6">`
		+ `<img src="https://cdn.discordapp.com/icons/844344915454722089/4920da11ee3ba4250c03a5269bad9ae6"`
		+ `alt="Link to Swizzle 6 Discord"/></a>`,
	mafia: `<a class="badge" href="https://discord.gg/cW9tbcPvJ6"`
		+ `linktip="Contact on ES Mafia">`
		+ `<img src="https://cdn.discordapp.com/icons/364791686225985537/fb67eaea7cbd9b19144bf930b8757af1"`
		+ `alt="Link to ES Mafia Discord"/></a>`
};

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


const AKA_CLASSES = {
	name: "fa-solid fa-user",
	discord: "fa-brands fa-discord",
	github: "fa-brands fa-github",
	reddit: "fa-brands fa-reddit",
	steam: "fa-brands fa-steam"
};

const ICONS = {
	"plugin": `<span class="fa-solid fa-plug"></span>`,
	"fork": `<span class="fa-solid fa-code-fork"></span>`,
	"tool": `<span class="fa-solid fa-gear"></span>`,
	"document": `<span class="fa-regular fa-file"></span>`,
	"other": `<span class="fa-solid fa-link"></span>`
};

const ROLE_IDS = {
	"developer": "Developer",
	"community-organizer": "Community Organizer",
	"moderator": "Moderator",
	"reviewer": "Reviewer",
	"core-member": "Core Member",
	"privateer-potato": "Privateer (Potato)",
	"privateer": "Privateer",
	"merchant": "Merchant",
	"maintainer": "Maintainer",
	"oathkeeper": "Oathkeeper",
	"code-patrol": "Code Patrol",
	"art-patrol": "Art Patrol",
	"writing-patrol": "Writing Patrol",
	"theme-patrol": "Theme Patrol",
	"balance-patrol": "Balance Patrol",
	"mission-patrol": "Mission Patrol",
	"discord-admin": "Discord Admin",
	"github-admin": "GitHub Admin",
	"wiki-admin": "Wiki Admin",
	"android-lead": "Android Lead",
	"former-member": "Former Member",
	"original-developer": "Original Developer"
};

// MARK: Global Variables
const COUNTRY_FINDER = new Intl.DisplayNames(["en"], { type: "region", style: "short" });
let standardFilter = {
	searchKey: "",
	searchMode: "standard",
	activityFilter: "any",
	roleFilter: "any",
	filterDeck: [],
	matchCase: false
};



// MARK: Event Listeners
window.addEventListener("load", () => {
	formatLead();
	console.log("Page is loaded. Attempting to load directory cards.");
	document.getElementById("search-field").value = "";
	document.getElementById("search-mode").value = "standard";
	document.getElementById("activity-filter").value = "any";
	loadDirectoryCards();
});

document.getElementById("search-field").addEventListener("input", () => {
	standardFilter.searchKey = document.getElementById("search-field").value;
});
document.getElementById("search-field").addEventListener("keyup", ({ key }) => {
	if (key === "Enter")
		loadDirectoryCards();
});

document.getElementById("search-button").addEventListener("click", loadDirectoryCards);

document.getElementById("search-option-toggle").addEventListener("click", toggleSearchOptions);

document.getElementById("search-mode").addEventListener("input", () => {
	standardFilter.searchMode = document.getElementById("search-mode").value;
});

document.getElementById("search-mode").addEventListener("input", () => {
	standardFilter.searchMode = document.getElementById("search-mode").value;
});

document.getElementById("match-case").addEventListener("input", () => {
	standardFilter.matchCase = document.getElementById("match-case").checked;
});

document.getElementById("activity-filter").addEventListener("input", () => {
	standardFilter.activityFilter = document.getElementById("activity-filter").value;
	loadDirectoryCards();
});

document.getElementById("role-filter").addEventListener("input", () => {
	standardFilter.roleFilter = document.getElementById("role-filter").value;
	loadDirectoryCards();
});


// MARK: Format Lead Section
function formatLead() {
	for (let elem of document.getElementsByClassName("preformat")) {
		for (let child of elem.getElementsByTagName("*")) {
			formatElement(child);
		}
	}
	for (let elem of document.getElementsByTagName("h2")) {
		elem.innerHTML = `<a href="#${elem.getAttribute("href")}"><span class="header-ornament">&gt; </span> ${elem.innerHTML}</a>`;
	}
}

function formatElement(elem) {
	if (elem.classList.contains("cardlink")) {
		const target = elem.getAttribute("person");
		let endnote = elem.getAttribute("endnote");
		if (endnote) {
			endnote = "&nbsp; (" + endnote + ")";
		} else {
			endnote = "";
		}
		elem.href = "#" + target;
		elem.innerHTML = `<img src="${DIRECTORY[target].avatar}"/> ${DIRECTORY[target].name}${endnote}`;
	}
}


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
	card = card.replaceAll("$PRONOUNS$", obj.pronouns ?? "they/them");


	// Country
	card = card.replaceAll("$COUNTRY$", generateCountry(obj.country));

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
	let akaLabels = "";

	for (let i in obj.aka) {
		akaLabels += `<span class="aka-label"><span class="${AKA_CLASSES[i]}"></span>&nbsp;${obj.aka[i]}</span>`;
	}

	card = card.replaceAll("$AKA-LABELS$", akaLabels);


	// Roles
	if (obj.roles) {
		card = card.replaceAll("$ROLES$", generateRoles(obj.roles));
	} else {
		console.warn(`No valid roles for "${id}"...`);
		card = card.replaceAll("$ROLES$", "");
	}


	// Description
	card = card.replaceAll("$DESCRIPTION$", obj.description, "A member of the Endless Sky community.");


	// Quote
	card = card.replaceAll("$QUOTE$", obj.quote ?? "\"There's nothing to see here.\"");


	// Projects
	try {
		if (obj.projects) {
			const projects = generateProjects(obj);

			card = card.replaceAll("$PROJECTS$", projects[0])
				.replaceAll("$IMPORTANT-PROJECTS$", projects[1]);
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

				badges += `<span class="badge" linktip="${BADGE_TOOLTIPS[badge]}">`
					+ `<img src="./img/${leaderlessbadge}.png"/></span>`;
			}
		}

		if (obj.email) {
			badges += `<a class="badge" href="mailto:${obj.email}" linktip="Contact by Email">`
				+ `<img src="./img/email.png" alt="[Email]"/></a>`;
		}

		if (obj.discord) {
			badges += DISCORD_DESCS[obj.discord];
		}

		card = card.replaceAll("$BADGES$", badges);
	} catch (e) {
		console.error(e);
	}

	return card;
}


function generateCountry(id) {
	if (id.toUpperCase() === "XX") {
		return "🏴‍☠️ Nowhere";
	}
	try {
		const name = COUNTRY_FINDER.of(id.toUpperCase());

		const flag = Array.from(id.toUpperCase())
			.map(char => String.fromCodePoint(char.charCodeAt(0) + 127397)).join("");

		return `${flag} ${name}`;
	} catch (e) {
		if (id)
			console.warn(e);

		return "🌎 Earth";
	}
}


function generateProjects(obj) {
	let noImportantsAdded = true;
	let allProjects = "";
	let importantProjects = "";
	for (let project of obj.projects) {
		const icon = ICONS[project.type];
		allProjects += `<div class="project"><a href="${project.url}">${icon} ${project.name}</a></div>`;
		if (project.important) {
			if (!noImportantsAdded)
				importantProjects += " • ";

			importantProjects += `<span class="project"><a href="${project.url}">${project.name}</a></span>`;
			noImportantsAdded = false;
		}
	}
	return [allProjects, importantProjects];
}


function generateRoles(roles) {
	let noRoleAdded = true;
	let roleDesc = "";
	for (let role of roles) {
		const roleClass = ROLE_INFO[role] ? ROLE_INFO[role].class : "other-role";
		const roleTooltip = ROLE_INFO[role] ? ROLE_INFO[role].tooltip
			: "This role is not properly defined! Please report this bug.";
		if (!noRoleAdded)
			roleDesc += " • ";

		roleDesc += `<span class="${roleClass}" tooltip="${roleTooltip}">${role}</span>`;
		noRoleAdded = false;
	}

	return roleDesc;
}



// MARK: Search
// Helper function
function hasRole(entry, role) {
	if (role in ROLE_IDS) return entry.roles.includes(ROLE_IDS[role]);
	console.warn("Invalid role " + role);
	return true;
}

// Activity filter checking
function matchesActivityFilter(entry, filter) {
	switch (filter.activityFilter) {
		case "any":
			return true;
		case "active":
			if (entry.status !== 0) return false;
			break;
		case "inactive":
			if (entry.status !== 1) return false;
			break;
		case "on-hiatus":
			if (entry.status !== 2) return false;
			break;
		case "old-member":
			if (entry.status !== 3) return false;
			break;
		default:
			console.warn("Invalid activity filter " + filter.activityFilter);
			return true;
	}
	return true;
}

function matchesRoleFilter(entry, filter) {
	if (filter.roleFilter !== "any") return hasRole(entry, filter.roleFilter);
	return true;
}

// Main search function
function matches(entry, filter) {
	if (!filter)
		return true;

	if (!matchesRoleFilter(entry, filter)) return false;

	if (!matchesActivityFilter(entry, filter)) return false;

	if (filter.searchKey) {
		let searchMatch = false;
		const key = filter.searchKey;
		// There might still be a better way to implement this; I was having fun
		switch (filter.searchMode) {
			case "standard":
				if (searchArray(entry.aka, String.prototype.includes, key)) {
					searchMatch = true;
					break;
				}
				// fall through
			case "name-contains":
				searchMatch ||= genericSearch(entry.name, String.prototype.includes, key);
				break;
			case "name-starts-with":
				searchMatch ||= genericSearch(entry.name, String.prototype.startsWith, key);
				break;
			case "name-regex":
				if (entry.name && entry.name.search(new RegExp(key)) >= 0)
					searchMatch = true;
				break;
			case "description-contains":
				searchMatch ||= genericSearch(entry.description, String.prototype.includes, key);
				break;
			case "projects-contain":
				if (!entry.projects)
					break;

				searchMatch ||= searchArray(entry.projects.map(x => x.name), String.prototype.includes, key);
				break;
			default:
				console.warn("Invalid search mode!");
				break;
		}

		if (searchMatch === false)
			return false;
	}

	return true;
}

function searchArray(arr, f, key) {
	if (!arr)
		return false;

	// Using in means this also works for objects
	for (let i in arr) {
		if (genericSearch(arr[i], f, key))
			return true;
	}

	return false;
}


function genericSearch(str, f, key) {
	return str && f.call(searchFormat(str), searchFormat(key));
}


function searchFormat(string) {
	let output = string;
	if (!standardFilter.match_case)
		output = output.toUpperCase();

	return output;
}


// MARK: Other Functions
export function toggleSearchOptions() {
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
