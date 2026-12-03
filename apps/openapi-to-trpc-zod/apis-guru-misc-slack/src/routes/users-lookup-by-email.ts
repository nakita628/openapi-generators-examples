import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

const t = initTRPC.create()

export const usersLookupByEmailRouter = t.router({
  getUsersLookupByEmail: t.procedure
    .input(z.object({ token: z.string(), email: z.string() }))
    .output(
      z
        .looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema })
        .meta({ description: 'Schema for successful response from users.lookupByEmail method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
