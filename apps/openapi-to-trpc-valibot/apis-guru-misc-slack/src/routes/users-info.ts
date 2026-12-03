import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema, ObjsUserSchema } from '../components'

const t = initTRPC.create()

export const usersInfoRouter = t.router({
  getUsersInfo: t.procedure
    .input(
      v.object({
        token: v.string(),
        include_locale: v.optional(v.boolean()),
        user: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({ ok: DefsOkTrueSchema, user: ObjsUserSchema }),
        v.description('Schema for successful response from users.info method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
