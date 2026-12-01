/** ========================================== 
	1. DATASETS & EDUCATIONAL ECO-FACTS 
	========================================== */
const GAME_DATA = {
	LAND: [
		{
			word: "ARMY",
			subject: "ants",
			fact: "An army of ants can consist of hundreds of thousands of individuals working together to aerate soil and recycle nutrients."
		},
		{
			word: "BEVY",
			subject: "roe deer",
			fact: "Roe deer live in small groups called bevies.  They help maintain forest biodiversity by dispersing seeds across woodland habitats."
		},
		{
			word: "BLOAT",
			subject: "hippos",
			fact: "A bloat of hippos plays a vital aquatic role by transferring terrestrial nutrients into river ecosystems via their dung."
		},
		{
			word: "BUSINESS",
			subject: "ferrets",
			fact: "Black-footed ferrets are critical prairie ecosystem indicators, controlling prairie dog populations and preserving grass species."
		},
		{
			word: "CADDIS",
			subject: "badgers",
			fact: "Badgers excavate extensive underground burrows called setts, creating shelters that benefit dozens of other wild species."
		},
		{
			word: "CLUTTER",
			subject: "cats",
			fact: "Feral cat clutters can impact local songbird populations; responsible pet care keeps native habitats balanced."
		},
		{
			word: "CONSPIRACY",
			subject: "lemurs",
			fact: "Lemurs are Madagascar's primary seed dispersers. Protecting a conspiracy of lemurs helps save ancient tropical rainforests."
		},
		{
			word: "BALE",
			subject: "tortoises",
			fact: "Tortoises dig burrows that protect over 350 species from extreme wildfires and summer heat."
		},
		{
			word: "DAZZLE",
			subject: "zebras",
			fact: "A dazzle's striped pattern confuses tsetse flies and predators, allowing efficient grazing that keeps savannas healthy."
		},
		{
			word: "FLOCK",
			subject: "sheep",
			fact: "Targeted sheep grazing helps prevent devastating wildfires by naturally clearing dry underbrush."
		},
		{
			word: "GANG",
			subject: "buffalo",
			fact: "Buffalo wallows create seasonal wetlands that nurture amphibians and rare aquatic plant species."
		},
		{
			word: "LEAP",
			subject: "leopards",
			fact: "Leopards are secretive apex predators; maintaining their vast hunting territories preserves biodiversity corridors."
		},
		{
			word: "LITTER",
			subject: "puppies",
			fact: "Canines were among the first domesticated species; preserving wild canine relatives (like wolves) rebalances entire national parks."
		},
		{
			word: "MOB",
			subject: "kangaroos",
			fact: "Kangaroos possess soft padded feet that do not disrupt delicate Australian topsoil during grazing."
		},
		{
			word: "MURDER",
			subject: "crows",
			fact: "Crows are exceptionally intelligent scavengers, cleaning organic waste and preventing disease spread in forest habitats."
		},
		{
			word: "PANDEMONIUM",
			subject: "parrots",
			fact: "Parrots drop seeds and nut fragments as they feed, effectively planting thousands of canopy trees annually."
		},
		{
			word: "PARLIAMENT",
			subject: "owls",
			fact: "A parliament of owls acts as natural agricultural pest control, devouring millions of rodents each year."
		},
		{
			word: "PRICKLE",
			subject: "porcupines",
			fact: "Porcupine feeding thins dense tree canopies, allowing vital sunlight to reach lower forest floors."
		},
		{
			word: "PRIDE",
			subject: "lions",
			fact: "As top predators, lion prides prevent herbivore overgrazing, protecting vegetation and riverbanks from erosion."
		},
		{
			word: "QUIVER",
			subject: "cobras",
			fact: "Cobras regulate pest species in agricultural landscapes, maintaining ecological checks and balances."
		},
		{
			word: "SKULK",
			subject: "foxes",
			fact: "Foxes store extra food underground, accidentally planting seeds and controlling pest populations."
		},
		{
			word: "SWARM",
			subject: "bees",
			fact: "Bees pollinate 1 out of every 3 bites of food we eat!  Protecting bee swarms is crucial for global food security."
		},
	],
	AQUATIC: [
		{
			word: "BASK",
			subject: "crocodiles",
			fact: "Crocodiles create deep 'croc holes' during droughts, providing essential water reserves for hundreds of wildlife species."
		},
		{
			word: "BATTERY",
			subject: "barracudas",
			fact: "Barracudas cull weak or sick fish from coral reefs, ensuring resilient marine gene pools"
		},
		{
			word: "BIND",
			subject: "eels",
			fact: "Eels migrate thousands of miles across oceans and rivers, serving as vital links between marine and freshwater biomes."
		},
		{
			word: "BLOOM",
			subject: "jellyfish",
			fact: "Jellyfish blooms respond to ocean temperature shifts and provide shelter for juvenile fish among their tentacles"
		},
		{
			word: "HERD",
			subject: "seals",
			fact: "Seals stir up deep ocean nutrients while diving, promoting rich phytoplankton growth that absorbs global carbon emissions."
		},
		{
			word: "COMPANY",
			subject: "angelfish",
			fact: "Angelfish graze on invasive reef sponges, preventing them from smothering fragile coral colonies."
		},
		{
			word: "FAMILY",
			subject: "sardines",
			fact: "Sardines form massive shoals that feed whales, sea birds, and larger fish, forming the backbone of ocean food webs."
		},
		{
			word: "FLAMBOYANCE",
			subject: "flamingos",
			fact: "Flamingos thrive in extreme saline lakes, filtering micro-algae and keeping wetland ecosystems healthy."
		},
		{
			word: "SHOAL",
			textSubject: "bass",
			subject: "bass",
			fact: "Bass maintain clean riverways by regulating smaller predatory fish and crustacean populations."
		},
		{
			word: "SCHOOL",
			subject: "tuna",
			fact: "Tuna are warm-blooded oceanic athletes capable of traversing whole ocean basins, maintaining open-ocean balances."
		},
		{
			word: "SQUADRON",
			subject: "swordfish",
			fact: "Deep-diving swordfish connect deep ocean ecosystems with surface waters during their nightly feeds."
		},
		{
			word: "GLIDE",
			subject: "flying fish",
			fact: "Flying fish leap out of the ocean to escape predators, using specialized pectoral fins to glide above the waves."
		},
		{
			word: "GROUP",
			subject: "blackfish",
			fact: "Reef-dwelling blackfish help control sea urchin populations, protecting kelp forests from destructive overgrazing."
		},
		{
			word: "HEROINE",
			subject: "seahorses",
			fact: "Seahorses depend on clean seagrass beds, which absorb carbon 35 times faster than tropical rainforests."
		},
		{
			word: "PARTY",
			subject: "rainbow fish",
			fact: "Rainbow fish indicate high water quality in tropical freshwater streams and lakes."
		},
		{
			word: "POD",
			subject: "dolphins",
			fact: "Dolphins use highly sophisticated echolocation to hunt; protecting their marine sanctuaries guards ocean acoustic health."
		},
		{
			word: "QUANTITY",
			subject: "smelts",
			fact: "Smelts are crucial prey fish in cold temperate estuaries, feeding seabirds and seals alike."
		},
		{
			word: "ROMP",
			subject: "otters",
			fact: "Sea otters eat sea urchins, saving kelp forests that act as vital coastal carbon sinks!"
		},
		{
			word: "RUN",
			subject: "salmon",
			fact: "Salmon runs transport rich ocean nutrients deep into inland forst ecosystems, nourishing trees, bears, and eagles."
		},
		{
			word: "SCHOOL",
			subject: "fish",
			fact: "Schooling behavior reduces hydrodynamic drag, allowing fish to save energy during long ocean migrations."
		},
		{
			word: "SHIVER",
			subject: "sharks",
			fact: "Sharks are essential ocean guardians; removing them destabilizes whole marine food webs and coral systems."
		},
		{
			word: "SHOAL",
			subject: "minnows",
			fact: "Minnows clean freshwater streams by consuming organic debris and mosquito larvae."
		},
		{
			word: "TROOP",
			subject: "dogfish",
			fact: "Small dogfish sharks hunt along the sea floor, helping recycle marine benthic nutrients."
		},
		{
			word: "TROUPE",
			subject: "goldfish",
			fact: "Wild carps and goldfish clean aquatic vegetation, but should never be released into non-native waterways!" 
		},
	],
	AERIAL: [
		{
			word: "CLOUD",
			subject: "bats",
			fact: "A single cloud of bats eats tons of crop-destroying moths nightly and pollinates agave and mango trees."
		},
		{
			word: "KALEIDOSCOPE",
			subject: "butterflies",
			fact: "Monarch butterflies migrate 4,800 km across North America, pollinating wildflowers along the way."
		},
		{
			word: "KETTLE",
			subject: "hawks",
			fact: "During migration, thousands of hawks circle together in rising warm air currents called kettles."
		},
		{
			word: "MURMURATION",
			subject: "starlings",
			fact: "Starlings eat huge quantities of leatherjacket grubs and soil pests across grasslands."
		},
		{
			word: "EXALTATION",
			subject: "larks",
			fact: "Skylarks indicate healthy, chemical-free wildflower meadows and sustainable farmland."
		},
		{
			word: "CHARM",
			subject: "hummingbirds",
			fact: "Hummingbirds co-evolved with tubular red and orange flowers, transferring pollen on their foreheads."
		},
		{
			word: "COLONY",
			subject: "penguins",
			fact: "Antarctic penguin colonies fertilize polar seas with iron-rich guano, boosting carbon-capturing plankton."
		},
		{
			word: "CAST",
			subject: "falcons",
			fact: "Saved from DDT pesticide extinction, peregrine falcons now nest on city skyscrapers and cliff faces worldwide."
		},
		{
			word: "WEDGE",
			subject: "swans",
			fact: "Swans aerate shallow lake beds while feeding on submerged aquatic vegetation."
		},
		{
			word: "SKEIN",
			subject: "geese",
			fact: "Migrating geese transport wetland plant seeds across continents on their feathers and feet."
		},
	],
};

/** ========================================== 
	2. SYNTH AUDIO SYSTEM (Web Audio API) 
	========================================== */ 
class SoundFX {
	constructor() {
		this.ctx = null;
	}
	
	init() {
		if (!this.ctx) {
			this.ctx = new (window.AudioContext || 
			window.webkitAudioContext)();
		}
	}
	
	playCorrect() {
		this.init();
		if (!this.ctx)
			return;
		const now = this.ctx.currentTime;
		const osc = this.ctx.createOscillator();
		const gain = this.ctx.createGain();
		
		osc.type = 'sine';
		osc.frequency.setValueAtTime(523.25, now);		// C5
		osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.15);		// E5 
		osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.3);		// G5 
		
		gain.gain.setValueAtTime(0.2, now);
		gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
		
		osc.connect(gain);
		gain.connect(this.ctx.destination);
		
		osc.start(now);
		osc.stop(now + 0.4);
	}
	
	playWrong() {
		this.init();
		if (!this.ctx)
			return;
		const now = this.ctx.currentTime;
		const osc = this.ctx.createOscillator();
		const gain = this.ctx.createGain();
		
		osc.type = 'sawtooth';
		osc.frequency.setValueAtTime(180, now);
		osc.frequency.linearRampToValueAtTime(110, now + 0.25);
		
		gain.gain.setValueAtTime(0.25, now);
		gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
		
		osc.connect(gain);
		gain.connect(this.ctx.destination);
		
		osc.start(now);
		osc.stop(now + 0.3);
	}
	
	playWin() {
		this.init();
		if (!this.ctx)
			return;
		const notes = [523.25, 659.25, 783.99, 1046.50];
		notes.forEach((freq, i) => {
			const now = this.ctx.currentTime + (i * 0.1);
			const osc = this.ctx.createOscillator();
			const gain = this.ctx.createGain();
			
			osc.type = 'triangle';
			osc.frequency.setValueAtTime(freq, now);
			
			gain.gain.setValueAtTime(0.2, now);
			gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
			
			osc.connect(gain);
			gain.connect(this.ctx.destination);
			
			osc.start(now);
			osc.stop(now + 0.3);
		});
	}
}

const sfx = new SoundFX();

/** ============================================= 
	3. ECOSYSTEM SHIFT CANVAS ANIMATION (Phaser-like visual stage) 
	============================================= */
class EcoCanvas {
	constructor(canvasId) {
		this.canvas = document.getElementById(canvasId);
		this.ctx = this.canvas.getContext('2d');
		this.shiftRatio = 0.5;		// 0.0 = Polluted, 1.0 = Pristine Nature 
		this.targetRatio = 0.5;
		this.particles = [];
		this.time = 0;
		
		this.resize();
		window.addEventListener('resize', () => this.resize());
		this.initParticles();
	}
	
	resize() {
		this.canvas.width = window.innerWidth;
		this.canvas.height = window.innerHeight;
	}
	
	setShiftRatio(ratio) {
		this.targetRatio = Math.max(0, Math.min(1, ratio));
	}
	
	initParticles() {
		this.particles = [];
		const count = Math.floor(window.innerWidth / 20);
		for (let i = 0; i < count; i++) {
			this.particles.push({
				x: Math.random() * window.innerWidth,
				y: Math.random() * window.innerHeight,
				size: Math.random() * 4 + 2,
				speedX: (Math.random() - 0.5) * 1.5,
				speedY: Math.random() * 1 + 0.5,
				angle: Math.random() * Math.PI * 2,
				rotSpeed: (Math.random() - 0.5) * 0.05
			});
		}
	}
	
	render() {
		this.time += 0.02;
		// Smooth interpolation toward target shift ratio 
		this.shiftRatio += (this.targetRatio - this.shiftRatio) * 0.05;
		
		const width = this.canvas.width;
		const height = this.canvas.height;
		const r = this.shiftRatio;		// 0 = grey, 1 = pristine green 
		
		// --- 1. Background Sky Color Interpolation --- 
		// Grey/Smog Sky: rgb(50, 60, 70) -> Clean Eco Sky: rgb(16, 185, 129) to rgb(14, 116, 144) 
		const skyGrad = this.ctx.createLinearGradient(0, 0, 0, height);
		const rSky1 = Math.floor(40 * (1 - r) + 15 * r);
		const gSky1 = Math.floor(45 * (1 - r) + 115 * r);
		const bSky1 = Math.floor(55 * (1 - r) + 140 * r);
		
		const rSky2 = Math.floor(20 * (1 - r) + 6 * r);
		const gSky2 = Math.floor(25 * (1 - r) + 78 * r);
		const bSky2 = Math.floor(35 * (1 - r) + 96 * r);
		
		skyGrad.addColorStop(0, `rgb(${rSky1}, ${gSky1}, ${bSky1})`);
		skyGrad.addColorStop(1, `rgb(${rSky2}, ${gSky2}, ${bSky2})`);
		
		this.ctx.fillStyle = skyGrad;
		this.ctx.fillRect(0, 0, width, height);
		
		// --- 2. Background Sun / Clean Energy Horizon --- 
		if (r > 0.2) {
			this.ctx.save();
			this.ctx.globalAlpha = (r - 0.2) * 0.8;
			const sunGrad = this.ctx.createRadialGradient(width * 0.8, height * 0.3, 10, width * 0.8, height * 0.3, 250);
			sunGrad.addColorStop(0, 'rgba(253, 224, 71, 0.8)');
			sunGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
			this.ctx.fillStyle = sunGrad;
			this.ctx.beginPath();
			this.ctx.arc(width * 0.8, height * 0.3, 250, 0, Math.PI * 2);
			this.ctx.fill();
			this.ctx.restore();
		}
		
		// --- 3. Distant Mountains / Industrial Silhouettes --- 
		this.drawHills(width, height, r);
		
		// --- 4. Interactive Floating Leaf / Smog Particles --- 
		this.drawParticles(width, height, r);
		
		requestAnimationFrame(() => this.render());
	}
	
	drawHills(w, h, r) {
		// Layer 1: Back Hills / Silhouettes 
		this.ctx.beginPath();
		this.ctx.moveTo(0, h);
		for (let x = 0; x <= w; x += 50) {
			const y = h * 0.65 + Math.sin(x * 0.003 + this.time * 0.5) * 20;
			this.ctx.lineTo(x, y);
		}
		this.ctx.lineTo(w, h);
		// Color morph: Industrial Dark -> Lush Emerald Backing 
		const rH1 = Math.floor(35 * (1 - r) + 4 * r);
		const gH1 = Math.floor(40 * (1 - r) + 90 * r);
		const bH1 = Math.floor(45 * (1 - r) + 65 * r);
		this.ctx.fillStyle = `rgb(${rH1}, ${gH1}, ${bH1})`;
		this.ctx.fill();
		
		// Draw Windmills on clean state, Smokestacks on polluted state 
		const numStructures = 4;
		for (let i = 1; i <= numStructures; i++) {
			const x = (w / (numStructures + 1)) * i;
			const baseY = h * 0.65;
			
			if (r < 0.6) {
				// Polluted Factory Smokestack 
				this.ctx.save();
				this.ctx.globalAlpha = (0.6 - r) / 0.6;
				this.ctx.fillStyle = '#1E293B';
				this.ctx.fillRect(x - 12, baseY - 70, 24, 70);
				// Smoke puff 
				this.ctx.fillStyle = 'rgba(100, 116, 139, 0.4)';
				this.ctx.beginPath();
				this.ctx.arc(x + Math.sin(this.time * 2 + i) * 10, baseY - 85 - (this.time * 10 % 30), 18, 0, Math.PI * 2);
				this.ctx.fill();
				this.ctx.restore();
			}
			if (r > 0.4) {
				// Clean Wind Turbine 
				this.ctx.save();
				this.ctx.globalAlpha = (r - 0.4) / 0.6;
				this.ctx.strokeStyle = '#E2E8F0';
				this.ctx.lineWidth = 3;
				this.ctx.beginPath();
				this.ctx.moveTo(x, baseY);
				this.ctx.lineTo(x, baseY - 90);
				this.ctx.stroke();
				
				// Rotating blades 
				this.ctx.translate(x, baseY - 90);
				this.ctx.rotate(this.time * 2 + i);
				this.ctx.strokeStyle = '#F8FAFC';
				this.ctx.lineWidth = 2;
				for (let b = 0; b < 3; b++) {
					this.ctx.rotate((Math.PI * 2) / 3);
					this.ctx.beginPath();
					this.ctx.moveTo(0, 0);
					this.ctx.lineTo(0, -30);
					this.ctx.stroke();
				}
				this.ctx.restore();
			}
		}
		
		// Layer 2: Foreground Rolling Hills 
		this.ctx.beginPath();
		this.ctx.moveTo(0, h);
		for (let x = 0; x <= w; x += 30) {
			const y = h * 0.78 + Math.cos(x * 0.005 + this.time) * 25;
			this.ctx.lineTo(x, y);
		}
		this.ctx.lineTo(w, h);
		const rH2 = Math.floor(25 * (1 - r) + 16 * r);
		const gH2 = Math.floor(30 * (1 - r) + 125 * r);
		const bH2 = Math.floor(35 * (1 - r) + 80 * r);
		this.ctx.fillStyle = `rgb(${rH2}, ${gH2}, ${bH2})`;
		this.ctx.fill();
	}
	
	drawParticles(w, h, r) {
		this.particles.forEach(p => {
			p.x += p.speedX + Math.sin(this.time + p.y) * 0.5;
			p.y += p.speedY;
			p.angle += p.rotSpeed;
			
			if (p.y > h)
				p.y = -20;
			if (p.x > w)
				p.x = 0;
			if (p.x < 0)
				p.x = w;
			
			this.ctx.save();
			this.ctx.translate(p.x, p.y);
			this.ctx.rotate(p.angle);
			
			if (r < 0.5) {
				// Dark Smog / Ash Particle 
				const smogAlpha = (0.5 - r) * 1.2;
				this.ctx.fillStyle = `rgba(100, 116, 139, ${smogAlpha})`;
				this.ctx.beginPath();
				this.ctx.arc(0, 0, p.size * 1.5, 0, Math.PI * 2);
				this.ctx.fill();
			} else {
				// Green Bio Leaf / Sparkle Particle 
				const leafAlpha = (r - 0.5) * 1.5;
				this.ctx.fillStyle = `rgba(52, 211, 153, ${leafAlpha})`;
				this.ctx.beginPath();
				this.ctx.ellipse(0, 0, p.size * 1.8, p.size * 0.8, 0, 0, Math.PI * 2);
				this.ctx.fill();
			}
			this.ctx.restore();
		});
	}
}

/** ========================================= 
	4. MAIN GAME ENGINE LOGIC 
	========================================= */ 
class ShiftGame {
	constructor() {
		this.category = "LAND";		// "LAND" or "AQUATIC" or "AERIAL" 
		this.currentPhrase = null;
		this.guessedLetters = new Set();
		this.score = 0;
		this.streak = 0;
		this.maxWrong = 6;
		this.wrongCount = 0;
		
		// Canvas visual state 
		this.ecoCanvas = new EcoCanvas('ecoCanvas');
		
		// UI References 
		this.wordContainer = document.getElementById('wordContainer');
		this.phraseHint = document.getElementById('phraseHint');
		this.categoryBadge = document.getElementById('categoryBadge');
		this.statusMessage = document.getElementById('statusMessage');
		this.scoreDisplay = document.getElementById('scoreDisplay');
		this.streakDisplay = document.getElementById('streakDisplay');
		this.ecoGauge = document.getElementById('ecoGauge');
		this.gaugePercent = document.getElementById('gaugePercent');
		
		// Buttons 
		this.catLandBtn = document.getElementById('catLandBtn');
		this.catAquaticBtn = document.getElementById('catAquaticBtn');
		this.catAerialBtn.addEventListener('click', () => this.switchCategory('AERIAL'));
		this.keyboardKeys = document.querySelectorAll('.key-btn');
		
		// Modal elements 
		this.modalOverlay = document.getElementById('modalOverlay');
		this.modalTitle = document.getElementById('modalTitle');
		this.modalPhrase = document.getElementById('modalPhrase');
		this.modalFact = document.getElementById('modalFact');
		this.modalIcon = document.getElementById('modalIcon');
		this.modalScoreBonus = document.getElementById('modalScoreBonus');
		this.nextPhraseBtn = document.getElementById('nextPhraseBtn');
		
		this.initEventListeners();
		this.newRound();
		this.ecoCanvas.render();
	}
	
	initEventListeners() {
		// Category toggles 
		this.catLandBtn.addEventListener('click', () => this.switchCategory('LAND'));
		this.catAquaticBtn.addEventListener('click', () => this.switchCategory('AQUATIC'));
		this.catAerialBtn.addEventListener('click', () => this.switchCategory('AERIAL'));
		
		// Screen Keyboard 
		this.keyboardKeys.forEach(btn => {
			btn.addEventListener('click', (e) => {
				const letter = e.target.innerText.trim().toUpperCase();
				this.makeGuess(letter);
			});
		});
		
		// Physical Keyboard Support 
		window.addEventListener('keydown', (e) => {
			if (this.modalOverlay.classList.contains('hidden')) {
				const char = e.key.toUpperCase();
				if (/^[A-Z]$/.test(char)) {
					this.makeGuess(char);
				}
			} else if (e.key === 'Enter') {
				this.closeModalAndContinue();
			}
		});
		
		// Modal Button 
		this.nextPhraseBtn.addEventListener('click', () => this.closeModalAndContinue());
	}
	
	switchCategory(cat) {
		if (this.category === cat)
			return;
		this.category = cat;
		
		if (cat === 'LAND') {
			this.catLandBtn.className = "px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-emerald-600 text-white shadow-md hover:bg-emerald-500 transition";
			this.catAquaticBtn.className = "px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 transition";
			this.catAerialBtn.className = "px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 transition";
			this.categoryBadge.innerText = "Land Animals Collective";
		} else if (cat === 'AQUATIC') {
			this.catAquaticBtn.className = "px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-cyan-600 text-white shadow-md hover:bg-cyan-500 transition";
			this.catLandBtn.className = "px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 transition";
			this.catAerialBtn.className = "px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 transition";
			this.categoryBadge.innerText = "Aquatic Animals Collective";
		} else {
			this.catAerialBtn.className = "px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-sky-600 text-white shadow-md hover:bg-sky-500 transition";
			this.catLandBtn.className = "px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 transition";
			this.catAquaticBtn.className = "px-3 py-1.5 text-xs sm:text-sm font-semibold rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300 transition";
			this.categoryBadge.innerText = "Aerial Animals Collective";
		}
		
		this.streak = 0;
		this.streakDisplay.innerText = `${this.streak} 🔥`;
		this.newRound();
	}
	
	newRound() {
		const list = GAME_DATA[this.category];
		const randomIndex = Math.floor(Math.random() * list.length);
		this.currentPhrase = list[randomIndex];
		
		this.guessedLetters.clear();
		this.wrongCount = 0;
		
		// Reset keyboard keys UI 
		this.keyboardKeys.forEach(key => {
			key.disabled = false;
			key.className = "key-btn w-8 sm:w-11 h-10 sm:h-12 bg-white text-slate-800 rounded-lg font-bold text-sm sm:text-base hover:bg-emerald-50";
		});
		
		// Update Hint Phrase text 
		this.phraseHint.innerHTML = `A <span class="text-emerald-400 font-bold underline decoration-emerald-500 decoration-2">???</span> of ${this.currentPhrase.subject}`;
		this.statusMessage.innerText = "Shift the atmosphere to pristine health by finding the missing collective noun!";
		this.statusMessage.className = "text-sm sm:text-base font-semibold text-emerald-300 h-6";
		
		this.updateGauge();
		this.renderWord();
	}
	
	renderWord() {
		this.wordContainer.innerHTML = '';
		const targetWord = this.currentPhrase.word;
		
		for (let i = 0; i < targetWord.length; i++) {
			const char = targetWord[i];
			const tile = document.createElement('div');
			tile.className = "w-10 h-12 sm:w-14 sm:h-16 rounded-xl flex items-center justify-center font-bold text-xl sm:text-2xl shadow-lg border transition-all duration-300 transform";
			
			if (this.guessedLetters.has(char)) {
				tile.innerText = char;
				tile.classList.add('bg-emerald-500', 'text-white', 'border-emerald-400', 'scale-105');
			} else {
				tile.innerText = '_';
				tile.classList.add('bg-slate-800/80', 'text-slate-500', 'border-slate-700');
			}
			this.wordContainer.appendChild(tile);
		}
	}
	
	makeGuess(letter) {
		if (this.guessedLetters.has(letter) || this.wrongCount >= this.maxWrong)
			return;
		
		this.guessedLetters.add(letter);
		const targetWord = this.currentPhrase.word;
		
		// Find key button element 
		let keyBtn = null;
		this.keyboardKeys.forEach(btn => {
			if (btn.innerText.trim().toUpperCase() === letter)
				keyBtn = btn;
		});
		
		if (targetWord.includes(letter)) {
			// Correct Guess 
			sfx.playCorrect();
			if (keyBtn) {
				keyBtn.disabled = true;
				keyBtn.className = "key-btn w-8 sm:w-11 h-10 sm:h-12 bg-emerald-500 text-white rounded-lg font-bold text-sm sm:text-base shadow-none";
			}
			this.statusMessage.innerText = `Great guess! '${letter}' is in the phrase!`;
			this.statusMessage.className = "text-sm sm:text-base font-semibold text-emerald-400 h-6";
		} else {
			// Wrong Guess 
			sfx.playWrong();
			this.wrongCount++;
			if (keyBtn) {
				keyBtn.disabled = true;
				keyBtn.className = "key-btn w-8 sm:w-11 h-10 sm:h-12 bg-rose-500 text-white rounded-lg font-bold text-sm sm:text-base opacity-40 shadow-none";
			}
			this.statusMessage.innerText =`Ouch! '${letter}' introduced smog to the ecosystem!`;
			this.statusMessage.className = "text-sm sm:text-base font-semibold text-rose-400 h-6";
		}
		
		this.renderWord();
		this.updateGauge();
		this.checkGameStatus();
	}
	
	updateGauge() {
		// Eco Shift Ratio: 1.0 = Pristine (0 wrong), 0.0 = Smog (Max wrong reached) 
		const healthRatio = 1 - (this.wrongCount / this.maxWrong);
		this.ecoCanvas.setShiftRatio(healthRatio);
		
		const percentage = Math.round(healthRatio * 100);
		this.ecoGauge.style.width = `${percentage}%`;
		this.gaugePercent.innerText = `${percentage}% HEALTHY`;
		
		if (percentage > 60) {
			this.ecoGauge.className = "gauge-fill h-full bg-emerald-500 rounded-full";
			this.gaugePercent.className = "text-emerald-600 font-bold";
		} else if (percentage > 30) {
			this.ecoGauge.className = "gauge-fill h-full bg-amber-500 rounded-full";
			this.gaugePercent.className = "text-amber-600 font-bold";
		} else {
			this.ecoGauge.className = "gauge-fill h-full bg-rose-500 rounded-full";
			this.gaugePercent.className = "text-rose-600 font-bold";
		}
	}
	
	checkGameStatus() {
		const targetWord = this.currentPhrase.word;
		const isWon = targetWord.split('').every(char => this.guessedLetters.has(char));
		
		if (isWon) {
			// WINNER 
			sfx.playWin();
			this.streak++;
			const bonus = 100 + (this.streak * 20) + ((this.maxWrong - this.wrongCount) * 15);
			this.score += bonus;
			
			this.scoreDisplay.innerText = this.score;
			this.streakDisplay.innerText = `${this.streak} 🔥`;
			
			this.showModal(true, "Ecosystem Restored!", `A ${this.currentPhrase.word} of ${this.currentPhrase.subject}`, this.currentPhrase.fact, `+${bonus} pts`);
		} else if (this.wrongCount >= this.maxWrong) {
			// LOST ROUND 
			this.streak = 0;
			this.streakDisplay.innerText = `0 🔥`;
			
			this.showModal(false, "Smog Overwhelmed!", `The answer was: A ${this.currentPhrase.word} of ${this.currentPhrase.subject}`, this.currentPhrase.fact, `0 pts`);
		}
	}
	
	showModal(isWin, title, phrase, fact, bonusText) {
		this.modalTitle.innerText = title;
		this.modalPhrase.innerText = phrase;
		this.modalFact.innerText = fact;
		this.modalScoreBonus.innerText = bonusText;
		
		if (isWin) {
			this.modalIcon.innerText = "🌳";
			this.modalIcon.className = "w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-3xl mx-auto mb-4 shadow-inner";
			this.modalTitle.className = "text-2xl font-bold font-game text-center text-emerald-800 mb-2";
		} else {
			this.modalIcon.innerText = "🌫️";
			this.modalIcon.className = "w-16 h-16 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center text-3xl mx-auto mb-4 shadow-inner";
			this.modalTitle.className = "text-2xl font-bold font-game text-center text-rose-800 mb-2";
		}
		
		setTimeout(() => {
			this.modalOverlay.classList.remove('hidden');
		}, 400);
	}
	
	closeModalAndContinue() {
		this.modalOverlay.classList.add('hidden');
		this.newRound();
	}
}

// Initialize Game when page loads 
window.addEventListener('load', () => {
	window.game = new ShiftGame();
});
