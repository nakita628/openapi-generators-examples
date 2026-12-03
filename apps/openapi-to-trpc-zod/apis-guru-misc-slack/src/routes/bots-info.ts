import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsAppIdSchema, DefsBotIdSchema, DefsOkTrueSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const botsInfoRouter = t.router({
  getBotsInfo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
