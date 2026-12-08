const cs = {
	nav: {
		games: 'Hry',
		chat: 'Chat',
		chatRooms: 'Chatovací místnosti',
		privateMessages: 'Soukromé zprávy',
		friends: 'Přátelé',
		leaderboard: 'Žebříček',
		myAccount: 'Můj účet',
		login: 'Přihlásit se',
		logout: 'Odhlásit se',
		userMenu: 'Uživatelské menu',
		language: 'Jazyk'
	},
	language: {
		cs: 'Čeština',
		en: 'English'
	},
	home: {
		metaDescription:
			'Chceš si zahrát klasické 1v1 online hry jako Horolezci, Prší nebo Slovní fotbal. Tady je najdeš všechny na jednom místě',
		heroSubtitle: 'Klasické deskové hry, všechny<br />na jednom místě',
		explore: 'Prozkoumat',
		onlineGames: 'Online hry',
		onlineGamesDescription:
			'Hrej online proti ostatním lidem a nebo vyzvi své<br />kamarády na duel',
		supportTitle: 'Podpoř Duelovky',
		supportDescription:
			'Duelovky jsou zdarma a bez otravných poplatků. Pokud tě hraní baví, můžeš vývoj podpořit drobným příspěvkem.',
		supportButton: 'Podpořit na Ko-fi',
		supportIframeTitle: 'Podpoř romantarnai na Ko-fi'
	},
	auth: {
		loginTitle: 'Duelovky | Přihlášení',
		registerTitle: 'Duelovky | Registrace',
		login: 'Přihlásit se',
		register: 'Registrovat se',
		username: 'Přezdívka',
		email: 'E-mail',
		password: 'Heslo',
		passwordAgain: 'Heslo znovu',
		noAccount: 'Ještě nemáte účet ?',
		hasAccount: 'Už máte svůj účet ?',
		createAccountHint: 'Vytvořte si ho nyní a přidejte se k aktivní hráčské komunitě',
		loginHint: 'Přihlašte se nyní ať můžete pokračovat v duelování',
		badCredentials: 'Špatné přihlašovací údaje',
		passwordsMismatch: 'Hesla se neshodují',
		registrationFailed: 'Registrace se nezdařila'
	},
	footer: {
		popularGames: 'Populární hry',
		wordFootball: 'Slovní fotbal',
		climbers: 'Horolezci',
		prsi: 'Prší',
		ships: 'Lodě',
		myAccount: 'Můj účet',
		login: 'Přihlášení',
		register: 'Registrace',
		friends: 'Přátelé',
		chat: 'Chat',
		contactUs: 'Kontaktujte nás',
		foundBug: 'Narazili jste na bug ?',
		email: 'E-mail',
		bugDescription: 'Popis bugu',
		reportBug: 'Nahlásit bug',
		fillAllFields: 'Prosím vyplňte všechna pole',
		emailSent: 'E-mail byl úspěšně odeslán, děkujeme za nahlášení bugu',
		emailFailed: 'Nepodařilo se odeslat e-mail, zkuste to prosím později'
	},
	friends: {
		pageTitle: 'Duelovky | Přátelé',
		hubTitle: 'Přátelé',
		hubSubtitle: 'Spravujte přátele, žádosti a hledejte nové hráče',
		findPlayers: 'Najít hráče',
		friendRequests: 'Žádosti',
		myFriends: 'Přátelé',
		noFriends: 'Zatím nemáte žádné přátele.',
		noRequests: 'Nemáte žádné příchozí žádosti.',
		noPlayersFound: 'Nenašli jsme žádné hráče.',
		removeFriend: 'Odebrat z přátel',
		requestSent: 'Žádost odeslána',
		addFriend: 'Přidat do přátel',
		playerNamePlaceholder: 'Hledat hráče…',
		searchLabel: 'Vyhledat',
		requestRejected: 'Vaše žádost o přátelství uživateli {username} byla zamítnuta',
		newRequest: 'Přišla vám nová žádost o přátelství od uživatele {username}',
		removedYou: 'Uživatel {username} si vás odstranil z přátel',
		newRequestTitle: 'Nová žádost o přátelství',
		messageFor: "Zpráva pro '{username}'",
		sendRequest: 'Odeslat žádost',
		requestSentSuccess: 'Žádost o přátelství byla úspěšně odeslána',
		requestSentError: 'Nepodařilo se odeslat žádost o přátelství',
		removeFriendTitle: "Odstranit přítele '{username}'",
		removeFriendConfirm: 'Opravdu si přejete smazat {username} z vašeho seznamu přátel ?',
		cancel: 'Zrušit',
		confirm: 'Potvrdit',
		friendRemovedSuccess: 'Přítel byl úspěšně odstraněn',
		friendRemovedError: 'Nepodařilo se odstranit přítele',
		accept: 'Přijmout',
		reject: 'Zamítnout',
		acceptSuccess: 'Úspěšně jste přijali žádost o přátelství',
		acceptError: 'Nepodařilo se přijmout žádost o přátelství',
		rejectSuccess: 'Žádost o přátelství byla zamítnuta'
	},
	leaderboard: {
		pageTitle: 'Duelovky | Žebříček',
		overall: 'Žebříček celkově nejlepších hráčů',
		forGame: 'Žebříček nejlepších hráčů {game}',
		allGames: 'Všechny hry',
		position: 'Pozice',
		name: 'Jméno',
		score: 'Skóre'
	},
	profile: {
		pageTitle: 'Duelovky | Můj profil',
		role: 'Role',
		playedTime: 'Odehraný čas',
		totalMmr: 'Celkové MMR',
		permissionLevel: 'Level oprávnění',
		totalPlayTime: 'Celkový herní čas',
		noGamesPlayed: 'Zatím jste neodehrál žádné hry',
		goPlay: 'Jít hrát',
		gameStats: 'Herní statistiky',
		gamesPlayed: '{count} odehraných her'
	},
	notifications: {
		empty: 'Žádná oznámení',
		deleteAll: 'Smazat všechny oznámení',
		daysAgo_one: 'Před {count} dnem',
		daysAgo_other: 'Před {count} dny',
		hoursAgo_one: 'Před {count} hodinou',
		hoursAgo_other: 'Před {count} hodinami',
		minutesAgo_one: 'Před {count} minutou',
		minutesAgo_other: 'Před {count} minutami',
		secondsAgo_one: 'Před {count} sekundou',
		secondsAgo_other: 'Před {count} sekundami'
	},
	system: {
		friendRequestAccepted: 'Vaše žádost o přátelství uživateli {username} byla akceptována.',
		friendRequestRejected: 'Vaše žádost o přátelství uživateli {username} byla zamítnuta.',
		friendRequestReceived: '{username} vám poslal žádost o přátelství.',
		friendRemoved: '{username} si vás odebral z přátel.',
		newDm: 'Obdrželi jste novou zprávu od uživatele {username}',
		newChatroomMessage: 'Nová zpráva v chatovací místnosti {room} od uživatele {username}'
	},
	chat: {
		chats: 'Chaty',
		privateChats: 'Privátní chaty',
		chatRooms: 'Chatovací místnosti',
		searchFriend: 'Vyhledat kamaráda...',
		searchRoom: 'Vyhledat místnost...',
		emptyMessage: 'Zpráva nesmí být prázdná',
		deleteMessage: 'Smazat zprávu',
		banUser: 'Zabanovat',
		send: 'Poslat',
		noMessagesYet: 'S tímto uživatelem jste si zatím neposlali žádnou zprávu',
		notMember: 'Nejste členem této skupiny, pokud chcete zde chatovat musíte se připojit',
		joinRoom: 'Připojit se do chatovací místnosti',
		joinSuccess: 'Úspěšně jste se připojili do chatovací místnosti',
		joinError: 'Nastala chyba při připojování do chatovací místnosti',
		bannedTitle: 'Byl jsi zabanován',
		bannedUntil: 'Tvoje restrikce potrvá do: {date}',
		bannedContact: 'Kontaktuj administrátora, pokud se domníváte, že došlo k nedorozumění.',
		newRestriction: 'Nová restrikce',
		restrictionHint: 'Zadejte potřebné informace pro vytvoření restrikce uživatele',
		restrictionReason: 'Důvod restrikce',
		restrictionReasonPlaceholder: 'Zadejte důvod restrikce',
		restrictionEnd: 'Konec restrikce (prázdné = trvalá restrikce)',
		createRestriction: 'Vytvořit restrikci',
		restrictionCreated: 'Restrikce byla úspěšně vytvořena.'
	},
	gameDetail: {
		playersInQueue: '{count} hráčů ve frontě',
		playNow: 'Hrát hned',
		challengeFriend: 'Vyzvat kamaráda',
		sessionExpired: 'Vypršela platnost přihlášení',
		alreadyInGame:
			'Již máte otevřené okno s touto hrou. Prosím vyvarujte se připojování více her najednou.',
		playersOnly: 'Pouze hráčské účty mohou hrát hry.',
		searchingOpponent: 'Hledám soupeře',
		searching: 'Hledání ({seconds}s)',
		searchingHint: 'Snažíme se najít nejvhodnějšího protivníka<br />k vaší úrovni',
		cancel: 'Zrušit',
		creatingLobby: 'Vytvářím soukromé lobby',
		joinLink: 'Odkaz pro připojení do hry',
		linkCopied: 'Odkaz zkopírován do schránky',
		linkCopyFailed: 'Nepodařilo se zkopírovat odkaz do schránky',
		joinGameTitle: 'Chcete se připojit do hry?',
		gameCode: 'kód hry: {code}',
		join: 'Připojit',
		languageMismatch:
			'Tato hra se hraje v jazyce {language}. Pro připojení přepněte jazyk na {language}.',
		controlsAndPrinciple: 'Ovládání a princip hry',
		controls: 'Ovládání',
		principle: 'Princip',
		principleHeading: 'Princip hry'
	},
	errors: {
		notFound: 'Tady nic není...',
		outOfServiceTitle: 'Duelovky | služba mimo provoz',
		outOfService: 'Služba je mimo provoz,<br />zkuste to později.'
	},
	common: {
		loading: 'Načítání...',
		cancel: 'Zrušit'
	},
	seo: {
		homeTitle: 'Duelovky – online hry pro dva hráče zdarma',
		homeDescription:
			'Hraj online hry 1 na 1 proti skutečným soupeřům: Prší, Slovní fotbal a Horolezci. Zdarma v prohlížeči, se žebříčkem a výzvami pro kamarády.',
		prsiTitle: 'Prší online pro dva hráče – hraj zdarma | Duelovky',
		prsiDescription:
			'Zahraj si klasickou českou karetní hru Prší online proti skutečnému soupeři. Hodnocení, žebříček a soukromé hry s kamarády – zdarma v prohlížeči.',
		slovnifotbalTitle: 'Slovní fotbal online proti soupeři | Duelovky',
		slovnifotbalDescription:
			'Slovní fotbal online pro dva hráče. Skládej česká slova z písmen, střílej góly a poraz soupeře během tří minut. Zdarma v prohlížeči.',
		horolezciTitle: 'Horolezci – online hádání slov pro dva hráče | Duelovky',
		horolezciDescription:
			'Hádej písmena tajenky a vyšplhej na vrchol hory dřív než soupeř. Online hra se slovy pro dva hráče, zdarma v prohlížeči.'
	}
} as const;

export default cs;
