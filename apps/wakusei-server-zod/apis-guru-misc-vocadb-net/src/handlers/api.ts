import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActivityEntryForApiContractPartialFindResultSchema,
  ActivityEntryOptionalFieldsSchema,
  ActivityEntrySortRuleSchema,
  AdvancedSearchFilterParamsSchema,
  AlbumForApiContractPartialFindResultSchema,
  AlbumForApiContractSchema,
  AlbumForUserForApiContractPartialFindResultSchema,
  AlbumForUserForApiContractSchema,
  AlbumOptionalFieldsSchema,
  AlbumReviewContractSchema,
  AlbumSortRuleSchema,
  ArtistAlbumParticipationStatusSchema,
  ArtistForApiContractPartialFindResultSchema,
  ArtistForApiContractSchema,
  ArtistForUserForApiContractPartialFindResultSchema,
  ArtistForUserForApiContractSchema,
  ArtistOptionalFieldsSchema,
  ArtistRelationsFieldsSchema,
  ArtistSortRuleSchema,
  ArtistTypeSchema,
  CommentForApiContractPartialFindResultSchema,
  CommentForApiContractSchema,
  CommentOptionalFieldsSchema,
  CommentSortRuleSchema,
  ContentLanguagePreferenceSchema,
  DiscTypeSchema,
  DiscussionFolderContractSchema,
  DiscussionFolderOptionalFieldsSchema,
  DiscussionTopicContractPartialFindResultSchema,
  DiscussionTopicContractSchema,
  DiscussionTopicOptionalFieldsSchema,
  DiscussionTopicSortRuleSchema,
  DistanceUnitSchema,
  EntryEditDataContractSchema,
  EntryEditEventSchema,
  EntryForApiContractPartialFindResultSchema,
  EntryForApiContractSchema,
  EntryOptionalFieldsSchema,
  EntrySortRuleSchema,
  EntryStatusSchema,
  EntryTypeSchema,
  EntryTypesSchema,
  EventCategorySchema,
  EventReportTypeSchema,
  EventSortRuleSchema,
  LogicalGroupingSchema,
  LyricsForSongContractSchema,
  MediaTypeSchema,
  NameMatchModeSchema,
  PVForSongContractPartialFindResultSchema,
  PVServiceSchema,
  PVServicesSchema,
  PurchaseStatusSchema,
  PurchaseStatusesSchema,
  RatedSongForUserForApiContractPartialFindResultSchema,
  RatedSongForUserForApiContractSchema,
  RatedSongForUserSortRuleSchema,
  RelatedSongsContractSchema,
  ReleaseEventForApiContractPartialFindResultSchema,
  ReleaseEventForApiContractSchema,
  ReleaseEventOptionalFieldsSchema,
  ReleaseEventSeriesForApiContractPartialFindResultSchema,
  ReleaseEventSeriesForApiContractSchema,
  ReleaseEventSeriesForEditForApiContractSchema,
  ReleaseEventSeriesOptionalFieldsSchema,
  SongForApiContractPartialFindResultSchema,
  SongForApiContractSchema,
  SongInAlbumForApiContractSchema,
  SongInListForApiContractPartialFindResultSchema,
  SongListFeaturedCategorySchema,
  SongListForApiContractPartialFindResultSchema,
  SongListForEditForApiContractSchema,
  SongListOptionalFieldsSchema,
  SongListSortRuleSchema,
  SongOptionalFieldsSchema,
  SongSortRuleSchema,
  SongVocalistSelectionSchema,
  SongVoteRatingSchema,
  SortDirectionSchema,
  TagBaseContractSchema,
  TagForApiContractPartialFindResultSchema,
  TagForApiContractSchema,
  TagOptionalFieldsSchema,
  TagReportTypeSchema,
  TagSortRuleSchema,
  TagTargetTypesSchema,
  TopSongsDateFilterTypeSchema,
  UserEventRelationshipTypeSchema,
  UserForApiContractPartialFindResultSchema,
  UserForApiContractSchema,
  UserGroupIdSchema,
  UserInboxTypeSchema,
  UserMessageContractPartialFindResultSchema,
  UserMessageContractSchema,
  UserOptionalFieldsSchema,
  UserReportTypeSchema,
  UserSortRuleSchema,
  VenueForApiContractPartialFindResultSchema,
  VenueOptionalFieldsSchema,
  VenueReportTypeSchema,
  VenueSortRuleSchema,
} from '../components'

export const getApiActivityEntries = os
  .route({
    method: 'GET',
    path: '/api/activityEntries',
    tags: ['ActivityEntryApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      before: z.iso.datetime({ offset: true }).exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      userId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      editEvent: EntryEditEventSchema.exactOptional(),
      entryType: EntryTypeSchema.exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(50)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      fields: ActivityEntryOptionalFieldsSchema.exactOptional(),
      entryFields: EntryOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
      sortRule: ActivityEntrySortRuleSchema.exactOptional(),
    }),
  )
  .output(ActivityEntryForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbums = os
  .route({ method: 'GET', path: '/api/albums', tags: ['AlbumApi'], successDescription: 'Success' })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      discTypes: DiscTypeSchema.exactOptional(),
      'tagName[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'tagId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      childTags: z.stringbool().default(false).exactOptional(),
      'artistId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      artistParticipationStatus: ArtistAlbumParticipationStatusSchema.exactOptional(),
      childVoicebanks: z.stringbool().default(false).exactOptional(),
      includeMembers: z.stringbool().default(false).exactOptional(),
      barcode: z.string().exactOptional(),
      status: EntryStatusSchema.exactOptional(),
      releaseDateAfter: z.iso.datetime({ offset: true }).exactOptional(),
      releaseDateBefore: z.iso.datetime({ offset: true }).exactOptional(),
      advancedFilters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdvancedSearchFilterParamsSchema),
        )
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: AlbumSortRuleSchema.exactOptional(),
      preferAccurateMatches: z.stringbool().default(false).exactOptional(),
      deleted: z.stringbool().default(false).exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      fields: AlbumOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(AlbumForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAlbumsCommentsCommentId = os
  .route({
    method: 'POST',
    path: '/api/albums/comments/{commentId}',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      id: z.int32().exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAlbumsCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/api/albums/comments/{commentId}',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsNames = os
  .route({
    method: 'GET',
    path: '/api/albums/names',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(15)
        .exactOptional(),
    }),
  )
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsNew = os
  .route({
    method: 'GET',
    path: '/api/albums/new',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
      fields: AlbumOptionalFieldsSchema.exactOptional(),
    }),
  )
  .output(z.array(AlbumForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsTop = os
  .route({
    method: 'GET',
    path: '/api/albums/top',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      'ignoreIds[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
      fields: AlbumOptionalFieldsSchema.exactOptional(),
    }),
  )
  .output(z.array(AlbumForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsId = os
  .route({
    method: 'GET',
    path: '/api/albums/{id}',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: AlbumOptionalFieldsSchema.exactOptional(),
      songFields: SongOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(AlbumForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAlbumsId = os
  .route({
    method: 'DELETE',
    path: '/api/albums/{id}',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      notes: z.string().default('').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsIdComments = os
  .route({
    method: 'GET',
    path: '/api/albums/{id}/comments',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(CommentForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAlbumsIdComments = os
  .route({
    method: 'POST',
    path: '/api/albums/{id}/comments',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .output(CommentForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsIdReviews = os
  .route({
    method: 'GET',
    path: '/api/albums/{id}/reviews',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      languageCode: z.string().exactOptional(),
    }),
  )
  .output(z.array(AlbumReviewContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAlbumsIdReviews = os
  .route({
    method: 'POST',
    path: '/api/albums/{id}/reviews',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      albumId: z.int32().exactOptional(),
      date: z.iso.datetime({ offset: true }).exactOptional(),
      languageCode: z.string().nullable().exactOptional(),
      text: z.string().nullable().exactOptional(),
      title: z.string().nullable().exactOptional(),
      user: UserForApiContractSchema.exactOptional(),
    }),
  )
  .output(AlbumReviewContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAlbumsIdReviewsReviewId = os
  .route({
    method: 'DELETE',
    path: '/api/albums/{id}/reviews/{reviewId}',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      reviewId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      id: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsIdTracks = os
  .route({
    method: 'GET',
    path: '/api/albums/{id}/tracks',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: SongOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(z.array(SongInAlbumForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsIdTracksFields = os
  .route({
    method: 'GET',
    path: '/api/albums/{id}/tracks/fields',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      'field[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      discNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(z.array(z.record(z.string(), z.string())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsIdUserCollections = os
  .route({
    method: 'GET',
    path: '/api/albums/{id}/user-collections',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(z.array(AlbumForUserForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArtists = os
  .route({
    method: 'GET',
    path: '/api/artists',
    tags: ['ArtistApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      artistTypes: z.string().exactOptional(),
      allowBaseVoicebanks: z.stringbool().default(true).exactOptional(),
      'tagName[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'tagId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      childTags: z.stringbool().default(false).exactOptional(),
      followedByUserId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      status: EntryStatusSchema.exactOptional(),
      advancedFilters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdvancedSearchFilterParamsSchema),
        )
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: ArtistSortRuleSchema.exactOptional(),
      preferAccurateMatches: z.stringbool().default(false).exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      fields: ArtistOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(ArtistForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiArtistsCommentsCommentId = os
  .route({
    method: 'POST',
    path: '/api/artists/comments/{commentId}',
    tags: ['ArtistApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      id: z.int32().exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiArtistsCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/api/artists/comments/{commentId}',
    tags: ['ArtistApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArtistsNames = os
  .route({
    method: 'GET',
    path: '/api/artists/names',
    tags: ['ArtistApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(15)
        .exactOptional(),
    }),
  )
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArtistsId = os
  .route({
    method: 'GET',
    path: '/api/artists/{id}',
    tags: ['ArtistApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: ArtistOptionalFieldsSchema.exactOptional(),
      relations: ArtistRelationsFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(ArtistForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiArtistsId = os
  .route({
    method: 'DELETE',
    path: '/api/artists/{id}',
    tags: ['ArtistApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      notes: z.string().default('').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArtistsIdComments = os
  .route({
    method: 'GET',
    path: '/api/artists/{id}/comments',
    tags: ['ArtistApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(CommentForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiArtistsIdComments = os
  .route({
    method: 'POST',
    path: '/api/artists/{id}/comments',
    tags: ['ArtistApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .output(CommentForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiComments = os
  .route({
    method: 'GET',
    path: '/api/comments',
    tags: ['CommentApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      before: z.iso.datetime({ offset: true }).exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      userId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      entryType: EntryTypeSchema.exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(50)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      fields: CommentOptionalFieldsSchema.exactOptional(),
      entryFields: EntryOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
      sortRule: CommentSortRuleSchema.exactOptional(),
    }),
  )
  .output(CommentForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCommentsEntryTypeComments = os
  .route({
    method: 'GET',
    path: '/api/comments/{entryType}-comments',
    tags: ['CommentApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      entryType: EntryTypeSchema,
      entryId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(CommentForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCommentsEntryTypeComments = os
  .route({
    method: 'POST',
    path: '/api/comments/{entryType}-comments',
    tags: ['CommentApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      entryType: EntryTypeSchema,
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      id: z.int32().exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .output(CommentForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCommentsEntryTypeCommentsCommentId = os
  .route({
    method: 'POST',
    path: '/api/comments/{entryType}-comments/{commentId}',
    tags: ['CommentApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      entryType: EntryTypeSchema,
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      id: z.int32().exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiCommentsEntryTypeCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/api/comments/{entryType}-comments/{commentId}',
    tags: ['CommentApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      entryType: EntryTypeSchema,
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDiscussionsCommentsCommentId = os
  .route({
    method: 'POST',
    path: '/api/discussions/comments/{commentId}',
    tags: ['DiscussionApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      id: z.int32().exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDiscussionsCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/api/discussions/comments/{commentId}',
    tags: ['DiscussionApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDiscussionsFolders = os
  .route({
    method: 'GET',
    path: '/api/discussions/folders',
    tags: ['DiscussionApi'],
    successDescription: 'Success',
  })
  .input(z.object({ fields: DiscussionFolderOptionalFieldsSchema.exactOptional() }))
  .output(z.array(DiscussionFolderContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDiscussionsFolders = os
  .route({
    method: 'POST',
    path: '/api/discussions/folders',
    tags: ['DiscussionApi'],
    successDescription: 'Success',
  })
  .input(DiscussionFolderContractSchema)
  .output(DiscussionFolderContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDiscussionsFoldersFolderIdTopics = os
  .route({
    method: 'GET',
    path: '/api/discussions/folders/{folderId}/topics',
    tags: ['DiscussionApi'],
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      folderId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: DiscussionTopicOptionalFieldsSchema.exactOptional(),
    }),
  )
  .output(z.array(DiscussionTopicContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDiscussionsFoldersFolderIdTopics = os
  .route({
    method: 'POST',
    path: '/api/discussions/folders/{folderId}/topics',
    tags: ['DiscussionApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      folderId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      commentCount: z.int32().exactOptional(),
      comments: z.array(CommentForApiContractSchema).nullable().exactOptional(),
      content: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      id: z.int32().exactOptional(),
      lastComment: CommentForApiContractSchema.exactOptional(),
      locked: z.boolean().exactOptional(),
      name: z.string().nullable().exactOptional(),
    }),
  )
  .output(DiscussionTopicContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDiscussionsTopics = os
  .route({
    method: 'GET',
    path: '/api/discussions/topics',
    tags: ['DiscussionApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      folderId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: DiscussionTopicSortRuleSchema.exactOptional(),
      fields: DiscussionTopicOptionalFieldsSchema.exactOptional(),
    }),
  )
  .output(DiscussionTopicContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDiscussionsTopicsTopicId = os
  .route({
    method: 'GET',
    path: '/api/discussions/topics/{topicId}',
    tags: ['DiscussionApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      topicId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: DiscussionTopicOptionalFieldsSchema.exactOptional(),
    }),
  )
  .output(DiscussionTopicContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDiscussionsTopicsTopicId = os
  .route({
    method: 'POST',
    path: '/api/discussions/topics/{topicId}',
    tags: ['DiscussionApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      topicId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      commentCount: z.int32().exactOptional(),
      comments: z.array(CommentForApiContractSchema).nullable().exactOptional(),
      content: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      folderId: z.int32().exactOptional(),
      id: z.int32().exactOptional(),
      lastComment: CommentForApiContractSchema.exactOptional(),
      locked: z.boolean().exactOptional(),
      name: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDiscussionsTopicsTopicId = os
  .route({
    method: 'DELETE',
    path: '/api/discussions/topics/{topicId}',
    tags: ['DiscussionApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      topicId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDiscussionsTopicsTopicIdComments = os
  .route({
    method: 'POST',
    path: '/api/discussions/topics/{topicId}/comments',
    tags: ['DiscussionApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      topicId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      id: z.int32().exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .output(CommentForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEntries = os
  .route({ method: 'GET', path: '/api/entries', tags: ['EntryApi'], successDescription: 'Success' })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      'tagName[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'tagId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      childTags: z.stringbool().default(false).exactOptional(),
      entryTypes: EntryTypesSchema.exactOptional(),
      status: EntryStatusSchema.exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: EntrySortRuleSchema.exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      fields: EntryOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(EntryForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEntriesNames = os
  .route({
    method: 'GET',
    path: '/api/entries/names',
    tags: ['EntryApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEntryTypesEntryTypeSubTypeTag = os
  .route({
    method: 'GET',
    path: '/api/entry-types/{entryType}/{subType}/tag',
    tags: ['EntryTypesApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      entryType: EntryTypeSchema,
      subType: z.string(),
      fields: TagOptionalFieldsSchema.exactOptional(),
    }),
  )
  .output(TagForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPvsForSongs = os
  .route({
    method: 'GET',
    path: '/api/pvs/for-songs',
    tags: ['PVApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      author: z.string().exactOptional(),
      service: PVServiceSchema.exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(PVForSongContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReleaseEventSeries = os
  .route({
    method: 'GET',
    path: '/api/releaseEventSeries',
    tags: ['ReleaseEventSeriesApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      fields: ReleaseEventSeriesOptionalFieldsSchema.exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(ReleaseEventSeriesForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReleaseEventSeriesId = os
  .route({
    method: 'GET',
    path: '/api/releaseEventSeries/{id}',
    tags: ['ReleaseEventSeriesApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: ReleaseEventSeriesOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(ReleaseEventSeriesForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiReleaseEventSeriesId = os
  .route({
    method: 'DELETE',
    path: '/api/releaseEventSeries/{id}',
    tags: ['ReleaseEventSeriesApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      notes: z.string().default('').exactOptional(),
      hardDelete: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReleaseEventSeriesIdForEdit = os
  .route({
    method: 'GET',
    path: '/api/releaseEventSeries/{id}/for-edit',
    tags: ['ReleaseEventSeriesApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ReleaseEventSeriesForEditForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReleaseEvents = os
  .route({
    method: 'GET',
    path: '/api/releaseEvents',
    tags: ['ReleaseEventApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      seriesId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      afterDate: z.iso.datetime({ offset: true }).exactOptional(),
      beforeDate: z.iso.datetime({ offset: true }).exactOptional(),
      category: EventCategorySchema.exactOptional(),
      userCollectionId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      'tagId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      childTags: z.stringbool().default(false).exactOptional(),
      'artistId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      childVoicebanks: z.stringbool().default(false).exactOptional(),
      includeMembers: z.stringbool().default(false).exactOptional(),
      status: EntryStatusSchema.exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: EventSortRuleSchema.exactOptional(),
      fields: ReleaseEventOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
      sortDirection: SortDirectionSchema.exactOptional(),
    }),
  )
  .output(ReleaseEventForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReleaseEventsNames = os
  .route({
    method: 'GET',
    path: '/api/releaseEvents/names',
    tags: ['ReleaseEventApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReleaseEventsEventIdAlbums = os
  .route({
    method: 'GET',
    path: '/api/releaseEvents/{eventId}/albums',
    tags: ['ReleaseEventApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      eventId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: AlbumOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(z.array(AlbumForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReleaseEventsEventIdPublishedSongs = os
  .route({
    method: 'GET',
    path: '/api/releaseEvents/{eventId}/published-songs',
    tags: ['ReleaseEventApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      eventId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: SongOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(z.array(SongForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiReleaseEventsEventIdReports = os
  .route({
    method: 'POST',
    path: '/api/releaseEvents/{eventId}/reports',
    tags: ['ReleaseEventApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      eventId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportType: EventReportTypeSchema.exactOptional(),
      notes: z.string().exactOptional(),
      versionNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReleaseEventsId = os
  .route({
    method: 'GET',
    path: '/api/releaseEvents/{id}',
    tags: ['ReleaseEventApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: ReleaseEventOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(ReleaseEventForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiReleaseEventsId = os
  .route({
    method: 'DELETE',
    path: '/api/releaseEvents/{id}',
    tags: ['ReleaseEventApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      notes: z.string().default('').exactOptional(),
      hardDelete: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiResourcesCultureCode = os
  .route({
    method: 'GET',
    path: '/api/resources/{cultureCode}',
    tags: ['ResourcesApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      cultureCode: z.string(),
      'setNames[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.record(z.string(), z.record(z.string(), z.string())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSongLists = os
  .route({
    method: 'POST',
    path: '/api/songLists',
    tags: ['SongListApi'],
    successDescription: 'Success',
  })
  .input(SongListForEditForApiContractSchema)
  .output(z.int32())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSongListsCommentsCommentId = os
  .route({
    method: 'POST',
    path: '/api/songLists/comments/{commentId}',
    tags: ['SongListApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      id: z.int32().exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSongListsCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/api/songLists/comments/{commentId}',
    tags: ['SongListApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongListsFeatured = os
  .route({
    method: 'GET',
    path: '/api/songLists/featured',
    tags: ['SongListApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      'tagId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      childTags: z.stringbool().default(false).exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: SongListSortRuleSchema.exactOptional(),
      fields: SongListOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(SongListForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongListsFeaturedNames = os
  .route({
    method: 'GET',
    path: '/api/songLists/featured/names',
    tags: ['SongListApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      featuredCategory: SongListFeaturedCategorySchema.exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSongListsId = os
  .route({
    method: 'DELETE',
    path: '/api/songLists/{id}',
    tags: ['SongListApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      notes: z.string().default('').exactOptional(),
      hardDelete: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongListsListIdComments = os
  .route({
    method: 'GET',
    path: '/api/songLists/{listId}/comments',
    tags: ['SongListApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      listId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(CommentForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSongListsListIdComments = os
  .route({
    method: 'POST',
    path: '/api/songLists/{listId}/comments',
    tags: ['SongListApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      listId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      id: z.int32().exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .output(CommentForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongListsListIdSongs = os
  .route({
    method: 'GET',
    path: '/api/songLists/{listId}/songs',
    tags: ['SongListApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      listId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      query: z.string().default('').exactOptional(),
      songTypes: z.string().exactOptional(),
      pvServices: PVServicesSchema.exactOptional(),
      'tagId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      'artistId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      childVoicebanks: z.stringbool().default(false).exactOptional(),
      advancedFilters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdvancedSearchFilterParamsSchema),
        )
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: SongSortRuleSchema.exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      fields: SongOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(SongInListForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongs = os
  .route({ method: 'GET', path: '/api/songs', tags: ['SongApi'], successDescription: 'Success' })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      songTypes: z.string().exactOptional(),
      afterDate: z.iso.datetime({ offset: true }).exactOptional(),
      beforeDate: z.iso.datetime({ offset: true }).exactOptional(),
      'tagName[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'tagId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      childTags: z.stringbool().default(false).exactOptional(),
      unifyTypesAndTags: z.stringbool().default(false).exactOptional(),
      'artistId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      artistParticipationStatus: ArtistAlbumParticipationStatusSchema.exactOptional(),
      childVoicebanks: z.stringbool().default(false).exactOptional(),
      includeMembers: z.stringbool().default(false).exactOptional(),
      onlyWithPvs: z.stringbool().default(false).exactOptional(),
      pvServices: PVServicesSchema.exactOptional(),
      since: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      minScore: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      userCollectionId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      releaseEventId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      parentSongId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      status: EntryStatusSchema.exactOptional(),
      advancedFilters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdvancedSearchFilterParamsSchema),
        )
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: SongSortRuleSchema.exactOptional(),
      preferAccurateMatches: z.stringbool().default(false).exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      fields: SongOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
      minMilliBpm: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxMilliBpm: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      minLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      maxLength: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(SongForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsByPv = os
  .route({
    method: 'GET',
    path: '/api/songs/byPv',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      pvService: PVServiceSchema.exactOptional(),
      pvId: z.string().exactOptional(),
      fields: SongOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(SongForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSongsCommentsCommentId = os
  .route({
    method: 'POST',
    path: '/api/songs/comments/{commentId}',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      id: z.int32().exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSongsCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/api/songs/comments/{commentId}',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsHighlighted = os
  .route({
    method: 'GET',
    path: '/api/songs/highlighted',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
      fields: SongOptionalFieldsSchema.exactOptional(),
    }),
  )
  .output(z.array(SongForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsLyricsLyricsId = os
  .route({
    method: 'GET',
    path: '/api/songs/lyrics/{lyricsId}',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      lyricsId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(LyricsForSongContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsNames = os
  .route({
    method: 'GET',
    path: '/api/songs/names',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(15)
        .exactOptional(),
    }),
  )
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsTopRated = os
  .route({
    method: 'GET',
    path: '/api/songs/top-rated',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      durationHours: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      startDate: z.iso.datetime({ offset: true }).exactOptional(),
      filterBy: TopSongsDateFilterTypeSchema.exactOptional(),
      vocalist: SongVocalistSelectionSchema.exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(25)
        .exactOptional(),
      fields: SongOptionalFieldsSchema.exactOptional(),
      languagePreference: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(z.array(SongForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsId = os
  .route({
    method: 'GET',
    path: '/api/songs/{id}',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: SongOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(SongForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSongsId = os
  .route({
    method: 'DELETE',
    path: '/api/songs/{id}',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      notes: z.string().default('').exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsIdComments = os
  .route({
    method: 'GET',
    path: '/api/songs/{id}/comments',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(CommentForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSongsIdComments = os
  .route({
    method: 'POST',
    path: '/api/songs/{id}/comments',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .output(CommentForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsIdDerived = os
  .route({
    method: 'GET',
    path: '/api/songs/{id}/derived',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: SongOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(z.array(SongForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsIdRatings = os
  .route({
    method: 'GET',
    path: '/api/songs/{id}/ratings',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      userFields: UserOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(z.array(RatedSongForUserForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSongsIdRatings = os
  .route({
    method: 'POST',
    path: '/api/songs/{id}/ratings',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      rating: SongVoteRatingSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsIdRelated = os
  .route({
    method: 'GET',
    path: '/api/songs/{id}/related',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: SongOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(RelatedSongsContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTags = os
  .route({ method: 'GET', path: '/api/tags', tags: ['TagApi'], successDescription: 'Success' })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      allowChildren: z.stringbool().default(true).exactOptional(),
      categoryName: z.string().default('').exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      sort: TagSortRuleSchema.exactOptional(),
      preferAccurateMatches: z.stringbool().default(false).exactOptional(),
      fields: TagOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
      target: TagTargetTypesSchema.exactOptional(),
    }),
  )
  .output(TagForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTags = os
  .route({ method: 'POST', path: '/api/tags', tags: ['TagApi'], successDescription: 'Success' })
  .input(z.object({ name: z.string().exactOptional() }))
  .output(TagBaseContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsByNameName = os
  .route({
    method: 'GET',
    path: '/api/tags/byName/{name}',
    tags: ['TagApi'],
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z.string(),
      fields: TagOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(TagForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsCategoryNames = os
  .route({
    method: 'GET',
    path: '/api/tags/categoryNames',
    tags: ['TagApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
    }),
  )
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTagsCommentsCommentId = os
  .route({
    method: 'POST',
    path: '/api/tags/comments/{commentId}',
    tags: ['TagApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      id: z.int32().exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTagsCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/api/tags/comments/{commentId}',
    tags: ['TagApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsNames = os
  .route({
    method: 'GET',
    path: '/api/tags/names',
    tags: ['TagApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      allowAliases: z.stringbool().default(true).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsTop = os
  .route({ method: 'GET', path: '/api/tags/top', tags: ['TagApi'], successDescription: 'Success' })
  .input(
    z.object({
      categoryName: z.string().exactOptional(),
      entryType: EntryTypeSchema.exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(15)
        .exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(z.array(TagBaseContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsId = os
  .route({ method: 'GET', path: '/api/tags/{id}', tags: ['TagApi'], successDescription: 'Success' })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: TagOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(TagForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiTagsId = os
  .route({
    method: 'DELETE',
    path: '/api/tags/{id}',
    tags: ['TagApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      notes: z.string().default('').exactOptional(),
      hardDelete: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsTagIdChildren = os
  .route({
    method: 'GET',
    path: '/api/tags/{tagId}/children',
    tags: ['TagApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      tagId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: TagOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(z.array(TagForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsTagIdComments = os
  .route({
    method: 'GET',
    path: '/api/tags/{tagId}/comments',
    tags: ['TagApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      tagId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(CommentForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTagsTagIdComments = os
  .route({
    method: 'POST',
    path: '/api/tags/{tagId}/comments',
    tags: ['TagApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      tagId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      id: z.int32().exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .output(CommentForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTagsTagIdReports = os
  .route({
    method: 'POST',
    path: '/api/tags/{tagId}/reports',
    tags: ['TagApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      tagId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportType: TagReportTypeSchema.exactOptional(),
      notes: z.string().exactOptional(),
      versionNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsers = os
  .route({ method: 'GET', path: '/api/users', tags: ['UserApi'], successDescription: 'Success' })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      groups: UserGroupIdSchema.exactOptional(),
      joinDateAfter: z.iso.datetime({ offset: true }).exactOptional(),
      joinDateBefore: z.iso.datetime({ offset: true }).exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: UserSortRuleSchema.exactOptional(),
      includeDisabled: z.stringbool().default(false).exactOptional(),
      onlyVerified: z.stringbool().default(false).exactOptional(),
      knowsLanguage: z.string().exactOptional(),
      fields: UserOptionalFieldsSchema.exactOptional(),
    }),
  )
  .output(UserForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersCurrent = os
  .route({
    method: 'GET',
    path: '/api/users/current',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(z.object({ fields: UserOptionalFieldsSchema.exactOptional() }))
  .output(UserForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersCurrentAlbumCollectionStatusesAlbumId = os
  .route({
    method: 'GET',
    path: '/api/users/current/album-collection-statuses/{albumId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      albumId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AlbumForUserForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersCurrentAlbumsAlbumId = os
  .route({
    method: 'POST',
    path: '/api/users/current/albums/{albumId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      albumId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      collectionStatus: PurchaseStatusSchema.exactOptional(),
      mediaType: MediaTypeSchema.exactOptional(),
      rating: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersCurrentFollowedArtistsArtistId = os
  .route({
    method: 'GET',
    path: '/api/users/current/followedArtists/{artistId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      artistId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ArtistForUserForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersCurrentFollowedTagsTagId = os
  .route({
    method: 'POST',
    path: '/api/users/current/followedTags/{tagId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      tagId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersCurrentFollowedTagsTagId = os
  .route({
    method: 'DELETE',
    path: '/api/users/current/followedTags/{tagId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      tagId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersCurrentRatedSongsSongId = os
  .route({
    method: 'GET',
    path: '/api/users/current/ratedSongs/{songId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      songId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(SongVoteRatingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersCurrentRefreshEntryEdit = os
  .route({
    method: 'POST',
    path: '/api/users/current/refreshEntryEdit',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      entryType: EntryTypeSchema.exactOptional(),
      entryId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(EntryEditDataContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersCurrentSongTagsSongId = os
  .route({
    method: 'POST',
    path: '/api/users/current/songTags/{songId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      songId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersMessagesMessageId = os
  .route({
    method: 'GET',
    path: '/api/users/messages/{messageId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      messageId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(UserMessageContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersNames = os
  .route({
    method: 'GET',
    path: '/api/users/names',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      includeDisabled: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersProfileCommentsCommentId = os
  .route({
    method: 'POST',
    path: '/api/users/profileComments/{commentId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      id: z.int32().exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersProfileCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/api/users/profileComments/{commentId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      commentId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersId = os
  .route({
    method: 'GET',
    path: '/api/users/{id}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      fields: UserOptionalFieldsSchema.exactOptional(),
    }),
  )
  .output(UserForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersIdAlbumCollectionStatusesAlbumId = os
  .route({
    method: 'GET',
    path: '/api/users/{id}/album-collection-statuses/{albumId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      albumId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(AlbumForUserForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersIdAlbums = os
  .route({
    method: 'GET',
    path: '/api/users/{id}/albums',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      query: z.string().default('').exactOptional(),
      tagId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      tag: z.string().exactOptional(),
      artistId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      purchaseStatuses: PurchaseStatusesSchema.exactOptional(),
      releaseEventId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      albumTypes: DiscTypeSchema.exactOptional(),
      advancedFilters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdvancedSearchFilterParamsSchema),
        )
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: AlbumSortRuleSchema.exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      fields: AlbumOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
      mediaType: MediaTypeSchema.exactOptional(),
    }),
  )
  .output(AlbumForUserForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersIdEvents = os
  .route({
    method: 'GET',
    path: '/api/users/{id}/events',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      relationshipType: UserEventRelationshipTypeSchema.exactOptional(),
    }),
  )
  .output(z.array(ReleaseEventForApiContractSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersIdFollowedArtists = os
  .route({
    method: 'GET',
    path: '/api/users/{id}/followedArtists',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      query: z.string().default('').exactOptional(),
      'tagId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      artistType: ArtistTypeSchema.exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: ArtistSortRuleSchema.exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      fields: ArtistOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(ArtistForUserForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersIdFollowedArtistsArtistId = os
  .route({
    method: 'GET',
    path: '/api/users/{id}/followedArtists/{artistId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      artistId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(ArtistForUserForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersIdMessages = os
  .route({
    method: 'GET',
    path: '/api/users/{id}/messages',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      inbox: UserInboxTypeSchema.exactOptional(),
      unread: z.stringbool().default(false).exactOptional(),
      anotherUserId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(UserMessageContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersIdMessages = os
  .route({
    method: 'POST',
    path: '/api/users/{id}/messages',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      body: z.string().nullable().exactOptional(),
      createdFormatted: z.string().nullable().exactOptional(),
      highPriority: z.boolean().exactOptional(),
      inbox: UserInboxTypeSchema.exactOptional(),
      read: z.boolean().exactOptional(),
      receiver: UserForApiContractSchema.exactOptional(),
      sender: UserForApiContractSchema.exactOptional(),
      subject: z.string().nullable().exactOptional(),
    }),
  )
  .output(UserMessageContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersIdMessages = os
  .route({
    method: 'DELETE',
    path: '/api/users/{id}/messages',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      messageId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersIdProfileComments = os
  .route({
    method: 'GET',
    path: '/api/users/{id}/profileComments',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(CommentForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersIdProfileComments = os
  .route({
    method: 'POST',
    path: '/api/users/{id}/profileComments',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      author: UserForApiContractSchema.exactOptional(),
      authorName: z.string().nullable().exactOptional(),
      created: z.iso.datetime({ offset: true }).exactOptional(),
      entry: EntryForApiContractSchema.exactOptional(),
      message: z.string().nullable().exactOptional(),
    }),
  )
  .output(CommentForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersIdRatedSongs = os
  .route({
    method: 'GET',
    path: '/api/users/{id}/ratedSongs',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      query: z.string().default('').exactOptional(),
      tagName: z.string().exactOptional(),
      'tagId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      'artistId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      childVoicebanks: z.stringbool().default(false).exactOptional(),
      artistGrouping: LogicalGroupingSchema.exactOptional(),
      rating: SongVoteRatingSchema.exactOptional(),
      songListId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      groupByRating: z.stringbool().default(true).exactOptional(),
      pvServices: PVServicesSchema.exactOptional(),
      advancedFilters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AdvancedSearchFilterParamsSchema),
        )
        .exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: RatedSongForUserSortRuleSchema.exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      fields: SongOptionalFieldsSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
    }),
  )
  .output(RatedSongForUserForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersIdRatedSongsSongId = os
  .route({
    method: 'GET',
    path: '/api/users/{id}/ratedSongs/{songId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      songId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(SongVoteRatingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersIdReports = os
  .route({
    method: 'POST',
    path: '/api/users/{id}/reports',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reason: z.string().nullable().exactOptional(),
      reportType: UserReportTypeSchema.exactOptional(),
    }),
  )
  .output(z.boolean())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersIdSettingsSettingName = os
  .route({
    method: 'POST',
    path: '/api/users/{id}/settings/{settingName}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      settingName: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersIdSongLists = os
  .route({
    method: 'GET',
    path: '/api/users/{id}/songLists',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      query: z.string().default('').exactOptional(),
      'tagId[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            ),
          ),
        )
        .exactOptional(),
      childTags: z.stringbool().default(false).exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      sort: SongListSortRuleSchema.exactOptional(),
      fields: SongListOptionalFieldsSchema.exactOptional(),
    }),
  )
  .output(SongListForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiVenues = os
  .route({ method: 'GET', path: '/api/venues', tags: ['VenueApi'], successDescription: 'Success' })
  .input(
    z.object({
      query: z.string().default('').exactOptional(),
      fields: VenueOptionalFieldsSchema.exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(10)
        .exactOptional(),
      getTotalCount: z.stringbool().default(false).exactOptional(),
      nameMatchMode: NameMatchModeSchema.exactOptional(),
      lang: ContentLanguagePreferenceSchema.exactOptional(),
      sortRule: VenueSortRuleSchema.exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      distanceUnit: DistanceUnitSchema.exactOptional(),
    }),
  )
  .output(VenueForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiVenuesId = os
  .route({
    method: 'DELETE',
    path: '/api/venues/{id}',
    tags: ['VenueApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      notes: z.string().default('').exactOptional(),
      hardDelete: z.stringbool().default(false).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiVenuesIdReports = os
  .route({
    method: 'POST',
    path: '/api/venues/{id}/reports',
    tags: ['VenueApi'],
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      reportType: VenueReportTypeSchema.exactOptional(),
      notes: z.string().exactOptional(),
      versionNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
