import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: AnimeFullSchema.exactOptional() })),
  getAnimeId: oc
    .route({
      method: 'GET',
      path: '/anime/{id}',
      tags: ['anime'],
      successDescription: 'Returns anime resource',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: AnimeSchema.exactOptional() })),
  getAnimeIdCharacters: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/characters',
      tags: ['anime'],
      successDescription: 'Returns anime characters resource',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        episode: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: AnimeEpisodeSchema.exactOptional() })),
  getAnimeIdNews: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/news',
      tags: ['anime'],
      successDescription: 'Returns a list of news articles related to the entry',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        filter: z.enum(['all', 'episode', 'other']).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        preliminary: z.stringbool().exactOptional(),
        spoilers: z.stringbool().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: z.array(RelationSchema).exactOptional() })),
  getAnimeIdThemes: oc
    .route({
      method: 'GET',
      path: '/anime/{id}/themes',
      tags: ['anime'],
      successDescription: 'Returns anime themes',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: CharacterFullSchema.exactOptional() })),
  getCharactersId: oc
    .route({
      method: 'GET',
      path: '/characters/{id}',
      tags: ['characters'],
      successDescription: 'Returns character resource',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: CharacterSchema.exactOptional() })),
  getCharactersIdAnime: oc
    .route({
      method: 'GET',
      path: '/characters/{id}/anime',
      tags: ['characters'],
      successDescription: 'Returns anime that character is in',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: ClubSchema.exactOptional() })),
  getClubsIdMembers: oc
    .route({
      method: 'GET',
      path: '/clubs/{id}/members',
      tags: ['clubs'],
      successDescription: 'Returns Club Members Resource',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, ClubMemberSchema)),
  getClubsIdStaff: oc
    .route({
      method: 'GET',
      path: '/clubs/{id}/staff',
      tags: ['clubs'],
      successDescription: 'Returns Club Staff',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .input(z.object({ filter: GenreQueryFilterSchema.exactOptional() }))
    .output(GenresSchema),
  getGenresManga: oc
    .route({
      method: 'GET',
      path: '/genres/manga',
      tags: ['genres'],
      successDescription: 'Returns entry genres, explicit_genres, themes and demographics',
    })
    .input(z.object({ filter: GenreQueryFilterSchema.exactOptional() }))
    .output(GenresSchema),
  getMagazines: oc
    .route({
      method: 'GET',
      path: '/magazines',
      tags: ['magazines'],
      successDescription: 'Returns magazines collection',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        order_by: MagazinesQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: MangaFullSchema.exactOptional() })),
  getMangaId: oc
    .route({
      method: 'GET',
      path: '/manga/{id}',
      tags: ['manga'],
      successDescription: 'Returns pictures related to the entry',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: MangaSchema.exactOptional() })),
  getMangaIdCharacters: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/characters',
      tags: ['manga'],
      successDescription: 'Returns manga characters resource',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        filter: z.enum(['all', 'episode', 'other']).exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        preliminary: z.stringbool().exactOptional(),
        spoilers: z.stringbool().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: z.array(RelationSchema).exactOptional() })),
  getMangaIdExternal: oc
    .route({
      method: 'GET',
      path: '/manga/{id}/external',
      tags: ['manga'],
      successDescription: 'Returns manga external links',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: PersonFullSchema.exactOptional() })),
  getPeopleId: oc
    .route({
      method: 'GET',
      path: '/people/{id}',
      tags: ['people'],
      successDescription: 'Returns pictures related to the entry',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: PersonSchema.exactOptional() })),
  getPeopleIdAnime: oc
    .route({
      method: 'GET',
      path: '/people/{id}/anime',
      tags: ['people'],
      successDescription: "Returns person's anime staff positions",
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: ProducerSchema.exactOptional() })),
  getProducersIdFull: oc
    .route({
      method: 'GET',
      path: '/producers/{id}/full',
      tags: ['producers'],
      successDescription: 'Returns producer resource',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: ProducerFullSchema.exactOptional() })),
  getProducersIdExternal: oc
    .route({
      method: 'GET',
      path: '/producers/{id}/external',
      tags: ['producers'],
      successDescription: "Returns producer's external links",
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .output(z.object({ data: AnimeSchema.exactOptional() })),
  getRandomManga: oc
    .route({
      method: 'GET',
      path: '/random/manga',
      tags: ['random'],
      successDescription: 'Returns a random manga resource',
    })
    .output(z.object({ data: MangaSchema.exactOptional() })),
  getRandomCharacters: oc
    .route({
      method: 'GET',
      path: '/random/characters',
      tags: ['random'],
      successDescription: 'Returns a random character resource',
    })
    .output(z.object({ data: CharacterSchema.exactOptional() })),
  getRandomPeople: oc
    .route({
      method: 'GET',
      path: '/random/people',
      tags: ['random'],
      successDescription: 'Returns a random person resource',
    })
    .output(z.object({ data: PersonSchema.exactOptional() })),
  getRandomUsers: oc
    .route({
      method: 'GET',
      path: '/random/users',
      tags: ['random'],
      successDescription: 'Returns a random user profile resource',
    })
    .output(z.object({ data: UserProfileSchema.exactOptional() })),
  getRecommendationsAnime: oc
    .route({
      method: 'GET',
      path: '/recommendations/anime',
      tags: ['recommendations'],
      successDescription: 'Returns recent anime recommendations',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        preliminary: z.stringbool().exactOptional(),
        spoilers: z.stringbool().exactOptional(),
      }),
    )
    .output(z.any()),
  getReviewsManga: oc
    .route({
      method: 'GET',
      path: '/reviews/manga',
      tags: ['reviews'],
      successDescription: 'Returns recent manga reviews',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        preliminary: z.stringbool().exactOptional(),
        spoilers: z.stringbool().exactOptional(),
      }),
    )
    .output(z.any()),
  getSchedules: oc
    .route({
      method: 'GET',
      path: '/schedules',
      tags: ['schedules'],
      successDescription: 'Returns weekly schedule',
    })
    .input(
      z.object({
        filter: z
          .enum([
            'monday',
            'tuesday',
            'wednesday',
            'thursday',
            'friday',
            'saturday',
            'sunday',
            'unknown',
            'other',
          ])
          .exactOptional(),
        kids: z.enum(['true', 'false']).exactOptional(),
        sfw: z.enum(['true', 'false']).exactOptional(),
        unapproved: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        unapproved: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        type: AnimeSearchQueryTypeSchema.exactOptional(),
        score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        status: AnimeSearchQueryStatusSchema.exactOptional(),
        rating: AnimeSearchQueryRatingSchema.exactOptional(),
        sfw: z.stringbool().exactOptional(),
        genres: z.string().exactOptional(),
        genres_exclude: z.string().exactOptional(),
        order_by: AnimeSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
        producers: z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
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
      z.object({
        unapproved: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        type: MangaSearchQueryTypeSchema.exactOptional(),
        score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        min_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_score: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        status: MangaSearchQueryStatusSchema.exactOptional(),
        sfw: z.stringbool().exactOptional(),
        genres: z.string().exactOptional(),
        genres_exclude: z.string().exactOptional(),
        order_by: MangaSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
        magazines: z.string().exactOptional(),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        order_by: PeopleSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        order_by: CharactersSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        gender: UsersSearchQueryGenderSchema.exactOptional(),
        location: z.string().exactOptional(),
        maxAge: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        minAge: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: UserByIdSchema.exactOptional() })),
  getClubs: oc
    .route({
      method: 'GET',
      path: '/clubs',
      tags: ['clubs'],
      successDescription: 'Returns search results for clubs',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        type: ClubSearchQueryTypeSchema.exactOptional(),
        category: ClubSearchQueryCategorySchema.exactOptional(),
        order_by: ClubSearchQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        order_by: ProducersQueryOrderbySchema.exactOptional(),
        sort: SearchQuerySortSchema.exactOptional(),
        letter: z.string().exactOptional(),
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
      z.object({
        filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
        sfw: z.stringbool().exactOptional(),
        unapproved: z.stringbool().exactOptional(),
        continuing: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        year: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        season: z.string(),
        filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
        sfw: z.stringbool().exactOptional(),
        unapproved: z.stringbool().exactOptional(),
        continuing: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        filter: z.enum(['tv', 'movie', 'ova', 'special', 'ona', 'music']).exactOptional(),
        sfw: z.stringbool().exactOptional(),
        unapproved: z.stringbool().exactOptional(),
        continuing: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        type: AnimeSearchQueryTypeSchema.exactOptional(),
        filter: TopAnimeFilterSchema.exactOptional(),
        rating: AnimeSearchQueryRatingSchema.exactOptional(),
        sfw: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        type: MangaSearchQueryTypeSchema.exactOptional(),
        filter: TopMangaFilterSchema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        type: TopReviewsTypeEnumSchema.exactOptional(),
        preliminary: z.stringbool().exactOptional(),
        spoilers: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .intersection(
            z.object({
              data: z
                .array(
                  z.union([
                    z.intersection(
                      z.intersection(
                        z.object({ user: UserMetaSchema.exactOptional() }),
                        z.object({ anime: AnimeMetaSchema.exactOptional() }),
                      ),
                      AnimeReviewSchema,
                    ),
                    z.intersection(
                      z.intersection(
                        z.object({ user: UserMetaSchema.exactOptional() }),
                        z.object({ manga: MangaMetaSchema.exactOptional() }),
                      ),
                      MangaReviewSchema,
                    ),
                  ]),
                )
                .exactOptional(),
            }),
            PaginationSchema,
          )
          .exactOptional(),
      }),
    ),
  getUsersUsernameFull: oc
    .route({
      method: 'GET',
      path: '/users/{username}/full',
      tags: ['users'],
      successDescription: 'Returns complete user resource data',
    })
    .input(z.object({ username: z.string() }))
    .output(z.object({ data: UserProfileFullSchema.exactOptional() })),
  getUsersUsername: oc
    .route({
      method: 'GET',
      path: '/users/{username}',
      tags: ['users'],
      successDescription: 'Returns user profile',
    })
    .input(z.object({ username: z.string() }))
    .output(z.object({ data: UserProfileSchema.exactOptional() })),
  getUsersUsernameStatistics: oc
    .route({
      method: 'GET',
      path: '/users/{username}/statistics',
      tags: ['users'],
      successDescription: 'Returns user statistics',
    })
    .input(z.object({ username: z.string() }))
    .output(UserStatisticsSchema),
  getUsersUsernameFavorites: oc
    .route({
      method: 'GET',
      path: '/users/{username}/favorites',
      tags: ['users'],
      successDescription: 'Returns user favorites',
    })
    .input(z.object({ username: z.string() }))
    .output(z.object({ data: UserFavoritesSchema.exactOptional() })),
  getUsersUsernameUserupdates: oc
    .route({
      method: 'GET',
      path: '/users/{username}/userupdates',
      tags: ['users'],
      successDescription: 'Returns user updates',
    })
    .input(z.object({ username: z.string() }))
    .output(UserUpdatesSchema),
  getUsersUsernameAbout: oc
    .route({
      method: 'GET',
      path: '/users/{username}/about',
      tags: ['users'],
      successDescription: 'Returns user about in raw HTML',
    })
    .input(z.object({ username: z.string() }))
    .output(UserAboutSchema),
  getUsersUsernameHistory: oc
    .route({
      method: 'GET',
      path: '/users/{username}/history',
      tags: ['users'],
      successDescription: 'Returns user history (past 30 days)',
    })
    .input(z.object({ username: z.string(), type: z.enum(['anime', 'manga']).exactOptional() }))
    .output(UserHistorySchema),
  getUsersUsernameFriends: oc
    .route({
      method: 'GET',
      path: '/users/{username}/friends',
      tags: ['users'],
      successDescription: 'Returns user friends',
    })
    .input(
      z.object({
        username: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(
      z.object({ username: z.string(), status: UserAnimeListStatusFilterSchema.exactOptional() }),
    )
    .output(z.any()),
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
    .input(
      z.object({ username: z.string(), status: UserMangaListStatusFilterSchema.exactOptional() }),
    )
    .output(z.any()),
  getUsersUsernameReviews: oc
    .route({
      method: 'GET',
      path: '/users/{username}/reviews',
      tags: ['users'],
      successDescription: 'Returns user reviews',
    })
    .input(
      z.object({
        username: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .intersection(
            z.object({
              data: z
                .array(
                  z.union([
                    z.intersection(
                      z.intersection(
                        z.object({ user: UserMetaSchema.exactOptional() }),
                        z.object({ anime: AnimeMetaSchema.exactOptional() }),
                      ),
                      AnimeReviewSchema,
                    ),
                    z.intersection(
                      z.intersection(
                        z.object({ user: UserMetaSchema.exactOptional() }),
                        z.object({ manga: MangaMetaSchema.exactOptional() }),
                      ),
                      MangaReviewSchema,
                    ),
                  ]),
                )
                .exactOptional(),
            }),
            PaginationSchema,
          )
          .exactOptional(),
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
      z.object({
        username: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        username: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ username: z.string() }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
