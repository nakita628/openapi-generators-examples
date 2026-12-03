import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

const t = initTRPC.create()

export const usersLookupByEmailRouter = t.router({
  getUsersLookupByEmail: t.procedure
    .input(v.object({ token: v.string(), email: v.string() }))
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema }),
        v.description('Schema for successful response from users.lookupByEmail method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
