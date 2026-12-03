import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsAppIdSchema, DefsBotIdSchema, DefsOkTrueSchema, DefsUserIdSchema } from '../components'

export const getBotsInfo = os
  .route({
    method: 'GET',
    path: '/bots.info',
    tags: ['bots'],
    description: 'Gets information about a bot user.',
    successDescription: 'When successful, returns bot info by bot ID.',
  })
  .input(z.object({ token: z.string(), bot: z.string().exactOptional() }))
  .output(
    z
      .strictObject({
        bot: z.strictObject({
          app_id: DefsAppIdSchema,
          deleted: z.boolean(),
          icons: z.strictObject({ image_36: z.url(), image_48: z.url(), image_72: z.url() }),
          id: DefsBotIdSchema,
          name: z.string(),
          updated: z.int(),
          user_id: DefsUserIdSchema.exactOptional(),
        }),
        ok: DefsOkTrueSchema,
      })
      .meta({ description: 'Schema for successful response from bots.info method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
