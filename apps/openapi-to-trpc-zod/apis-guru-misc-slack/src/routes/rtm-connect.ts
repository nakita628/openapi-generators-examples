import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, DefsTeamSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const rtmConnectRouter = t.router({
  getRtmConnect: t.procedure
    .input(
      z.object({
        token: z.string(),
        batch_presence_aware: z.boolean().exactOptional(),
        presence_sub: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({
          ok: DefsOkTrueSchema,
          self: z.strictObject({ id: DefsUserIdSchema, name: z.string() }),
          team: z.strictObject({ domain: z.string(), id: DefsTeamSchema, name: z.string() }),
          url: z.url(),
        })
        .meta({ description: 'Schema for successful response from rtm.connect method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
