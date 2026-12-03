import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      page_cursor: v.optional(v.string()),
      name: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
  .output(EmailOTPAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
