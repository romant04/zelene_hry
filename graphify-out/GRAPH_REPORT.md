# Graph Report - duelovky  (2026-11-04)

## Corpus Check
- 338 files · ~508,509 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 34 file(s) not represented in the graph (top: (none) 12, .ttf 8, .properties 4)

## Summary
- 1854 nodes · 4738 edges · 114 communities (80 shown, 34 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 172 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ad6068be`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- private-chat.svelte
- lib/socket.ts
- [id]/+page.svelte
- org.springframework.data.jpa.repository.Query
- MainScene
- .getUsersBySearchTerm
- rooms/+page.ts
- PlayerStatsService.java
- addToast
- GameInfo
- DirectMessage
- org.springframework.security.core.Authentication
- org.springframework.stereotype.Service
- PrsiCanvas.svelte
- i18n/index.ts
- pratele/+page.svelte
- Game
- horolezciLetterPyramid.ts
- svelte
- lombok.Getter
- devDependencies
- language-select.svelte
- Account
- lombok.NoArgsConstructor
- phaser
- UserService
- GameService
- Chat
- FriendRequestId
- org.springframework.beans.factory.annotation.Autowired
- lombok.NoArgsConstructor
- HorolezciCanvas.svelte
- zebricek/+page.svelte
- .setupListeners
- catalog.ts
- game-stats.svelte
- persistence
- SecurityConfiguration.java
- SecretWordLine
- horolezci/scene/MainScene.ts
- AccountRepository
- list
- slovniFotbal.ts
- auth-form.svelte
- AccountDto
- ValidPassword
- i18n/index.ts
- AccountMinimumDto
- JwtService
- ApplicationConfiguration.java
- sockets/src/types/user.ts
- catalog.ts
- devDependencies
- Account
- UserService
- JwtService
- JwtAuthenticationFilter.java
- server.ts
- FriendShipId
- catalog.ts
- compilerOptions
- PrsiCanvas.svelte
- ChatRestriction
- FriendShipId
- header.svelte
- OpenApiConfig.java
- @iconify/svelte
- GameInfo
- user-menu-modal.svelte
- GameService
- tailwind.config.ts
- Duelovky
- eslint.config.js
- svelte.config.js
- DuelovkyApplicationTests.java
- dependencies
- t
- app.d.ts
- test_urls.ts
- +server.ts
- postcss.config.cjs
- lib/index.ts
- (app)/+layout.svelte
- com.tarnai:duelovky
- CLAUDE.md
- stores/toast.ts
- Player
- svelte
- profile-info.svelte
- FriendRequestId
- layout-footer.svelte
- error/+layout.svelte
- resolveGameCode
- localizeHref
- [roomId]/+page.svelte
- prsi/+page.svelte
- slovnifotbal/+page.svelte
- remove-friend-modal.svelte
- challenge-friend-overlay.svelte
- LeaderboardEntryDto
- socket.io-client
- profil/+page.svelte
- pie-chart.svelte
- RANK
- notifications.svelte
- user-menu.svelte
- links.ts
- game-card.svelte

## God Nodes (most connected - your core abstractions)
1. `Account` - 86 edges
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
- `headerLinks` --indirect_call--> `t()`  [INFERRED]
  frontend/src/routes/(app)/components/layout/header.svelte → frontend/src/lib/i18n/index.ts
- `load()` --calls--> `localeFromPath()`  [EXTRACTED]
  frontend/src/routes/+layout.ts → frontend/src/lib/i18n/routing.ts
- `selectLocale()` --calls--> `switchLocalePath()`  [EXTRACTED]
  frontend/src/routes/(app)/components/layout/language-select.svelte → frontend/src/lib/i18n/routing.ts
- `FriendsDashboard` --references--> `Friendship`  [EXTRACTED]
  frontend/src/routes/(app)/chat/dms/+page.ts → frontend/src/types/friendship.ts
- `handleRemoveFriend()` --calls--> `updateAfterFriendRemoved()`  [INFERRED]
  frontend/src/routes/(app)/pratele/components/remove-friend-modal.svelte → frontend/src/routes/(app)/pratele/+page.svelte

## Import Cycles
- None detected.

## Communities (114 total, 34 thin omitted)

### Community 0 - "private-chat.svelte"
Cohesion: 0.06
Nodes (48): API, chatsCache, initialChatsCache, { subscribe, set, update }, button, handleMessageDelete(), isOpen, { message, messageType } (+40 more)

### Community 1 - "lib/socket.ts"
Cohesion: 0.17
Nodes (11): WEBSOCKET, createChatroomSocket(), createChatSocket(), createFriendsSocket(), createHorolezciSocket(), createMatchmakingSocket(), enemyName, gameId (+3 more)

### Community 2 - "[id]/+page.svelte"
Cohesion: 0.12
Nodes (11): { data }, game, gameCode, isChallengeFriendOpen, isFreshData, isJoining, isMatchmakingOpen, jsonLd (+3 more)

### Community 3 - "org.springframework.data.jpa.repository.Query"
Cohesion: 0.20
Nodes (5): MessageRepository, DmRepository, FriendRequestRepository, GameCategoryRepository, GameRepository

### Community 4 - "MainScene"
Cohesion: 0.07
Nodes (9): Balls, FloatingText, createGlowTexture(), Letter, Letters, MainScene, SnakeNode, SlovniFotbalGameState (+1 more)

### Community 5 - ".getUsersBySearchTerm"
Cohesion: 0.12
Nodes (5): HealthController, SocialDashboardController, TestController, UsersController, UserService

### Community 7 - "PlayerStatsService.java"
Cohesion: 0.17
Nodes (3): MmrId, PlayerStats, PlayerStatsRepository

### Community 8 - "addToast"
Cohesion: 0.33
Nodes (11): tt, handleJoinChatroom(), sendMessage(), handleAddRestriction(), handleUrlCopy(), handleAccept(), handleReject(), handleAddFriend() (+3 more)

### Community 9 - "GameInfo"
Cohesion: 0.16
Nodes (7): GameInfoDto, GameInfo, GameInfoTranslation, GameInfoType, CONTROL, GENERAL, GameInfoRepository

### Community 10 - "DirectMessage"
Cohesion: 0.15
Nodes (11): Card, getTableLayout(), getTextureFromSuit(), MainScene, TurnToken, CardData, PrsiGameState, checkForSpecialCards() (+3 more)

### Community 12 - "org.springframework.stereotype.Service"
Cohesion: 0.15
Nodes (3): DmController, DmInputDto, DmService

### Community 13 - "PrsiCanvas.svelte"
Cohesion: 0.14
Nodes (7): timer, timeRemaining, {
		socket,
		token,
		playerName,
		enemyName
	}, suits, disconnect, svrsek, toggleSvrsek()

### Community 14 - "i18n/index.ts"
Cohesion: 0.12
Nodes (24): pluralKey(), acknowledgeNotifications(), { friend, loading = $bindable() }, handleChatSelect(), unreadMessages, acknowledgeNotifications(), handleChatSelect(), { room, loading = $bindable() } (+16 more)

### Community 15 - "pratele/+page.svelte"
Cohesion: 0.06
Nodes (41): initialSocialCache, socialCache, { subscribe, set, update }, friends, {
		friendships,
		currentUserId,
		pageSize = 8,
		friendToBeRemoved = $bindable()
	}, page, pagedFriends, totalPages (+33 more)

### Community 16 - "Game"
Cohesion: 0.24
Nodes (3): GameDto, Game, Mmr

### Community 17 - "horolezciLetterPyramid.ts"
Cohesion: 0.16
Nodes (11): vitest, letterLines, czechLetterLines, englishLetterLines, generatePyramid(), letterLines, pickLetterOfRank(), pickRankForRow() (+3 more)

### Community 18 - "svelte"
Cohesion: 0.09
Nodes (22): @types/node, @types/socket.io, typescript, uuid, name, private, type, version (+14 more)

### Community 19 - "lombok.Getter"
Cohesion: 0.08
Nodes (13): FriendRequestInputDto, GameCategoryDto, GamePreviewDto, GameCategory, GameCategoryTranslation, GameTranslation, NotificationDto, NotificationInputDto (+5 more)

### Community 20 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, autoprefixer, eslint, eslint-config-prettier, eslint-plugin-svelte, globals, @iconify/svelte, @playwright/test (+20 more)

### Community 21 - "language-select.svelte"
Cohesion: 0.15
Nodes (6): isOpen, {
		onChange
	}, options, selected, selectLocale(), {
		isOpen = $bindable(false),
		links,
		isAuthenticated,
		onLocaleChange
	}

### Community 23 - "lombok.NoArgsConstructor"
Cohesion: 0.21
Nodes (6): ChatsDashboardDto, DirectMessage, FriendsDashboardDto, GameCategoryTranslationId, GameInfoTranslationId, GameTranslationId

### Community 24 - "phaser"
Cohesion: 0.13
Nodes (4): LetterButton, Pyramid, SafetyPinButton, phaser

### Community 25 - "UserService"
Cohesion: 0.16
Nodes (6): MmrController, MmrChangeDto, MmrDto, MmrInputDto, MmrRepository, MmrService

### Community 26 - "GameService"
Cohesion: 0.21
Nodes (3): PlayerStatsController, PlayerStatsInputDto, PlayerStatsService

### Community 27 - "Chat"
Cohesion: 0.08
Nodes (7): ChatController, ChatDto, ChatInputDto, MessageDto, MessageInputDto, Chat, Message

### Community 28 - "FriendRequestId"
Cohesion: 0.10
Nodes (4): FriendsPage, LoginPage, RegisterPage, @playwright/test

### Community 29 - "org.springframework.beans.factory.annotation.Autowired"
Cohesion: 0.13
Nodes (8): ChatRepository, ChatService, MessageService, FriendShipsController, FriendShipRepository, FriendRequestService, FriendShipService, SocialAggregatorService

### Community 31 - "HorolezciCanvas.svelte"
Cohesion: 0.21
Nodes (8): {
		socket,
		token,
		playerName,
		enemyName
	}, time, distance, { playerName, isEnemy }, safetyPins, distanceToTravel, horolezciStats, HorolezciStatsGlobal

### Community 32 - "zebricek/+page.svelte"
Cohesion: 0.20
Nodes (7): isOpen, {
		options,
		value = $bindable(),
		asLinks = false,
		styles,
		optionsColors
	}, selected, activeGameId, { data }, playersToDisplay, topPlayers

### Community 33 - ".setupListeners"
Cohesion: 0.14
Nodes (4): MainScene, Player, Secret, HorolezciGameState

### Community 34 - "catalog.ts"
Cohesion: 0.18
Nodes (16): activeSockets, evaluateAndStartNewRound(), getGameLanguage(), horolezciGameData, newRoundTimer, pickRandomSecret(), roundEndTimer, SECRETS_BY_LANGUAGE (+8 more)

### Community 35 - "game-stats.svelte"
Cohesion: 0.18
Nodes (7): activeGameId, activeMMR, activePlayerStats, { games, MMRs, playerStats }, rank, calculateRank(), rankImageMap()

### Community 38 - "SecretWordLine"
Cohesion: 0.20
Nodes (4): AnimatedCharText, isLetter(), SecretWord, SecretWordLine

### Community 39 - "horolezci/scene/MainScene.ts"
Cohesion: 0.12
Nodes (15): open, HorolezciPlayer, rowToMultiplier(), {
		socket,
		token,
		playerName,
		enemyName
	}, time, getGameSize(), isPortrait(), isPortraitScreen() (+7 more)

### Community 40 - "AccountRepository"
Cohesion: 0.11
Nodes (6): AuthController, RegisterDto, AccountRepository, PlayerRepository, AccountService, AuthService

### Community 41 - "list"
Cohesion: 0.05
Nodes (40): amqplib, cors, nodemon, ts-node, @types/amqplib, @types/express, author, dependencies (+32 more)

### Community 42 - "slovniFotbal.ts"
Cohesion: 0.18
Nodes (16): activeSockets, gameoverTimers, MESSAGES, scheduleGameOver(), setupSlovniFotbalNamespace(), SlovniFotbalGameData, isValidWord(), BasePlayer (+8 more)

### Community 43 - "auth-form.svelte"
Cohesion: 0.21
Nodes (10): email, handleSignIn(), handleSignUp(), handleSubmit(), loading, password, password2, { signIn } (+2 more)

### Community 44 - "AccountDto"
Cohesion: 0.14
Nodes (3): NotificationController, NotificationRepository, NotificationService

### Community 45 - "ValidPassword"
Cohesion: 0.29
Nodes (15): socket.io, setupChatNamespace(), setupChatroomNamespace(), users, setupFriendChallengeNamespace(), setupFriendsNamespace(), createNotification(), notifyUser() (+7 more)

### Community 46 - "i18n/index.ts"
Cohesion: 0.05
Nodes (55): protectedRoutes, SITE_URL, reroute(), handle(), NOINDEX_ROUTES, formatNotificationMessage(), dictionaries, getByPath() (+47 more)

### Community 47 - "AccountMinimumDto"
Cohesion: 0.12
Nodes (7): DmDto, FriendRequestDto, FriendShipDto, FriendRequest, Friendship, SocialDashboardDTO, AccountMinimumDto

### Community 50 - "sockets/src/types/user.ts"
Cohesion: 0.26
Nodes (8): Chatroom, FriendRequest, Friendship, Message, Admin, MMR, Player, User

### Community 51 - "catalog.ts"
Cohesion: 0.12
Nodes (24): initialMMRCache, LeaderboardEntry, mmrCache, { subscribe, set, update }, initialProfileCache, profileCache, { subscribe, set, update }, acceptLanguageHeaders() (+16 more)

### Community 52 - "devDependencies"
Cohesion: 0.19
Nodes (15): activeQueues, FriendChallengeQueue, FriendChallengeQueueUser, canUsersMatch(), getUsersFromSameQueue(), matchedUserIds, MatchmakingUser, queueSize (+7 more)

### Community 54 - "UserService"
Cohesion: 0.15
Nodes (12): compilerOptions, allowJs, checkJs, esModuleInterop, forceConsistentCasingInFileNames, moduleResolution, resolveJsonModule, skipLibCheck (+4 more)

### Community 58 - "server.ts"
Cohesion: 0.21
Nodes (8): dotenv, express, app, server, startServer(), initWords(), removeDiacritics(), wordsSets

### Community 60 - "catalog.ts"
Cohesion: 0.18
Nodes (11): CatalogGame, categoryEnFallback, codesById, codesByName, enCatalog, localizeCategories(), localizeGamePreview(), games (+3 more)

### Community 62 - "compilerOptions"
Cohesion: 0.20
Nodes (10): scripts, build, check, check:watch, dev, format, lint, preview (+2 more)

### Community 64 - "ChatRestriction"
Cohesion: 0.12
Nodes (7): ChatRestrictionDto, ChatRestrictionInputDto, ChatRestriction, ChatRestrictionId, ChatRestrictionRepository, ChatRestrictionService, Admin

### Community 65 - "FriendShipId"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, module, outDir, rootDir, strict, target (+1 more)

### Community 66 - "header.svelte"
Cohesion: 0.15
Nodes (9): getHeaderLinks(), headerLinks, isAuthenticated, isOpen, isOpenModal, isOpenNotifications, modal, notificationModal (+1 more)

### Community 68 - "@iconify/svelte"
Cohesion: 0.20
Nodes (7): { link }, debounceTimeout, { filter = $bindable() }, searchTerm, cupColor, {
		name,
		position,
		MMR,
		styles
	}, @iconify/svelte

### Community 69 - "GameInfo"
Cohesion: 0.21
Nodes (14): activeSockets, CARDS, prepareCardDeck(), PrsiGameData, setupPrsiNamespace(), shuffle(), Card, GameData (+6 more)

### Community 70 - "user-menu-modal.svelte"
Cohesion: 0.29
Nodes (6): {
		modal = $bindable(),
		isOpen = $bindable()
	}, userMenuLinks, auth, clearToken(), fetchUserData(), updateUserState()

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

### Community 78 - "t"
Cohesion: 0.29
Nodes (4): t(), explore, subtitle, { data }

### Community 80 - "test_urls.ts"
Cohesion: 0.40
Nodes (4): Building, create-svelte, Creating a project, Developing

### Community 84 - "(app)/+layout.svelte"
Cohesion: 0.27
Nodes (8): createNotificationSocket(), { data, children }, fetchNotifications(), handleVisibilityChange(), Props, userId, clearSocket(), socket.io-client

### Community 90 - "stores/toast.ts"
Cohesion: 0.29
Nodes (7): durationColor, iconColor, toastIcon, removeToast(), toast, Toast, ToastType

### Community 91 - "Player"
Cohesion: 0.36
Nodes (3): PlayerStatsDto, PlayerDto, Player

### Community 92 - "svelte"
Cohesion: 0.25
Nodes (3): {
		signIn,
		value = $bindable(''),
		name,
		type,
		label
	}, { children }, Props

### Community 93 - "profile-info.svelte"
Cohesion: 0.32
Nodes (5): getSumOfPlayedTime(), { user }, MMR, PlayerStats, convertTimeToBestFormat()

### Community 95 - "layout-footer.svelte"
Cohesion: 0.29
Nodes (5): email, handleSubmit(), LINKS, loading, message

### Community 97 - "resolveGameCode"
Cohesion: 0.33
Nodes (3): resolveGameCode(), getGameImage(), imagesByCode

### Community 98 - "localizeHref"
Cohesion: 0.43
Nodes (6): localizeHref(), handleRedirect(), handleJoiningMatchmaking(), syncDataAndJoin(), jsonLd, toggleGameOverOff()

### Community 99 - "[roomId]/+page.svelte"
Cohesion: 0.33
Nodes (4): createFriendChallengeSocket(), connectToRoom(), { data }, socket

### Community 100 - "prsi/+page.svelte"
Cohesion: 0.29
Nodes (6): createPrsiSocket(), enemyName, gameId, playerName, prsiSocket, token

### Community 101 - "slovnifotbal/+page.svelte"
Cohesion: 0.29
Nodes (6): createSlovniFotbalSocket(), enemyName, fotbalSocket, gameId, playerName, token

### Community 102 - "remove-friend-modal.svelte"
Cohesion: 0.29
Nodes (4): { fill, w, h }, {
		friend = $bindable(),
		friendSocket = $bindable(),
		updateAfterFriendRemoved
	}, loading, modal

### Community 103 - "challenge-friend-overlay.svelte"
Cohesion: 0.29
Nodes (4): { isOpen = $bindable(), game }, matchId, socket, urlForMatch

### Community 106 - "profil/+page.svelte"
Cohesion: 0.40
Nodes (5): localizeGame(), localizeGameInfo(), { data }, games, pieChartData

### Community 107 - "pie-chart.svelte"
Cohesion: 0.40
Nodes (5): colors, darkenColors(), { data }, slices, totalMins

### Community 108 - "RANK"
Cohesion: 0.33
Nodes (6): RANK, BRONZE, DIAMOND, GOLD, PLAT, SILVER

### Community 109 - "notifications.svelte"
Cohesion: 0.50
Nodes (4): button, handleClick(), handleClickOutside(), {
		isOpenNotifications = $bindable(),
		modal = $bindable()
	}

### Community 110 - "user-menu.svelte"
Cohesion: 0.50
Nodes (4): button, handleClick(), handleClickOutside(), {
		isOpenModal = $bindable(),
		modal = $bindable()
	}

## Knowledge Gaps
- **34 isolated node(s):** `com.tarnai:duelovky`, `CONTROL`, `GENERAL`, `@sveltejs/adapter-auto`, `@types/eslint` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 678 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `svelte` connect `private-chat.svelte` to `lib/socket.ts`, `[id]/+page.svelte`, `DirectMessage`, `PrsiCanvas.svelte`, `i18n/index.ts`, `pratele/+page.svelte`, `svelte`, `language-select.svelte`, `HorolezciCanvas.svelte`, `zebricek/+page.svelte`, `horolezci/scene/MainScene.ts`, `i18n/index.ts`, `catalog.ts`, `user-menu-modal.svelte`, `(app)/+layout.svelte`, `stores/toast.ts`, `svelte`, `[roomId]/+page.svelte`, `prsi/+page.svelte`, `slovnifotbal/+page.svelte`, `remove-friend-modal.svelte`, `challenge-friend-overlay.svelte`, `socket.io-client`, `notifications.svelte`, `user-menu.svelte`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `t()` (e.g. with `headerLinks` and `user-menu-modal.svelte`) actually correct?**
  _`t()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `com.tarnai:duelovky`, `CONTROL`, `GENERAL` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `private-chat.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.061458718992965566 - nodes in this community are weakly interconnected._
- **Why does `socket.io` connect `ValidPassword` to `catalog.ts`, `GameInfo`, `list`, `slovniFotbal.ts`, `devDependencies`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Should `[id]/+page.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Why does `socket.io-client` connect `(app)/+layout.svelte` to `private-chat.svelte`, `lib/socket.ts`, `[id]/+page.svelte`, `[roomId]/+page.svelte`, `prsi/+page.svelte`, `slovnifotbal/+page.svelte`, `remove-friend-modal.svelte`, `horolezci/scene/MainScene.ts`, `challenge-friend-overlay.svelte`, `socket.io-client`, `DirectMessage`, `PrsiCanvas.svelte`, `pratele/+page.svelte`, `svelte`, `HorolezciCanvas.svelte`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._