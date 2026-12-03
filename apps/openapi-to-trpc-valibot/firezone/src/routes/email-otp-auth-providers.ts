import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmailOTPAuthProviderListResponseSchema,
  EmailOTPAuthProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const emailOtpAuthProvidersRouter = t.router({
  getEmailOtpAuthProviders: t.procedure
    .input(
      v.partial(
        v.object({
          limit: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          page_cursor: v.string(),
          name: v.string(),
        }),
      ),
    )
    .output(EmailOTPAuthProviderListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailOtpAuthProvidersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EmailOTPAuthProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
