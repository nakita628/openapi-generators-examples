import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmailOTPAuthProviderListResponseSchema,
  EmailOTPAuthProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const emailOtpAuthProvidersRouter = t.router({
  getEmailOtpAuthProviders: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(100).exactOptional(),
        page_cursor: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(EmailOTPAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailOtpAuthProvidersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EmailOTPAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
