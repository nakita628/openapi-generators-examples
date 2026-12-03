import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const oauthDelegationsRouter = t.router({
  deleteOauthDelegations: t.procedure
    .input(z.object({ user_id: z.string(), type: z.enum(['mobile', 'web']) }))
    .output(
      z.object({
        status: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOauthDelegationsRevocationRequestsStatus: t.procedure
    .input(z.object({ requested_at_end: z.iso.datetime({ offset: true }).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
