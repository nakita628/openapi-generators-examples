import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const authRevokeRouter = t.router({
  getAuthRevoke: t.procedure
    .input(v.object({ token: v.string(), test: v.optional(v.boolean()) }))
    .output(
      v.pipe(
        v.strictObject({ ok: DefsOkTrueSchema, revoked: v.boolean() }),
        v.description('Schema for successful response from auth.revoke method'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
