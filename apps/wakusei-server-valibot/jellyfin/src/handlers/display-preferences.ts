import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      displayPreferencesId: v.string(),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      client: v.string(),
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
    v.object({
      displayPreferencesId: v.string(),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      client: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
