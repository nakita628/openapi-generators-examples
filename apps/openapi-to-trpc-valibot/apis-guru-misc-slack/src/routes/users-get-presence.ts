import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const usersGetPresenceRouter = t.router({
  getUsersGetPresence: t.procedure
    .input(v.object({ token: v.string(), user: v.optional(v.string()) }))
    .output(
      v.pipe(
        v.looseObject({
          auto_away: v.optional(v.boolean()),
          connection_count: v.optional(v.pipe(v.number(), v.integer())),
          last_activity: v.optional(v.pipe(v.number(), v.integer())),
          manual_away: v.optional(v.boolean()),
          ok: DefsOkTrueSchema,
          online: v.optional(v.boolean()),
          presence: v.string(),
        }),
        v.description(
          'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
