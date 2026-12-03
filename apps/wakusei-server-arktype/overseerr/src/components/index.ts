import { type, scope } from 'arktype'

export const UserSchema = type({
  id: 'number.integer',
  email: 'string',
  'username?': 'string',
  'plexToken?': 'string',
  'plexUsername?': 'string',
  'userType?': 'number.integer',
  'permissions?': 'number',
  'avatar?': 'string',
  createdAt: 'string',
  updatedAt: 'string',
  'requestCount?': 'number',
})

export type UserSchema = typeof UserSchema.infer

export const UserSettingsSchema = type({
  'locale?': 'string',
  'region?': 'string',
  'originalLanguage?': 'string',
})

export type UserSettingsSchema = typeof UserSettingsSchema.infer

export const MainSettingsSchema = type({
  'apiKey?': 'string',
  'appLanguage?': 'string',
  'applicationTitle?': 'string',
  'applicationUrl?': 'string',
  'trustProxy?': 'boolean',
  'csrfProtection?': 'boolean',
  'hideAvailable?': 'boolean',
  'partialRequestsEnabled?': 'boolean',
  'localLogin?': 'boolean',
  'newPlexLogin?': 'boolean',
  'defaultPermissions?': 'number',
})

export type MainSettingsSchema = typeof MainSettingsSchema.infer

export const PlexLibrarySchema = type({ id: 'string', name: 'string', enabled: 'boolean' })

export type PlexLibrarySchema = typeof PlexLibrarySchema.infer

export const PlexSettingsSchema = type({
  name: 'string',
  machineId: 'string',
  ip: 'string',
  port: 'number',
  'useSsl?': 'boolean | null',
  'libraries?': type(PlexLibrarySchema).array(),
  'webAppUrl?': 'string | null',
})

export type PlexSettingsSchema = typeof PlexSettingsSchema.infer

export const PlexConnectionSchema = type({
  protocol: 'string',
  address: 'string',
  port: 'number',
  uri: 'string',
  local: 'boolean',
  'status?': 'number',
  'message?': 'string',
})

export type PlexConnectionSchema = typeof PlexConnectionSchema.infer

export const PlexDeviceSchema = type({
  name: 'string',
  product: 'string',
  productVersion: 'string',
  platform: 'string',
  'platformVersion?': 'string',
  device: 'string',
  clientIdentifier: 'string',
  createdAt: 'string',
  lastSeenAt: 'string',
  provides: 'string[]',
  owned: 'boolean',
  'ownerID?': 'string',
  'home?': 'boolean',
  'sourceTitle?': 'string',
  'accessToken?': 'string',
  'publicAddress?': 'string',
  'httpsRequired?': 'boolean',
  'synced?': 'boolean',
  'relay?': 'boolean',
  'dnsRebindingProtection?': 'boolean',
  'natLoopbackSupported?': 'boolean',
  'publicAddressMatches?': 'boolean',
  'presence?': 'boolean',
  connection: type(PlexConnectionSchema).array(),
})

export type PlexDeviceSchema = typeof PlexDeviceSchema.infer

export const TautulliSettingsSchema = type({
  'hostname?': 'string | null',
  'port?': 'number | null',
  'useSsl?': 'boolean | null',
  'apiKey?': 'string | null',
  'externalUrl?': 'string | null',
})

export type TautulliSettingsSchema = typeof TautulliSettingsSchema.infer

export const RadarrSettingsSchema = type({
  'id?': 'number',
  name: 'string',
  hostname: 'string',
  port: 'number',
  apiKey: 'string',
  useSsl: 'boolean',
  'baseUrl?': 'string',
  activeProfileId: 'number',
  activeProfileName: 'string',
  activeDirectory: 'string',
  is4k: 'boolean',
  minimumAvailability: 'string',
  isDefault: 'boolean',
  'externalUrl?': 'string',
  'syncEnabled?': 'boolean',
  'preventSearch?': 'boolean',
})

export type RadarrSettingsSchema = typeof RadarrSettingsSchema.infer

export const SonarrSettingsSchema = type({
  'id?': 'number',
  name: 'string',
  hostname: 'string',
  port: 'number',
  apiKey: 'string',
  useSsl: 'boolean',
  'baseUrl?': 'string',
  activeProfileId: 'number',
  activeProfileName: 'string',
  activeDirectory: 'string',
  'activeLanguageProfileId?': 'number',
  'activeAnimeProfileId?': 'number | null',
  'activeAnimeLanguageProfileId?': 'number | null',
  'activeAnimeProfileName?': 'string | null',
  'activeAnimeDirectory?': 'string | null',
  is4k: 'boolean',
  enableSeasonFolders: 'boolean',
  isDefault: 'boolean',
  'externalUrl?': 'string',
  'syncEnabled?': 'boolean',
  'preventSearch?': 'boolean',
})

export type SonarrSettingsSchema = typeof SonarrSettingsSchema.infer

export const ServarrTagSchema = type({ 'id?': 'number', 'label?': 'string' })

export type ServarrTagSchema = typeof ServarrTagSchema.infer

export const PublicSettingsSchema = type({ 'initialized?': 'boolean' })

export type PublicSettingsSchema = typeof PublicSettingsSchema.infer

export const MediaInfoSchema = scope({
  UserSchema: UserSchema,
  MediaRequestSchema: {
    id: 'number',
    status: [
      'number',
      '@',
      'Status of the request. 1 = PENDING APPROVAL, 2 = APPROVED, 3 = DECLINED',
    ],
    'media?': 'MediaInfoSchema',
    'createdAt?': 'string',
    'updatedAt?': 'string',
    'requestedBy?': 'UserSchema',
    'modifiedBy?': 'UserSchema | string | null',
    'is4k?': 'boolean',
    'serverId?': 'number',
    'profileId?': 'number',
    'rootFolder?': 'string',
  },
  MediaInfoSchema: {
    'id?': 'number',
    'tmdbId?': 'number',
    'tvdbId?': 'number | null',
    'status?': [
      'number',
      '@',
      'Availability of the media. 1 = `UNKNOWN`, 2 = `PENDING`, 3 = `PROCESSING`, 4 = `PARTIALLY_AVAILABLE`, 5 = `AVAILABLE`, 6 = `DELETED`',
    ],
    'requests?': 'MediaRequestSchema[]',
    'createdAt?': 'string',
    'updatedAt?': 'string',
  },
}).export().MediaInfoSchema

export type MediaInfoSchema = typeof MediaInfoSchema.infer

export const MediaRequestSchema = scope({
  UserSchema: UserSchema,
  MediaRequestSchema: {
    id: 'number',
    status: [
      'number',
      '@',
      'Status of the request. 1 = PENDING APPROVAL, 2 = APPROVED, 3 = DECLINED',
    ],
    'media?': 'MediaInfoSchema',
    'createdAt?': 'string',
    'updatedAt?': 'string',
    'requestedBy?': 'UserSchema',
    'modifiedBy?': 'UserSchema | string | null',
    'is4k?': 'boolean',
    'serverId?': 'number',
    'profileId?': 'number',
    'rootFolder?': 'string',
  },
  MediaInfoSchema: {
    'id?': 'number',
    'tmdbId?': 'number',
    'tvdbId?': 'number | null',
    'status?': [
      'number',
      '@',
      'Availability of the media. 1 = `UNKNOWN`, 2 = `PENDING`, 3 = `PROCESSING`, 4 = `PARTIALLY_AVAILABLE`, 5 = `AVAILABLE`, 6 = `DELETED`',
    ],
    'requests?': 'MediaRequestSchema[]',
    'createdAt?': 'string',
    'updatedAt?': 'string',
  },
}).export().MediaRequestSchema

export type MediaRequestSchema = typeof MediaRequestSchema.infer

export const MovieResultSchema = type({
  id: 'number',
  mediaType: 'string',
  'popularity?': 'number',
  'posterPath?': 'string',
  'backdropPath?': 'string',
  'voteCount?': 'number',
  'voteAverage?': 'number',
  'genreIds?': 'number[]',
  'overview?': 'string',
  'originalLanguage?': 'string',
  title: 'string',
  'originalTitle?': 'string',
  'releaseDate?': 'string',
  'adult?': 'boolean',
  'video?': 'boolean',
  'mediaInfo?': MediaInfoSchema,
})

export type MovieResultSchema = typeof MovieResultSchema.infer

export const TvResultSchema = type({
  'id?': 'number',
  'mediaType?': 'string',
  'popularity?': 'number',
  'posterPath?': 'string',
  'backdropPath?': 'string',
  'voteCount?': 'number',
  'voteAverage?': 'number',
  'genreIds?': 'number[]',
  'overview?': 'string',
  'originalLanguage?': 'string',
  'name?': 'string',
  'originalName?': 'string',
  'originCountry?': 'string[]',
  'firstAirDate?': 'string',
  'mediaInfo?': MediaInfoSchema,
})

export type TvResultSchema = typeof TvResultSchema.infer

export const PersonResultSchema = type({
  'id?': 'number',
  'profilePath?': 'string',
  'adult?': 'boolean',
  'mediaType?': 'string',
  'knownFor?': type(type(MovieResultSchema).or(TvResultSchema)).array(),
})

export type PersonResultSchema = typeof PersonResultSchema.infer

export const GenreSchema = type({ 'id?': 'number', 'name?': 'string' })

export type GenreSchema = typeof GenreSchema.infer

export const CompanySchema = type({
  'id?': 'number',
  'logo_path?': 'string | null',
  'name?': 'string',
})

export type CompanySchema = typeof CompanySchema.infer

export const ProductionCompanySchema = type({
  'id?': 'number',
  'logoPath?': 'string | null',
  'originCountry?': 'string',
  'name?': 'string',
})

export type ProductionCompanySchema = typeof ProductionCompanySchema.infer

export const NetworkSchema = type({
  'id?': 'number',
  'logoPath?': 'string | null',
  'originCountry?': 'string',
  'name?': 'string',
})

export type NetworkSchema = typeof NetworkSchema.infer

export const RelatedVideoSchema = type({
  'url?': 'string',
  'key?': 'string',
  'name?': 'string',
  'size?': 'number',
  'type?':
    "'Clip' | 'Teaser' | 'Trailer' | 'Featurette' | 'Opening Credits' | 'Behind the Scenes' | 'Bloopers'",
  'site?': "'YouTube'",
})

export type RelatedVideoSchema = typeof RelatedVideoSchema.infer

export const SpokenLanguageSchema = type({
  'englishName?': 'string | null',
  'iso_639_1?': 'string',
  'name?': 'string',
})

export type SpokenLanguageSchema = typeof SpokenLanguageSchema.infer

export const CastSchema = type({
  'id?': 'number',
  'castId?': 'number',
  'character?': 'string',
  'creditId?': 'string',
  'gender?': 'number',
  'name?': 'string',
  'order?': 'number',
  'profilePath?': 'string | null',
})

export type CastSchema = typeof CastSchema.infer

export const CrewSchema = type({
  'id?': 'number',
  'creditId?': 'string',
  'gender?': 'number',
  'name?': 'string',
  'job?': 'string',
  'department?': 'string',
  'profilePath?': 'string | null',
})

export type CrewSchema = typeof CrewSchema.infer

export const ExternalIdsSchema = type({
  'facebookId?': 'string | null',
  'freebaseId?': 'string | null',
  'freebaseMid?': 'string | null',
  'imdbId?': 'string | null',
  'instagramId?': 'string | null',
  'tvdbId?': 'number | null',
  'tvrageId?': 'number | null',
  'twitterId?': 'string | null',
})

export type ExternalIdsSchema = typeof ExternalIdsSchema.infer

export const WatchProviderDetailsSchema = type({
  'displayPriority?': 'number',
  'logoPath?': 'string',
  'id?': 'number',
  'name?': 'string',
})

export type WatchProviderDetailsSchema = typeof WatchProviderDetailsSchema.infer

export const WatchProvidersSchema = type(
  type({
    'iso_3166_1?': 'string',
    'link?': 'string',
    'buy?': type(WatchProviderDetailsSchema).array(),
    'flatrate?': 'unknown',
  }),
).array()

export type WatchProvidersSchema = typeof WatchProvidersSchema.infer

export const MovieDetailsSchema = type({
  'id?': 'number',
  'imdbId?': 'string',
  'adult?': 'boolean',
  'backdropPath?': 'string',
  'posterPath?': 'string',
  'budget?': 'number',
  'genres?': type(GenreSchema).array(),
  'homepage?': 'string',
  'relatedVideos?': type(RelatedVideoSchema).array(),
  'originalLanguage?': 'string',
  'originalTitle?': 'string',
  'overview?': 'string',
  'popularity?': 'number',
  'productionCompanies?': type(ProductionCompanySchema).array(),
  'productionCountries?': type(type({ 'iso_3166_1?': 'string', 'name?': 'string' })).array(),
  'releaseDate?': 'string',
  'releases?': type({
    'results?': type(
      type({
        'iso_3166_1?': 'string',
        'rating?': 'string | null',
        'release_dates?': type(
          type({
            'certification?': 'string',
            'iso_639_1?': 'string | null',
            'note?': 'string | null',
            'release_date?': 'string',
            'type?': 'number',
          }),
        ).array(),
      }),
    ).array(),
  }),
  'revenue?': 'number | null',
  'runtime?': 'number',
  'spokenLanguages?': type(SpokenLanguageSchema).array(),
  'status?': 'string',
  'tagline?': 'string',
  'title?': 'string',
  'video?': 'boolean',
  'voteAverage?': 'number',
  'voteCount?': 'number',
  'credits?': type({ 'cast?': type(CastSchema).array(), 'crew?': type(CrewSchema).array() }),
  'collection?': type({
    'id?': 'number',
    'name?': 'string',
    'posterPath?': 'string',
    'backdropPath?': 'string',
  }),
  'externalIds?': ExternalIdsSchema,
  'mediaInfo?': MediaInfoSchema,
  'watchProviders?': type(WatchProvidersSchema).array(),
})

export type MovieDetailsSchema = typeof MovieDetailsSchema.infer

export const EpisodeSchema = type({
  'id?': 'number',
  'name?': 'string',
  'airDate?': 'string | null',
  'episodeNumber?': 'number',
  'overview?': 'string',
  'productionCode?': 'string',
  'seasonNumber?': 'number',
  'showId?': 'number',
  'stillPath?': 'string | null',
  'voteAverage?': 'number',
  'voteCount?': 'number',
})

export type EpisodeSchema = typeof EpisodeSchema.infer

export const SeasonSchema = type({
  'id?': 'number',
  'airDate?': 'string | null',
  'episodeCount?': 'number',
  'name?': 'string',
  'overview?': 'string',
  'posterPath?': 'string',
  'seasonNumber?': 'number',
  'episodes?': type(EpisodeSchema).array(),
})

export type SeasonSchema = typeof SeasonSchema.infer

export const KeywordSchema = type({ 'id?': 'number', 'name?': 'string' })

export type KeywordSchema = typeof KeywordSchema.infer

export const TvDetailsSchema = type({
  'id?': 'number',
  'backdropPath?': 'string',
  'posterPath?': 'string',
  'contentRatings?': type({
    'results?': type(type({ 'iso_3166_1?': 'string', 'rating?': 'string' })).array(),
  }),
  'createdBy?': type(
    type({
      'id?': 'number',
      'name?': 'string',
      'gender?': 'number',
      'profilePath?': 'string | null',
    }),
  ).array(),
  'episodeRunTime?': 'number[]',
  'firstAirDate?': 'string',
  'genres?': type(GenreSchema).array(),
  'homepage?': 'string',
  'inProduction?': 'boolean',
  'languages?': 'string[]',
  'lastAirDate?': 'string',
  'lastEpisodeToAir?': EpisodeSchema,
  'name?': 'string',
  'nextEpisodeToAir?': EpisodeSchema,
  'networks?': type(ProductionCompanySchema).array(),
  'numberOfEpisodes?': 'number',
  'numberOfSeason?': 'number',
  'originCountry?': 'string[]',
  'originalLanguage?': 'string',
  'originalName?': 'string',
  'overview?': 'string',
  'popularity?': 'number',
  'productionCompanies?': type(ProductionCompanySchema).array(),
  'productionCountries?': type(type({ 'iso_3166_1?': 'string', 'name?': 'string' })).array(),
  'spokenLanguages?': type(SpokenLanguageSchema).array(),
  'seasons?': type(SeasonSchema).array(),
  'status?': 'string',
  'tagline?': 'string',
  'type?': 'string',
  'voteAverage?': 'number',
  'voteCount?': 'number',
  'credits?': type({ 'cast?': type(CastSchema).array(), 'crew?': type(CrewSchema).array() }),
  'externalIds?': ExternalIdsSchema,
  'keywords?': type(KeywordSchema).array(),
  'mediaInfo?': MediaInfoSchema,
  'watchProviders?': type(WatchProvidersSchema).array(),
})

export type TvDetailsSchema = typeof TvDetailsSchema.infer

export const ServiceProfileSchema = type({ 'id?': 'number', 'name?': 'string' })

export type ServiceProfileSchema = typeof ServiceProfileSchema.infer

export const PageInfoSchema = type({ 'page?': 'number', 'pages?': 'number', 'results?': 'number' })

export type PageInfoSchema = typeof PageInfoSchema.infer

export const DiscordSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({
    'botUsername?': 'string',
    'botAvatarUrl?': 'string',
    'webhookUrl?': 'string',
    'enableMentions?': 'boolean',
  }),
})

export type DiscordSettingsSchema = typeof DiscordSettingsSchema.infer

export const SlackSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({ 'webhookUrl?': 'string' }),
})

export type SlackSettingsSchema = typeof SlackSettingsSchema.infer

export const WebPushSettingsSchema = type({ 'enabled?': 'boolean', 'types?': 'number' })

export type WebPushSettingsSchema = typeof WebPushSettingsSchema.infer

export const WebhookSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({ 'webhookUrl?': 'string', 'authHeader?': 'string', 'jsonPayload?': 'string' }),
})

export type WebhookSettingsSchema = typeof WebhookSettingsSchema.infer

export const TelegramSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({
    'botUsername?': 'string',
    'botAPI?': 'string',
    'chatId?': 'string',
    'sendSilently?': 'boolean',
  }),
})

export type TelegramSettingsSchema = typeof TelegramSettingsSchema.infer

export const PushbulletSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({ 'accessToken?': 'string', 'channelTag?': 'string | null' }),
})

export type PushbulletSettingsSchema = typeof PushbulletSettingsSchema.infer

export const PushoverSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({ 'accessToken?': 'string', 'userToken?': 'string', 'sound?': 'string' }),
})

export type PushoverSettingsSchema = typeof PushoverSettingsSchema.infer

export const GotifySettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({ 'url?': 'string', 'token?': 'string' }),
})

export type GotifySettingsSchema = typeof GotifySettingsSchema.infer

export const LunaSeaSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({ 'webhookUrl?': 'string', 'profileName?': 'string' }),
})

export type LunaSeaSettingsSchema = typeof LunaSeaSettingsSchema.infer

export const NotificationEmailSettingsSchema = type({
  'enabled?': 'boolean',
  'types?': 'number',
  'options?': type({
    'emailFrom?': 'string',
    'senderName?': 'string',
    'smtpHost?': 'string',
    'smtpPort?': 'number',
    'secure?': 'boolean',
    'ignoreTls?': 'boolean',
    'requireTls?': 'boolean',
    'authUser?': 'string | null',
    'authPass?': 'string | null',
    'allowSelfSigned?': 'boolean',
  }),
})

export type NotificationEmailSettingsSchema = typeof NotificationEmailSettingsSchema.infer

export const JobSchema = type({
  'id?': 'string',
  'type?': "'process' | 'command'",
  'interval?': "'short' | 'long' | 'fixed'",
  'name?': 'string',
  'nextExecutionTime?': 'string',
  'running?': 'boolean',
})

export type JobSchema = typeof JobSchema.infer

export const PersonDetailsSchema = type({
  'id?': 'number',
  'name?': 'string',
  'deathday?': 'string',
  'knownForDepartment?': 'string',
  'alsoKnownAs?': 'string[]',
  'gender?': 'string',
  'biography?': 'string',
  'popularity?': 'string',
  'placeOfBirth?': 'string',
  'profilePath?': 'string',
  'adult?': 'boolean',
  'imdbId?': 'string',
  'homepage?': 'string',
})

export type PersonDetailsSchema = typeof PersonDetailsSchema.infer

export const CreditCastSchema = type({
  'id?': 'number',
  'originalLanguage?': 'string',
  'episodeCount?': 'number',
  'overview?': 'string',
  'originCountry?': 'string[]',
  'originalName?': 'string',
  'voteCount?': 'number',
  'name?': 'string',
  'mediaType?': 'string',
  'popularity?': 'number',
  'creditId?': 'string',
  'backdropPath?': 'string',
  'firstAirDate?': 'string',
  'voteAverage?': 'number',
  'genreIds?': 'number[]',
  'posterPath?': 'string',
  'originalTitle?': 'string',
  'video?': 'boolean',
  'title?': 'string',
  'adult?': 'boolean',
  'releaseDate?': 'string',
  'character?': 'string',
  'mediaInfo?': MediaInfoSchema,
})

export type CreditCastSchema = typeof CreditCastSchema.infer

export const CreditCrewSchema = type({
  'id?': 'number',
  'originalLanguage?': 'string',
  'episodeCount?': 'number',
  'overview?': 'string',
  'originCountry?': 'string[]',
  'originalName?': 'string',
  'voteCount?': 'number',
  'name?': 'string',
  'mediaType?': 'string',
  'popularity?': 'number',
  'creditId?': 'string',
  'backdropPath?': 'string',
  'firstAirDate?': 'string',
  'voteAverage?': 'number',
  'genreIds?': 'number[]',
  'posterPath?': 'string',
  'originalTitle?': 'string',
  'video?': 'boolean',
  'title?': 'string',
  'adult?': 'boolean',
  'releaseDate?': 'string',
  'department?': 'string',
  'job?': 'string',
  'mediaInfo?': MediaInfoSchema,
})

export type CreditCrewSchema = typeof CreditCrewSchema.infer

export const CollectionSchema = type({
  'id?': 'number',
  'name?': 'string',
  'overview?': 'string',
  'posterPath?': 'string',
  'backdropPath?': 'string',
  'parts?': type(MovieResultSchema).array(),
})

export type CollectionSchema = typeof CollectionSchema.infer

export const SonarrSeriesSchema = type({
  'title?': 'string',
  'sortTitle?': 'string',
  'seasonCount?': 'number',
  'status?': 'string',
  'overview?': 'string',
  'network?': 'string',
  'airTime?': 'string',
  'images?': type(type({ 'coverType?': 'string', 'url?': 'string' })).array(),
  'remotePoster?': 'string',
  'seasons?': type(type({ 'seasonNumber?': 'number', 'monitored?': 'boolean' })).array(),
  'year?': 'number',
  'path?': 'string',
  'profileId?': 'number',
  'languageProfileId?': 'number',
  'seasonFolder?': 'boolean',
  'monitored?': 'boolean',
  'useSceneNumbering?': 'boolean',
  'runtime?': 'number',
  'tvdbId?': 'number',
  'tvRageId?': 'number',
  'tvMazeId?': 'number',
  'firstAired?': 'string',
  'lastInfoSync?': 'string | null',
  'seriesType?': 'string',
  'cleanTitle?': 'string',
  'imdbId?': 'string',
  'titleSlug?': 'string',
  'certification?': 'string',
  'genres?': 'string[]',
  'tags?': 'string[]',
  'added?': 'string',
  'ratings?': type(type({ 'votes?': 'number', 'value?': 'number' })).array(),
  'qualityProfileId?': 'number',
  'id?': 'number | null',
  'rootFolderPath?': 'string | null',
  'addOptions?': type(
    type({
      'ignoreEpisodesWithFiles?': 'boolean | null',
      'ignoreEpisodesWithoutFiles?': 'boolean | null',
      'searchForMissingEpisodes?': 'boolean | null',
    }),
  ).array(),
})

export type SonarrSeriesSchema = typeof SonarrSeriesSchema.infer

export const NotificationAgentTypesSchema = type({
  'discord?': 'number',
  'email?': 'number',
  'pushbullet?': 'number',
  'pushover?': 'number',
  'slack?': 'number',
  'telegram?': 'number',
  'webhook?': 'number',
  'webpush?': 'number',
})

export type NotificationAgentTypesSchema = typeof NotificationAgentTypesSchema.infer

export const UserSettingsNotificationsSchema = type({
  'notificationTypes?': NotificationAgentTypesSchema,
  'emailEnabled?': 'boolean',
  'pgpKey?': 'string | null',
  'discordEnabled?': 'boolean',
  'discordEnabledTypes?': 'number | null',
  'discordId?': 'string | null',
  'pushbulletAccessToken?': 'string | null',
  'pushoverApplicationToken?': 'string | null',
  'pushoverUserKey?': 'string | null',
  'pushoverSound?': 'string | null',
  'telegramEnabled?': 'boolean',
  'telegramBotUsername?': 'string | null',
  'telegramChatId?': 'string | null',
  'telegramSendSilently?': 'boolean | null',
})

export type UserSettingsNotificationsSchema = typeof UserSettingsNotificationsSchema.infer

export const IssueCommentSchema = type({
  'id?': 'number',
  'user?': UserSchema,
  'message?': 'string',
})

export type IssueCommentSchema = typeof IssueCommentSchema.infer

export const IssueSchema = type({
  'id?': 'number',
  'issueType?': 'number',
  'media?': MediaInfoSchema,
  'createdBy?': UserSchema,
  'modifiedBy?': UserSchema,
  'comments?': type(IssueCommentSchema).array(),
})

export type IssueSchema = typeof IssueSchema.infer

export const DiscoverSliderSchema = type({
  'id?': 'number',
  type: 'number',
  title: 'string | null',
  'isBuiltIn?': 'boolean',
  enabled: 'boolean',
  data: 'string | null',
})

export type DiscoverSliderSchema = typeof DiscoverSliderSchema.infer

export const WatchProviderRegionSchema = type({
  'iso_3166_1?': 'string',
  'english_name?': 'string',
  'native_name?': 'string',
})

export type WatchProviderRegionSchema = typeof WatchProviderRegionSchema.infer
