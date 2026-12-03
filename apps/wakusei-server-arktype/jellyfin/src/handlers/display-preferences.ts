import { os } from '@orpc/server'
import { type } from 'arktype'
import { DisplayPreferencesDtoSchema } from '../components'

export const getDisplayPreferencesDisplayPreferencesId = os
  .route({
    method: 'GET',
    path: '/DisplayPreferences/{displayPreferencesId}',
    tags: ['DisplayPreference'],
    summary: 'Get Display Preferences.',
    successDescription: 'Display preferences retrieved.',
  })
  .input(
    type({
      displayPreferencesId: type('string'),
      'userId?': type('string.uuid'),
      client: type('string'),
    }),
  )
  .output(DisplayPreferencesDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDisplayPreferencesDisplayPreferencesId = os
  .route({
    method: 'POST',
    path: '/DisplayPreferences/{displayPreferencesId}',
    tags: ['DisplayPreference'],
    summary: 'Update Display Preferences.',
    successStatus: 204,
    successDescription: 'Display preferences updated.',
  })
  .input(
    type({
      displayPreferencesId: type('string'),
      'userId?': type('string.uuid'),
      client: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
