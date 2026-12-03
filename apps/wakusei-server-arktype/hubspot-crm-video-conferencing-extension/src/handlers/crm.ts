import { os } from '@orpc/server'
import { type } from 'arktype'
import { ExternalSettingsSchema } from '../components'

export const getCrmExtensionsVideoconferencing202609SettingsAppId = os
  .route({
    method: 'GET',
    path: '/crm/extensions/videoconferencing/2026-09/settings/{appId}',
    tags: ['Basic'],
    summary: 'Get settings',
    description: 'Fetch video conference extension settings for your app',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(ExternalSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmExtensionsVideoconferencing202609SettingsAppId = os
  .route({
    method: 'PUT',
    path: '/crm/extensions/videoconferencing/2026-09/settings/{appId}',
    tags: ['Basic'],
    summary: 'Create or update settings',
    description: 'Create or update video conference extension settings for your app',
    successDescription: 'successful operation',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      createMeetingUrl: type('string').describe(
        'A string representing the URL used to create a new meeting. This property is required.',
      ),
      'deleteMeetingUrl?': type('string').describe(
        'A string representing the URL used to delete a meeting.',
      ),
      'fetchAccountsUri?': type('string').describe(
        'A string representing the URI used to fetch account information.',
      ),
      'updateMeetingUrl?': type('string').describe(
        'A string representing the URL used to update an existing meeting.',
      ),
      'userVerifyUrl?': type('string').describe(
        "A string representing the URL used to verify a user's identity.",
      ),
    }),
  )
  .output(ExternalSettingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmExtensionsVideoconferencing202609SettingsAppId = os
  .route({
    method: 'DELETE',
    path: '/crm/extensions/videoconferencing/2026-09/settings/{appId}',
    tags: ['Basic'],
    summary: 'Delete settings',
    description: 'Delete video conference extension settings for your app',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
