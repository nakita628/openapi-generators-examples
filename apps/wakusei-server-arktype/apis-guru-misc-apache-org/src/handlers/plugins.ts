import { os } from '@orpc/server'
import { type } from 'arktype'
import { PluginCollectionSchema } from '../components'

export const getPlugins = os
  .route({
    method: 'GET',
    path: '/plugins',
    tags: ['Plugin'],
    summary: 'Get a list of loaded plugins',
    description: 'Get a list of loaded plugins.\n\n*New in version 2.1.0*\n',
    successDescription: 'Success',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(PluginCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
