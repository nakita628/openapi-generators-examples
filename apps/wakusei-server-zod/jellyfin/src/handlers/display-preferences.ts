import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      displayPreferencesId: z.string(),
      userId: z.uuid().exactOptional(),
      client: z.string(),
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
    z.object({
      displayPreferencesId: z.string(),
      userId: z.uuid().exactOptional(),
      client: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
