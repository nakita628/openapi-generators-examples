import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddEmailVerificationRequestSchema,
  AddSmsVerificationRequestSchema,
  AddVerificationResponseSchema,
  GetAllVerificationsResponseSchema,
} from '../components'

export const getVerifications = os
  .route({
    method: 'GET',
    path: '/verifications',
    tags: ['verifications'],
    summary: 'Get all verificats for the user',
    successDescription: 'Successful operation',
  })
  .output(GetAllVerificationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVerifications = os
  .route({
    method: 'POST',
    path: '/verifications',
    tags: ['verifications'],
    summary: 'Start verification process for external email address or sms number',
    successStatus: 201,
    successDescription: 'Successful operation',
  })
  .input(type(AddEmailVerificationRequestSchema).or(AddSmsVerificationRequestSchema))
  .output(AddVerificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVerificationsVerificationVerify = os
  .route({
    method: 'POST',
    path: '/verifications/{verification}/verify',
    tags: ['verifications'],
    summary: 'Verify an email address or sms number with a code',
    successDescription: 'Successful operation',
  })
  .input(type({ verification: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
