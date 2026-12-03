import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: AnimeFullSchema }))),
  getAnimeId: oc
    .route({
      method: 'GET',
      path: '/anime/{id}',
      tags: ['anime'],
      successDescription: 'Returns anime resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: AnimeSchema }))),
  getAnimeIdCharacters: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/characters',
      tags: ['anime'],
      successDescription: 'Returns anime characters resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        episode: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: AnimeEpisodeSchema }))),
  getAnimeIdNews: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/news',
      tags: ['anime'],
      successDescription: 'Returns a list of news articles related to the entry',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        filter: v.optional(v.picklist(['all', 'episode', 'other'])),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        preliminary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        spoilers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RelationSchema) }))),
  getAnimeIdThemes: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/themes',
      tags: ['anime'],
      successDescription: 'Returns anime themes',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CharacterFullSchema }))),
  getCharactersId: oc
    .route({
      method: 'GET',
      path: '/characters/{id}',
      tags: ['characters'],
      successDescription: 'Returns character resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CharacterSchema }))),
  getCharactersIdAnime: oc
    .route({
      method: 'GET',
      path: '/characters/{id}/anime',
      tags: ['characters'],
      successDescription: 'Returns anime that character is in',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ClubSchema }))),
  getClubsIdMembers: oc
    .route({
      method: 'GET',
      path: '/clubs/{id}/members',
      tags: ['clubs'],
      successDescription: 'Returns Club Members Resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, ClubMemberSchema])),
  getClubsIdStaff: oc
    .route({
      method: 'GET',
      path: '/clubs/{id}/staff',
      tags: ['clubs'],
      successDescription: 'Returns Club Staff',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .input(v.object({ filter: v.optional(GenreQueryFilterSchema) }))
    .output(GenresSchema),
  getGenresManga: oc
    .route({
      method: 'GET',
      path: '/genres/manga',
      tags: ['genres'],
      successDescription: 'Returns entry genres, explicit_genres, themes and demographics',
    })
    .input(v.object({ filter: v.optional(GenreQueryFilterSchema) }))
    .output(GenresSchema),
  getMagazines: oc
    .route({
      method: 'GET',
      path: '/magazines',
      tags: ['magazines'],
      successDescription: 'Returns magazines collection',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        q: v.optional(v.string()),
        order_by: v.optional(MagazinesQueryOrderbySchema),
        sort: v.optional(SearchQuerySortSchema),
        letter: v.optional(v.string()),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MangaFullSchema }))),
  getMangaId: oc
    .route({
      method: 'GET',
      path: '/manga/{id}',
      tags: ['manga'],
      successDescription: 'Returns pictures related to the entry',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: MangaSchema }))),
  getMangaIdCharacters: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/characters',
      tags: ['manga'],
      successDescription: 'Returns manga characters resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        filter: v.optional(v.picklist(['all', 'episode', 'other'])),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        preliminary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        spoilers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RelationSchema) }))),
  getMangaIdExternal: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/external',
      tags: ['manga'],
      successDescription: 'Returns manga external links',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PersonFullSchema }))),
  getPeopleId: oc
    .route({
      method: 'GET',
      path: '/people/{id}',
      tags: ['people'],
      successDescription: 'Returns pictures related to the entry',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PersonSchema }))),
  getPeopleIdAnime: oc
    .route({
      method: 'GET',
      path: '/people/{id}/anime',
      tags: ['people'],
      successDescription: "Returns person's anime staff positions",
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ProducerSchema }))),
  getProducersIdFull: oc
    .route({
      method: 'GET',
      path: '/producers/{id}/full',
      tags: ['producers'],
      successDescription: 'Returns producer resource',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ProducerFullSchema }))),
  getProducersIdExternal: oc
    .route({
      method: 'GET',
      path: '/producers/{id}/external',
      tags: ['producers'],
      successDescription: "Returns producer's external links",
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(v.partial(v.object({ data: AnimeSchema }))),
  getRandomManga: oc
    .route({
      method: 'GET',
      path: '/random/manga',
      tags: ['random'],
      successDescription: 'Returns a random manga resource',
    })
    .output(v.partial(v.object({ data: MangaSchema }))),
  getRandomCharacters: oc
    .route({
      method: 'GET',
      path: '/random/characters',
      tags: ['random'],
      successDescription: 'Returns a random character resource',
    })
    .output(v.partial(v.object({ data: CharacterSchema }))),
  getRandomPeople: oc
    .route({
      method: 'GET',
      path: '/random/people',
      tags: ['random'],
      successDescription: 'Returns a random person resource',
    })
    .output(v.partial(v.object({ data: PersonSchema }))),
  getRandomUsers: oc
    .route({
      method: 'GET',
      path: '/random/users',
      tags: ['random'],
      successDescription: 'Returns a random user profile resource',
    })
    .output(v.partial(v.object({ data: UserProfileSchema }))),
  getRecommendationsAnime: oc
    .route({
      method: 'GET',
      path: '/recommendations/anime',
      tags: ['recommendations'],
      successDescription: 'Returns recent anime recommendations',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        preliminary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        spoilers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  getReviewsManga: oc
    .route({
      method: 'GET',
      path: '/reviews/manga',
      tags: ['reviews'],
      successDescription: 'Returns recent manga reviews',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        preliminary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        spoilers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.any()),
  getSchedules: oc
    .route({
      method: 'GET',
      path: '/schedules',
      tags: ['schedules'],
      successDescription: 'Returns weekly schedule',
    })
    .input(
      v.object({
        filter: v.optional(
          v.picklist([
            'monday',
            'tuesday',
            'wednesday',
            'thursday',
            'friday',
            'saturday',
            'sunday',
            'unknown',
            'other',
          ]),
        ),
        kids: v.optional(v.picklist(['true', 'false'])),
        sfw: v.optional(v.picklist(['true', 'false'])),
        unapproved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        unapproved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        q: v.optional(v.string()),
        type: v.optional(AnimeSearchQueryTypeSchema),
        score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        max_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        status: v.optional(AnimeSearchQueryStatusSchema),
        rating: v.optional(AnimeSearchQueryRatingSchema),
        sfw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        genres: v.optional(v.string()),
        genres_exclude: v.optional(v.string()),
        order_by: v.optional(AnimeSearchQueryOrderbySchema),
        sort: v.optional(SearchQuerySortSchema),
        letter: v.optional(v.string()),
        producers: v.optional(v.string()),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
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
      v.object({
        unapproved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        q: v.optional(v.string()),
        type: v.optional(MangaSearchQueryTypeSchema),
        score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        min_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        max_score: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        status: v.optional(MangaSearchQueryStatusSchema),
        sfw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        genres: v.optional(v.string()),
        genres_exclude: v.optional(v.string()),
        order_by: v.optional(MangaSearchQueryOrderbySchema),
        sort: v.optional(SearchQuerySortSchema),
        letter: v.optional(v.string()),
        magazines: v.optional(v.string()),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        q: v.optional(v.string()),
        order_by: v.optional(PeopleSearchQueryOrderbySchema),
        sort: v.optional(SearchQuerySortSchema),
        letter: v.optional(v.string()),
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        q: v.optional(v.string()),
        order_by: v.optional(CharactersSearchQueryOrderbySchema),
        sort: v.optional(SearchQuerySortSchema),
        letter: v.optional(v.string()),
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        q: v.optional(v.string()),
        gender: v.optional(UsersSearchQueryGenderSchema),
        location: v.optional(v.string()),
        maxAge: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        minAge: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: UserByIdSchema }))),
  getClubs: oc
    .route({
      method: 'GET',
      path: '/clubs',
      tags: ['clubs'],
      successDescription: 'Returns search results for clubs',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        q: v.optional(v.string()),
        type: v.optional(ClubSearchQueryTypeSchema),
        category: v.optional(ClubSearchQueryCategorySchema),
        order_by: v.optional(ClubSearchQueryOrderbySchema),
        sort: v.optional(SearchQuerySortSchema),
        letter: v.optional(v.string()),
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        q: v.optional(v.string()),
        order_by: v.optional(ProducersQueryOrderbySchema),
        sort: v.optional(SearchQuerySortSchema),
        letter: v.optional(v.string()),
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
      v.object({
        filter: v.optional(v.picklist(['tv', 'movie', 'ova', 'special', 'ona', 'music'])),
        sfw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        unapproved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        continuing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        season: v.string(),
        filter: v.optional(v.picklist(['tv', 'movie', 'ova', 'special', 'ona', 'music'])),
        sfw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        unapproved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        continuing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        filter: v.optional(v.picklist(['tv', 'movie', 'ova', 'special', 'ona', 'music'])),
        sfw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        unapproved: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        continuing: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        type: v.optional(AnimeSearchQueryTypeSchema),
        filter: v.optional(TopAnimeFilterSchema),
        rating: v.optional(AnimeSearchQueryRatingSchema),
        sfw: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        type: v.optional(MangaSearchQueryTypeSchema),
        filter: v.optional(TopMangaFilterSchema),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        type: v.optional(TopReviewsTypeEnumSchema),
        preliminary: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        spoilers: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.intersect([
            v.partial(
              v.object({
                data: v.array(
                  v.union([
                    v.intersect([
                      v.partial(v.object({ user: UserMetaSchema })),
                      v.partial(v.object({ anime: AnimeMetaSchema })),
                      AnimeReviewSchema,
                    ]),
                    v.intersect([
                      v.partial(v.object({ user: UserMetaSchema })),
                      v.partial(v.object({ manga: MangaMetaSchema })),
                      MangaReviewSchema,
                    ]),
                  ]),
                ),
              }),
            ),
            PaginationSchema,
          ]),
        }),
      ),
    ),
  getUsersUsernameFull: oc
    .route({
      method: 'GET',
      path: '/users/{username}/full',
      tags: ['users'],
      successDescription: 'Returns complete user resource data',
    })
    .input(v.object({ username: v.string() }))
    .output(v.partial(v.object({ data: UserProfileFullSchema }))),
  getUsersUsername: oc
    .route({
      method: 'GET',
      path: '/users/{username}',
      tags: ['users'],
      successDescription: 'Returns user profile',
    })
    .input(v.object({ username: v.string() }))
    .output(v.partial(v.object({ data: UserProfileSchema }))),
  getUsersUsernameStatistics: oc
    .route({
      method: 'GET',
      path: '/users/{username}/statistics',
      tags: ['users'],
      successDescription: 'Returns user statistics',
    })
    .input(v.object({ username: v.string() }))
    .output(UserStatisticsSchema),
  getUsersUsernameFavorites: oc
    .route({
      method: 'GET',
      path: '/users/{username}/favorites',
      tags: ['users'],
      successDescription: 'Returns user favorites',
    })
    .input(v.object({ username: v.string() }))
    .output(v.partial(v.object({ data: UserFavoritesSchema }))),
  getUsersUsernameUserupdates: oc
    .route({
      method: 'GET',
      path: '/users/{username}/userupdates',
      tags: ['users'],
      successDescription: 'Returns user updates',
    })
    .input(v.object({ username: v.string() }))
    .output(UserUpdatesSchema),
  getUsersUsernameAbout: oc
    .route({
      method: 'GET',
      path: '/users/{username}/about',
      tags: ['users'],
      successDescription: 'Returns user about in raw HTML',
    })
    .input(v.object({ username: v.string() }))
    .output(UserAboutSchema),
  getUsersUsernameHistory: oc
    .route({
      method: 'GET',
      path: '/users/{username}/history',
      tags: ['users'],
      successDescription: 'Returns user history (past 30 days)',
    })
    .input(v.object({ username: v.string(), type: v.optional(v.picklist(['anime', 'manga'])) }))
    .output(UserHistorySchema),
  getUsersUsernameFriends: oc
    .route({
      method: 'GET',
      path: '/users/{username}/friends',
      tags: ['users'],
      successDescription: 'Returns user friends',
    })
    .input(
      v.object({
        username: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    .input(v.object({ username: v.string(), status: v.optional(UserAnimeListStatusFilterSchema) }))
    .output(v.any()),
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
    .input(v.object({ username: v.string(), status: v.optional(UserMangaListStatusFilterSchema) }))
    .output(v.any()),
  getUsersUsernameReviews: oc
    .route({
      method: 'GET',
      path: '/users/{username}/reviews',
      tags: ['users'],
      successDescription: 'Returns user reviews',
    })
    .input(
      v.object({
        username: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.intersect([
            v.partial(
              v.object({
                data: v.array(
                  v.union([
                    v.intersect([
                      v.partial(v.object({ user: UserMetaSchema })),
                      v.partial(v.object({ anime: AnimeMetaSchema })),
                      AnimeReviewSchema,
                    ]),
                    v.intersect([
                      v.partial(v.object({ user: UserMetaSchema })),
                      v.partial(v.object({ manga: MangaMetaSchema })),
                      MangaReviewSchema,
                    ]),
                  ]),
                ),
              }),
            ),
            PaginationSchema,
          ]),
        }),
      ),
    ),
  getUsersUsernameRecommendations: oc
    .route({
      method: 'GET',
      path: '/users/{username}/recommendations',
      tags: ['users'],
      successDescription: 'Returns Recent Anime Recommendations',
    })
    .input(
      v.object({
        username: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        username: v.string(),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
    .input(v.object({ username: v.string() }))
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
      v.object({
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
