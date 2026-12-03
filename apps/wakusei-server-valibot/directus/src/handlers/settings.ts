import { os } from '@orpc/server'
import * as v from 'valibot'
import { SettingsSchema } from '../components'

export const getSettings = os
  .route({
    method: 'GET',
    path: '/settings',
    tags: ['Settings'],
    summary: 'Retrieve Settings',
    description: 'List the settings.',
    successDescription: 'Successful request',
  })
  .input(
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: SettingsSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSettings = os
  .route({
    method: 'PATCH',
    path: '/settings',
    tags: ['Settings'],
    summary: 'Update Settings',
    description: 'Update the settings',
    successDescription: 'Successful request',
  })
  .input(v.object({}))
  .output(v.partial(v.object({ data: SettingsSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
