import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, DefsTeamSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const rtmConnectRouter = t.router({
  getRtmConnect: t.procedure
    .input(
      v.object({
        token: v.string(),
        batch_presence_aware: v.optional(v.boolean()),
        presence_sub: v.optional(v.boolean()),
      }),
    )
    .output(
      v.pipe(
        v.strictObject({
          ok: DefsOkTrueSchema,
          self: v.strictObject({ id: DefsUserIdSchema, name: v.string() }),
          team: v.strictObject({ domain: v.string(), id: DefsTeamSchema, name: v.string() }),
          url: v.pipe(v.string(), v.url()),
        }),
        v.description('Schema for successful response from rtm.connect method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
