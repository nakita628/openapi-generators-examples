import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddParticipantsSearchResultSchema,
  BasicSearchResultSchema,
  DirectoryResultSchema,
  FlaggedItemsResultSchema,
  GetSpacesResultSchema,
  LabelIdsSchema,
  ParticipantAddResultSchema,
  ParticipantSpaceWrapperSchema,
  ParticipantsImportDataResultSchema,
  ParticipantsLikeResultSchema,
  ParticipantsSearchResultLargeSchema,
  ParticipantsSearchResultSchema,
  SpacePinnedTopicSchema,
  SpaceReplySchema,
  SpaceSearchResultDetailedBackSchema,
  SpaceTopicSchema,
  SpaceTopicWithRepliesSchema,
} from '../components'

export const getSpaces = os
  .route({
    method: 'GET',
    path: '/spaces',
    tags: ['Spaces'],
    summary: 'Get the spaces',
    description: 'Get the spaces\nOauthScopes: READ_SPACE',
    successDescription: 'Spaces successfully retrieved.',
  })
  .input(
    type({
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'numberOfResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 255'),
    }),
  )
  .output(GetSpacesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesCreate = os
  .route({
    method: 'POST',
    path: '/spaces/create',
    tags: ['Spaces'],
    summary: 'Create a space',
    description: 'Create a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, CREATE_SPACE_CONTENT',
    successDescription: 'Space successfully created.',
  })
  .output(ParticipantSpaceWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesDirectory = os
  .route({
    method: 'GET',
    path: '/spaces/directory',
    tags: ['Spaces'],
    summary: 'Get the directory',
    description: 'Get the directory by a search query in ordered way\nOauthScopes: READ_SPACE',
    successDescription: 'Spaces successfully retrieved.',
  })
  .input(
    type({
      sortBy: type("'LAST_CONTENT' | 'NAME' | 'NUMBER_OF_USERS' | 'CREATION_DATE'"),
      sortOrder: type("'ASCENDING' | 'DESCENDING'"),
      filter: type("'NONE' | 'JOINED' | 'REQUESTED' | 'OPEN' | 'CLOSED' | 'NOT_JOINED_REQUESTED'"),
      'query?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'pagePointer?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'numberOfResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 255'),
    }),
  )
  .output(DirectoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesExistsName = os
  .route({
    method: 'GET',
    path: '/spaces/exists/{name}',
    tags: ['Spaces'],
    summary: 'Space name exists',
    description:
      'Find out if a space name already exists for non-secret spaces.\nOauthScopes: READ_SPACE',
    successDescription:
      'Check performed successfully, returning true if found, false if not found.',
  })
  .input(
    type({
      name: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesFlagItemId = os
  .route({
    method: 'PUT',
    path: '/spaces/flag/{itemId}',
    tags: ['Spaces'],
    summary: 'flag a space item',
    description: 'flag a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
    successDescription: 'Space item successfully flagged',
  })
  .input(
    type({
      itemId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesFlagged = os
  .route({
    method: 'GET',
    path: '/spaces/flagged',
    tags: ['Spaces'],
    summary: 'Get flagged items',
    description: 'Get flagged items\nOauthScopes: READ_SPACE',
    successDescription: 'Flagged items successfully retrieved',
  })
  .input(
    type({
      searchDirection: type("'BEFORE' | 'AFTER'"),
      timestamp: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'searchPointer?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'numberOfResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 255'),
    }),
  )
  .output(FlaggedItemsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIds = os
  .route({
    method: 'GET',
    path: '/spaces/ids',
    tags: ['Spaces'],
    summary: 'Get the spaces by their ids',
    description: 'Get the spaces by their ids\nOauthScopes: READ_SPACE',
    successDescription: 'Spaces successfully retrieved.',
  })
  .input(
    type({
      ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(GetSpacesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesItemItemId = os
  .route({
    method: 'DELETE',
    path: '/spaces/item/{itemId}',
    tags: ['Spaces'],
    summary: 'deletes a space item',
    description: 'deletes a space item\nOauthScopes: WRITE_SPACE, DELETE_SPACE_CONTENT',
    successDescription: 'the deletion was a success',
  })
  .input(
    type({
      itemId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesLikeItemId = os
  .route({
    method: 'PUT',
    path: '/spaces/like/{itemId}',
    tags: ['Spaces'],
    summary: 'Like a space item',
    description: 'Like a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
    successDescription: 'Space item successfully liked',
  })
  .input(
    type({
      itemId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesLikesItemId = os
  .route({
    method: 'GET',
    path: '/spaces/likes/{itemId}',
    tags: ['Spaces'],
    summary: 'Get the likes of an item',
    description: 'Get the likes of an item\nOauthScopes: READ_SPACE',
    successDescription: 'Likes successfully retrieved',
  })
  .input(
    type({
      itemId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'searchPointer?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'numberOfResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 255'),
    }),
  )
  .output(ParticipantsLikeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesSearchAddRecent = os
  .route({
    method: 'PUT',
    path: '/spaces/search/add/recent',
    tags: ['Spaces'],
    summary: 'Add recent search ',
    description:
      'Add recent search of a client to search controller.\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
    successDescription: 'Search successfully added.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesSearchCancelSearchId = os
  .route({
    method: 'PUT',
    path: '/spaces/search/cancel/{searchId}',
    tags: ['Spaces'],
    summary: 'Cancels a space search of a client.',
    description: 'Cancels a space search of a client.\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
    successDescription: 'Search successfully cancelled.',
  })
  .input(
    type({
      searchId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSearchRecent = os
  .route({
    method: 'GET',
    path: '/spaces/search/recent',
    tags: ['Spaces'],
    summary: 'Retrieve recent space searches',
    description: 'Retrieve recent space searches for a user.\nOauthScopes: READ_SPACE',
    successDescription: 'Recent searches successfully retrieved (or none available).',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSearchStartBasic = os
  .route({
    method: 'GET',
    path: '/spaces/search/startBasic',
    tags: ['Spaces'],
    summary: 'starts a basic search in spaces',
    description: 'starts a basic search in spaces\nOauthScopes: READ_SPACE',
    successDescription: 'search successfully executed',
  })
  .input(
    type({
      scope: type("'ALL' | 'SPACES' | 'TOPICBY' | 'FILES' | 'TAGS' | 'LABELS' | 'DATE'"),
      searchTerm: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'prioritySpaces?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
          ),
        ).array(),
      ),
    }),
  )
  .output(BasicSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSearchStartDetailed = os
  .route({
    method: 'GET',
    path: '/spaces/search/startDetailed',
    tags: ['Spaces'],
    summary: 'starts a detailed search in a space',
    description: 'starts a detailed search in a space\nOauthScopes: READ_SPACE',
    successDescription: 'search successfully executed',
  })
  .input(
    type({
      scope: type("'ALL' | 'SPACES' | 'TOPICBY' | 'FILES' | 'TAGS' | 'LABELS' | 'DATE'"),
      searchTerm: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'startTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'endTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'searchId?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(type(SpaceSearchResultDetailedBackSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesTopicTopicIdUpdateTags = os
  .route({
    method: 'PUT',
    path: '/spaces/topic/{topicId}/updateTags',
    tags: ['Spaces'],
    summary: 'Update tags',
    description: 'Update the tags of a topic  \nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
    successDescription: 'tags successfully updated',
  })
  .input(
    type({
      topicId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(SpaceTopicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesUnflagItemId = os
  .route({
    method: 'PUT',
    path: '/spaces/unflag/{itemId}',
    tags: ['Spaces'],
    summary: 'Unflag a space item',
    description: 'Unflag a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
    successDescription: 'Space item successfully unflagged.',
  })
  .input(
    type({
      itemId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesUnlikeItemId = os
  .route({
    method: 'PUT',
    path: '/spaces/unlike/{itemId}',
    tags: ['Spaces'],
    summary: 'Unlike a space item',
    description: 'Unlike a space item\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
    successDescription: 'Space item successfully unliked.',
  })
  .input(
    type({
      itemId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesId = os
  .route({
    method: 'PUT',
    path: '/spaces/{id}',
    tags: ['Spaces'],
    summary: 'Update a space',
    description: 'Update a space\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
    successDescription: 'Space successfully updated.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(ParticipantSpaceWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesId = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}',
    tags: ['Spaces'],
    summary: 'Delete a space',
    description: 'Delete a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, DELETE_SPACE_CONTENT',
    successDescription: 'Space successfully deleted.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdJoin = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/join',
    tags: ['Spaces'],
    summary: 'Join a space',
    description: 'Join a space\nOauthScopes: WRITE_SPACE',
    successDescription: 'Space successfully joined',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(ParticipantSpaceWrapperSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdLabelsAssign = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/labels/assign',
    tags: ['Spaces'],
    summary: 'Assign labels',
    description: 'Assign labels to space\nOauthScopes: WRITE_SPACE, ORGANIZE_SPACE',
    successDescription: 'Labels successfully assigned',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(type(LabelIdsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSpacesIdLabelsUnassign = os
  .route({
    method: 'DELETE',
    path: '/spaces/{id}/labels/unassign',
    tags: ['Spaces'],
    summary: 'Unassign labels',
    description: 'Unassign labels from a space\nOauthScopes: WRITE_SPACE, ORGANIZE_SPACE',
    successDescription: 'Labels successfully unassigned',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(type(LabelIdsSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdLeave = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/leave',
    tags: ['Spaces'],
    summary: 'Leave a space',
    description: 'Leave a space\nOauthScopes: WRITE_SPACE',
    successDescription: 'Space successfully left',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdParticipant = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/participant',
    tags: ['Spaces'],
    summary: 'Add Participant to Space',
    description: 'Add a participant to a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
    successDescription: 'Successfully added participant.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(type(ParticipantAddResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesIdParticipantRemove = os
  .route({
    method: 'POST',
    path: '/spaces/{id}/participant/remove',
    tags: ['Spaces'],
    summary: 'Removes participants from a space',
    description:
      'removes Participants from a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
    successDescription: 'participants successfully removed',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdParticipants = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/participants',
    tags: ['Spaces'],
    summary: 'Get the participants of a space',
    description: 'Get the participants of a space\nOauthScopes: READ_SPACE',
    successDescription: 'Participants successfully retrieved',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      sortBy: type("'DISPLAY_NAME' | 'NAME' | 'FIRST_NAME'"),
      sortOrder: type("'ASCENDING' | 'DESCENDING'"),
      filterType: type("'NONE' | 'ACCESS_TYPE' | 'ROLE' | 'STATE'"),
      'filterValue?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'query?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'searchPointer?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'numberOfResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 255'),
    }),
  )
  .output(ParticipantsSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdParticipantsPending = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/participants/pending',
    tags: ['Spaces'],
    summary: 'Get the pending participants of a space',
    description: 'Get the pending participants of a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
    successDescription: 'Pending participants successfully retrieved',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'searchPointer?': type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'numberOfResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 255'),
    }),
  )
  .output(ParticipantsSearchResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdPinnedTopics = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/pinnedTopics',
    tags: ['Spaces'],
    summary: 'Retrieve pinned topics',
    description: 'Retrieve pinned topics of a space\nOauthScopes: READ_SPACE',
    successDescription: 'Pinned topics successfully retrieved (or none available). ',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(type(SpacePinnedTopicSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdSearchParticipantsToAdd = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/searchParticipantsToAdd',
    tags: ['Spaces'],
    summary: 'Finds participants to add to add to a space ',
    description:
      'Finds participants to add to a space \nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
    successDescription: 'participants successfully found',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      query: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(type(AddParticipantsSearchResultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesIdSearchSpaceParticipants = os
  .route({
    method: 'GET',
    path: '/spaces/{id}/searchSpaceParticipants',
    tags: ['Spaces'],
    summary: 'Get the participants of a space',
    description: 'Get the participants of a space\nOauthScopes: READ_SPACE',
    successDescription: 'Participants successfully retrieved',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      query: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(type(ParticipantsSearchResultLargeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesIdUpdateTimestamp = os
  .route({
    method: 'PUT',
    path: '/spaces/{id}/updateTimestamp',
    tags: ['Spaces'],
    summary: 'Update read timestamp',
    description: 'Update read timestamp\nOauthScopes: READ_SPACE, WRITE_SPACE',
    successDescription: 'Read timestamp successfully updated.',
  })
  .input(
    type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesSpaceIdParticipant = os
  .route({
    method: 'PUT',
    path: '/spaces/{spaceId}/participant',
    tags: ['Spaces'],
    summary: 'Update participant',
    description:
      'Update participant in space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, ORGANIZE_SPACE',
    successDescription: 'Role successfully updated',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdParticipantImport = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/participant/import/',
    tags: ['Spaces'],
    summary: 'missing documentation',
    description: 'missing documentation\nOauthScopes: READ_SPACE',
    successDescription: 'missing documentation',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(ParticipantsImportDataResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdParticipantRequest = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/participant/request',
    tags: ['Spaces'],
    summary: 'request access for a space',
    description: 'request access for a space\nOauthScopes: READ_SPACE',
    successDescription: 'request is recieved',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdParticipantParticipantIdDeny = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/participant/{participantId}/deny',
    tags: ['Spaces'],
    summary: 'Deny access for a space',
    description: 'Deny access for a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
    successDescription: 'Access denied',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      participantId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdParticipantParticipantIdGrant = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/participant/{participantId}/grant',
    tags: ['Spaces'],
    summary: 'grant access for a space',
    description: 'grant access for a space\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
    successDescription: 'access granted',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      participantId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdTopic = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/topic',
    tags: ['Spaces'],
    summary: 'creates a new space topic',
    description:
      'creates a new space topic\nOauthScopes: WRITE_SPACE, MANAGE_SPACE, CREATE_SPACE_CONTENT',
    successDescription: 'returns the created topic',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(SpaceTopicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdTopicTopicId = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/topic/{topicId}',
    tags: ['Spaces'],
    summary: 'Gets space replies and a topic',
    description: 'Gets a number of Space replies with a matching topic\nOauthScopes: READ_SPACE',
    successDescription: 'Returns the replies with a topic',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      topicId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      'numberOfReplies?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 255'),
    }),
  )
  .output(SpaceTopicWithRepliesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesSpaceIdTopicTopicId = os
  .route({
    method: 'PUT',
    path: '/spaces/{spaceId}/topic/{topicId}',
    tags: ['Spaces'],
    summary: 'Updates a topic',
    description: 'Updates a topic\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
    successDescription: 'Returns the updated space topic',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      topicId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(SpaceTopicSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdTopicTopicIdReply = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/topic/{topicId}/reply',
    tags: ['Spaces'],
    summary: 'Gets space replies',
    description: 'Gets a number of Space replies\nOauthScopes: READ_SPACE',
    successDescription: 'Returns the replies',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      topicId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      searchDirection: type("'BEFORE' | 'AFTER'"),
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'numberOfResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 255'),
    }),
  )
  .output(SpaceReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSpacesSpaceIdTopicTopicIdReply = os
  .route({
    method: 'POST',
    path: '/spaces/{spaceId}/topic/{topicId}/reply',
    tags: ['Spaces'],
    summary: 'creates a reply to a topic',
    description: 'creates a reply to a topic\nOauthScopes: WRITE_SPACE',
    successDescription: 'returns the created reply',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      topicId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(SpaceReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesSpaceIdTopicTopicIdReplyReplyId = os
  .route({
    method: 'PUT',
    path: '/spaces/{spaceId}/topic/{topicId}/reply/{replyId}',
    tags: ['Spaces'],
    summary: 'Updates a space reply',
    description: 'Updates a space reply\nOauthScopes: WRITE_SPACE, UPDATE_SPACE_CONTENT',
    successDescription: 'The updated space reply',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      topicId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      replyId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .output(SpaceReplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSpacesSpaceIdTopics = os
  .route({
    method: 'GET',
    path: '/spaces/{spaceId}/topics',
    tags: ['Spaces'],
    summary: 'Gets space topics',
    description: 'Gets a number of Space topics\nOauthScopes: READ_SPACE',
    successDescription: 'Returns the the topics',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      searchDirection: type("'BEFORE' | 'AFTER'"),
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'numberOfResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 255'),
    }),
  )
  .output(type(SpaceTopicSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesSpaceIdWelcomeboxContent = os
  .route({
    method: 'PUT',
    path: '/spaces/{spaceId}/welcomebox/{content}',
    tags: ['Spaces'],
    summary: 'Update content of welcome box',
    description:
      'Update content of the welcome box of a space\nOauthScopes: MANAGE_SPACE, WRITE_SPACE',
    successDescription: 'missing documentation',
  })
  .input(
    type({
      spaceId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
      content: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesTopicIdPin = os
  .route({
    method: 'PUT',
    path: '/spaces/{topicId}/pin',
    tags: ['Spaces'],
    summary: 'Pin a topic',
    description: 'Pin a topic\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
    successDescription: 'Topic successfully pinned.',
  })
  .input(
    type({
      topicId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSpacesTopicIdUnpin = os
  .route({
    method: 'PUT',
    path: '/spaces/{topicId}/unpin',
    tags: ['Spaces'],
    summary: 'Unpin a topic',
    description: 'Unpin a topic\nOauthScopes: WRITE_SPACE, MANAGE_SPACE',
    successDescription: 'Topic successfully unpinned.',
  })
  .input(
    type({
      topicId: type('string').narrow(
        (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
