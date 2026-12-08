# Graph Report - duelovky  (2026-12-08)

## Corpus Check
- 338 files · ~508,674 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 34 file(s) not represented in the graph (top: (none) 12, .ttf 8, .properties 4)

## Summary
- 1864 nodes · 4770 edges · 86 communities (60 shown, 26 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 175 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `97105b98`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- private-chat.svelte
- svelte
- [id]/+page.svelte
- list
- slovniFotbal/scene/MainScene.ts
- .getUsersBySearchTerm
- rooms/+page.ts
- PlayerStatsService.java
- i18n/index.ts
- friend-request-modal.svelte
- DirectMessage
- FriendRequest
- org.springframework.stereotype.Service
- PrsiCanvas.svelte
- i18n/index.ts
- pratele/+page.svelte
- org.springframework.stereotype.Service
- horolezciLetterPyramid.ts
- svelte
- lombok.Getter
- devDependencies
- MainScene
- Account
- chat-section.svelte
- Letters
- UserService
- ChatController
- ChatController.java
- FriendRequestId
- Friendship
- lombok.NoArgsConstructor
- rooms/+page.ts
- friend-list.svelte
- .setupListeners
- catalog.ts
- game-stats.svelte
- SecurityConfiguration.java
- svelte
- AccountRepository
- list
- slovniFotbal.ts
- localizeHref
- org.springframework.security.core.Authentication
- ValidPassword
- localizePath
- org.springframework.beans.factory.annotation.Autowired
- JwtService
- ApplicationConfiguration.java
- sockets/src/types/user.ts
- catalog.ts
- devDependencies
- UserService
- JwtService
- JwtAuthenticationFilter.java
- server.ts
- compilerOptions
- PrsiCanvas.svelte
- Account.java
- FriendShipId
- header.svelte
- GameInfo
- user-menu-modal.svelte
- tailwind.config.ts
- Duelovky
- eslint.config.js
- svelte.config.js
- DuelovkyApplicationTests.java
- dependencies
- app.d.ts
- test_urls.ts
- +server.ts
- postcss.config.cjs
- lib/index.ts
- (app)/+layout.svelte
- com.tarnai:duelovky
- CLAUDE.md
- profile-info.svelte
- FriendRequestId
- t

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
- `games` --calls--> `localizeGamePreview()`  [EXTRACTED]
  frontend/src/routes/(app)/zebricek/+page.svelte → frontend/src/lib/i18n/catalog.ts
- `jsonLd` --calls--> `localizeHref()`  [EXTRACTED]
  frontend/src/routes/(app)/+page.svelte → frontend/src/lib/i18n/index.ts
- `headerLinks` --indirect_call--> `t()`  [INFERRED]
  frontend/src/routes/(app)/components/layout/header.svelte → frontend/src/lib/i18n/index.ts
- `handleRemoveFriend()` --calls--> `updateAfterFriendRemoved()`  [INFERRED]
  frontend/src/routes/(app)/pratele/components/remove-friend-modal.svelte → frontend/src/routes/(app)/pratele/+page.svelte
- `ChatController` --references--> `ChatRestrictionService`  [EXTRACTED]
  backend/src/main/java/com/tarnai/duelovky/chatGroups/controllers/ChatController.java → backend/src/main/java/com/tarnai/duelovky/chatGroups/services/ChatRestrictionService.java

## Import Cycles
- None detected.

## Communities (86 total, 26 thin omitted)

### Community 0 - "private-chat.svelte"
Cohesion: 0.09
Nodes (26): button, handleMessageDelete(), isOpen, { message, messageType }, mine, chatContainer, fetchMessages(), filter (+18 more)

### Community 1 - "svelte"
Cohesion: 0.06
Nodes (29): WEBSOCKET, createChatroomSocket(), createChatSocket(), createFriendsSocket(), createHorolezciSocket(), createMatchmakingSocket(), createPrsiSocket(), createSlovniFotbalSocket() (+21 more)

### Community 2 - "[id]/+page.svelte"
Cohesion: 0.06
Nodes (25): localizeCategories(), localizeGame(), localizeGameInfo(), localizeGamePreview(), resolveGameCode(), {
		id,
		image,
		title,
		perex,
		categories
	}, { data }, game (+17 more)

### Community 3 - "list"
Cohesion: 0.11
Nodes (10): ChatRepository, MessageRepository, MessageService, DirectMessage, DmRepository, GameInfoRepository, LeaderboardEntryDto, MmrRepository (+2 more)

### Community 4 - "slovniFotbal/scene/MainScene.ts"
Cohesion: 0.12
Nodes (6): Balls, FloatingText, SnakeNode, isPortrait(), endTime, phaser

### Community 5 - ".getUsersBySearchTerm"
Cohesion: 0.12
Nodes (7): HealthController, PlayerStatsController, SocialDashboardController, SocialAggregatorService, TestController, UsersController, UserService

### Community 7 - "PlayerStatsService.java"
Cohesion: 0.13
Nodes (6): MmrId, PlayerStatsInputDto, PlayerStats, PlayerStatsRepository, PlayerStatsService, Player

### Community 8 - "i18n/index.ts"
Cohesion: 0.11
Nodes (22): formatNotificationMessage(), dictionaries, getByPath(), interpolate(), translate(), i18n, I18nState, rememberLocale() (+14 more)

### Community 9 - "friend-request-modal.svelte"
Cohesion: 0.15
Nodes (18): initialSocialCache, socialCache, { subscribe, set, update }, {
		data
	}, FetchedDmData, friends, FriendsDashboard, {
		friendRequest,
		updateAfterFriendRequest,
		friendSocket
	} (+10 more)

### Community 10 - "DirectMessage"
Cohesion: 0.15
Nodes (10): Card, getTextureFromSuit(), MainScene, TurnToken, CardData, PrsiGameState, checkForSpecialCards(), isCardPlayable() (+2 more)

### Community 11 - "FriendRequest"
Cohesion: 0.11
Nodes (4): FriendRequestsController, FriendRequest, FriendRequestRepository, FriendRequestService

### Community 13 - "PrsiCanvas.svelte"
Cohesion: 0.12
Nodes (10): {
		socket,
		token,
		playerName,
		enemyName
	}, suits, {
		socket,
		token,
		playerName,
		enemyName
	}, time, getGameSize(), isPortraitScreen(), reloadOnOrientationChange(), svrsek (+2 more)

### Community 14 - "i18n/index.ts"
Cohesion: 0.17
Nodes (19): pluralKey(), acknowledgeNotifications(), { friend, loading = $bindable() }, handleChatSelect(), unreadMessages, acknowledgeNotifications(), handleChatSelect(), { room, loading = $bindable() } (+11 more)

### Community 15 - "pratele/+page.svelte"
Cohesion: 0.09
Nodes (23): activeFriend, activeTab, currentUserId, { data }, didPickInitialTab, filter, findError, findLoading (+15 more)

### Community 16 - "org.springframework.stereotype.Service"
Cohesion: 0.08
Nodes (11): GameController, GameCategoryDto, GameDto, GamePreviewDto, Game, GameCategory, GameTranslation, GameCategoryRepository (+3 more)

### Community 17 - "horolezciLetterPyramid.ts"
Cohesion: 0.16
Nodes (11): vitest, letterLines, czechLetterLines, englishLetterLines, generatePyramid(), letterLines, pickLetterOfRank(), pickRankForRow() (+3 more)

### Community 18 - "svelte"
Cohesion: 0.09
Nodes (21): @types/node, @types/socket.io, typescript, uuid, name, private, type, version (+13 more)

### Community 19 - "lombok.Getter"
Cohesion: 0.08
Nodes (17): ChatDto, ChatsDashboardDto, MessageDto, MessageInputDto, DmDto, DmInputDto, FriendRequestInputDto, FriendsDashboardDto (+9 more)

### Community 20 - "devDependencies"
Cohesion: 0.07
Nodes (28): devDependencies, autoprefixer, eslint, eslint-config-prettier, eslint-plugin-svelte, globals, @iconify/svelte, @playwright/test (+20 more)

### Community 21 - "MainScene"
Cohesion: 0.17
Nodes (5): getTableLayout(), MainScene, SlovniFotbalGameState, SlovniFotbalPlayer, setDisconnect()

### Community 22 - "Account"
Cohesion: 0.08
Nodes (7): NotificationDto, NotificationInputDto, Notification, NotificationService, AccountDto, RegisterResponse, Account

### Community 23 - "chat-section.svelte"
Cohesion: 0.15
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
	}, picker, triggerButton, {
		friend,
		isFriend,
		activeFriend = $bindable(),
		friendRequestSent,
		friendToBeRemoved = $bindable()
	}, handleChatRedirect(), initial, activeChat (+2 more)

### Community 24 - "Letters"
Cohesion: 0.24
Nodes (3): createGlowTexture(), Letter, Letters

### Community 25 - "UserService"
Cohesion: 0.14
Nodes (7): MmrController, MmrChangeDto, MmrDto, MmrInputDto, MmrService, PlayerStatsDto, PlayerDto

### Community 27 - "ChatController.java"
Cohesion: 0.07
Nodes (7): ChatInputDto, ChatRestrictionDto, Chat, ChatRestrictionId, Message, ChatRestrictionRepository, ChatRestrictionService

### Community 28 - "FriendRequestId"
Cohesion: 0.10
Nodes (4): FriendsPage, LoginPage, RegisterPage, @playwright/test

### Community 29 - "Friendship"
Cohesion: 0.11
Nodes (5): FriendShipsController, Friendship, FriendShipId, FriendShipRepository, FriendShipService

### Community 31 - "rooms/+page.ts"
Cohesion: 0.33
Nodes (8): chatsCache, initialChatsCache, { subscribe, set, update }, ChatsDashboard, {
		data
	}, FetchedChatData, Chatroom, Restriction

### Community 32 - "friend-list.svelte"
Cohesion: 0.25
Nodes (5): friends, {
		friendships,
		currentUserId,
		pageSize = 8,
		friendToBeRemoved = $bindable()
	}, page, pagedFriends, totalPages

### Community 33 - ".setupListeners"
Cohesion: 0.06
Nodes (11): AnimatedCharText, LetterButton, MainScene, Player, Pyramid, SafetyPinButton, Secret, isLetter() (+3 more)

### Community 34 - "catalog.ts"
Cohesion: 0.17
Nodes (17): activeSockets, evaluateAndStartNewRound(), getGameLanguage(), horolezciGameData, newRoundTimer, pickRandomSecret(), roundEndTimer, SECRETS_BY_LANGUAGE (+9 more)

### Community 35 - "game-stats.svelte"
Cohesion: 0.12
Nodes (13): activeGameId, activeMMR, activePlayerStats, { games, MMRs, playerStats }, rank, calculateRank(), RANK, BRONZE (+5 more)

### Community 39 - "svelte"
Cohesion: 0.12
Nodes (17): handleRedirect(), open, {
		socket,
		token,
		playerName,
		enemyName
	}, time, distance, { playerName, isEnemy }, safetyPins, HorolezciPlayer (+9 more)

### Community 40 - "AccountRepository"
Cohesion: 0.15
Nodes (6): AuthController, LoginDto, LoginResponse, RegisterDto, PlayerRepository, AuthService

### Community 41 - "list"
Cohesion: 0.05
Nodes (40): amqplib, cors, nodemon, ts-node, @types/amqplib, @types/express, author, dependencies (+32 more)

### Community 42 - "slovniFotbal.ts"
Cohesion: 0.18
Nodes (15): activeSockets, gameoverTimers, MESSAGES, scheduleGameOver(), setupSlovniFotbalNamespace(), SlovniFotbalGameData, isValidWord(), BasePlayer (+7 more)

### Community 43 - "localizeHref"
Cohesion: 0.06
Nodes (48): localizeHref(), tt, createFriendChallengeSocket(), handleJoinChatroom(), sendMessage(), duration, handleAddRestriction(), reason (+40 more)

### Community 45 - "ValidPassword"
Cohesion: 0.33
Nodes (12): socket.io, setupChatNamespace(), setupChatroomNamespace(), setupFriendsNamespace(), createNotification(), notifyUser(), setupNotificationNamespace(), setupSocket() (+4 more)

### Community 46 - "localizePath"
Cohesion: 0.07
Nodes (36): SITE_URL, reroute(), handle(), NOINDEX_ROUTES, detectLocale(), parseLocaleCookie(), DEFAULT_LOCALE, delocalizePath() (+28 more)

### Community 47 - "org.springframework.beans.factory.annotation.Autowired"
Cohesion: 0.25
Nodes (3): FriendRequestDto, FriendShipDto, SocialDashboardDTO

### Community 50 - "sockets/src/types/user.ts"
Cohesion: 0.28
Nodes (9): membersByChat, Chatroom, FriendRequest, Friendship, Message, Admin, MMR, Player (+1 more)

### Community 51 - "catalog.ts"
Cohesion: 0.09
Nodes (29): API, initialMMRCache, LeaderboardEntry, mmrCache, { subscribe, set, update }, initialProfileCache, profileCache, { subscribe, set, update } (+21 more)

### Community 52 - "devDependencies"
Cohesion: 0.18
Nodes (18): activeQueues, FriendChallengeQueue, FriendChallengeQueueUser, setupFriendChallengeNamespace(), canUsersMatch(), getUsersFromSameQueue(), matchedUserIds, MatchmakingUser (+10 more)

### Community 54 - "UserService"
Cohesion: 0.15
Nodes (12): compilerOptions, allowJs, checkJs, esModuleInterop, forceConsistentCasingInFileNames, moduleResolution, resolveJsonModule, skipLibCheck (+4 more)

### Community 58 - "server.ts"
Cohesion: 0.21
Nodes (8): dotenv, express, app, server, startServer(), initWords(), removeDiacritics(), wordsSets

### Community 62 - "compilerOptions"
Cohesion: 0.20
Nodes (10): scripts, build, check, check:watch, dev, format, lint, preview (+2 more)

### Community 64 - "Account.java"
Cohesion: 0.11
Nodes (7): ChatRestrictionInputDto, ChatRestriction, GameCategoryTranslationId, GameInfoTranslationId, GameTranslationId, Mmr, Admin

### Community 65 - "FriendShipId"
Cohesion: 0.20
Nodes (9): compilerOptions, esModuleInterop, forceConsistentCasingInFileNames, module, outDir, rootDir, strict, target (+1 more)

### Community 66 - "header.svelte"
Cohesion: 0.06
Nodes (31): getHeaderLinks(), getUserMenuLinks(), headerLinks, isAuthenticated, isOpen, isOpenModal, isOpenNotifications, modal (+23 more)

### Community 69 - "GameInfo"
Cohesion: 0.23
Nodes (13): activeSockets, CARDS, prepareCardDeck(), PrsiGameData, setupPrsiNamespace(), shuffle(), Card, calculateAndUpdateMMR() (+5 more)

### Community 70 - "user-menu-modal.svelte"
Cohesion: 0.12
Nodes (13): protectedRoutes, timer, timeRemaining, handleSignOut(), {
		modal = $bindable(),
		isOpen = $bindable()
	}, userMenuLinks, activeGameId, { data } (+5 more)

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

### Community 80 - "test_urls.ts"
Cohesion: 0.40
Nodes (4): Building, create-svelte, Creating a project, Developing

### Community 84 - "(app)/+layout.svelte"
Cohesion: 0.15
Nodes (10): createNotificationSocket(), { data, children }, fetchNotifications(), handleVisibilityChange(), Props, userId, { children }, Props (+2 more)

### Community 93 - "profile-info.svelte"
Cohesion: 0.25
Nodes (7): getSumOfPlayedTime(), { user }, Admin, MMR, Player, PlayerStats, convertTimeToBestFormat()

### Community 95 - "t"
Cohesion: 0.12
Nodes (14): t(), explore, subtitle, email, handleSubmit(), LINKS, loading, message (+6 more)

## Knowledge Gaps
- **34 isolated node(s):** `com.tarnai:duelovky`, `CONTROL`, `GENERAL`, `@sveltejs/adapter-auto`, `@types/eslint` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 680 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `svelte` connect `svelte` to `private-chat.svelte`, `svelte`, `[id]/+page.svelte`, `slovniFotbal/scene/MainScene.ts`, `i18n/index.ts`, `friend-request-modal.svelte`, `DirectMessage`, `PrsiCanvas.svelte`, `i18n/index.ts`, `pratele/+page.svelte`, `svelte`, `chat-section.svelte`, `rooms/+page.ts`, `localizeHref`, `localizePath`, `catalog.ts`, `header.svelte`, `user-menu-modal.svelte`, `(app)/+layout.svelte`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `t()` (e.g. with `headerLinks` and `user-menu-modal.svelte`) actually correct?**
  _`t()` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `com.tarnai:duelovky`, `CONTROL`, `GENERAL` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `private-chat.svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.08534850640113797 - nodes in this community are weakly interconnected._
- **Why does `socket.io` connect `ValidPassword` to `catalog.ts`, `GameInfo`, `list`, `slovniFotbal.ts`, `sockets/src/types/user.ts`, `devDependencies`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Should `svelte` be split into smaller, more focused modules?**
  _Cohesion score 0.0627177700348432 - nodes in this community are weakly interconnected._
- **Why does `socket.io-client` connect `svelte` to `private-chat.svelte`, `[id]/+page.svelte`, `slovniFotbal/scene/MainScene.ts`, `svelte`, `friend-request-modal.svelte`, `DirectMessage`, `localizeHref`, `PrsiCanvas.svelte`, `pratele/+page.svelte`, `svelte`, `(app)/+layout.svelte`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._