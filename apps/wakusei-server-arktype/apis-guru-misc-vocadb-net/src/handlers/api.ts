import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'editEvent?': EntryEditEventSchema,
      'entryType?': EntryTypeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': ActivityEntryOptionalFieldsSchema,
      'entryFields?': EntryOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'sortRule?': ActivityEntrySortRuleSchema,
    }),
  )
  .output(ActivityEntryForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbums = os
  .route({ method: 'GET', path: '/api/albums', tags: ['AlbumApi'], successDescription: 'Success' })
  .input(
    type({
      'query?': type('string'),
      'discTypes?': DiscTypeSchema,
      'tagName[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'artistId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'artistParticipationStatus?': ArtistAlbumParticipationStatusSchema,
      'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeMembers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'barcode?': type('string'),
      'status?': EntryStatusSchema,
      'releaseDateAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'releaseDateBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'advancedFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AdvancedSearchFilterParamsSchema).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': AlbumSortRuleSchema,
      'preferAccurateMatches?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': AlbumOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'message?': type('string | null'),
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
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'query?': type('string'),
      'nameMatchMode?': NameMatchModeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsNew = os
  .route({
    method: 'GET',
    path: '/api/albums/new',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      'languagePreference?': ContentLanguagePreferenceSchema,
      'fields?': AlbumOptionalFieldsSchema,
    }),
  )
  .output(type(AlbumForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsTop = os
  .route({
    method: 'GET',
    path: '/api/albums/top',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      'ignoreIds[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'languagePreference?': ContentLanguagePreferenceSchema,
      'fields?': AlbumOptionalFieldsSchema,
    }),
  )
  .output(type(AlbumForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsId = os
  .route({
    method: 'GET',
    path: '/api/albums/{id}',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': AlbumOptionalFieldsSchema,
      'songFields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'notes?': type('string'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(CommentForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAlbumsIdComments = os
  .route({
    method: 'POST',
    path: '/api/albums/{id}/comments',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'message?': type('string | null'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'languageCode?': type('string'),
    }),
  )
  .output(type(AlbumReviewContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAlbumsIdReviews = os
  .route({
    method: 'POST',
    path: '/api/albums/{id}/reviews',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'albumId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'languageCode?': type('string | null'),
      'text?': type('string | null'),
      'title?': type('string | null'),
      'user?': UserForApiContractSchema,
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
    type({
      reviewId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      id: type('string'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    }),
  )
  .output(type(SongInAlbumForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsIdTracksFields = os
  .route({
    method: 'GET',
    path: '/api/albums/{id}/tracks/fields',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'field[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'discNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'lang?': ContentLanguagePreferenceSchema,
    }),
  )
  .output(type(type({ '[string]': 'string' })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAlbumsIdUserCollections = os
  .route({
    method: 'GET',
    path: '/api/albums/{id}/user-collections',
    tags: ['AlbumApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'languagePreference?': ContentLanguagePreferenceSchema,
    }),
  )
  .output(type(AlbumForUserForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArtists = os
  .route({
    method: 'GET',
    path: '/api/artists',
    tags: ['ArtistApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      'query?': type('string'),
      'artistTypes?': type('string'),
      'allowBaseVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tagName[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'followedByUserId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': EntryStatusSchema,
      'advancedFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AdvancedSearchFilterParamsSchema).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': ArtistSortRuleSchema,
      'preferAccurateMatches?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': ArtistOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'message?': type('string | null'),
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
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'query?': type('string'),
      'nameMatchMode?': NameMatchModeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiArtistsId = os
  .route({
    method: 'GET',
    path: '/api/artists/{id}',
    tags: ['ArtistApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': ArtistOptionalFieldsSchema,
      'relations?': ArtistRelationsFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'notes?': type('string'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(CommentForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiArtistsIdComments = os
  .route({
    method: 'POST',
    path: '/api/artists/{id}/comments',
    tags: ['ArtistApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'message?': type('string | null'),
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
    type({
      'before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'userId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'entryType?': EntryTypeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': CommentOptionalFieldsSchema,
      'entryFields?': EntryOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'sortRule?': CommentSortRuleSchema,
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
    type({
      entryType: EntryTypeSchema,
      'entryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      entryType: EntryTypeSchema,
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'message?': type('string | null'),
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
    type({
      entryType: EntryTypeSchema,
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'message?': type('string | null'),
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
    type({
      entryType: EntryTypeSchema,
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'message?': type('string | null'),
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
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
  .input(type({ 'fields?': DiscussionFolderOptionalFieldsSchema }))
  .output(type(DiscussionFolderContractSchema).array())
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
    type({
      folderId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': DiscussionTopicOptionalFieldsSchema,
    }),
  )
  .output(type(DiscussionTopicContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDiscussionsFoldersFolderIdTopics = os
  .route({
    method: 'POST',
    path: '/api/discussions/folders/{folderId}/topics',
    tags: ['DiscussionApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      folderId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'commentCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'comments?': type(type(CommentForApiContractSchema).array()).or('null'),
      'content?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'lastComment?': CommentForApiContractSchema,
      'locked?': type('boolean'),
      'name?': type('string | null'),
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
    type({
      'folderId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': DiscussionTopicSortRuleSchema,
      'fields?': DiscussionTopicOptionalFieldsSchema,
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
    type({
      topicId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': DiscussionTopicOptionalFieldsSchema,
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
    type({
      topicId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'commentCount?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'comments?': type(type(CommentForApiContractSchema).array()).or('null'),
      'content?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'folderId?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'lastComment?': CommentForApiContractSchema,
      'locked?': type('boolean'),
      'name?': type('string | null'),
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
    type({
      topicId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      topicId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'message?': type('string | null'),
    }),
  )
  .output(CommentForApiContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEntries = os
  .route({ method: 'GET', path: '/api/entries', tags: ['EntryApi'], successDescription: 'Success' })
  .input(
    type({
      'query?': type('string'),
      'tagName[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'entryTypes?': EntryTypesSchema,
      'status?': EntryStatusSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': EntrySortRuleSchema,
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': EntryOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      'query?': type('string'),
      'nameMatchMode?': NameMatchModeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEntryTypesEntryTypeSubTypeTag = os
  .route({
    method: 'GET',
    path: '/api/entry-types/{entryType}/{subType}/tag',
    tags: ['EntryTypesApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      entryType: EntryTypeSchema,
      subType: type('string'),
      'fields?': TagOptionalFieldsSchema,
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
    type({
      'name?': type('string'),
      'author?': type('string'),
      'service?': PVServiceSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      'query?': type('string'),
      'fields?': ReleaseEventSeriesOptionalFieldsSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': ReleaseEventSeriesOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'notes?': type('string'),
      'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'query?': type('string'),
      'nameMatchMode?': NameMatchModeSchema,
      'seriesId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'afterDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'beforeDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'category?': EventCategorySchema,
      'userCollectionId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'artistId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeMembers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': EntryStatusSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': EventSortRuleSchema,
      'fields?': ReleaseEventOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'sortDirection?': SortDirectionSchema,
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
    type({
      'query?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReleaseEventsEventIdAlbums = os
  .route({
    method: 'GET',
    path: '/api/releaseEvents/{eventId}/albums',
    tags: ['ReleaseEventApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      eventId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': AlbumOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    }),
  )
  .output(type(AlbumForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReleaseEventsEventIdPublishedSongs = os
  .route({
    method: 'GET',
    path: '/api/releaseEvents/{eventId}/published-songs',
    tags: ['ReleaseEventApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      eventId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    }),
  )
  .output(type(SongForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiReleaseEventsEventIdReports = os
  .route({
    method: 'POST',
    path: '/api/releaseEvents/{eventId}/reports',
    tags: ['ReleaseEventApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      eventId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reportType?': EventReportTypeSchema,
      'notes?': type('string'),
      'versionNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': ReleaseEventOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'notes?': type('string'),
      'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      cultureCode: type('string'),
      'setNames[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type({ '[string]': type({ '[string]': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSongLists = os
  .route({
    method: 'POST',
    path: '/api/songLists',
    tags: ['SongListApi'],
    successDescription: 'Success',
  })
  .input(SongListForEditForApiContractSchema)
  .output(type('number.integer >= -2147483648 & number.integer <= 2147483647'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSongListsCommentsCommentId = os
  .route({
    method: 'POST',
    path: '/api/songLists/comments/{commentId}',
    tags: ['SongListApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'message?': type('string | null'),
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
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'query?': type('string'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'featuredCategory?': SongListFeaturedCategorySchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': SongListSortRuleSchema,
      'fields?': SongListOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      'query?': type('string'),
      'nameMatchMode?': NameMatchModeSchema,
      'featuredCategory?': SongListFeaturedCategorySchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSongListsId = os
  .route({
    method: 'DELETE',
    path: '/api/songLists/{id}',
    tags: ['SongListApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'notes?': type('string'),
      'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      listId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      listId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'message?': type('string | null'),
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
    type({
      listId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'query?': type('string'),
      'songTypes?': type('string'),
      'pvServices?': PVServicesSchema,
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'artistId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'advancedFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AdvancedSearchFilterParamsSchema).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': SongSortRuleSchema,
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    }),
  )
  .output(SongInListForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongs = os
  .route({ method: 'GET', path: '/api/songs', tags: ['SongApi'], successDescription: 'Success' })
  .input(
    type({
      'query?': type('string'),
      'songTypes?': type('string'),
      'afterDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'beforeDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tagName[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'unifyTypesAndTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'artistId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'artistParticipationStatus?': ArtistAlbumParticipationStatusSchema,
      'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includeMembers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onlyWithPvs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pvServices?': PVServicesSchema,
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minScore?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userCollectionId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'releaseEventId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'parentSongId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'status?': EntryStatusSchema,
      'advancedFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AdvancedSearchFilterParamsSchema).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': SongSortRuleSchema,
      'preferAccurateMatches?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'minMilliBpm?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxMilliBpm?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'minLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxLength?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'pvService?': PVServiceSchema,
      'pvId?': type('string'),
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'message?': type('string | null'),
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
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'languagePreference?': ContentLanguagePreferenceSchema,
      'fields?': SongOptionalFieldsSchema,
    }),
  )
  .output(type(SongForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsLyricsLyricsId = os
  .route({
    method: 'GET',
    path: '/api/songs/lyrics/{lyricsId}',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      lyricsId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'query?': type('string'),
      'nameMatchMode?': NameMatchModeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsTopRated = os
  .route({
    method: 'GET',
    path: '/api/songs/top-rated',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      'durationHours?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'startDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'filterBy?': TopSongsDateFilterTypeSchema,
      'vocalist?': SongVocalistSelectionSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': SongOptionalFieldsSchema,
      'languagePreference?': ContentLanguagePreferenceSchema,
    }),
  )
  .output(type(SongForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsId = os
  .route({
    method: 'GET',
    path: '/api/songs/{id}',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'notes?': type('string'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(CommentForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSongsIdComments = os
  .route({
    method: 'POST',
    path: '/api/songs/{id}/comments',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'message?': type('string | null'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    }),
  )
  .output(type(SongForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSongsIdRatings = os
  .route({
    method: 'GET',
    path: '/api/songs/{id}/ratings',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'userFields?': UserOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    }),
  )
  .output(type(RatedSongForUserForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSongsIdRatings = os
  .route({
    method: 'POST',
    path: '/api/songs/{id}/ratings',
    tags: ['SongApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'rating?': SongVoteRatingSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    }),
  )
  .output(RelatedSongsContractSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTags = os
  .route({ method: 'GET', path: '/api/tags', tags: ['TagApi'], successDescription: 'Success' })
  .input(
    type({
      'query?': type('string'),
      'allowChildren?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'categoryName?': type('string'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'sort?': TagSortRuleSchema,
      'preferAccurateMatches?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'fields?': TagOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'target?': TagTargetTypesSchema,
    }),
  )
  .output(TagForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTags = os
  .route({ method: 'POST', path: '/api/tags', tags: ['TagApi'], successDescription: 'Success' })
  .input(type({ 'name?': type('string') }))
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
    type({
      name: type('string'),
      'fields?': TagOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
  .input(type({ 'query?': type('string'), 'nameMatchMode?': NameMatchModeSchema }))
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTagsCommentsCommentId = os
  .route({
    method: 'POST',
    path: '/api/tags/comments/{commentId}',
    tags: ['TagApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'message?': type('string | null'),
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
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'query?': type('string'),
      'allowAliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsTop = os
  .route({ method: 'GET', path: '/api/tags/top', tags: ['TagApi'], successDescription: 'Success' })
  .input(
    type({
      'categoryName?': type('string'),
      'entryType?': EntryTypeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'lang?': ContentLanguagePreferenceSchema,
    }),
  )
  .output(type(TagBaseContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsId = os
  .route({ method: 'GET', path: '/api/tags/{id}', tags: ['TagApi'], successDescription: 'Success' })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': TagOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'notes?': type('string'),
      'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      tagId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': TagOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
    }),
  )
  .output(type(TagForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTagsTagIdComments = os
  .route({
    method: 'GET',
    path: '/api/tags/{tagId}/comments',
    tags: ['TagApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      tagId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      tagId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'message?': type('string | null'),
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
    type({
      tagId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reportType?': TagReportTypeSchema,
      'notes?': type('string'),
      'versionNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsers = os
  .route({ method: 'GET', path: '/api/users', tags: ['UserApi'], successDescription: 'Success' })
  .input(
    type({
      'query?': type('string'),
      'groups?': UserGroupIdSchema,
      'joinDateAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'joinDateBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': UserSortRuleSchema,
      'includeDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'onlyVerified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'knowsLanguage?': type('string'),
      'fields?': UserOptionalFieldsSchema,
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
  .input(type({ 'fields?': UserOptionalFieldsSchema }))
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
    type({
      albumId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      albumId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'collectionStatus?': PurchaseStatusSchema,
      'mediaType?': MediaTypeSchema,
      'rating?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type('string'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersCurrentFollowedArtistsArtistId = os
  .route({
    method: 'GET',
    path: '/api/users/current/followedArtists/{artistId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      artistId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      tagId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      tagId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      songId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'entryType?': EntryTypeSchema,
      'entryId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      songId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      messageId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'query?': type('string'),
      'nameMatchMode?': NameMatchModeSchema,
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'includeDisabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersProfileCommentsCommentId = os
  .route({
    method: 'POST',
    path: '/api/users/profileComments/{commentId}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'id?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'message?': type('string | null'),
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
    type({
      commentId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'fields?': UserOptionalFieldsSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      albumId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'query?': type('string'),
      'tagId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'tag?': type('string'),
      'artistId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'purchaseStatuses?': PurchaseStatusesSchema,
      'releaseEventId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'albumTypes?': DiscTypeSchema,
      'advancedFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AdvancedSearchFilterParamsSchema).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': AlbumSortRuleSchema,
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': AlbumOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'mediaType?': MediaTypeSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'relationshipType?': UserEventRelationshipTypeSchema,
    }),
  )
  .output(type(ReleaseEventForApiContractSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersIdFollowedArtists = os
  .route({
    method: 'GET',
    path: '/api/users/{id}/followedArtists',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'query?': type('string'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'artistType?': ArtistTypeSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': ArtistSortRuleSchema,
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': ArtistOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      artistId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'inbox?': UserInboxTypeSchema,
      'unread?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'anotherUserId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'body?': type('string | null'),
      'createdFormatted?': type('string | null'),
      'highPriority?': type('boolean'),
      'inbox?': UserInboxTypeSchema,
      'read?': type('boolean'),
      'receiver?': UserForApiContractSchema,
      'sender?': UserForApiContractSchema,
      'subject?': type('string | null'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'messageId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'author?': UserForApiContractSchema,
      'authorName?': type('string | null'),
      'created?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'entry?': EntryForApiContractSchema,
      'message?': type('string | null'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'query?': type('string'),
      'tagName?': type('string'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'artistId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childVoicebanks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'artistGrouping?': LogicalGroupingSchema,
      'rating?': SongVoteRatingSchema,
      'songListId?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'groupByRating?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pvServices?': PVServicesSchema,
      'advancedFilters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AdvancedSearchFilterParamsSchema).array(),
      ),
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': RatedSongForUserSortRuleSchema,
      'nameMatchMode?': NameMatchModeSchema,
      'fields?': SongOptionalFieldsSchema,
      'lang?': ContentLanguagePreferenceSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      songId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reason?': type('string | null'),
      'reportType?': UserReportTypeSchema,
    }),
  )
  .output(type('boolean'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUsersIdSettingsSettingName = os
  .route({
    method: 'POST',
    path: '/api/users/{id}/settings/{settingName}',
    tags: ['UserApi'],
    successDescription: 'Success',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      settingName: type('string'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'query?': type('string'),
      'tagId[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': SongListSortRuleSchema,
      'fields?': SongListOptionalFieldsSchema,
    }),
  )
  .output(SongListForApiContractPartialFindResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiVenues = os
  .route({ method: 'GET', path: '/api/venues', tags: ['VenueApi'], successDescription: 'Success' })
  .input(
    type({
      'query?': type('string'),
      'fields?': VenueOptionalFieldsSchema,
      'start?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'getTotalCount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'nameMatchMode?': NameMatchModeSchema,
      'lang?': ContentLanguagePreferenceSchema,
      'sortRule?': VenueSortRuleSchema,
      'latitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'longitude?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'radius?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'distanceUnit?': DistanceUnitSchema,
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'notes?': type('string'),
      'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'reportType?': VenueReportTypeSchema,
      'notes?': type('string'),
      'versionNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
