import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(PluginCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
