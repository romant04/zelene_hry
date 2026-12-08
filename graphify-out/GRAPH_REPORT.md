# Graph Report - duelovky  (2026-12-08)

## Corpus Check
- 338 files · ~508,856 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 34 file(s) not represented in the graph (top: (none) 12, .ttf 8, .properties 4)

## Summary
- 1865 nodes · 4771 edges · 110 communities (82 shown, 28 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 175 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2d9a4bd2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- private-chat.svelte
- lib/socket.ts
- [id]/+page.svelte
- list
- slovniFotbal/scene/MainScene.ts
- org.springframework.http.ResponseEntity
- rooms/+page.ts
- date
- i18n/index.ts
- dms/+page.ts
- DirectMessage
- FriendRequest
- org.springframework.stereotype.Service
- slovniFotbal/scene/MainScene.ts
- urls.ts
- pratele/+page.svelte
- org.springframework.stereotype.Service
- horolezciLetterPyramid.ts
- svelte
- lombok.Getter
- devDependencies
- MainScene
- NotificationService.java
- chat-section.svelte
- Letters
- Account.java
- ChatController
- Chat
- FriendRequestId
- Friendship
- lombok.NoArgsConstructor
- rooms/+page.ts
- .setupListeners
- phaser
- catalog.ts
- game-stats.svelte
- SecurityConfiguration.java
- @iconify/svelte
- svelte
- AccountRepository
- list
- slovniFotbal.ts
- localizeHref
- org.springframework.security.core.Authentication
- ValidPassword
- localizePath
- UserService
- JwtService
- ApplicationConfiguration.java
- sockets/src/types/user.ts
- catalog.ts
- devDependencies
- UserService
- JwtService
- language-select.svelte
- JwtAuthenticationFilter.java
- server.ts
- hooks.server.ts
- (app)/+page.svelte
- compilerOptions
- PrsiCanvas.svelte
- lombok.Setter
- FriendShipId
- header.svelte
- svelte
- SecretWordLine.ts
- GameInfo
- zebricek/+page.svelte
- chat-bubble.svelte
- tailwind.config.ts
- Duelovky
- eslint.config.js
- svelte.config.js
- DuelovkyApplicationTests.java
- dependencies
- GameInfo
- app.d.ts
- test_urls.ts
- +server.ts
- postcss.config.cjs
- lib/index.ts
- svelte
- com.tarnai:duelovky
- CLAUDE.md
- stores/toast.ts
- Seo.svelte
- game-info.svelte
- profile-info.svelte
- FriendRequestId
- hp-hero.svelte
- mmr.ts
- player-card.svelte
- resolveGameCode
- slovnifotbal/+page.svelte
- (app)/+layout.svelte
- socket.io-client
- links.ts
- profil/+page.svelte
- frontend/src/types/chat.ts
- RANK
- GameController
- ref_app
- notifications.svelte

## God Nodes (most connected - your core abstractions)
1. `Account` - 87 edges
2. `svelte` - 54 edges
3. `t()` - 44 edges
4. `UserService` - 41 edges
5. `localizeHref()` - 36 edges
6. `addToast()` - 33 edges
7. `AccountRepository` - 30 edges
8. `Player` - 26 edges
9. `FriendRequest` - 25 edges
10. `AccountMinimumDto` - 25 edges

## Surprising Connections (you probably didn't know these)
- `jsonLd` --calls--> `localizeHref()`  [EXTRACTED]
  frontend/src/routes/(app)/+page.svelte → frontend/src/lib/i18n/index.ts
- `explore` --calls--> `t()`  [EXTRACTED]
  frontend/src/routes/(app)/components/hp-hero.svelte → frontend/src/lib/i18n/index.ts
- `subtitle` --calls--> `t()`  [EXTRACTED]
  frontend/src/routes/(app)/components/hp-hero.svelte → frontend/src/lib/i18n/index.ts
- `headerLinks` --indirect_call--> `t()`  [INFERRED]
  frontend/src/routes/(app)/components/layout/header.svelte → frontend/src/lib/i18n/index.ts
- `load()` --calls--> `acceptLanguageHeaders()`  [EXTRACTED]
  frontend/src/routes/(app)/+page.ts → frontend/src/lib/i18n/localeHeaders.ts

## Import Cycles
- None detected.

## Communities (110 total, 28 thin omitted)

### Community 0 - "private-chat.svelte"
Cohesion: 0.11
Nodes (18): chatContainer, fetchMessages(), filter, {
		friends,
		chatRooms,
		chatType,
		restrictions,
		currentUserId
	}, init(), isMemberOfChatroom, loading, loadingSending (+10 more)

### Community 1 - "lib/socket.ts"
Cohesion: 0.17
Nodes (11): createChatroomSocket(), createChatSocket(), createFriendsSocket(), createHorolezciSocket(), createMatchmakingSocket(), createNotificationSocket(), enemyName, gameId (+3 more)

### Community 2 - "[id]/+page.svelte"
Cohesion: 0.12
Nodes (11): { data }, game, gameCode, isChallengeFriendOpen, isFreshData, isJoining, isMatchmakingOpen, jsonLd (+3 more)

### Community 3 - "list"
Cohesion: 0.19
Nodes (6): DirectMessage, DmRepository, GameCategoryRepository, GameInfoRepository, GameRepository, PlayerStatsRepository

### Community 4 - "slovniFotbal/scene/MainScene.ts"
Cohesion: 0.16
Nodes (3): Balls, FloatingText, SnakeNode

### Community 5 - "org.springframework.http.ResponseEntity"
Cohesion: 0.12
Nodes (4): HealthController, TestController, AuthController, LoginDto

### Community 7 - "date"
Cohesion: 0.13
Nodes (6): ChatRestrictionDto, ChatRestriction, ChatRestrictionId, ChatRestrictionRepository, AdminDto, Admin

### Community 8 - "i18n/index.ts"
Cohesion: 0.23
Nodes (12): formatNotificationMessage(), dictionaries, getByPath(), interpolate(), translate(), cs, en, Join (+4 more)

### Community 9 - "dms/+page.ts"
Cohesion: 0.21
Nodes (9): localeFromPath(), {
		data
	}, FetchedDmData, friends, FriendsDashboard, load(), load(), load() (+1 more)

### Community 10 - "DirectMessage"
Cohesion: 0.10
Nodes (15): {
		socket,
		token,
		playerName,
		enemyName
	}, suits, Card, getTableLayout(), getTextureFromSuit(), MainScene, TurnToken, CardData (+7 more)

### Community 11 - "FriendRequest"
Cohesion: 0.13
Nodes (4): FriendRequestsController, FriendRequest, FriendRequestRepository, FriendRequestService

### Community 13 - "slovniFotbal/scene/MainScene.ts"
Cohesion: 0.12
Nodes (14): timer, timeRemaining, open, {
		socket,
		token,
		playerName,
		enemyName
	}, time, getGameSize(), isPortraitScreen(), reloadOnOrientationChange() (+6 more)

### Community 14 - "urls.ts"
Cohesion: 0.08
Nodes (38): API, WEBSOCKET, LeaderboardEntry, initialProfileCache, profileCache, { subscribe, set, update }, pluralKey(), acceptLanguageHeaders() (+30 more)

### Community 15 - "pratele/+page.svelte"
Cohesion: 0.07
Nodes (41): initialSocialCache, socialCache, { subscribe, set, update }, friends, {
		friendships,
		currentUserId,
		pageSize = 8,
		friendToBeRemoved = $bindable()
	}, page, pagedFriends, totalPages (+33 more)

### Community 16 - "org.springframework.stereotype.Service"
Cohesion: 0.12
Nodes (6): GameCategoryDto, GameDto, GamePreviewDto, Game, GameCategory, GameTranslation

### Community 17 - "horolezciLetterPyramid.ts"
Cohesion: 0.16
Nodes (11): vitest, letterLines, czechLetterLines, englishLetterLines, generatePyramid(), letterLines, pickLetterOfRank(), pickRankForRow() (+3 more)

### Community 18 - "svelte"
Cohesion: 0.10
Nodes (20): @types/node, @types/socket.io, typescript, uuid, name, private, type, version (+12 more)

### Community 19 - "lombok.Getter"
Cohesion: 0.11
Nodes (11): MessageDto, DmDto, DmInputDto, FriendRequestDto, FriendRequestInputDto, FriendsDashboardDto, FriendShipDto, SocialDashboardDTO (+3 more)

### Community 20 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, autoprefixer, eslint, eslint-config-prettier, eslint-plugin-svelte, globals, @iconify/svelte, @playwright/test (+20 more)

### Community 21 - "MainScene"
Cohesion: 0.18
Nodes (4): MainScene, SlovniFotbalGameState, SlovniFotbalPlayer, setDisconnect()

### Community 22 - "NotificationService.java"
Cohesion: 0.13
Nodes (3): NotificationInputDto, NotificationRepository, NotificationService

### Community 23 - "chat-section.svelte"
Cohesion: 0.16
Nodes (10): inputElement, {
		loading,
		loadingSending,
		username,
		restriction,
		isMemberOfChatroom = $bindable(),
		chatContainer = $bindable(),
		messages,
		sendMessage,
		message = $bindable()
	}, picker, triggerButton, duration, handleAddRestriction(), reason, activeChat (+2 more)

### Community 24 - "Letters"
Cohesion: 0.22
Nodes (3): createGlowTexture(), Letter, Letters

### Community 25 - "Account.java"
Cohesion: 0.06
Nodes (15): GameService, MmrController, LeaderboardEntryDto, MmrChangeDto, MmrDto, MmrInputDto, Mmr, MmrId (+7 more)

### Community 27 - "Chat"
Cohesion: 0.13
Nodes (8): ChatDto, ChatInputDto, MessageInputDto, Chat, Message, ChatRepository, MessageRepository, MessageService

### Community 28 - "FriendRequestId"
Cohesion: 0.10
Nodes (4): FriendsPage, LoginPage, RegisterPage, @playwright/test

### Community 29 - "Friendship"
Cohesion: 0.11
Nodes (6): Friendship, FriendShipId, FriendShipRepository, FriendShipService, RegisterResponse, Account

### Community 31 - "rooms/+page.ts"
Cohesion: 0.33
Nodes (8): chatsCache, initialChatsCache, { subscribe, set, update }, ChatsDashboard, {
		data
	}, FetchedChatData, Chatroom, Restriction

### Community 32 - ".setupListeners"
Cohesion: 0.18
Nodes (4): MainScene, Secret, SecretWordLine, isPortrait()

### Community 33 - "phaser"
Cohesion: 0.13
Nodes (4): LetterButton, Pyramid, SafetyPinButton, phaser

### Community 34 - "catalog.ts"
Cohesion: 0.18
Nodes (16): activeSockets, evaluateAndStartNewRound(), getGameLanguage(), horolezciGameData, newRoundTimer, pickRandomSecret(), roundEndTimer, SECRETS_BY_LANGUAGE (+8 more)

### Community 35 - "game-stats.svelte"
Cohesion: 0.18
Nodes (7): activeGameId, activeMMR, activePlayerStats, { games, MMRs, playerStats }, rank, calculateRank(), rankImageMap()

### Community 38 - "@iconify/svelte"
Cohesion: 0.16
Nodes (10): button, handleClick(), handleClickOutside(), {
		isOpenModal = $bindable(),
		modal = $bindable()
	}, debounceTimeout, { filter = $bindable() }, searchTerm, cupColor (+2 more)

### Community 39 - "svelte"
Cohesion: 0.11
Nodes (12): {
		socket,
		token,
		playerName,
		enemyName
	}, time, distance, { playerName, isEnemy }, safetyPins, Player, HorolezciGameState, HorolezciPlayer (+4 more)

### Community 40 - "AccountRepository"
Cohesion: 0.15
Nodes (4): ChatRestrictionService, AccountRepository, PlayerRepository, AuthService

### Community 41 - "list"
Cohesion: 0.05
Nodes (40): amqplib, cors, nodemon, ts-node, @types/amqplib, @types/express, author, dependencies (+32 more)

### Community 42 - "slovniFotbal.ts"
Cohesion: 0.18
Nodes (16): activeSockets, gameoverTimers, MESSAGES, scheduleGameOver(), setupSlovniFotbalNamespace(), SlovniFotbalGameData, isValidWord(), BasePlayer (+8 more)

### Community 43 - "localizeHref"
Cohesion: 0.06
Nodes (49): localizeHref(), t(), tt, handleRedirect(), createFriendChallengeSocket(), email, handleSignIn(), handleSignUp() (+41 more)

### Community 45 - "ValidPassword"
Cohesion: 0.26
Nodes (16): socket.io, setupChatNamespace(), membersByChat, setupChatroomNamespace(), setupFriendChallengeNamespace(), setupFriendsNamespace(), createNotification(), notifyUser() (+8 more)

### Community 46 - "localizePath"
Cohesion: 0.21
Nodes (12): SITE_URL, DEFAULT_LOCALE, GAME_SLUGS, GAMES_SEGMENT, LOCALE_PREFIX, LOCALES, localizePath(), SECTIONS (+4 more)

### Community 47 - "UserService"
Cohesion: 0.13
Nodes (6): FriendShipsController, NotificationController, PlayerStatsController, SocialDashboardController, SocialAggregatorService, UserService

### Community 50 - "sockets/src/types/user.ts"
Cohesion: 0.29
Nodes (7): Chatroom, FriendRequest, Friendship, Admin, MMR, Player, User

### Community 51 - "catalog.ts"
Cohesion: 0.18
Nodes (11): CatalogGame, categoryEnFallback, codesById, codesByName, enCatalog, localizeCategories(), localizeGamePreview(), games (+3 more)

### Community 52 - "devDependencies"
Cohesion: 0.19
Nodes (15): activeQueues, FriendChallengeQueue, FriendChallengeQueueUser, canUsersMatch(), getUsersFromSameQueue(), matchedUserIds, MatchmakingUser, queueSize (+7 more)

### Community 54 - "UserService"
Cohesion: 0.15
Nodes (12): compilerOptions, allowJs, checkJs, esModuleInterop, forceConsistentCasingInFileNames, moduleResolution, resolveJsonModule, skipLibCheck (+4 more)

### Community 56 - "language-select.svelte"
Cohesion: 0.15
Nodes (6): isOpen, {
		onChange
	}, options, selected, selectLocale(), {
		isOpen = $bindable(false),
		links,
		isAuthenticated,
		onLocaleChange
	}

### Community 58 - "server.ts"
Cohesion: 0.21
Nodes (8): dotenv, express, app, server, startServer(), initWords(), removeDiacritics(), wordsSets

### Community 59 - "hooks.server.ts"
Cohesion: 0.23
Nodes (9): protectedRoutes, reroute(), handle(), NOINDEX_ROUTES, detectLocale(), parseLocaleCookie(), delocalizePath(), Locale (+1 more)

### Community 60 - "(app)/+page.svelte"
Cohesion: 0.17
Nodes (6): {
		id,
		image,
		title,
		perex,
		categories
	}, { data }, jsonLd, load(), showKofi, GamePreview

### Community 62 - "compilerOptions"
Cohesion: 0.20
Nodes (10): scripts, build, check, check:watch, dev, format, lint, preview (+2 more)

### Community 64 - "lombok.Setter"
Cohesion: 0.10
Nodes (12): ChatRestrictionInputDto, ChatsDashboardDto, GameCategoryTranslation, GameCategoryTranslationId, GameInfoTranslation, GameInfoTranslationId, GameTranslationId, LocaleUtils (+4 more)

### Community 65 - "FriendShipId"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, module, outDir, rootDir, strict, target (+1 more)

### Community 66 - "header.svelte"
Cohesion: 0.14
Nodes (10): getHeaderLinks(), headerLinks, isAuthenticated, isOpen, isOpenModal, isOpenNotifications, modal, notificationModal (+2 more)

### Community 67 - "svelte"
Cohesion: 0.18
Nodes (9): createPrsiSocket(), { children }, Props, enemyName, gameId, playerName, prsiSocket, token (+1 more)

### Community 68 - "SecretWordLine.ts"
Cohesion: 0.25
Nodes (3): AnimatedCharText, isLetter(), SecretWord

### Community 69 - "GameInfo"
Cohesion: 0.21
Nodes (14): activeSockets, CARDS, prepareCardDeck(), PrsiGameData, setupPrsiNamespace(), shuffle(), Card, GameData (+6 more)

### Community 70 - "zebricek/+page.svelte"
Cohesion: 0.20
Nodes (7): isOpen, {
		options,
		value = $bindable(),
		asLinks = false,
		styles,
		optionsColors
	}, selected, activeGameId, { data }, playersToDisplay, topPlayers

### Community 71 - "chat-bubble.svelte"
Cohesion: 0.22
Nodes (7): button, handleMessageDelete(), isOpen, { message, messageType }, mine, restrictionOverlay, isChatroomMessage()

### Community 72 - "tailwind.config.ts"
Cohesion: 0.38
Nodes (4): duelovky, @skeletonlabs/tw-plugin, tailwindcss, @tailwindcss/typography

### Community 73 - "Duelovky"
Cohesion: 0.29
Nodes (6): Duelovky, Funkcionality, Herní, Návod ke spuštění lokálně, Obecné, Technologie

### Community 74 - "eslint.config.js"
Cohesion: 0.33
Nodes (4): eslint-config-prettier, eslint-plugin-svelte, globals, typescript-eslint

### Community 75 - "svelte.config.js"
Cohesion: 0.40
Nodes (3): config, @sveltejs/adapter-node, @sveltejs/vite-plugin-svelte

### Community 77 - "dependencies"
Cohesion: 0.29
Nodes (7): dependencies, @emailjs/browser, phaser, @picmo/popup-picker, socket.io-client, @types/socket.io, uuid

### Community 78 - "GameInfo"
Cohesion: 0.27
Nodes (5): GameInfoDto, GameInfo, GameInfoType, CONTROL, GENERAL

### Community 80 - "test_urls.ts"
Cohesion: 0.40
Nodes (4): Building, create-svelte, Creating a project, Developing

### Community 84 - "svelte"
Cohesion: 0.22
Nodes (3): {
		signIn,
		value = $bindable(''),
		name,
		type,
		label
	}, { children }, Props

### Community 90 - "stores/toast.ts"
Cohesion: 0.29
Nodes (7): durationColor, iconColor, toastIcon, removeToast(), toast, Toast, ToastType

### Community 91 - "Seo.svelte"
Cohesion: 0.22
Nodes (8): alternates, canonical, imageUrl, jsonLdScript, OG_LOCALES, Props, routePath, { title, description, image, jsonLd }

### Community 92 - "game-info.svelte"
Cohesion: 0.25
Nodes (6): activeTab, { game }, GameInfoType, CONTROL, GENERAL, getGameInfoTypeLabel()

### Community 93 - "profile-info.svelte"
Cohesion: 0.19
Nodes (10): colors, darkenColors(), { data }, slices, totalMins, getSumOfPlayedTime(), { user }, MMR (+2 more)

### Community 96 - "mmr.ts"
Cohesion: 0.29
Nodes (5): initialMMRCache, mmrCache, { subscribe, set, update }, { data, children }, Props

### Community 97 - "player-card.svelte"
Cohesion: 0.29
Nodes (5): handleJoinChatroom(), {
		friend,
		isFriend,
		activeFriend = $bindable(),
		friendRequestSent,
		friendToBeRemoved = $bindable()
	}, handleChatRedirect(), initial, setActiveChat()

### Community 98 - "resolveGameCode"
Cohesion: 0.33
Nodes (3): resolveGameCode(), getGameImage(), imagesByCode

### Community 99 - "slovnifotbal/+page.svelte"
Cohesion: 0.29
Nodes (6): createSlovniFotbalSocket(), enemyName, fotbalSocket, gameId, playerName, token

### Community 100 - "(app)/+layout.svelte"
Cohesion: 0.33
Nodes (5): { data, children }, fetchNotifications(), handleVisibilityChange(), Props, userId

### Community 101 - "socket.io-client"
Cohesion: 0.33
Nodes (3): { isOpen = $bindable(), socket }, timeSearching, socket.io-client

### Community 102 - "links.ts"
Cohesion: 0.47
Nodes (3): getUserMenuLinks(), { link }, Link

### Community 103 - "profil/+page.svelte"
Cohesion: 0.40
Nodes (5): localizeGame(), localizeGameInfo(), { data }, games, pieChartData

### Community 104 - "frontend/src/types/chat.ts"
Cohesion: 0.53
Nodes (3): ChatMessage, Message, Dm

### Community 105 - "RANK"
Cohesion: 0.33
Nodes (6): RANK, BRONZE, DIAMOND, GOLD, PLAT, SILVER

### Community 107 - "ref_app"
Cohesion: 0.40
Nodes (3): i18n, I18nState, rememberLocale()

### Community 108 - "notifications.svelte"
Cohesion: 0.50
Nodes (4): button, handleClick(), handleClickOutside(), {
		isOpenNotifications = $bindable(),
		modal = $bindable()
	}

## Knowledge Gaps
- **34 isolated node(s):** `com.tarnai:duelovky`, `CONTROL`, `GENERAL`, `@sveltejs/adapter-auto`, `@types/eslint` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 681 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `svelte` connect `svelte` to `private-chat.svelte`, `lib/socket.ts`, `[id]/+page.svelte`, `dms/+page.ts`, `DirectMessage`, `slovniFotbal/scene/MainScene.ts`, `urls.ts`, `pratele/+page.svelte`, `svelte`, `chat-section.svelte`, `rooms/+page.ts`, `@iconify/svelte`, `svelte`, `localizeHref`, `language-select.svelte`, `zebricek/+page.svelte`, `chat-bubble.svelte`, `svelte`, `stores/toast.ts`, `game-info.svelte`, `mmr.ts`, `slovnifotbal/+page.svelte`, `(app)/+layout.svelte`, `socket.io-client`, `notifications.svelte`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `t()` (e.g. with `headerLinks` and `user-menu-modal.svelte`) actually correct?**
  _`t()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `com.tarnai:duelovky`, `CONTROL`, `GENERAL` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `private-chat.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.11462450592885376 - nodes in this community are weakly interconnected._
- **Why does `socket.io` connect `ValidPassword` to `catalog.ts`, `GameInfo`, `list`, `slovniFotbal.ts`, `devDependencies`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Should `[id]/+page.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Why does `socket.io-client` connect `socket.io-client` to `private-chat.svelte`, `lib/socket.ts`, `[id]/+page.svelte`, `svelte`, `(app)/+layout.svelte`, `slovnifotbal/+page.svelte`, `svelte`, `DirectMessage`, `localizeHref`, `slovniFotbal/scene/MainScene.ts`, `pratele/+page.svelte`, `svelte`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._