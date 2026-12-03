import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SettingsSchema.exactOptional() }))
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
  .input(z.object({}))
  .output(z.object({ data: SettingsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
