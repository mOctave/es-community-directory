/*
Endless Sky Community Directory
Copyright (c) 2025-2026 mOctave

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

// MARK: Directory
export const DIRECTORY = {
	// Template
	template: {
		// Your preferred or most common username.
		name: "Template",
		// If you use significantly different usernames on different platforms,
		// you can put one or two of them here. Remember to keep it to platforms
		// on which you actually interact with the ES community.
		// Recommended maximum of two short usernames or one long one.
		aka: {
			name: "IRL Name",
			discord: "Discord Name",
			github: "GitHub Name",
			reddit: "Reddit Name",
			steam: "Steam Name"
		},
		// Your avatar image in the directory.
		avatar: "./img/avatars/yourname.png",
		// 0 = Active, 1 = Inactive, 2 = On Hiatus, 3 = Old Member (No longer active)
		status: 1,
		// Your preferred pronouns. If you don't care, keep it as they/them.
		pronouns: "they/them",
		// The two-letter ISO country code corresponding to the country you live in.
		// Leave this blank if you don't want that to be public information.
		country: "",
		// A link to your GitHub page. Leave blank if you're not on GitHub.
		github: "https://github.com/octocat",
		// Your roles in the community. This will be filled out by the site maintainers.
		roles: ["Community Organizer", "Quarg Lead"],
		// A brief description of what you do in the community.
		description: `Write a short description of your role in the community here. This is probably about as long as it should be, or else bits might get cut off, but there's no hard limit.`,
		quote: `"A brief quote for when there's free space."`,
		// A place for you to link some of the ES-related stuff you're known for.
		// Please do not link to Endless Sky itself, we hopefully all know where to find it.
		// There's a soft limit of six projects total and three important projects.
		// Please try to use short names where possible.
		// "type" may be one of "plugin", "fork", "tool", "document", or "other".
		// Please arrange your projects in order of their type as shown above.
		// If you have no projects, please delete this entire key-value pair.
		projects: [
			{
				name: "My Plugin",
				type: "plugin",
				url: "https://example.com",
				important: true
			},
			{
				name: "Unimportant Fork",
				type: "fork",
				url: "https://example.com",
				important: false
			}
		],
		// If you would like people to contact you by email, you can add your email address
		// here. Otherwise, leave this entry blank.
		email: "youremail@example.com",
		// If you would like people to contact you on Discord, name the server where they
		// can find you here. Otherwise, leave this entry blank.
		// Should be one of "main", "s6", or "mafia"
		discord: "main",
		// Add up to two or three "faction alignment" badges. Names should be lowercase and
		// match one of the images in the img directory of the repo (see below).
		// This is purely decorative and absolutely optional.
		//
		// alpha | arach | archon | avgi | bunrodea | compass | efret | exile
		// fw | gegno | hai | heliarch | incipias | ka'het | kimek | merchant
		// mereti | pirate | pug | quarg | remnant | republic | saryd | sestor
		// sheragi | subsidurial | successor | syndicate | unfettered | wanderer
		badges: ["compass"],
	},
	// 1010todd
	_1010todd: {
		name: "1010todd",
		aka: {},
		avatar: "./img/avatars/1010todd.png",
		status: 2,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/1010todd",
		roles: ["Core Member"],
		description: `Plugin author known for Mega Freight and Galactic War. Also responsible for creating a number of models for the vanilla game.`,
		quote: `"Now try to dominate the Republic a year post-FW."`,
	},
	// Anarchist2
	anarchist2: {
		name: "Anarchist2",
		avatar: "./img/avatars/anarchist2.png",
		status: 2,
		pronouns: "she/her",
		country: "",
		github: "https://github.com/Anarchist2",
		roles: ["Developer", "Maintainer"],
		description: `Developer who shows up on Discord approximately once every two days. Generally focused on writing content, but also the author of several code and artwork PRs.`,
		quote: `"All rocket engines are pipes."`,
	},
	// Arachi
	arachi: {
		name: "Arachi",
		aka: {
			github: "Arachi-Lover",
			reddit: "ArachiUnderYourBed",
			steam: "fgnt"
		},
		avatar: "./img/avatars/arachi.png",
		status: 0,
		pronouns: "he/him",
		country: "BR",
		github: "https://github.com/Arachi-Lover",
		roles: ["Core Member"],
		description: `Core member deeply involved with developing the Coalition and Quarg. Also the maintainer of height and population charts for various factions.`,
		quote: `"Arachi. Also poems. And charts. Look at my charts, Mark."`,
		projects: [
			{
				name: "LinearHPScaling",
				type: "plugin",
				url: "https://github.com/Arachi-Lover/LinearHPScaling",
				important: true
			},
			{
				name: "LowerDamage",
				type: "plugin",
				url: "https://github.com/Arachi-Lover/LowerDamage",
				important: true
			},
			{
				name: "EvenLowerDamage",
				type: "plugin",
				url: "https://github.com/Arachi-Lover/EvenLowerDamage",
				important: true
			},
		],
		badges: ["heliarch lead", "arach", "kimek", "saryd"]
	},
	// Azure
	azure: {
		name: "Azure",
		aka: {},
		avatar: "./img/avatars/azure.png",
		status: 0,
		pronouns: "he/him",
		country: "",
		github: "https://github.com/azure3141",
		roles: ["Core Member"],
		description: `Realism addict who adores the color blue and a certain species of atomic space dragonflies. The reason Endless Sky doesn't work on your computer anymore.`,
		quote: `"List me down as an Arachi alt."`,
		badges: ["avgi lead"]
	},
	// beccabunny
	beccabunny: {
		name: "beccabunny",
		aka: {
			discord: "b...",
			name: "Becca Tommaso"
		},
		avatar: "./img/avatars/beccabunny.png",
		status: 0,
		pronouns: "he/him",
		country: "IT",
		github: "https://github.com/beccabunny",
		roles: ["Reviewer", "Art Patrol"],
		description: `Artist who also does content creation for the Builders and the Ka'het. Also happens to be the namesake of one of the oddest person ships in the game.`,
		quote: `"I'm just a normal minor planet trying its best to ignore the law of gravity."`,
		badges: ["ka'het lead"]
	},
	// bene_dictator
	bene_dictator: {
		name: "bene_dictator",
		aka: {},
		avatar: "./img/avatars/bene_dictator.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/bene-dictator",
		roles: ["Reviewer", "Oathkeeper", "Writing Patrol"],
		description: `The current longest-active writing reviewer and a GitHub moderator. Less involved in the community lately, but shows up every once in a while on both platforms.`,
		quote: `"I was requested for spelling? Oh my goodness, this needs a rewrite..."`,
	},
	// BobbyCobby
	bobbycobby: {
		name: "BobbyCobby",
		aka: {},
		avatar: "./img/avatars/bobbycobby.png",
		status: 0,
		pronouns: "he/him",
		country: "",
		github: "https://github.com/BobbyCobby",
		roles: ["Merchant"],
		description: `Primarily working on a soundtrack for ES. Also learning content creating and 3D modeling, and a maintainer of this site.`,
		quote: `"Yep, installing the Korath's largest afterburner on a Navy Carrier definitely makes it faster."`,
		email: "",
		discord: "main",
		badges: ["quarg"],
	},
	// Corraban
	corraban: {
		name: "Corraban",
		aka: {},
		avatar: "./img/avatars/corraban.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "",
		roles: ["Core Member", "Wiki Admin"],
		description: `Primary admin of the Fandom wiki for ES. Rarely says much on Discord, but is still quietly active in the background keeping the wiki up to date.`,
		quote: `"I like dodging the Archon."`,
	},
	// Daeridanii
	daeridanii: {
		name: "Daeridanii",
		aka: {},
		avatar: "./img/avatars/daeridanii.png",
		status: 0,
		pronouns: "she/her",
		country: "US",
		github: "https://github.com/Daeridanii1",
		roles: ["Reviewer", "Art Patrol"],
		description: `Artist responsible for creating the Successors and the DAIS ship plugin. Fond of flowers and good organization.`,
		quote: `"Endless quantities of digital spaceship."`,
		badges: ["successor lead"],
		projects: [
			{
				name: "DAIS",
				type: "plugin",
				url: "https://github.com/Daeridanii1/DAIS",
				important: true
			}
		]
	},
	// Delvin Anaris
	delvin_anaris: {
		name: "Delvin Anaris",
		aka: {
			github: "danaris"
		},
		avatar: "./img/avatars/delvin_anaris.png",
		status: 2,
		pronouns: "he/him",
		country: "",
		github: "https://github.com/danaris",
		roles: ["Core Member", "Oathkeeper"],
		description: `Core member and GitHub moderator who mainly participates on Discord and rarely appears on GitHub.`,
		quote: `"Please remove all talk of aliens from this channel."`,
	},
	// Darcy Manoel
	darcy_manoel: {
		name: "Dar",
		aka: {},
		avatar: "./img/avatars/darcy_manoel.png",
		status: 0,
		pronouns: "he/him",
		country: "AU",
		github: "https://github.com/DarcyManoel",
		roles: ["Core Member"],
		description: `Former Discord moderator and original creator of Omnis and the Endless Sky Creator's Handbook, as well as a number of other development tools. Stepped down as a moderator at the end of October 2025.`,
		quote: `"Faction authors rule the world."`,
	},
	// Derpy Horse
	derpy_horse: {
		name: "Derpy Horse",
		aka: {
			github: "Amazinite"
		},
		avatar: "./img/avatars/derpy_horse.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/amazinite",
		roles: ["Developer", "Discord Admin", "GitHub Admin"],
		description: `Current lead developer of Endless Sky in MZ's absence. Known for mass-closing PRs whenever he's on his "villain arc," but is otherwise pretty benevolent.`,
		quote: `"There is nothing new under the sun."`,
		badges: ["bunrodea lead"]
	},
	// EjoThims
	ejothims: {
		name: "EjoThims",
		aka: {},
		avatar: "./img/avatars/ejothims.png",
		status: 3,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/EjoThims",
		roles: ["Writing Patrol", "Theme Patrol"],
		description: `One of the original writing reviewers and the creator of a couple of minor plugins. Unfortunately, hasn't been seen at all in the community since mid-2024.`,
		quote: `"Anyone can review a pull request, even you!"`,
	},
	// Ferociousfeind
	ferociousfeind: {
		name: "Ferociousfeind",
		aka: {},
		avatar: "./img/avatars/ferociousfeind.png",
		status: 0,
		pronouns: "he/him",
		country: "",
		github: "https://github.com/Ferociousfeind",
		roles: ["Core Member"],
		description: `Core member and one of the only people who really understands the heat and energy systems of ES. Primarily active on Discord.`,
		quote: `"Color me frangleborfed."`,
	},
	// Gefüllte Taubenbrust
	gefullte_taubenbrust: {
		name: "Gefüllte Taubenbrust",
		aka: {},
		avatar: "./img/avatars/gefullte_taubenbrust.png",
		status: 0,
		pronouns: "they/them",
		country: "DE",
		github: "https://github.com/GefullteTaubenbrust2",
		roles: ["Reviewer", "Art Patrol"],
		description: `Art reviewer and 3D modeller responsible for the creation of the new Navy ship designs.`,
		quote: `"I am fueling your nightmares."`,
	},
	// Hecter94
	hecter94: {
		name: "Hecter94",
		aka: {},
		avatar: "./img/avatars/hecter94.png",
		status: 0,
		pronouns: "he/him",
		country: "US",
		github: "https://github.com/Hecter94",
		roles: ["Community Organizer", "GitHub Admin"],
		description: `Handles behind-the-scenes admin work and keeps things running smoothly. Manages the YouTube channel, stream archive and both the official and unofficial plugin archives, sends out community surveys, and steps in to help with disputes or crises when they come up.`,
		quote: `"Friendly but vaguely threatening."`,
		projects: [
			{
				name: "Plugin Archive",
				type: "plugin",
				url: "https://github.com/Hecter94/EndlessSky-PluginArchive",
				important: true
			},
			{
				name: "Stream Archive",
				type: "other",
				url: "https://www.youtube.com/@Endless-Sky_Stream-Archive",
				important: true
			},
			{
				name: "Community Survey",
				type: "other",
				url: "https://app.formbricks.com/s/k8nm3i2gcv39n6o8filp1cci",
				important: false
			}
		]
	},
	// Hurleveur
	hurleveur: {
		name: "Hurleveur",
		aka: {},
		avatar: "./img/avatars/hurleveur.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/Hurleveur",
		roles: ["Reviewer", "Code Patrol"],
		description: `Code reviewer who's played a large part in developing Hai and Unfettered content. Possibly one of the only ES higher-ups who's actually played the game recently.`,
		quote: `"I like coding. But that's not all I'm about."`,
		badges: ["unfettered lead"]
	},
	// Koranir
	koranir: {
		name: "Koranir",
		aka: {},
		avatar: "./img/avatars/koranir.png",
		status: 0,
		pronouns: "they/them",
		country: "AU",
		github: "https://github.com/Koranir",
		roles: ["Reviewer", "Code Patrol"],
		description: `Newer code reviewer responsible for variable swizzles and around fifty bugfixes.`,
		quote: `"Falling off the bottom of the Earth."`,
	},
	// Lake
	lake: {
		name: "Lake",
		aka: {
			github: "Galaucus"
		},
		avatar: "./img/avatars/lake.png",
		status: 3,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/Galaucus",
		roles: ["Core Member"],
		description: `One of the original major driving forces in creating a pirate campaign. Officially stepped back from piracy in February 2025 after a long period of inactivity.`,
		quote: `"Too proud for farming / Too poor to buy Paradise / I'll hoist the black flag."`,
		badges: ["pirate lead"]
	},
	// LocalGod
	localgod: {
		name: "LocalGod",
		aka: {},
		avatar: "./img/avatars/localgod.png",
		status: 3,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/LocalGod79",
		roles: ["Core Member"],
		description: `Old plugin creator and reviewer who created the Marauders, made the Ursa Polaris plugin, and was responsible for some early Hai content. Hasn't been seen in the community since 2020.`,
		quote: `"If only a rich Captain would build and stock a universal outfitter space station."`,
	},
	// Loymdayddaud
	loymdayddaud: {
		name: "Loymdayddaud",
		aka: {
			github: "TheGiraffe3",
		},
		avatar: "./img/avatars/loymdayddaud.png",
		status: 0,
		pronouns: "he/him",
		country: "SA",
		github: "https://github.com/TheGiraffe3",
		roles: ["Reviewer", "Writing Patrol", "Mission Patrol"],
		description: `Content reviewer who admires long mission chains. Creator of a few plugins and the current maintainer of Omnis.`,
		quote: `"Don't use commas. And periods, wrong."`,
		projects: [
			{
				name: "Rumskib",
				type: "plugin",
				url: "https://github.com/TheGiraffe3/rumskib",
				important: true
			},
			{
				name: "ESCH",
				type: "document",
				url: "https://github.com/TheGiraffe3/Endless-Sky-Creators-Handbook",
				important: true
			},
			{
				name: "Omnis",
				type: "plugin",
				url: "https://github.com/EndlessSkyCommunity/-Omnis",
				important: true
			},
		],
		badges: ["fw"]
	},
	// MasterofGrey
	masterofgrey: {
		name: "MasterOfGrey",
		aka: {
			discord: "Græy"
		},
		avatar: "./img/avatars/masterofgrey.png",
		status: 2,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/MasterOfGrey",
		roles: ["Community Organizer", "Moderator", "Theme Patrol"],
		description: `Generally inactive community organizer involved with work on the Hai and leading the boarding rework project. Shows up from time to time.`,
		quote: `"Crusading for community."`,
		badges: ["hai lead"]
	},
	// MidnightPlugins
	midnightplugins: {
		name: "MidnightPlugins",
		aka: {},
		avatar: "./img/avatars/midnightplugins.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/MidnightPlugins",
		roles: ["Core Member"],
		description: `Plugin author who created the aptly named Lost in Midnight, Midnight Scrapyard, and Midnight Expansion plugins, as well as a number of others.`,
		quote: `"I only support stable releases."`,
	},
	// Michael Zahniser
	mz: {
		name: "Michael Zahniser (MZ)",
		aka: {
			github: "endless-sky"
		},
		avatar: "./img/avatars/mz.png",
		status: 3,
		pronouns: "he/him",
		country: "",
		github: "https://github.com/endless-sky",
		roles: ["Original Developer", "GitHub Admin"],
		description: `The original developer of Endless Sky, now sadly gone from the community to pursue a normal life without being chased by adoring fans (or having to handle hundreds of PRs).`,
		quote: `"I hope you're enjoying the game!"`,
		projects: [
			{
				name: "All-Content Plugin",
				type: "plugin",
				url: "https://github.com/endless-sky/all-content-plugin",
				important: true
			},
			{
				name: "Classic Map Editor",
				type: "tool",
				url: "https://github.com/endless-sky/endless-sky-editor",
				important: true
			}
		]
	},
	// MCOfficer
	mcofficer: {
		name: "MCOfficer",
		aka: {
			discord: "M*C*O"
		},
		avatar: "./img/avatars/mcofficer.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/MCOfficer",
		roles: ["Developer"],
		description: `Old CI/CD-focused dev and the creator of ESLauncher2. Usually avoids the community, but shows up occasionally to help fix James and manage the official plugin archive.`,
		quote: `"See, this is why I do Rust."`,
		projects: [
			{
				name: "ESLauncher2",
				type: "tool",
				url: "https://github.com/EndlessSkyCommunity/ESLauncher2",
				important: true
			},
			{
				name: "James Discord Bot",
				type: "tool",
				url: "https://github.com/EndlessSkyCommunity/EndlessSky-Discord-Bot",
				important: true
			}
		]
	},
	// mOctave
	moctave: {
		name: "mOctave",
		aka: {
			discord: "Erun Em-Oc-Ti-Ave of the Humans"
		},
		avatar: "./img/avatars/moctave.png",
		status: 0,
		pronouns: "he/him",
		country: "ca",
		github: "https://github.com/mOctave",
		roles: ["Reviewer", "Writing Patrol"],
		description: `Content reviewer, creator of never-to-be-finished plugins, and developer of several development tools no one else ever uses. Oh, and the guy who developed this site.`,
		quote: `"No quotation without punctuation."`,
		projects: [
			{
				name: "Blended Ships",
				type: "plugin",
				url: "https://github.com/mOctave/blended-ships",
				important: true
			},
			{
				name: "Taskship",
				type: "plugin",
				url: "https://github.com/mOctave/taskship",
				important: false
			},
			{
				name: "Map Generator",
				type: "tool",
				url: "https://github.com/mOctave/mapgen",
				important: true
			},
			{
				name: "Weftspace",
				type: "tool",
				url: "https://github.com/mOctave/weftspace",
				important: true
			}
		],
		discord: "main",
		badges: ["merchant", "subsidurial"]
	},
	// Nana
	nana: {
		name: "Nana",
		aka: {},
		avatar: "./img/avatars/nana.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/NanaScone",
		roles: ["Moderator", "Oathkeeper"],
		description: `The newest moderator, pretty much only active on Discord. Also the only member of the community to be a moderator on both Discord and GitHub.`,
		quote: `"Easter eggs never stay Easter eggs for long."`
	},
	// petervdmeer
	petervdmeer: {
		name: "petervdmeer",
		aka: {},
		avatar: "./img/avatars/petervdmeer.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/petervdmeer",
		roles: ["Developer", "GitHub Admin"],
		description: `Code-focused dev who's usually more active on GitHub than on Discord. Creator of the Hauler VI and part of the reason why we now have Doxygen support we never use.`,
		quote: `"Your hyperdrive doesn't work? Have you tried turning it off and on again?"`
	},
	// Pointedstick
	pointedstick: {
		name: "Pointedstick",
		aka: {},
		avatar: "./img/avatars/pointedstick.png",
		status: 3,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/Pointedstick",
		roles: ["Developer"],
		description: `Old content and code dev who is no longer on Discord and hasn't been seen on GitHub since 2023. One of the original three people MZ gave repository write access to.`,
		quote: `"I need your clothes, your boots, and your motorcycle."`,
	},
	// Quantumshark
	quantumshark: {
		name: "Quantumshark",
		aka: {
			discord: "DoomKorath"
		},
		avatar: "./img/avatars/quantumshark.png",
		status: 0,
		pronouns: "he/him",
		country: "",
		github: "https://github.com/Quantumshark",
		roles: ["Developer", "Maintainer", "Balance Patrol"],
		description: `Developer since 2023. Focusing primarily on balance and content. Responsible for the mass rebalance and hopefully eventually for the end of the Wanderer campaign.`,
		quote: `"Yeah, a lot of missiles could probably do with a nerf."`,
		projects: [
			{
				name: "Naltok",
				type: "plugin",
				url: "https://github.com/Quantumshark/ES-Naltok",
				important: false
			},
			{
				name: "Wanderers Continuation",
				type: "fork",
				url: "https://github.com/Quantumshark/endless-sky/tree/wanderer-campaign-continuation",
				important: true
			}
		]
	},
	// quyykk
	quyykk: {
		name: "quyykk",
		aka: {},
		avatar: "./img/avatars/quyykk.png",
		status: 3,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/quyykk",
		roles: ["Developer", "Moderator"],
		description: `Old code dev and creator of the modern plugin editor. Last seen early 2024, but technically still a Discord mod.`,
		quote: `"My comment is nicer, take that."`,
		projects: [
			{
				name: "Plugin Editor",
				type: "tool",
				url: "https://github.com/quyykk/plugin-editor",
				important: true
			},
		]
	},
	// ravenshining
	ravenshining: {
		name: "ravenshining",
		aka: {},
		avatar: "./img/avatars/ravenshining.png",
		status: 3,
		pronouns: "she/her",
		country: "",
		github: "https://github.com/ravenshining",
		roles: ["Former Member"],
		description: `Former Korath writer who also created artwork, did some sound editing, and wrote a little bit of C++ code on the side. Has left the community but can occasionally still be found on Swizzle Six.`,
		quote: `"Sorry, a Mereti ghost got hold of my phone for a sec."`,
		badges: ["exile lead", "efret"]
	},
	// reticent-rem
	reticent_rem: {
		name: "reticent-rem",
		aka: {},
		avatar: "./img/avatars/reticent_rem.png",
		status: 3,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/reticent-rem",
		roles: ["Reviewer", "Writing Patrol"],
		description: `A newer writing reviewer who is also responsible for the creation of a number of culture conversations, bug fixes, and the Syndicate business mission chain. Disappeared in December 2025.`,
		quote: `"I like pea soup as a nice, light springtime dish."`,
	},
	// RisingLeaf
	risingleaf: {
		name: "RisingLeaf",
		aka: {},
		avatar: "./img/avatars/risingleaf.png",
		status: 3,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/RisingLeaf",
		roles: ["Former Member"],
		description: `Former code reviewer and C++ programmer who is also the creator of the Incipias. Left the community in September 2024.`,
		quote: `"We make ES so performant that no one notices that 80% of it is crypto mining."`,
		badges: ["incipias lead"]
	},
	// roadrunner56
	roadrunner56: {
		name: "roadrunner56",
		aka: {},
		avatar: "./img/avatars/roadrunner56.png",
		status: 0,
		pronouns: "they/them",
		country: "CA",
		github: "https://github.com/roadrunner56",
		roles: ["Developer", "Maintainer", "Writing Patrol"],
		description: `Mainly focuses on writing PRs and projects. Currently trying to flesh out the plot structure for the Republic campaign. Will one day finish the Bashkmul.`,
		quote: `"More semicolons!"`,
		projects: [
			{
				name: "Bashkmul",
				type: "plugin",
				url: "https://github.com/roadrunner56/Bashkmul",
				important: false
			},
		]
	},
	// samrocketman
	samrocketman: {
		name: "samrocketman",
		aka: {},
		avatar: "./img/avatars/samrocketman.png",
		status: 1,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/samrocketman",
		roles: ["Core Member"],
		description: `C++ programmer responsible for a number of bugfixes and the ability to disable plugins in-game. Was also heavily involved in trying to improve the music system. No longer active on GitHub, but occasionally shows up on Discord.`,
		quote: `"Always visit spaceport as you travel."`,
	},
	// Saugia
	saugia: {
		name: "Saugia",
		aka: {},
		avatar: "./img/avatars/saugia.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/Saugia",
		roles: ["Developer", "Maintainer", "Art Patrol"],
		description: `Art developer and creator of the Gegno. One of the most active ES devs on Discord, now also doing a significant amount of content review and writing as well.`,
		quote: `"Down with tangents, up with overlaps."`,
		badges: ["gegno lead"]
	},
	// Tadrix
	tadrix: {
		name: "Tadrix",
		aka: {},
		avatar: "./img/avatars/tadrix.png",
		status: 1,
		pronouns: "he/him",
		country: "",
		github: "https://github.com/Tadrix",
		roles: ["Privateer"],
		description: `Old guard community member who hasn't really been active since 2019, with one exception. Remains the de facto leader of the ES Mafia community.`,
		quote: `"If afterlife exists, then the only thing of mine still growing after my death will be the contempt for the living."`,
	},
	// tehhowch
	tehhowch: {
		name: "tehhowch",
		aka: {},
		avatar: "./img/avatars/tehhowch.png",
		status: 3,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/tehhowch",
		roles: ["Developer"],
		description: `Old code dev who vanished in 2022, but was very active before then. One of the original three people MZ gave repository write access to.`,
		quote: `"The heavy rockets usually spell the end for Captain Nate."`,
	},
	// Terin
	terin: {
		name: "Terin",
		aka: {},
		avatar: "./img/avatars/terin.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/Terin",
		roles: ["Reviewer", "Mission Patrol"],
		description: `Old content reviewer who hasn't really been active since 2023 but sometimes shows up for a couple weeks on the Discord server. One of the only members of the community without any sort of avatar.`,
		quote: `"Can't let mantises just sprint through the ship at full speed."`,
	},
	// TheMarksman
	themarksman: {
		name: "TheMarksman",
		aka: {},
		avatar: "./img/avatars/themarksman.png",
		status: 2,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/TheMarksman-ES",
		roles: ["Reviewer", "Writing Patrol"],
		description: `Writing reviewer and major contributor to Navy content. Mostly inactive these days, but shows up every once in a while on Discord.`,
		quote: `"The number of times someone breaks the fourth wall, it's mind-boggling!"`,
	},
	// thewierdnut
	thewierdnut: {
		name: "thewierdnut",
		aka: {},
		avatar: "./img/avatars/thewierdnut.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/thewierdnut",
		roles: ["Core Member", "Android Lead"],
		description: `Creator and maintainer of the Android port of Endless Sky. Moderately active, often found discussing said Android port.`,
		quote: `"Attempts compile, finds botched merge, fixes, repeats."`,
		projects: [
			{
				name: "Android Port",
				type: "fork",
				url: "https://github.com/thewierdnut/endless-mobile",
				important: true
			},
		]
	},
	// tibetiroka
	tibetiroka: {
		name: "tibetiroka",
		aka: {},
		avatar: "./img/avatars/tibetiroka.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/tibetiroka",
		roles: ["Developer", "Maintainer", "Code Patrol", "Writing Patrol"],
		description: `Developer, code and writing reviewer, and CI/CD master.`,
		quote: `"It's just the Steam CI, no need to panic."`,
	},
	// TomGoodIdea
	tomgoodidea: {
		name: "TomGoodIdea",
		aka: {
			discord: "TOMGOO~1.EXE"
		},
		avatar: "./img/avatars/tomgoodidea.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/tibetiroka",
		roles: ["Developer", "Maintainer", "Code Patrol"],
		description: `Extremely prolific code dev and reviewer who's responsible for a lot of UI improvements.`,
		quote: `"Yes."`,
	},
	// W1zrad
	w1zrad: {
		name: "W1zrad",
		aka: {},
		avatar: "./img/avatars/w1zrad.png",
		status: 3,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/W1zrad",
		roles: ["Developer"],
		description: `Mostly inactive developer historically focused on doing reviews. Typically shows up on Discord every couple of months.`,
		quote: `"I'm here to add my increasingly irrelevant two cents."`,
	},
	// Warlord Mike
	warlord_mike: {
		name: "Warlord Mike",
		aka: {},
		avatar: "./img/avatars/warlord_mike.png",
		status: 2,
		pronouns: "they/them",
		country: "",
		github: "",
		roles: ["Moderator"],
		description: `Onetime moderator and Republic campaign writer. Now mostly inactive, but shows up every once in a while on Discord.`,
		quote: `"Flamethrowers also help."`,
	},
	// warp_core
	warp_core: {
		name: "warp_core",
		aka: {
			discord: "weft_core"
		},
		avatar: "./img/avatars/warp_core.png",
		status: 0,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/warp-core",
		roles: ["Developer", "Moderator", "Maintainer"],
		description: `The last remaining code dev who was active in 2016. Maintains 90% of the miscellaneous code stuff everyone else is too lazy to deal with, and hides from the Discord server in #the-inner-circle.`,
		quote: `"It's true. The warp core is a fictional device."`,
	},
	// Wrzlprnft
	wrzlprnft: {
		name: "Wrzlprnft",
		aka: {
			name: "Maximilian Korber",
			discord: "Wurzel",
		},
		avatar: "./img/avatars/wrzlprnft.png",
		status: 3,
		pronouns: "he/him",
		country: "",
		github: "https://github.com/Wrzlprnft",
		roles: ["Privateer"],
		description: `Early 3D artist and typo fixer who touched up a number of MZ's original models and was the first person to send a message in the current #beginner-help. Mostly inactive since 2017.`,
		quote: `"nope"`,
	},
	// ziproot
	ziproot: {
		name: "ziproot",
		aka: {},
		avatar: "./img/avatars/ziproot.png",
		status: 0,
		pronouns: "he/him",
		country: "",
		github: "https://github.com/ziproot",
		roles: ["Core Member", "Oathkeeper"],
		description: `GitHub moderator and creator of the Main Plot Plus plugin. Mostly active in #the-inner-circle.`,
		quote: `"I finally got it to crash."`,
		projects: [
			{
				name: "Main Plot Plus",
				type: "plugin",
				url: "https://github.com/ziproot/endless-sky-main-plot-plus",
				important: true
			},
			{
				name: "Gyrwyr Colonization",
				type: "plugin",
				url: "https://github.com/ziproot/gyrrwr-colonization",
				important: true
			}
		]
	},
	// Zitchas
	zitchas: {
		name: "Zitchas",
		aka: {},
		avatar: "./img/avatars/zitchas.png",
		status: 3,
		pronouns: "they/them",
		country: "",
		github: "https://github.com/Zitchas",
		roles: ["Core Member", "Theme Patrol"],
		description: `Former GitHub administrator and Remnant writer, at one time very heavily involved in both code and content creation. Left the community but can still occasionally be found on Swizzle Six.`,
		quote: `"May the Embers burn bright for you."`,
		badges: ["remnant lead"]
	},
	// Zoura
	zoura: {
		name: "Zoura",
		aka: {
			github: "AvianGeneticist"
		},
		avatar: "./img/avatars/zoura.png",
		status: 0,
		pronouns: "he/him",
		country: "",
		github: "https://github.com/AvianGeneticist",
		roles: ["Community Organizer"],
		description: `Organizer of tournaments, distributor of pixelated carrots, and creator of 95% of wacky, hacky, and hilarious plugins.`,
		quote: `"Tastebuds have become a vestigial body part."`,
	},
	// zuckung
	zuckung: {
		name: "zuckung",
		aka: {},
		avatar: "./img/avatars/zuckung.png",
		status: 0,
		pronouns: "he/him",
		country: "DE",
		github: "https://github.com/zuckung",
		roles: ["Core Member"],
		description: `Author of numerous small to mid-sized plugins.`,
		quote: `"I can’t gegno satisfaction."`,
		projects: [
			{
				name: "Plugins",
				type: "plugin",
				url: "https://github.com/zuckung/endless-sky-plugins",
				important: true
			},
			{
				name: "ES-DataParser",
				type: "tool",
				url: "https://zuckung.github.io/ES-DataParser/",
				important: true
			}
		],
		email: "",
		discord: "main",
	},
}

export const NULL_CARD = {
	name: "No Results Found",
	aka: {},
	avatar: "./img/avatars/unknown.png",
	status: 0,
	pronouns: "n/a",
	country: "XX",
	roles: ["???"],
	description: `You have dredged the depths of space but your search has come up empty. Maybe the person you're looking for is in here under another name, or else they might not be in the directory at all.`,
	quote: `"I have a pain in all the diodes down my left side."`,
}

