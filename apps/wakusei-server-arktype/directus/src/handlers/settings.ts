import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': SettingsSchema }))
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
  .input(type({}))
  .output(type({ 'data?': SettingsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
