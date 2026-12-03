import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page_cursor?': type('string'),
      'name?': type('string'),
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
  .input(type({ id: type('string') }))
  .output(EmailOTPAuthProviderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
