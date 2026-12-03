import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EmailOTPAuthProviderListResponseSchema,
  EmailOTPAuthProviderResponseSchema,
} from '../components'

export const getEmailOtpAuthProviders = os
  .route({
    method: 'GET',
    path: '/email_otp_auth_providers',
    tags: ['Email OTP Auth Providers'],
    summary: 'List Email OTP Auth Providers',
    successDescription: 'Email OTP Auth Provider Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      page_cursor: z.string().exactOptional(),
      name: z.string().exactOptional(),
    }),
  )
  .output(EmailOTPAuthProviderListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEmailOtpAuthProvidersId = os
  .route({
    method: 'GET',
    path: '/email_otp_auth_providers/{id}',
    tags: ['Email OTP Auth Providers'],
    summary: 'Show Email OTP Auth Provider',
    successDescription: 'Email OTP Auth Provider Response',
  })
  .input(z.object({ id: z.string() }))
  .output(EmailOTPAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
