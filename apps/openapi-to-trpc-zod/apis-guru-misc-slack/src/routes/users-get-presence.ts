import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const usersGetPresenceRouter = t.router({
  getUsersGetPresence: t.procedure
    .input(z.object({ token: z.string(), user: z.string().exactOptional() }))
    .output(
      z
        .looseObject({
          auto_away: z.boolean().exactOptional(),
          connection_count: z.int().exactOptional(),
          last_activity: z.int().exactOptional(),
          manual_away: z.boolean().exactOptional(),
          ok: DefsOkTrueSchema,
          online: z.boolean().exactOptional(),
          presence: z.string(),
        })
        .meta({
          description:
            'Generated from users.getPresence with shasum e7251aec575d8863f9e0eb38663ae9dc26655f65',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
