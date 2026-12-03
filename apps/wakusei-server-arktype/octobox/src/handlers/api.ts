import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  NotificationsSchema,
  PinnedSearchSchema,
  RefreshSettingSchema,
  SubjectUrlResponseSchema,
  UserSchema,
  WritePinnedSearchSchema,
} from '../components'

export const postApiNotificationsArchiveSelectedJson = os
  .route({
    method: 'POST',
    path: '/api/notifications/archive_selected.json',
    tags: ['Notifications'],
    summary: 'Archive notifications.',
    description:
      'Archive GitHub notifications. You can choose to archive all notifications or only selected ones.',
    successDescription: 'Archive successful.',
  })
  .input(
    type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiNotificationsDeleteSelectedJson = os
  .route({
    method: 'DELETE',
    path: '/api/notifications/delete_selected.json',
    tags: ['Notifications'],
    summary: 'Delete notifications.',
    description:
      'Delete GitHub notifications. You can choose to delete all notifications or only selected ones.',
    successDescription: 'Deletion successful.',
  })
  .input(
    type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNotificationsJson = os
  .route({
    method: 'GET',
    path: '/api/notifications.json',
    tags: ['Notifications'],
    summary: 'Return notifications.',
    description:
      'Return a list of notifications and associated data for the user. See the example response below for the data that will be returned.',
    successDescription: 'Successful response.',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'starred?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'archive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'q?': type('string'),
    }),
  )
  .output(NotificationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNotificationsLookupJson = os
  .route({
    method: 'GET',
    path: '/api/notifications/lookup.json',
    tags: ['Notifications'],
    summary: 'Find notification by subject URL.',
    description: 'Return a notification using its subject URL.',
    successDescription: 'Search successful.',
  })
  .input(type({ 'url?': type('string') }))
  .output(SubjectUrlResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNotificationsMarkReadSelectedJson = os
  .route({
    method: 'GET',
    path: '/api/notifications/mark_read_selected.json',
    tags: ['Notifications'],
    summary: 'Mark notifications as read.',
    description:
      'Mark notifications as read. You can choose to mark all notifications as read, or only selected ones.',
    successDescription: 'Notifications successfully marked as read.',
  })
  .input(
    type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiNotificationsMuteSelectedJson = os
  .route({
    method: 'POST',
    path: '/api/notifications/mute_selected.json',
    tags: ['Notifications'],
    summary: 'Mute notifications.',
    description:
      'Mute notifications. You can choose to mute all notifications or only selected ones. Muting notifications will also archive them.',
    successDescription: 'Mute successful.',
  })
  .input(
    type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiNotificationsIdStarJson = os
  .route({
    method: 'POST',
    path: '/api/notifications/{id}/star.json',
    tags: ['Notifications'],
    summary: "Change a notification's star status.",
    description:
      'Star or un-star a notification based on the current status of the notification. If the notification is currently not starred, a star will be applied. If it is currently starred, the star will be removed. ',
    successDescription: 'Star state-change successful.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiNotificationsSyncJson = os
  .route({
    method: 'POST',
    path: '/api/notifications/sync.json',
    tags: ['Notifications'],
    summary: 'Sync with GitHub.',
    description: 'Initiate sync with GitHub.',
    successDescription: 'Sync successful.',
  })
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNotificationsSyncingJson = os
  .route({
    method: 'GET',
    path: '/api/notifications/syncing.json',
    tags: ['Notifications'],
    summary: 'Check GitHub sync status.',
    description: 'Check whether Octobox is synchronizing notifications with GitHub.',
    successDescription: 'Octobox is not currently syncing.',
  })
  .output(type({ 'error?': type('string | null').describe('Any error from the last sync job') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNotificationsUnreadCountJson = os
  .route({
    method: 'GET',
    path: '/api/notifications/unread_count.json',
    tags: ['Notifications'],
    summary: 'Return unread notification count.',
    description: 'Return the number of unread notifications..',
    successDescription: 'Successful response.',
  })
  .output(type({ 'count?': type('number').describe('The number of unread notifications.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPinnedSearchesJson = os
  .route({
    method: 'GET',
    path: '/api/pinned_searches.json',
    tags: ['Pinned Searches'],
    summary: 'Return pinned searches.',
    description: 'Return a list of your pinned searches.',
    successDescription: 'Successful response',
  })
  .output(type(PinnedSearchSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPinnedSearchesJson = os
  .route({
    method: 'POST',
    path: '/api/pinned_searches.json',
    tags: ['Pinned Searches'],
    summary: 'Create a pinned search.',
    description: 'Create a pinned search to navigate GitHub more efficiently.',
    successDescription: 'Pinned search successfully created.',
  })
  .input(WritePinnedSearchSchema)
  .output(PinnedSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPinnedSearchesIdJson = os
  .route({
    method: 'GET',
    path: '/api/pinned_searches/{id}.json',
    tags: ['Pinned Searches'],
    summary: 'Return a single pinned search.',
    description: 'Return a single pinned search using its pinned search ID.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(PinnedSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPinnedSearchesIdJson = os
  .route({
    method: 'DELETE',
    path: '/api/pinned_searches/{id}.json',
    tags: ['Pinned Searches'],
    summary: 'Delete a pinned search.',
    description: 'Delete a pinned search that you no longer need.',
    successDescription: 'Pinned search deleted successfully.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPinnedSearchesIdJson = os
  .route({
    method: 'PATCH',
    path: '/api/pinned_searches/{id}.json',
    tags: ['Pinned Searches'],
    summary: 'Update a pinned search.',
    description:
      'Update a pinned search. You can update the search query string and/or the display name of the search.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'query?': type('string'),
      'name?': type('string'),
    }),
  )
  .output(PinnedSearchSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersProfileJson = os
  .route({
    method: 'GET',
    path: '/api/users/profile.json',
    tags: ['Users'],
    summary: 'Return user profile.',
    description:
      'Return user profile information for the current user. Only the current user profile can be returned.',
    successDescription: 'User profile successfully returned.',
  })
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUsersIdJson = os
  .route({
    method: 'DELETE',
    path: '/api/users/{id}.json',
    tags: ['Users'],
    summary: 'Delete user profile.',
    description: 'Delete the user profile. Only the current user profile will be deleted.',
    successDescription: 'Deletion successful.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiUsersIdJson = os
  .route({
    method: 'PATCH',
    path: '/api/users/{id}.json',
    tags: ['Users'],
    summary: 'Update user profile.',
    description:
      'Allows users to update their user profile. Only the current user profile will be updated.',
    successDescription: 'Update successful.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'personal_access_token?': type('string'),
      'refresh_interval?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(RefreshSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
