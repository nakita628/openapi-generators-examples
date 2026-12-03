import { os } from '@orpc/server'
import * as v from 'valibot'

export const getV1VerificationResult = os
  .route({
    method: 'GET',
    path: '/v1/verification/result',
    description: 'Verify that an OTP sent by the Send SMS Verification API is valid.',
    successDescription: 'Get verification response',
  })
  .input(
    v.object({
      tran_id: v.string(),
      key: v.string(),
      format: v.optional(v.picklist(['json', 'xml'])),
      otp: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1VerificationSend = os
  .route({
    method: 'POST',
    path: '/v1/verification/send',
    description:
      'Send an SMS with verification code and a custom message for authentication purpose.',
    successDescription: 'send verification response',
  })
  .input(
    v.object({
      country_code: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xml'])),
      tel: v.string(),
      key: v.string(),
      mesg: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
