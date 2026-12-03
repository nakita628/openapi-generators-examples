import { os } from '@orpc/server'
import * as v from 'valibot'
import { DefsAppIdSchema, DefsBotIdSchema, DefsOkTrueSchema, DefsUserIdSchema } from '../components'

export const getBotsInfo = os
  .route({
    method: 'GET',
    path: '/bots.info',
    tags: ['bots'],
    description: 'Gets information about a bot user.',
    successDescription: 'When successful, returns bot info by bot ID.',
  })
  .input(v.object({ token: v.string(), bot: v.optional(v.string()) }))
  .output(
    v.pipe(
      v.strictObject({
        bot: v.strictObject({
          app_id: DefsAppIdSchema,
          deleted: v.boolean(),
          icons: v.strictObject({
            image_36: v.pipe(v.string(), v.url()),
            image_48: v.pipe(v.string(), v.url()),
            image_72: v.pipe(v.string(), v.url()),
          }),
          id: DefsBotIdSchema,
          name: v.string(),
          updated: v.pipe(v.number(), v.integer()),
          user_id: v.optional(DefsUserIdSchema),
        }),
        ok: DefsOkTrueSchema,
      }),
      v.description('Schema for successful response from bots.info method'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
