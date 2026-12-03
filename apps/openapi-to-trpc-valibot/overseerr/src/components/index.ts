import * as v from 'valibot'

export const UserSchema = v.object({
  id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1], readOnly: true })),
  email: v.pipe(v.string(), v.metadata({ examples: ['hey@itsme.com'], readOnly: true })),
  username: v.optional(v.string()),
  plexToken: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  plexUsername: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  userType: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1], readOnly: true })),
  ),
  permissions: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
  avatar: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  createdAt: v.pipe(
    v.string(),
    v.metadata({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
  ),
  updatedAt: v.pipe(
    v.string(),
    v.metadata({ examples: ['2020-09-02T05:02:23.000Z'], readOnly: true }),
  ),
  requestCount: v.optional(v.pipe(v.number(), v.metadata({ examples: [5], readOnly: true }))),
})

export type UserSchema = v.InferOutput<typeof UserSchema>

export const UserSettingsSchema = v.partial(
  v.object({ locale: v.string(), region: v.string(), originalLanguage: v.string() }),
)

export type UserSettingsSchema = v.InferOutput<typeof UserSettingsSchema>

export const MainSettingsSchema = v.partial(
  v.object({
    apiKey: v.pipe(v.string(), v.metadata({ readOnly: true })),
    appLanguage: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
    applicationTitle: v.pipe(v.string(), v.metadata({ examples: ['Overseerr'] })),
    applicationUrl: v.pipe(v.string(), v.metadata({ examples: ['https://os.example.com'] })),
    trustProxy: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    csrfProtection: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    hideAvailable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    partialRequestsEnabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    localLogin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    newPlexLogin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    defaultPermissions: v.pipe(v.number(), v.metadata({ examples: [32] })),
  }),
)

export type MainSettingsSchema = v.InferOutput<typeof MainSettingsSchema>

export const PlexLibrarySchema = v.object({
  id: v.string(),
  name: v.pipe(v.string(), v.metadata({ examples: ['Movies'] })),
  enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
})

export type PlexLibrarySchema = v.InferOutput<typeof PlexLibrarySchema>

export const PlexSettingsSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['Main Server'], readOnly: true })),
  machineId: v.pipe(v.string(), v.metadata({ examples: ['1234123412341234'], readOnly: true })),
  ip: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
  port: v.pipe(v.number(), v.metadata({ examples: [32400] })),
  useSsl: v.optional(v.nullable(v.boolean())),
  libraries: v.optional(v.pipe(v.array(PlexLibrarySchema), v.metadata({ readOnly: true }))),
  webAppUrl: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['https://app.plex.tv/desktop'] })),
  ),
})

export type PlexSettingsSchema = v.InferOutput<typeof PlexSettingsSchema>

export const PlexConnectionSchema = v.object({
  protocol: v.pipe(v.string(), v.metadata({ examples: ['https'] })),
  address: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
  port: v.pipe(v.number(), v.metadata({ examples: [32400] })),
  uri: v.pipe(
    v.string(),
    v.metadata({
      examples: ['https://127-0-0-1.2ab6ce1a093d465e910def96cf4e4799.plex.direct:32400'],
    }),
  ),
  local: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  status: v.optional(v.pipe(v.number(), v.metadata({ examples: [200] }))),
  message: v.optional(v.pipe(v.string(), v.metadata({ examples: ['OK'] }))),
})

export type PlexConnectionSchema = v.InferOutput<typeof PlexConnectionSchema>

export const PlexDeviceSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['My Plex Server'] })),
  product: v.pipe(v.string(), v.metadata({ examples: ['Plex Media Server'] })),
  productVersion: v.pipe(v.string(), v.metadata({ examples: ['1.21'] })),
  platform: v.pipe(v.string(), v.metadata({ examples: ['Linux'] })),
  platformVersion: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['default/linux/amd64/17.1/systemd'] })),
  ),
  device: v.pipe(v.string(), v.metadata({ examples: ['PC'] })),
  clientIdentifier: v.pipe(
    v.string(),
    v.metadata({ examples: ['85a943ce-a0cc-4d2a-a4ec-f74f06e40feb'] }),
  ),
  createdAt: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01T00:00:00.000Z'] })),
  lastSeenAt: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01T00:00:00.000Z'] })),
  provides: v.array(v.pipe(v.string(), v.metadata({ examples: ['server'] }))),
  owned: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  ownerID: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  home: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  sourceTitle: v.optional(v.pipe(v.string(), v.metadata({ examples: ['xyzabc'] }))),
  accessToken: v.optional(v.pipe(v.string(), v.metadata({ examples: ['supersecretaccesstoken'] }))),
  publicAddress: v.optional(v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] }))),
  httpsRequired: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  synced: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  relay: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  dnsRebindingProtection: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  natLoopbackSupported: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  publicAddressMatches: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  presence: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
  connection: v.array(PlexConnectionSchema),
})

export type PlexDeviceSchema = v.InferOutput<typeof PlexDeviceSchema>

export const TautulliSettingsSchema = v.partial(
  v.object({
    hostname: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['tautulli.example.com'] })),
    port: v.pipe(v.nullable(v.number()), v.metadata({ examples: [8181] })),
    useSsl: v.nullable(v.boolean()),
    apiKey: v.nullable(v.string()),
    externalUrl: v.nullable(v.string()),
  }),
)

export type TautulliSettingsSchema = v.InferOutput<typeof TautulliSettingsSchema>

export const RadarrSettingsSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.metadata({ examples: [0], readOnly: true }))),
  name: v.pipe(v.string(), v.metadata({ examples: ['Radarr Main'] })),
  hostname: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
  port: v.pipe(v.number(), v.metadata({ examples: [7878] })),
  apiKey: v.pipe(v.string(), v.metadata({ examples: ['exampleapikey'] })),
  useSsl: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  baseUrl: v.optional(v.string()),
  activeProfileId: v.pipe(v.number(), v.metadata({ examples: [1] })),
  activeProfileName: v.pipe(v.string(), v.metadata({ examples: ['720p/1080p'] })),
  activeDirectory: v.pipe(v.string(), v.metadata({ examples: ['/movies'] })),
  is4k: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  minimumAvailability: v.pipe(v.string(), v.metadata({ examples: ['In Cinema'] })),
  isDefault: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  externalUrl: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['http://radarr.example.com'] })),
  ),
  syncEnabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  preventSearch: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
})

export type RadarrSettingsSchema = v.InferOutput<typeof RadarrSettingsSchema>

export const SonarrSettingsSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.metadata({ examples: [0], readOnly: true }))),
  name: v.pipe(v.string(), v.metadata({ examples: ['Sonarr Main'] })),
  hostname: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
  port: v.pipe(v.number(), v.metadata({ examples: [8989] })),
  apiKey: v.pipe(v.string(), v.metadata({ examples: ['exampleapikey'] })),
  useSsl: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  baseUrl: v.optional(v.string()),
  activeProfileId: v.pipe(v.number(), v.metadata({ examples: [1] })),
  activeProfileName: v.pipe(v.string(), v.metadata({ examples: ['720p/1080p'] })),
  activeDirectory: v.pipe(v.string(), v.metadata({ examples: ['/tv/'] })),
  activeLanguageProfileId: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
  activeAnimeProfileId: v.optional(v.nullable(v.number())),
  activeAnimeLanguageProfileId: v.optional(v.nullable(v.number())),
  activeAnimeProfileName: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['720p/1080p'] })),
  ),
  activeAnimeDirectory: v.optional(v.nullable(v.string())),
  is4k: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  enableSeasonFolders: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  isDefault: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  externalUrl: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['http://radarr.example.com'] })),
  ),
  syncEnabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  preventSearch: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
})

export type SonarrSettingsSchema = v.InferOutput<typeof SonarrSettingsSchema>

export const ServarrTagSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    label: v.pipe(v.string(), v.metadata({ examples: ['A Label'] })),
  }),
)

export type ServarrTagSchema = v.InferOutput<typeof ServarrTagSchema>

export const PublicSettingsSchema = v.partial(
  v.object({ initialized: v.pipe(v.boolean(), v.metadata({ examples: [false] })) }),
)

export type PublicSettingsSchema = v.InferOutput<typeof PublicSettingsSchema>

type MediaInfoType = {
  id?: number | undefined
  tmdbId?: number | undefined
  tvdbId?: (number | null) | undefined
  status?: number | undefined
  requests?: v.InferOutput<typeof MediaRequestSchema>[] | undefined
  createdAt?: string | undefined
  updatedAt?: string | undefined
}

export const MediaInfoSchema: v.GenericSchema<MediaInfoType> = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ readOnly: true })),
    tmdbId: v.pipe(v.number(), v.metadata({ readOnly: true })),
    tvdbId: v.pipe(v.nullable(v.number()), v.metadata({ readOnly: true })),
    status: v.pipe(
      v.number(),
      v.description(
        'Availability of the media. 1 = `UNKNOWN`, 2 = `PENDING`, 3 = `PROCESSING`, 4 = `PARTIALLY_AVAILABLE`, 5 = `AVAILABLE`, 6 = `DELETED`',
      ),
      v.metadata({ examples: [0] }),
    ),
    requests: v.pipe(v.array(v.lazy(() => MediaRequestSchema)), v.metadata({ readOnly: true })),
    createdAt: v.pipe(
      v.string(),
      v.metadata({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.metadata({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true }),
    ),
  }),
)

export type MediaInfoSchema = v.InferOutput<typeof MediaInfoSchema>

type MediaRequestType = {
  id: number
  status: number
  media?: v.InferOutput<typeof MediaInfoSchema> | undefined
  createdAt?: string | undefined
  updatedAt?: string | undefined
  requestedBy?: v.InferOutput<typeof UserSchema> | undefined
  modifiedBy?: (v.InferOutput<typeof UserSchema> | (string | null)) | undefined
  is4k?: boolean | undefined
  serverId?: number | undefined
  profileId?: number | undefined
  rootFolder?: string | undefined
}

export const MediaRequestSchema: v.GenericSchema<MediaRequestType> = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [123], readOnly: true })),
  status: v.pipe(
    v.number(),
    v.description('Status of the request. 1 = PENDING APPROVAL, 2 = APPROVED, 3 = DECLINED'),
    v.metadata({ examples: [0], readOnly: true }),
  ),
  media: v.optional(v.lazy(() => MediaInfoSchema)),
  createdAt: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true })),
  ),
  updatedAt: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['2020-09-12T10:00:27.000Z'], readOnly: true })),
  ),
  requestedBy: v.optional(UserSchema),
  modifiedBy: v.optional(v.union([UserSchema, v.nullable(v.string())])),
  is4k: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  serverId: v.optional(v.number()),
  profileId: v.optional(v.number()),
  rootFolder: v.optional(v.string()),
})

export type MediaRequestSchema = v.InferOutput<typeof MediaRequestSchema>

export const MovieResultSchema = v.object({
  id: v.pipe(v.number(), v.metadata({ examples: [1234] })),
  mediaType: v.string(),
  popularity: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
  posterPath: v.optional(v.string()),
  backdropPath: v.optional(v.string()),
  voteCount: v.optional(v.number()),
  voteAverage: v.optional(v.number()),
  genreIds: v.optional(v.array(v.number())),
  overview: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Overview of the movie'] }))),
  originalLanguage: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en'] }))),
  title: v.pipe(v.string(), v.metadata({ examples: ['Movie Title'] })),
  originalTitle: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Original Movie Title'] }))),
  releaseDate: v.optional(v.string()),
  adult: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  video: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  mediaInfo: v.optional(MediaInfoSchema),
})

export type MovieResultSchema = v.InferOutput<typeof MovieResultSchema>

export const TvResultSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1234] })),
    mediaType: v.string(),
    popularity: v.pipe(v.number(), v.metadata({ examples: [10] })),
    posterPath: v.string(),
    backdropPath: v.string(),
    voteCount: v.number(),
    voteAverage: v.number(),
    genreIds: v.array(v.number()),
    overview: v.pipe(v.string(), v.metadata({ examples: ['Overview of the movie'] })),
    originalLanguage: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['TV Show Name'] })),
    originalName: v.pipe(v.string(), v.metadata({ examples: ['Original TV Show Name'] })),
    originCountry: v.array(v.string()),
    firstAirDate: v.string(),
    mediaInfo: MediaInfoSchema,
  }),
)

export type TvResultSchema = v.InferOutput<typeof TvResultSchema>

export const PersonResultSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.metadata({ examples: [12345] }))),
  profilePath: v.optional(v.string()),
  adult: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  mediaType: v.optional(v.string(), 'person'),
  knownFor: v.optional(v.array(v.union([MovieResultSchema, TvResultSchema]))),
})

export type PersonResultSchema = v.InferOutput<typeof PersonResultSchema>

export const GenreSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Adventure'] })),
  }),
)

export type GenreSchema = v.InferOutput<typeof GenreSchema>

export const CompanySchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    logo_path: v.nullable(v.string()),
    name: v.string(),
  }),
)

export type CompanySchema = v.InferOutput<typeof CompanySchema>

export const ProductionCompanySchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    logoPath: v.nullable(v.string()),
    originCountry: v.string(),
    name: v.string(),
  }),
)

export type ProductionCompanySchema = v.InferOutput<typeof ProductionCompanySchema>

export const NetworkSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    logoPath: v.nullable(v.string()),
    originCountry: v.string(),
    name: v.string(),
  }),
)

export type NetworkSchema = v.InferOutput<typeof NetworkSchema>

export const RelatedVideoSchema = v.partial(
  v.object({
    url: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://www.youtube.com/watch?v=9qhL2_UxXM0/'] }),
    ),
    key: v.pipe(v.string(), v.metadata({ examples: ['9qhL2_UxXM0'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Trailer for some movie (1978)'] })),
    size: v.pipe(v.number(), v.metadata({ examples: [1080] })),
    type: v.pipe(
      v.picklist([
        'Clip',
        'Teaser',
        'Trailer',
        'Featurette',
        'Opening Credits',
        'Behind the Scenes',
        'Bloopers',
      ]),
      v.metadata({ examples: ['Trailer'] }),
    ),
    site: v.literal('YouTube'),
  }),
)

export type RelatedVideoSchema = v.InferOutput<typeof RelatedVideoSchema>

export const SpokenLanguageSchema = v.partial(
  v.object({
    englishName: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['English'] })),
    iso_639_1: v.pipe(v.string(), v.metadata({ examples: ['en'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['English'] })),
  }),
)

export type SpokenLanguageSchema = v.InferOutput<typeof SpokenLanguageSchema>

export const CastSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [123] })),
    castId: v.pipe(v.number(), v.metadata({ examples: [1] })),
    character: v.pipe(v.string(), v.metadata({ examples: ['Some Character Name'] })),
    creditId: v.string(),
    gender: v.number(),
    name: v.pipe(v.string(), v.metadata({ examples: ['Some Persons Name'] })),
    order: v.number(),
    profilePath: v.nullable(v.string()),
  }),
)

export type CastSchema = v.InferOutput<typeof CastSchema>

export const CrewSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [123] })),
    creditId: v.string(),
    gender: v.number(),
    name: v.pipe(v.string(), v.metadata({ examples: ['Some Persons Name'] })),
    job: v.string(),
    department: v.string(),
    profilePath: v.nullable(v.string()),
  }),
)

export type CrewSchema = v.InferOutput<typeof CrewSchema>

export const ExternalIdsSchema = v.partial(
  v.object({
    facebookId: v.nullable(v.string()),
    freebaseId: v.nullable(v.string()),
    freebaseMid: v.nullable(v.string()),
    imdbId: v.nullable(v.string()),
    instagramId: v.nullable(v.string()),
    tvdbId: v.nullable(v.number()),
    tvrageId: v.nullable(v.number()),
    twitterId: v.nullable(v.string()),
  }),
)

export type ExternalIdsSchema = v.InferOutput<typeof ExternalIdsSchema>

export const WatchProviderDetailsSchema = v.partial(
  v.object({ displayPriority: v.number(), logoPath: v.string(), id: v.number(), name: v.string() }),
)

export type WatchProviderDetailsSchema = v.InferOutput<typeof WatchProviderDetailsSchema>

export const WatchProvidersSchema = v.array(
  v.partial(
    v.object({
      iso_3166_1: v.string(),
      link: v.string(),
      buy: v.array(WatchProviderDetailsSchema),
      flatrate: v.any(),
    }),
  ),
)

export type WatchProvidersSchema = v.InferOutput<typeof WatchProvidersSchema>

export const MovieDetailsSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [123], readOnly: true })),
    imdbId: v.pipe(v.string(), v.metadata({ examples: ['tt123'] })),
    adult: v.boolean(),
    backdropPath: v.string(),
    posterPath: v.string(),
    budget: v.pipe(v.number(), v.metadata({ examples: [1000000] })),
    genres: v.array(GenreSchema),
    homepage: v.string(),
    relatedVideos: v.array(RelatedVideoSchema),
    originalLanguage: v.string(),
    originalTitle: v.string(),
    overview: v.string(),
    popularity: v.number(),
    productionCompanies: v.array(ProductionCompanySchema),
    productionCountries: v.array(v.partial(v.object({ iso_3166_1: v.string(), name: v.string() }))),
    releaseDate: v.string(),
    releases: v.partial(
      v.object({
        results: v.array(
          v.partial(
            v.object({
              iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
              rating: v.nullable(v.string()),
              release_dates: v.array(
                v.partial(
                  v.object({
                    certification: v.pipe(v.string(), v.metadata({ examples: ['PG-13'] })),
                    iso_639_1: v.nullable(v.string()),
                    note: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Blu ray'] })),
                    release_date: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2017-07-12T00:00:00.000Z'] }),
                    ),
                    type: v.pipe(v.number(), v.metadata({ examples: [1] })),
                  }),
                ),
              ),
            }),
          ),
        ),
      }),
    ),
    revenue: v.nullable(v.number()),
    runtime: v.number(),
    spokenLanguages: v.array(SpokenLanguageSchema),
    status: v.string(),
    tagline: v.string(),
    title: v.string(),
    video: v.boolean(),
    voteAverage: v.number(),
    voteCount: v.number(),
    credits: v.partial(v.object({ cast: v.array(CastSchema), crew: v.array(CrewSchema) })),
    collection: v.partial(
      v.object({
        id: v.pipe(v.number(), v.metadata({ examples: [1] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['A collection'] })),
        posterPath: v.string(),
        backdropPath: v.string(),
      }),
    ),
    externalIds: ExternalIdsSchema,
    mediaInfo: MediaInfoSchema,
    watchProviders: v.array(WatchProvidersSchema),
  }),
)

export type MovieDetailsSchema = v.InferOutput<typeof MovieDetailsSchema>

export const EpisodeSchema = v.partial(
  v.object({
    id: v.number(),
    name: v.string(),
    airDate: v.nullable(v.string()),
    episodeNumber: v.number(),
    overview: v.string(),
    productionCode: v.string(),
    seasonNumber: v.number(),
    showId: v.number(),
    stillPath: v.nullable(v.string()),
    voteAverage: v.number(),
    voteCount: v.number(),
  }),
)

export type EpisodeSchema = v.InferOutput<typeof EpisodeSchema>

export const SeasonSchema = v.partial(
  v.object({
    id: v.number(),
    airDate: v.nullable(v.string()),
    episodeCount: v.number(),
    name: v.string(),
    overview: v.string(),
    posterPath: v.string(),
    seasonNumber: v.number(),
    episodes: v.array(EpisodeSchema),
  }),
)

export type SeasonSchema = v.InferOutput<typeof SeasonSchema>

export const KeywordSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['anime'] })),
  }),
)

export type KeywordSchema = v.InferOutput<typeof KeywordSchema>

export const TvDetailsSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [123] })),
    backdropPath: v.string(),
    posterPath: v.string(),
    contentRatings: v.partial(
      v.object({
        results: v.array(
          v.partial(
            v.object({
              iso_3166_1: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
              rating: v.pipe(v.string(), v.metadata({ examples: ['TV-14'] })),
            }),
          ),
        ),
      }),
    ),
    createdBy: v.array(
      v.partial(
        v.object({
          id: v.number(),
          name: v.string(),
          gender: v.number(),
          profilePath: v.nullable(v.string()),
        }),
      ),
    ),
    episodeRunTime: v.array(v.number()),
    firstAirDate: v.string(),
    genres: v.array(GenreSchema),
    homepage: v.string(),
    inProduction: v.boolean(),
    languages: v.array(v.string()),
    lastAirDate: v.string(),
    lastEpisodeToAir: EpisodeSchema,
    name: v.string(),
    nextEpisodeToAir: EpisodeSchema,
    networks: v.array(ProductionCompanySchema),
    numberOfEpisodes: v.number(),
    numberOfSeason: v.number(),
    originCountry: v.array(v.string()),
    originalLanguage: v.string(),
    originalName: v.string(),
    overview: v.string(),
    popularity: v.number(),
    productionCompanies: v.array(ProductionCompanySchema),
    productionCountries: v.array(v.partial(v.object({ iso_3166_1: v.string(), name: v.string() }))),
    spokenLanguages: v.array(SpokenLanguageSchema),
    seasons: v.array(SeasonSchema),
    status: v.string(),
    tagline: v.string(),
    type: v.string(),
    voteAverage: v.number(),
    voteCount: v.number(),
    credits: v.partial(v.object({ cast: v.array(CastSchema), crew: v.array(CrewSchema) })),
    externalIds: ExternalIdsSchema,
    keywords: v.array(KeywordSchema),
    mediaInfo: MediaInfoSchema,
    watchProviders: v.array(WatchProvidersSchema),
  }),
)

export type TvDetailsSchema = v.InferOutput<typeof TvDetailsSchema>

export const ServiceProfileSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['720p/1080p'] })),
  }),
)

export type ServiceProfileSchema = v.InferOutput<typeof ServiceProfileSchema>

export const PageInfoSchema = v.partial(
  v.object({
    page: v.pipe(v.number(), v.metadata({ examples: [1] })),
    pages: v.pipe(v.number(), v.metadata({ examples: [10] })),
    results: v.pipe(v.number(), v.metadata({ examples: [100] })),
  }),
)

export type PageInfoSchema = v.InferOutput<typeof PageInfoSchema>

export const DiscordSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(
      v.object({
        botUsername: v.string(),
        botAvatarUrl: v.string(),
        webhookUrl: v.string(),
        enableMentions: v.boolean(),
      }),
    ),
  }),
)

export type DiscordSettingsSchema = v.InferOutput<typeof DiscordSettingsSchema>

export const SlackSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(v.object({ webhookUrl: v.string() })),
  }),
)

export type SlackSettingsSchema = v.InferOutput<typeof SlackSettingsSchema>

export const WebPushSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
  }),
)

export type WebPushSettingsSchema = v.InferOutput<typeof WebPushSettingsSchema>

export const WebhookSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(
      v.object({ webhookUrl: v.string(), authHeader: v.string(), jsonPayload: v.string() }),
    ),
  }),
)

export type WebhookSettingsSchema = v.InferOutput<typeof WebhookSettingsSchema>

export const TelegramSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(
      v.object({
        botUsername: v.string(),
        botAPI: v.string(),
        chatId: v.string(),
        sendSilently: v.boolean(),
      }),
    ),
  }),
)

export type TelegramSettingsSchema = v.InferOutput<typeof TelegramSettingsSchema>

export const PushbulletSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(v.object({ accessToken: v.string(), channelTag: v.nullable(v.string()) })),
  }),
)

export type PushbulletSettingsSchema = v.InferOutput<typeof PushbulletSettingsSchema>

export const PushoverSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(
      v.object({ accessToken: v.string(), userToken: v.string(), sound: v.string() }),
    ),
  }),
)

export type PushoverSettingsSchema = v.InferOutput<typeof PushoverSettingsSchema>

export const GotifySettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(v.object({ url: v.string(), token: v.string() })),
  }),
)

export type GotifySettingsSchema = v.InferOutput<typeof GotifySettingsSchema>

export const LunaSeaSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(v.object({ webhookUrl: v.string(), profileName: v.string() })),
  }),
)

export type LunaSeaSettingsSchema = v.InferOutput<typeof LunaSeaSettingsSchema>

export const NotificationEmailSettingsSchema = v.partial(
  v.object({
    enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    types: v.pipe(v.number(), v.metadata({ examples: [2] })),
    options: v.partial(
      v.object({
        emailFrom: v.pipe(v.string(), v.metadata({ examples: ['no-reply@example.com'] })),
        senderName: v.pipe(v.string(), v.metadata({ examples: ['Overseerr'] })),
        smtpHost: v.pipe(v.string(), v.metadata({ examples: ['127.0.0.1'] })),
        smtpPort: v.pipe(v.number(), v.metadata({ examples: [465] })),
        secure: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ignoreTls: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        requireTls: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        authUser: v.nullable(v.string()),
        authPass: v.nullable(v.string()),
        allowSelfSigned: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      }),
    ),
  }),
)

export type NotificationEmailSettingsSchema = v.InferOutput<typeof NotificationEmailSettingsSchema>

export const JobSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['job-name'] })),
    type: v.picklist(['process', 'command']),
    interval: v.picklist(['short', 'long', 'fixed']),
    name: v.pipe(v.string(), v.metadata({ examples: ['A Job Name'] })),
    nextExecutionTime: v.pipe(v.string(), v.metadata({ examples: ['2020-09-02T05:02:23.000Z'] })),
    running: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  }),
)

export type JobSchema = v.InferOutput<typeof JobSchema>

export const PersonDetailsSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    name: v.string(),
    deathday: v.string(),
    knownForDepartment: v.string(),
    alsoKnownAs: v.array(v.string()),
    gender: v.string(),
    biography: v.string(),
    popularity: v.string(),
    placeOfBirth: v.string(),
    profilePath: v.string(),
    adult: v.boolean(),
    imdbId: v.string(),
    homepage: v.string(),
  }),
)

export type PersonDetailsSchema = v.InferOutput<typeof PersonDetailsSchema>

export const CreditCastSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    originalLanguage: v.string(),
    episodeCount: v.number(),
    overview: v.string(),
    originCountry: v.array(v.string()),
    originalName: v.string(),
    voteCount: v.number(),
    name: v.string(),
    mediaType: v.string(),
    popularity: v.number(),
    creditId: v.string(),
    backdropPath: v.string(),
    firstAirDate: v.string(),
    voteAverage: v.number(),
    genreIds: v.array(v.number()),
    posterPath: v.string(),
    originalTitle: v.string(),
    video: v.boolean(),
    title: v.string(),
    adult: v.boolean(),
    releaseDate: v.string(),
    character: v.string(),
    mediaInfo: MediaInfoSchema,
  }),
)

export type CreditCastSchema = v.InferOutput<typeof CreditCastSchema>

export const CreditCrewSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    originalLanguage: v.string(),
    episodeCount: v.number(),
    overview: v.string(),
    originCountry: v.array(v.string()),
    originalName: v.string(),
    voteCount: v.number(),
    name: v.string(),
    mediaType: v.string(),
    popularity: v.number(),
    creditId: v.string(),
    backdropPath: v.string(),
    firstAirDate: v.string(),
    voteAverage: v.number(),
    genreIds: v.array(v.number()),
    posterPath: v.string(),
    originalTitle: v.string(),
    video: v.boolean(),
    title: v.string(),
    adult: v.boolean(),
    releaseDate: v.string(),
    department: v.string(),
    job: v.string(),
    mediaInfo: MediaInfoSchema,
  }),
)

export type CreditCrewSchema = v.InferOutput<typeof CreditCrewSchema>

export const CollectionSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [123] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['A Movie Collection'] })),
    overview: v.pipe(v.string(), v.metadata({ examples: ['Overview of collection'] })),
    posterPath: v.string(),
    backdropPath: v.string(),
    parts: v.array(MovieResultSchema),
  }),
)

export type CollectionSchema = v.InferOutput<typeof CollectionSchema>

export const SonarrSeriesSchema = v.partial(
  v.object({
    title: v.pipe(v.string(), v.metadata({ examples: ['COVID-25'] })),
    sortTitle: v.pipe(v.string(), v.metadata({ examples: ['covid 25'] })),
    seasonCount: v.pipe(v.number(), v.metadata({ examples: [1] })),
    status: v.pipe(v.string(), v.metadata({ examples: ['upcoming'] })),
    overview: v.pipe(
      v.string(),
      v.metadata({ examples: ['The thread is picked up again by Marianne Schmidt which ...'] }),
    ),
    network: v.pipe(v.string(), v.metadata({ examples: ['CBS'] })),
    airTime: v.pipe(v.string(), v.metadata({ examples: ['02:15'] })),
    images: v.array(
      v.partial(
        v.object({
          coverType: v.pipe(v.string(), v.metadata({ examples: ['banner'] })),
          url: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                '/sonarr/MediaCoverProxy/6467f05d9872726ad08cbf920e5fee4bf69198682260acab8eab5d3c2c958e92/5c8f116c6aa5c.jpg',
              ],
            }),
          ),
        }),
      ),
    ),
    remotePoster: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://artworks.thetvdb.com/banners/posters/5c8f116129983.jpg'] }),
    ),
    seasons: v.array(
      v.partial(
        v.object({
          seasonNumber: v.pipe(v.number(), v.metadata({ examples: [1] })),
          monitored: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        }),
      ),
    ),
    year: v.pipe(v.number(), v.metadata({ examples: [2015] })),
    path: v.string(),
    profileId: v.number(),
    languageProfileId: v.number(),
    seasonFolder: v.boolean(),
    monitored: v.boolean(),
    useSceneNumbering: v.boolean(),
    runtime: v.number(),
    tvdbId: v.pipe(v.number(), v.metadata({ examples: [12345] })),
    tvRageId: v.number(),
    tvMazeId: v.number(),
    firstAired: v.string(),
    lastInfoSync: v.nullable(v.string()),
    seriesType: v.string(),
    cleanTitle: v.string(),
    imdbId: v.string(),
    titleSlug: v.string(),
    certification: v.string(),
    genres: v.array(v.string()),
    tags: v.array(v.string()),
    added: v.string(),
    ratings: v.array(v.partial(v.object({ votes: v.number(), value: v.number() }))),
    qualityProfileId: v.number(),
    id: v.nullable(v.number()),
    rootFolderPath: v.nullable(v.string()),
    addOptions: v.array(
      v.partial(
        v.object({
          ignoreEpisodesWithFiles: v.nullable(v.boolean()),
          ignoreEpisodesWithoutFiles: v.nullable(v.boolean()),
          searchForMissingEpisodes: v.nullable(v.boolean()),
        }),
      ),
    ),
  }),
)

export type SonarrSeriesSchema = v.InferOutput<typeof SonarrSeriesSchema>

export const NotificationAgentTypesSchema = v.partial(
  v.object({
    discord: v.number(),
    email: v.number(),
    pushbullet: v.number(),
    pushover: v.number(),
    slack: v.number(),
    telegram: v.number(),
    webhook: v.number(),
    webpush: v.number(),
  }),
)

export type NotificationAgentTypesSchema = v.InferOutput<typeof NotificationAgentTypesSchema>

export const UserSettingsNotificationsSchema = v.partial(
  v.object({
    notificationTypes: NotificationAgentTypesSchema,
    emailEnabled: v.boolean(),
    pgpKey: v.nullable(v.string()),
    discordEnabled: v.boolean(),
    discordEnabledTypes: v.nullable(v.number()),
    discordId: v.nullable(v.string()),
    pushbulletAccessToken: v.nullable(v.string()),
    pushoverApplicationToken: v.nullable(v.string()),
    pushoverUserKey: v.nullable(v.string()),
    pushoverSound: v.nullable(v.string()),
    telegramEnabled: v.boolean(),
    telegramBotUsername: v.nullable(v.string()),
    telegramChatId: v.nullable(v.string()),
    telegramSendSilently: v.nullable(v.boolean()),
  }),
)

export type UserSettingsNotificationsSchema = v.InferOutput<typeof UserSettingsNotificationsSchema>

export const IssueCommentSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    user: UserSchema,
    message: v.pipe(v.string(), v.metadata({ examples: ['A comment'] })),
  }),
)

export type IssueCommentSchema = v.InferOutput<typeof IssueCommentSchema>

export const IssueSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.metadata({ examples: [1] })),
    issueType: v.pipe(v.number(), v.metadata({ examples: [1] })),
    media: MediaInfoSchema,
    createdBy: UserSchema,
    modifiedBy: UserSchema,
    comments: v.array(IssueCommentSchema),
  }),
)

export type IssueSchema = v.InferOutput<typeof IssueSchema>

export const DiscoverSliderSchema = v.object({
  id: v.optional(v.pipe(v.number(), v.metadata({ examples: [1] }))),
  type: v.pipe(v.number(), v.metadata({ examples: [1] })),
  title: v.nullable(v.string()),
  isBuiltIn: v.optional(v.boolean()),
  enabled: v.boolean(),
  data: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1234'] })),
})

export type DiscoverSliderSchema = v.InferOutput<typeof DiscoverSliderSchema>

export const WatchProviderRegionSchema = v.partial(
  v.object({ iso_3166_1: v.string(), english_name: v.string(), native_name: v.string() }),
)

export type WatchProviderRegionSchema = v.InferOutput<typeof WatchProviderRegionSchema>
