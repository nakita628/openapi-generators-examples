import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const usersSetPresenceRouter = t.router({
  postUsersSetPresence: t.procedure
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema })
        .meta({ description: 'Schema for successful response from users.setPresence method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
