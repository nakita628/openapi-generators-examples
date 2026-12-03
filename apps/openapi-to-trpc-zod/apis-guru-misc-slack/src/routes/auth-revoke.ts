import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const authRevokeRouter = t.router({
  getAuthRevoke: t.procedure
    .input(z.object({ token: z.string(), test: z.boolean().exactOptional() }))
    .output(
      z
        .strictObject({ ok: DefsOkTrueSchema, revoked: z.boolean() })
        .meta({ description: 'Schema for successful response from auth.revoke method' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
