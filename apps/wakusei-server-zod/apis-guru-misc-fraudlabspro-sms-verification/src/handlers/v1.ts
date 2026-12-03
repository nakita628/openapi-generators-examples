import { os } from '@orpc/server'
import * as z from 'zod'

export const getV1VerificationResult = os
  .route({
    method: 'GET',
    path: '/v1/verification/result',
    description: 'Verify that an OTP sent by the Send SMS Verification API is valid.',
    successDescription: 'Get verification response',
  })
  .input(
    z.object({
      tran_id: z.string(),
      key: z.string(),
      format: z.enum(['json', 'xml']).exactOptional(),
      otp: z.string(),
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
    z.object({
      country_code: z.string().exactOptional(),
      format: z.enum(['json', 'xml']).exactOptional(),
      tel: z.string(),
      key: z.string(),
      mesg: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
