import { os } from '@orpc/server'
import { type } from 'arktype'

export const getV1VerificationResult = os
  .route({
    method: 'GET',
    path: '/v1/verification/result',
    description: 'Verify that an OTP sent by the Send SMS Verification API is valid.',
    successDescription: 'Get verification response',
  })
  .input(
    type({
      tran_id: type('string'),
      key: type('string'),
      'format?': type("'json' | 'xml'"),
      otp: type('string'),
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
    type({
      'country_code?': type('string'),
      'format?': type("'json' | 'xml'"),
      tel: type('string'),
      key: type('string'),
      'mesg?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
