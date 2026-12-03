import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AnimeCharactersSchema,
  AnimeEpisodeSchema,
  AnimeEpisodesSchema,
  AnimeFullSchema,
  AnimeMetaSchema,
  AnimeNewsSchema,
  AnimeReviewSchema,
  AnimeReviewsSchema,
  AnimeSchema,
  AnimeSearchQueryOrderbySchema,
  AnimeSearchQueryRatingSchema,
  AnimeSearchQueryStatusSchema,
  AnimeSearchQueryTypeSchema,
  AnimeSearchSchema,
  AnimeStaffSchema,
  AnimeStatisticsSchema,
  AnimeThemesSchema,
  AnimeUserupdatesSchema,
  AnimeVideosEpisodesSchema,
  AnimeVideosSchema,
  CharacterAnimeSchema,
  CharacterFullSchema,
  CharacterMangaSchema,
  CharacterPicturesSchema,
  CharacterSchema,
  CharacterVoiceActorsSchema,
  CharactersSearchQueryOrderbySchema,
  CharactersSearchSchema,
  ClubMemberSchema,
  ClubRelationsSchema,
  ClubSchema,
  ClubSearchQueryCategorySchema,
  ClubSearchQueryOrderbySchema,
  ClubSearchQueryTypeSchema,
  ClubStaffSchema,
  ClubsSearchSchema,
  EntryRecommendationsSchema,
  ExternalLinksSchema,
  ForumSchema,
  GenreQueryFilterSchema,
  GenresSchema,
  MagazinesQueryOrderbySchema,
  MagazinesSchema,
  MangaCharactersSchema,
  MangaFullSchema,
  MangaMetaSchema,
  MangaNewsSchema,
  MangaPicturesSchema,
  MangaReviewSchema,
  MangaReviewsSchema,
  MangaSchema,
  MangaSearchQueryOrderbySchema,
  MangaSearchQueryStatusSchema,
  MangaSearchQueryTypeSchema,
  MangaSearchSchema,
  MangaStatisticsSchema,
  MangaUserupdatesSchema,
  MoreinfoSchema,
  PaginationSchema,
  PeopleSearchQueryOrderbySchema,
  PeopleSearchSchema,
  PersonAnimeSchema,
  PersonFullSchema,
  PersonMangaSchema,
  PersonPicturesSchema,
  PersonSchema,
  PersonVoiceActingRolesSchema,
  PicturesVariantsSchema,
  ProducerFullSchema,
  ProducerSchema,
  ProducersQueryOrderbySchema,
  ProducersSchema,
  RecommendationsSchema,
  RelationSchema,
  SchedulesSchema,
  SearchQuerySortSchema,
  SeasonsSchema,
  TopAnimeFilterSchema,
  TopMangaFilterSchema,
  TopReviewsTypeEnumSchema,
  UserAboutSchema,
  UserAnimeListStatusFilterSchema,
  UserByIdSchema,
  UserClubsSchema,
  UserFavoritesSchema,
  UserFriendsSchema,
  UserHistorySchema,
  UserMangaListStatusFilterSchema,
  UserMetaSchema,
  UserProfileFullSchema,
  UserProfileSchema,
  UserStatisticsSchema,
  UserUpdatesSchema,
  UsersSearchQueryGenderSchema,
  UsersSearchSchema,
  WatchEpisodesSchema,
  WatchPromosSchema,
} from './components'

export const contract = {
  getAnimeIdFull: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/full',
      tags: ['anime'],
      successDescription: 'Returns complete anime resource data',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': AnimeFullSchema })),
  getAnimeId: oc
    .route({
      method: 'GET',
      path: '/anime/{id}',
      tags: ['anime'],
      successDescription: 'Returns anime resource',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': AnimeSchema })),
  getAnimeIdCharacters: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/characters',
      tags: ['anime'],
      successDescription: 'Returns anime characters resource',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeCharactersSchema),
  getAnimeIdStaff: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/staff',
      tags: ['anime'],
      successDescription: 'Returns anime staff resource',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeStaffSchema),
  getAnimeIdEpisodes: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/episodes',
      tags: ['anime'],
      successDescription: 'Returns a list of anime episodes',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeEpisodesSchema),
  getAnimeIdEpisodesEpisode: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/episodes/{episode}',
      tags: ['anime'],
      successDescription: 'Returns a single anime episode resource',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        episode: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': AnimeEpisodeSchema })),
  getAnimeIdNews: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/news',
      tags: ['anime'],
      successDescription: 'Returns a list of news articles related to the entry',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeNewsSchema),
  getAnimeIdForum: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/forum',
      tags: ['anime'],
      successDescription: 'Returns a list of forum topics related to the entry',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': type("'all' | 'episode' | 'other'"),
      }),
    )
    .output(ForumSchema),
  getAnimeIdVideos: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/videos',
      tags: ['anime'],
      successDescription: 'Returns videos related to the entry',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeVideosSchema),
  getAnimeIdVideosEpisodes: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/videos/episodes',
      tags: ['anime'],
      successDescription: 'Returns episode videos related to the entry',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeVideosEpisodesSchema),
  getAnimeIdPictures: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/pictures',
      tags: ['anime'],
      successDescription: 'Returns pictures related to the entry',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PicturesVariantsSchema),
  getAnimeIdStatistics: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/statistics',
      tags: ['anime'],
      successDescription: 'Returns anime statistics',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeStatisticsSchema),
  getAnimeIdMoreinfo: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/moreinfo',
      tags: ['anime'],
      successDescription: 'Returns anime statistics',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MoreinfoSchema),
  getAnimeIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/recommendations',
      tags: ['anime'],
      successDescription: 'Returns anime recommendations',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EntryRecommendationsSchema),
  getAnimeIdUserupdates: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/userupdates',
      tags: ['anime'],
      successDescription:
        'Returns a list of users who have added/updated/removed the entry on their list',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeUserupdatesSchema),
  getAnimeIdReviews: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/reviews',
      tags: ['anime'],
      successDescription: 'Returns anime reviews',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'preliminary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'spoilers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AnimeReviewsSchema),
  getAnimeIdRelations: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/relations',
      tags: ['anime'],
      successDescription: 'Returns anime relations',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': type(RelationSchema).array() })),
  getAnimeIdThemes: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/themes',
      tags: ['anime'],
      successDescription: 'Returns anime themes',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeThemesSchema),
  getAnimeIdExternal: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/external',
      tags: ['anime'],
      successDescription: 'Returns anime external links',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExternalLinksSchema),
  getAnimeIdStreaming: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/streaming',
      tags: ['anime'],
      successDescription: 'Returns anime streaming links',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExternalLinksSchema),
  getCharactersIdFull: oc
    .route({
      method: 'GET',
      path: '/characters/{id}/full',
      tags: ['characters'],
      successDescription: 'Returns complete character resource data',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': CharacterFullSchema })),
  getCharactersId: oc
    .route({
      method: 'GET',
      path: '/characters/{id}',
      tags: ['characters'],
      successDescription: 'Returns character resource',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': CharacterSchema })),
  getCharactersIdAnime: oc
    .route({
      method: 'GET',
      path: '/characters/{id}/anime',
      tags: ['characters'],
      successDescription: 'Returns anime that character is in',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CharacterAnimeSchema),
  getCharactersIdManga: oc
    .route({
      method: 'GET',
      path: '/characters/{id}/manga',
      tags: ['characters'],
      successDescription: 'Returns manga that character is in',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CharacterMangaSchema),
  getCharactersIdVoices: oc
    .route({
      method: 'GET',
      path: '/characters/{id}/voices',
      tags: ['characters'],
      successDescription: "Returns the character's voice actors",
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CharacterVoiceActorsSchema),
  getCharactersIdPictures: oc
    .route({
      method: 'GET',
      path: '/characters/{id}/pictures',
      tags: ['characters'],
      successDescription: 'Returns pictures related to the entry',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CharacterPicturesSchema),
  getClubsId: oc
    .route({
      method: 'GET',
      path: '/clubs/{id}',
      tags: ['clubs'],
      successDescription: 'Returns Club Resource',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': ClubSchema })),
  getClubsIdMembers: oc
    .route({
      method: 'GET',
      path: '/clubs/{id}/members',
      tags: ['clubs'],
      successDescription: 'Returns Club Members Resource',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(PaginationSchema).and(ClubMemberSchema)),
  getClubsIdStaff: oc
    .route({
      method: 'GET',
      path: '/clubs/{id}/staff',
      tags: ['clubs'],
      successDescription: 'Returns Club Staff',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ClubStaffSchema),
  getClubsIdRelations: oc
    .route({
      method: 'GET',
      path: '/clubs/{id}/relations',
      tags: ['clubs'],
      successDescription: 'Returns Club Relations',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ClubRelationsSchema),
  getGenresAnime: oc
    .route({
      method: 'GET',
      path: '/genres/anime',
      tags: ['genres'],
      successDescription: 'Returns entry genres, explicit_genres, themes and demographics',
    })
    .input(type({ 'filter?': GenreQueryFilterSchema }))
    .output(GenresSchema),
  getGenresManga: oc
    .route({
      method: 'GET',
      path: '/genres/manga',
      tags: ['genres'],
      successDescription: 'Returns entry genres, explicit_genres, themes and demographics',
    })
    .input(type({ 'filter?': GenreQueryFilterSchema }))
    .output(GenresSchema),
  getMagazines: oc
    .route({
      method: 'GET',
      path: '/magazines',
      tags: ['magazines'],
      successDescription: 'Returns magazines collection',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': type('string'),
        'order_by?': MagazinesQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': type('string'),
      }),
    )
    .output(MagazinesSchema),
  getMangaIdFull: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/full',
      tags: ['manga'],
      successDescription: 'Returns complete manga resource data',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': MangaFullSchema })),
  getMangaId: oc
    .route({
      method: 'GET',
      path: '/manga/{id}',
      tags: ['manga'],
      successDescription: 'Returns pictures related to the entry',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': MangaSchema })),
  getMangaIdCharacters: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/characters',
      tags: ['manga'],
      successDescription: 'Returns manga characters resource',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MangaCharactersSchema),
  getMangaIdNews: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/news',
      tags: ['manga'],
      successDescription: 'Returns a list of manga news topics',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MangaNewsSchema),
  getMangaIdForum: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/forum',
      tags: ['manga'],
      successDescription: 'Returns a list of manga forum topics',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter?': type("'all' | 'episode' | 'other'"),
      }),
    )
    .output(ForumSchema),
  getMangaIdPictures: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/pictures',
      tags: ['manga'],
      successDescription: 'Returns a list of manga pictures',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MangaPicturesSchema),
  getMangaIdStatistics: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/statistics',
      tags: ['manga'],
      successDescription: 'Returns anime statistics',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MangaStatisticsSchema),
  getMangaIdMoreinfo: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/moreinfo',
      tags: ['manga'],
      successDescription: 'Returns manga moreinfo',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MoreinfoSchema),
  getMangaIdRecommendations: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/recommendations',
      tags: ['manga'],
      successDescription: 'Returns manga recommendations',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(EntryRecommendationsSchema),
  getMangaIdUserupdates: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/userupdates',
      tags: ['manga'],
      successDescription: 'Returns manga user updates',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MangaUserupdatesSchema),
  getMangaIdReviews: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/reviews',
      tags: ['manga'],
      successDescription: 'Returns manga reviews',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'preliminary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'spoilers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(MangaReviewsSchema),
  getMangaIdRelations: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/relations',
      tags: ['manga'],
      successDescription: 'Returns manga relations',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': type(RelationSchema).array() })),
  getMangaIdExternal: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/external',
      tags: ['manga'],
      successDescription: 'Returns manga external links',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExternalLinksSchema),
  getPeopleIdFull: oc
    .route({
      method: 'GET',
      path: '/people/{id}/full',
      tags: ['people'],
      successDescription: 'Returns complete character resource data',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': PersonFullSchema })),
  getPeopleId: oc
    .route({
      method: 'GET',
      path: '/people/{id}',
      tags: ['people'],
      successDescription: 'Returns pictures related to the entry',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': PersonSchema })),
  getPeopleIdAnime: oc
    .route({
      method: 'GET',
      path: '/people/{id}/anime',
      tags: ['people'],
      successDescription: "Returns person's anime staff positions",
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PersonAnimeSchema),
  getPeopleIdVoices: oc
    .route({
      method: 'GET',
      path: '/people/{id}/voices',
      tags: ['people'],
      successDescription: "Returns person's voice acting roles",
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PersonVoiceActingRolesSchema),
  getPeopleIdManga: oc
    .route({
      method: 'GET',
      path: '/people/{id}/manga',
      tags: ['people'],
      successDescription: "Returns person's published manga works",
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PersonMangaSchema),
  getPeopleIdPictures: oc
    .route({
      method: 'GET',
      path: '/people/{id}/pictures',
      tags: ['people'],
      successDescription: 'Returns a list of pictures of the person',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PersonPicturesSchema),
  getProducersId: oc
    .route({
      method: 'GET',
      path: '/producers/{id}',
      tags: ['producers'],
      successDescription: 'Returns producer resource',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': ProducerSchema })),
  getProducersIdFull: oc
    .route({
      method: 'GET',
      path: '/producers/{id}/full',
      tags: ['producers'],
      successDescription: 'Returns producer resource',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': ProducerFullSchema })),
  getProducersIdExternal: oc
    .route({
      method: 'GET',
      path: '/producers/{id}/external',
      tags: ['producers'],
      successDescription: "Returns producer's external links",
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ExternalLinksSchema),
  getRandomAnime: oc
    .route({
      method: 'GET',
      path: '/random/anime',
      tags: ['random'],
      successDescription: 'Returns a random anime resource',
    })
    .output(type({ 'data?': AnimeSchema })),
  getRandomManga: oc
    .route({
      method: 'GET',
      path: '/random/manga',
      tags: ['random'],
      successDescription: 'Returns a random manga resource',
    })
    .output(type({ 'data?': MangaSchema })),
  getRandomCharacters: oc
    .route({
      method: 'GET',
      path: '/random/characters',
      tags: ['random'],
      successDescription: 'Returns a random character resource',
    })
    .output(type({ 'data?': CharacterSchema })),
  getRandomPeople: oc
    .route({
      method: 'GET',
      path: '/random/people',
      tags: ['random'],
      successDescription: 'Returns a random person resource',
    })
    .output(type({ 'data?': PersonSchema })),
  getRandomUsers: oc
    .route({
      method: 'GET',
      path: '/random/users',
      tags: ['random'],
      successDescription: 'Returns a random user profile resource',
    })
    .output(type({ 'data?': UserProfileSchema })),
  getRecommendationsAnime: oc
    .route({
      method: 'GET',
      path: '/recommendations/anime',
      tags: ['recommendations'],
      successDescription: 'Returns recent anime recommendations',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RecommendationsSchema),
  getRecommendationsManga: oc
    .route({
      method: 'GET',
      path: '/recommendations/manga',
      tags: ['recommendations'],
      successDescription: 'Returns recent manga recommendations',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RecommendationsSchema),
  getReviewsAnime: oc
    .route({
      method: 'GET',
      path: '/reviews/anime',
      tags: ['reviews'],
      successDescription: 'Returns recent anime reviews',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'preliminary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'spoilers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type('unknown')),
  getReviewsManga: oc
    .route({
      method: 'GET',
      path: '/reviews/manga',
      tags: ['reviews'],
      successDescription: 'Returns recent manga reviews',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'preliminary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'spoilers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type('unknown')),
  getSchedules: oc
    .route({
      method: 'GET',
      path: '/schedules',
      tags: ['schedules'],
      successDescription: 'Returns weekly schedule',
    })
    .input(
      type({
        'filter?': type(
          "'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday' | 'unknown' | 'other'",
        ),
        'kids?': type("'true' | 'false'"),
        'sfw?': type("'true' | 'false'"),
        'unapproved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(SchedulesSchema),
  getAnime: oc
    .route({
      method: 'GET',
      path: '/anime',
      tags: ['anime'],
      successDescription: 'Returns search results for anime',
    })
    .input(
      type({
        'unapproved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': type('string'),
        'type?': AnimeSearchQueryTypeSchema,
        'score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'min_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'max_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'status?': AnimeSearchQueryStatusSchema,
        'rating?': AnimeSearchQueryRatingSchema,
        'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'genres?': type('string'),
        'genres_exclude?': type('string'),
        'order_by?': AnimeSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': type('string'),
        'producers?': type('string'),
        'start_date?': type('string'),
        'end_date?': type('string'),
      }),
    )
    .output(AnimeSearchSchema),
  getManga: oc
    .route({
      method: 'GET',
      path: '/manga',
      tags: ['manga'],
      successDescription: 'Returns search results for manga',
    })
    .input(
      type({
        'unapproved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': type('string'),
        'type?': MangaSearchQueryTypeSchema,
        'score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'min_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'max_score?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'status?': MangaSearchQueryStatusSchema,
        'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'genres?': type('string'),
        'genres_exclude?': type('string'),
        'order_by?': MangaSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': type('string'),
        'magazines?': type('string'),
        'start_date?': type('string'),
        'end_date?': type('string'),
      }),
    )
    .output(MangaSearchSchema),
  getPeople: oc
    .route({
      method: 'GET',
      path: '/people',
      tags: ['people'],
      successDescription: 'Returns search results for people',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': type('string'),
        'order_by?': PeopleSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': type('string'),
      }),
    )
    .output(PeopleSearchSchema),
  getCharacters: oc
    .route({
      method: 'GET',
      path: '/characters',
      tags: ['characters'],
      successDescription: 'Returns search results for characters',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': type('string'),
        'order_by?': CharactersSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': type('string'),
      }),
    )
    .output(CharactersSearchSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['users'],
      successDescription: 'Returns search results for users',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': type('string'),
        'gender?': UsersSearchQueryGenderSchema,
        'location?': type('string'),
        'maxAge?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'minAge?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UsersSearchSchema),
  getUsersUserbyidId: oc
    .route({
      method: 'GET',
      path: '/users/userbyid/{id}',
      tags: ['users'],
      successDescription: 'Returns username by ID search',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': UserByIdSchema })),
  getClubs: oc
    .route({
      method: 'GET',
      path: '/clubs',
      tags: ['clubs'],
      successDescription: 'Returns search results for clubs',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': type('string'),
        'type?': ClubSearchQueryTypeSchema,
        'category?': ClubSearchQueryCategorySchema,
        'order_by?': ClubSearchQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': type('string'),
      }),
    )
    .output(ClubsSearchSchema),
  getProducers: oc
    .route({
      method: 'GET',
      path: '/producers',
      tags: ['producers'],
      successDescription: 'Returns producers collection',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': type('string'),
        'order_by?': ProducersQueryOrderbySchema,
        'sort?': SearchQuerySortSchema,
        'letter?': type('string'),
      }),
    )
    .output(ProducersSchema),
  getSeasonsNow: oc
    .route({
      method: 'GET',
      path: '/seasons/now',
      tags: ['seasons'],
      successDescription: 'Returns current seasonal anime',
    })
    .input(
      type({
        'filter?': type("'tv' | 'movie' | 'ova' | 'special' | 'ona' | 'music'"),
        'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unapproved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'continuing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeSearchSchema),
  getSeasonsYearSeason: oc
    .route({
      method: 'GET',
      path: '/seasons/{year}/{season}',
      tags: ['seasons'],
      successDescription: 'Returns seasonal anime',
    })
    .input(
      type({
        year: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        season: type('string'),
        'filter?': type("'tv' | 'movie' | 'ova' | 'special' | 'ona' | 'music'"),
        'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unapproved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'continuing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeSearchSchema),
  getSeasons: oc
    .route({
      method: 'GET',
      path: '/seasons',
      tags: ['seasons'],
      successDescription: 'Returns available list of seasons',
    })
    .output(SeasonsSchema),
  getSeasonsUpcoming: oc
    .route({
      method: 'GET',
      path: '/seasons/upcoming',
      tags: ['seasons'],
      successDescription: "Returns upcoming season's anime",
    })
    .input(
      type({
        'filter?': type("'tv' | 'movie' | 'ova' | 'special' | 'ona' | 'music'"),
        'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unapproved?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'continuing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeSearchSchema),
  getTopAnime: oc
    .route({
      method: 'GET',
      path: '/top/anime',
      tags: ['top'],
      successDescription: 'Returns top anime',
    })
    .input(
      type({
        'type?': AnimeSearchQueryTypeSchema,
        'filter?': TopAnimeFilterSchema,
        'rating?': AnimeSearchQueryRatingSchema,
        'sfw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AnimeSearchSchema),
  getTopManga: oc
    .route({
      method: 'GET',
      path: '/top/manga',
      tags: ['top'],
      successDescription: 'Returns top manga',
    })
    .input(
      type({
        'type?': MangaSearchQueryTypeSchema,
        'filter?': TopMangaFilterSchema,
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(MangaSearchSchema),
  getTopPeople: oc
    .route({
      method: 'GET',
      path: '/top/people',
      tags: ['top'],
      successDescription: 'Returns top people',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PeopleSearchSchema),
  getTopCharacters: oc
    .route({
      method: 'GET',
      path: '/top/characters',
      tags: ['top'],
      successDescription: 'Returns top characters',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CharactersSearchSchema),
  getTopReviews: oc
    .route({
      method: 'GET',
      path: '/top/reviews',
      tags: ['top'],
      successDescription: 'Returns top reviews',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': TopReviewsTypeEnumSchema,
        'preliminary?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'spoilers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'data?': type(
          type({
            'data?': type(
              type(
                type(
                  type(type({ 'user?': UserMetaSchema })).and(type({ 'anime?': AnimeMetaSchema })),
                ).and(AnimeReviewSchema),
              ).or(
                type(
                  type(type({ 'user?': UserMetaSchema })).and(type({ 'manga?': MangaMetaSchema })),
                ).and(MangaReviewSchema),
              ),
            ).array(),
          }),
        ).and(PaginationSchema),
      }),
    ),
  getUsersUsernameFull: oc
    .route({
      method: 'GET',
      path: '/users/{username}/full',
      tags: ['users'],
      successDescription: 'Returns complete user resource data',
    })
    .input(type({ username: type('string') }))
    .output(type({ 'data?': UserProfileFullSchema })),
  getUsersUsername: oc
    .route({
      method: 'GET',
      path: '/users/{username}',
      tags: ['users'],
      successDescription: 'Returns user profile',
    })
    .input(type({ username: type('string') }))
    .output(type({ 'data?': UserProfileSchema })),
  getUsersUsernameStatistics: oc
    .route({
      method: 'GET',
      path: '/users/{username}/statistics',
      tags: ['users'],
      successDescription: 'Returns user statistics',
    })
    .input(type({ username: type('string') }))
    .output(UserStatisticsSchema),
  getUsersUsernameFavorites: oc
    .route({
      method: 'GET',
      path: '/users/{username}/favorites',
      tags: ['users'],
      successDescription: 'Returns user favorites',
    })
    .input(type({ username: type('string') }))
    .output(type({ 'data?': UserFavoritesSchema })),
  getUsersUsernameUserupdates: oc
    .route({
      method: 'GET',
      path: '/users/{username}/userupdates',
      tags: ['users'],
      successDescription: 'Returns user updates',
    })
    .input(type({ username: type('string') }))
    .output(UserUpdatesSchema),
  getUsersUsernameAbout: oc
    .route({
      method: 'GET',
      path: '/users/{username}/about',
      tags: ['users'],
      successDescription: 'Returns user about in raw HTML',
    })
    .input(type({ username: type('string') }))
    .output(UserAboutSchema),
  getUsersUsernameHistory: oc
    .route({
      method: 'GET',
      path: '/users/{username}/history',
      tags: ['users'],
      successDescription: 'Returns user history (past 30 days)',
    })
    .input(type({ username: type('string'), 'type?': type("'anime' | 'manga'") }))
    .output(UserHistorySchema),
  getUsersUsernameFriends: oc
    .route({
      method: 'GET',
      path: '/users/{username}/friends',
      tags: ['users'],
      successDescription: 'Returns user friends',
    })
    .input(
      type({
        username: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserFriendsSchema),
  getUsersUsernameAnimelist: oc
    .route({
      method: 'GET',
      path: '/users/{username}/animelist',
      tags: ['users'],
      description:
        "User Anime lists have been discontinued since May 1st, 2022. <a href='https://docs.google.com/document/d/1-6H-agSnqa8Mfmw802UYfGQrceIEnAaEh4uCXAPiX5A'>Read more</a>",
      deprecated: true,
      successDescription: 'Returns user anime list',
    })
    .input(type({ username: type('string'), 'status?': UserAnimeListStatusFilterSchema }))
    .output(type('unknown')),
  getUsersUsernameMangalist: oc
    .route({
      method: 'GET',
      path: '/users/{username}/mangalist',
      tags: ['users'],
      description:
        "User Manga lists have been discontinued since May 1st, 2022. <a href='https://docs.google.com/document/d/1-6H-agSnqa8Mfmw802UYfGQrceIEnAaEh4uCXAPiX5A'>Read more</a>",
      deprecated: true,
      successDescription: 'Returns user manga list',
    })
    .input(type({ username: type('string'), 'status?': UserMangaListStatusFilterSchema }))
    .output(type('unknown')),
  getUsersUsernameReviews: oc
    .route({
      method: 'GET',
      path: '/users/{username}/reviews',
      tags: ['users'],
      successDescription: 'Returns user reviews',
    })
    .input(
      type({
        username: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'data?': type(
          type({
            'data?': type(
              type(
                type(
                  type(type({ 'user?': UserMetaSchema })).and(type({ 'anime?': AnimeMetaSchema })),
                ).and(AnimeReviewSchema),
              ).or(
                type(
                  type(type({ 'user?': UserMetaSchema })).and(type({ 'manga?': MangaMetaSchema })),
                ).and(MangaReviewSchema),
              ),
            ).array(),
          }),
        ).and(PaginationSchema),
      }),
    ),
  getUsersUsernameRecommendations: oc
    .route({
      method: 'GET',
      path: '/users/{username}/recommendations',
      tags: ['users'],
      successDescription: 'Returns Recent Anime Recommendations',
    })
    .input(
      type({
        username: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(RecommendationsSchema),
  getUsersUsernameClubs: oc
    .route({
      method: 'GET',
      path: '/users/{username}/clubs',
      tags: ['users'],
      successDescription: 'Returns user clubs',
    })
    .input(
      type({
        username: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserClubsSchema),
  getUsersUsernameExternal: oc
    .route({
      method: 'GET',
      path: '/users/{username}/external',
      tags: ['users'],
      successDescription: "Returns user's external links",
    })
    .input(type({ username: type('string') }))
    .output(ExternalLinksSchema),
  getWatchEpisodes: oc
    .route({
      method: 'GET',
      path: '/watch/episodes',
      tags: ['watch'],
      successDescription: 'Returns Recently Added Episodes',
    })
    .output(WatchEpisodesSchema),
  getWatchEpisodesPopular: oc
    .route({
      method: 'GET',
      path: '/watch/episodes/popular',
      tags: ['watch'],
      successDescription: 'Returns Popular Episodes',
    })
    .output(WatchEpisodesSchema),
  getWatchPromos: oc
    .route({
      method: 'GET',
      path: '/watch/promos',
      tags: ['watch'],
      successDescription: 'Returns Recently Added Promotional Videos',
    })
    .input(
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(WatchPromosSchema),
  getWatchPromosPopular: oc
    .route({
      method: 'GET',
      path: '/watch/promos/popular',
      tags: ['watch'],
      successDescription: 'Returns Popular Promotional Videos',
    })
    .output(WatchPromosSchema),
}
