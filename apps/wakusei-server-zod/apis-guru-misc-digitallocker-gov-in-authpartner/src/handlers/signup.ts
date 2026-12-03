import { os } from '@orpc/server'
import { DemoAuthResponseSchema, DemoAuthVerifyResponseSchema } from '../components'

export const postSignup1Demoauthverify = os
  .route({
    method: 'POST',
    path: '/signup/1/demoauthverify',
    tags: ['DigiLocker Sign up APIs'],
    summary: 'Verify OTP',
    description:
      'This API is used to verify the OTP sent by DigiLocker during the sign up API call above.',
    successDescription: 'successful operation',
  })
  .output(DemoAuthVerifyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSignup2Demoauth = os
  .route({
    method: 'POST',
    path: '/signup/2/demoauth',
    tags: ['DigiLocker Sign up APIs'],
    summary: 'SIGN UP',
    description:
      'This API is used to validate Aadhaar details and verify the mobile number by generating an OTP. This API call, if successful, will be followed by verify OTP call by the partner application if the user is online or available to perform OTP validation as indicated in verification parameter',
    successDescription: 'successful operation',
  })
  .output(DemoAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
