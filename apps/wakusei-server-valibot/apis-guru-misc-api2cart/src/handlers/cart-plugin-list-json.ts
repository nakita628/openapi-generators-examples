import { os } from '@orpc/server'
import * as v from 'valibot'
import { PluginListSchema } from '../components'

export const getCartPluginListJson = os
  .route({
    method: 'GET',
    path: '/cart.plugin.list.json',
    tags: ['cart'],
    description: 'Get list of installed plugins',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      store_key: v.optional(v.string()),
      store_id: v.optional(v.string()),
      start: v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      count: v.optional(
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
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(
          v.object({
            all_plugins: v.pipe(v.number(), v.integer()),
            plugins: v.array(PluginListSchema),
          }),
        ),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
