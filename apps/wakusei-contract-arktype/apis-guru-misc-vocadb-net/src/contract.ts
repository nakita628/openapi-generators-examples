import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getApiActivityEntries: oc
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
    .output(ActivityEntryForApiContractPartialFindResultSchema),
  getApiAlbums: oc
    .route({
      method: 'GET',
      path: '/api/albums',
      tags: ['AlbumApi'],
      successDescription: 'Success',
    })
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
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
    .output(AlbumForApiContractPartialFindResultSchema),
  postApiAlbumsCommentsCommentId: oc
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
    ),
  deleteApiAlbumsCommentsCommentId: oc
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
    ),
  getApiAlbumsNames: oc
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
    .output(type('string[]')),
  getApiAlbumsNew: oc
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
    .output(type(AlbumForApiContractSchema).array()),
  getApiAlbumsTop: oc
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
    .output(type(AlbumForApiContractSchema).array()),
  getApiAlbumsId: oc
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
    .output(AlbumForApiContractSchema),
  deleteApiAlbumsId: oc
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
    ),
  getApiAlbumsIdComments: oc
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
    .output(type(CommentForApiContractSchema).array()),
  postApiAlbumsIdComments: oc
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
    .output(CommentForApiContractSchema),
  getApiAlbumsIdReviews: oc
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
    .output(type(AlbumReviewContractSchema).array()),
  postApiAlbumsIdReviews: oc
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
    .output(AlbumReviewContractSchema),
  deleteApiAlbumsIdReviewsReviewId: oc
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
    ),
  getApiAlbumsIdTracks: oc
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
    .output(type(SongInAlbumForApiContractSchema).array()),
  getApiAlbumsIdTracksFields: oc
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
    .output(type(type({ '[string]': 'string' })).array()),
  getApiAlbumsIdUserCollections: oc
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
    .output(type(AlbumForUserForApiContractSchema).array()),
  getApiArtists: oc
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
        'allowBaseVoicebanks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(ArtistForApiContractPartialFindResultSchema),
  postApiArtistsCommentsCommentId: oc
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
    ),
  deleteApiArtistsCommentsCommentId: oc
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
    ),
  getApiArtistsNames: oc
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
    .output(type('string[]')),
  getApiArtistsId: oc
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
    .output(ArtistForApiContractSchema),
  deleteApiArtistsId: oc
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
    ),
  getApiArtistsIdComments: oc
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
    .output(type(CommentForApiContractSchema).array()),
  postApiArtistsIdComments: oc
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
    .output(CommentForApiContractSchema),
  getApiComments: oc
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
    .output(CommentForApiContractPartialFindResultSchema),
  getApiCommentsEntryTypeComments: oc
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
    .output(CommentForApiContractPartialFindResultSchema),
  postApiCommentsEntryTypeComments: oc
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
    .output(CommentForApiContractSchema),
  postApiCommentsEntryTypeCommentsCommentId: oc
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
    ),
  deleteApiCommentsEntryTypeCommentsCommentId: oc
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
    ),
  postApiDiscussionsCommentsCommentId: oc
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
    ),
  deleteApiDiscussionsCommentsCommentId: oc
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
    ),
  getApiDiscussionsFolders: oc
    .route({
      method: 'GET',
      path: '/api/discussions/folders',
      tags: ['DiscussionApi'],
      successDescription: 'Success',
    })
    .input(type({ 'fields?': DiscussionFolderOptionalFieldsSchema }))
    .output(type(DiscussionFolderContractSchema).array()),
  postApiDiscussionsFolders: oc
    .route({
      method: 'POST',
      path: '/api/discussions/folders',
      tags: ['DiscussionApi'],
      successDescription: 'Success',
    })
    .input(DiscussionFolderContractSchema)
    .output(DiscussionFolderContractSchema),
  getApiDiscussionsFoldersFolderIdTopics: oc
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
    .output(type(DiscussionTopicContractSchema).array()),
  postApiDiscussionsFoldersFolderIdTopics: oc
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
    .output(DiscussionTopicContractSchema),
  getApiDiscussionsTopics: oc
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
    .output(DiscussionTopicContractPartialFindResultSchema),
  getApiDiscussionsTopicsTopicId: oc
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
    .output(DiscussionTopicContractSchema),
  postApiDiscussionsTopicsTopicId: oc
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
    ),
  deleteApiDiscussionsTopicsTopicId: oc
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
    ),
  postApiDiscussionsTopicsTopicIdComments: oc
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
    .output(CommentForApiContractSchema),
  getApiEntries: oc
    .route({
      method: 'GET',
      path: '/api/entries',
      tags: ['EntryApi'],
      successDescription: 'Success',
    })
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
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(EntryForApiContractPartialFindResultSchema),
  getApiEntriesNames: oc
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
    .output(type('string[]')),
  getApiEntryTypesEntryTypeSubTypeTag: oc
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
    .output(TagForApiContractSchema),
  getApiPvsForSongs: oc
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
    .output(PVForSongContractPartialFindResultSchema),
  getApiReleaseEventSeries: oc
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
    .output(ReleaseEventSeriesForApiContractPartialFindResultSchema),
  getApiReleaseEventSeriesId: oc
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
    .output(ReleaseEventSeriesForApiContractSchema),
  deleteApiReleaseEventSeriesId: oc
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
        'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getApiReleaseEventSeriesIdForEdit: oc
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
    .output(ReleaseEventSeriesForEditForApiContractSchema),
  getApiReleaseEvents: oc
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
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
    .output(ReleaseEventForApiContractPartialFindResultSchema),
  getApiReleaseEventsNames: oc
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
    .output(type('string[]')),
  getApiReleaseEventsEventIdAlbums: oc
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
    .output(type(AlbumForApiContractSchema).array()),
  getApiReleaseEventsEventIdPublishedSongs: oc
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
    .output(type(SongForApiContractSchema).array()),
  postApiReleaseEventsEventIdReports: oc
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
    ),
  getApiReleaseEventsId: oc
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
    .output(ReleaseEventForApiContractSchema),
  deleteApiReleaseEventsId: oc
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
        'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getApiResourcesCultureCode: oc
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
    .output(type({ '[string]': type({ '[string]': 'string' }) })),
  postApiSongLists: oc
    .route({
      method: 'POST',
      path: '/api/songLists',
      tags: ['SongListApi'],
      successDescription: 'Success',
    })
    .input(SongListForEditForApiContractSchema)
    .output(type('number.integer >= -2147483648 & number.integer <= 2147483647')),
  postApiSongListsCommentsCommentId: oc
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
    ),
  deleteApiSongListsCommentsCommentId: oc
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
    ),
  getApiSongListsFeatured: oc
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
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(SongListForApiContractPartialFindResultSchema),
  getApiSongListsFeaturedNames: oc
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
    .output(type('string[]')),
  deleteApiSongListsId: oc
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
        'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getApiSongListsListIdComments: oc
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
    .output(CommentForApiContractPartialFindResultSchema),
  postApiSongListsListIdComments: oc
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
    .output(CommentForApiContractSchema),
  getApiSongListsListIdSongs: oc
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
    .output(SongInListForApiContractPartialFindResultSchema),
  getApiSongs: oc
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
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(SongForApiContractPartialFindResultSchema),
  getApiSongsByPv: oc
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
    .output(SongForApiContractSchema),
  postApiSongsCommentsCommentId: oc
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
    ),
  deleteApiSongsCommentsCommentId: oc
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
    ),
  getApiSongsHighlighted: oc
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
    .output(type(SongForApiContractSchema).array()),
  getApiSongsLyricsLyricsId: oc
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
    .output(LyricsForSongContractSchema),
  getApiSongsNames: oc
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
    .output(type('string[]')),
  getApiSongsTopRated: oc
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
    .output(type(SongForApiContractSchema).array()),
  getApiSongsId: oc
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
    .output(SongForApiContractSchema),
  deleteApiSongsId: oc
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
    ),
  getApiSongsIdComments: oc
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
    .output(type(CommentForApiContractSchema).array()),
  postApiSongsIdComments: oc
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
    .output(CommentForApiContractSchema),
  getApiSongsIdDerived: oc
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
    .output(type(SongForApiContractSchema).array()),
  getApiSongsIdRatings: oc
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
    .output(type(RatedSongForUserForApiContractSchema).array()),
  postApiSongsIdRatings: oc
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
    ),
  getApiSongsIdRelated: oc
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
    .output(RelatedSongsContractSchema),
  getApiTags: oc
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
    .output(TagForApiContractPartialFindResultSchema),
  postApiTags: oc
    .route({ method: 'POST', path: '/api/tags', tags: ['TagApi'], successDescription: 'Success' })
    .input(type({ 'name?': type('string') }))
    .output(TagBaseContractSchema),
  getApiTagsByNameName: oc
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
    .output(TagForApiContractSchema),
  getApiTagsCategoryNames: oc
    .route({
      method: 'GET',
      path: '/api/tags/categoryNames',
      tags: ['TagApi'],
      successDescription: 'Success',
    })
    .input(type({ 'query?': type('string'), 'nameMatchMode?': NameMatchModeSchema }))
    .output(type('string[]')),
  postApiTagsCommentsCommentId: oc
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
    ),
  deleteApiTagsCommentsCommentId: oc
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
    ),
  getApiTagsNames: oc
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
    .output(type('string[]')),
  getApiTagsTop: oc
    .route({
      method: 'GET',
      path: '/api/tags/top',
      tags: ['TagApi'],
      successDescription: 'Success',
    })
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
    .output(type(TagBaseContractSchema).array()),
  getApiTagsId: oc
    .route({
      method: 'GET',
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
        'fields?': TagOptionalFieldsSchema,
        'lang?': ContentLanguagePreferenceSchema,
      }),
    )
    .output(TagForApiContractSchema),
  deleteApiTagsId: oc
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
        'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  getApiTagsTagIdChildren: oc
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
    .output(type(TagForApiContractSchema).array()),
  getApiTagsTagIdComments: oc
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
    .output(CommentForApiContractPartialFindResultSchema),
  postApiTagsTagIdComments: oc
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
    .output(CommentForApiContractSchema),
  postApiTagsTagIdReports: oc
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
    ),
  getApiUsers: oc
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
    .output(UserForApiContractPartialFindResultSchema),
  getApiUsersCurrent: oc
    .route({
      method: 'GET',
      path: '/api/users/current',
      tags: ['UserApi'],
      successDescription: 'Success',
    })
    .input(type({ 'fields?': UserOptionalFieldsSchema }))
    .output(UserForApiContractSchema),
  getApiUsersCurrentAlbumCollectionStatusesAlbumId: oc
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
    .output(AlbumForUserForApiContractSchema),
  postApiUsersCurrentAlbumsAlbumId: oc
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
    .output(type('string')),
  getApiUsersCurrentFollowedArtistsArtistId: oc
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
    .output(ArtistForUserForApiContractSchema),
  postApiUsersCurrentFollowedTagsTagId: oc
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
    ),
  deleteApiUsersCurrentFollowedTagsTagId: oc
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
    ),
  getApiUsersCurrentRatedSongsSongId: oc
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
    .output(SongVoteRatingSchema),
  postApiUsersCurrentRefreshEntryEdit: oc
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
    .output(EntryEditDataContractSchema),
  postApiUsersCurrentSongTagsSongId: oc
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
    ),
  getApiUsersMessagesMessageId: oc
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
    .output(UserMessageContractSchema),
  getApiUsersNames: oc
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
    .output(type('string[]')),
  postApiUsersProfileCommentsCommentId: oc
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
    ),
  deleteApiUsersProfileCommentsCommentId: oc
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
    ),
  getApiUsersId: oc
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
    .output(UserForApiContractSchema),
  getApiUsersIdAlbumCollectionStatusesAlbumId: oc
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
    .output(AlbumForUserForApiContractSchema),
  getApiUsersIdAlbums: oc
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
    .output(AlbumForUserForApiContractPartialFindResultSchema),
  getApiUsersIdEvents: oc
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
    .output(type(ReleaseEventForApiContractSchema).array()),
  getApiUsersIdFollowedArtists: oc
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
    .output(ArtistForUserForApiContractPartialFindResultSchema),
  getApiUsersIdFollowedArtistsArtistId: oc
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
    .output(ArtistForUserForApiContractSchema),
  getApiUsersIdMessages: oc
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
    .output(UserMessageContractPartialFindResultSchema),
  postApiUsersIdMessages: oc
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
    .output(UserMessageContractSchema),
  deleteApiUsersIdMessages: oc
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
    ),
  getApiUsersIdProfileComments: oc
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
    .output(CommentForApiContractPartialFindResultSchema),
  postApiUsersIdProfileComments: oc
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
    .output(CommentForApiContractSchema),
  getApiUsersIdRatedSongs: oc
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
    .output(RatedSongForUserForApiContractPartialFindResultSchema),
  getApiUsersIdRatedSongsSongId: oc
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
    .output(SongVoteRatingSchema),
  postApiUsersIdReports: oc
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
    .output(type('boolean')),
  postApiUsersIdSettingsSettingName: oc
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
    ),
  getApiUsersIdSongLists: oc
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
        'childTags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .output(SongListForApiContractPartialFindResultSchema),
  getApiVenues: oc
    .route({
      method: 'GET',
      path: '/api/venues',
      tags: ['VenueApi'],
      successDescription: 'Success',
    })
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
    .output(VenueForApiContractPartialFindResultSchema),
  deleteApiVenuesId: oc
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
        'hardDelete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postApiVenuesIdReports: oc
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
    ),
}
