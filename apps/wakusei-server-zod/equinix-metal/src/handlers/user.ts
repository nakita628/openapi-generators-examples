import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AuthTokenListSchema,
  AuthTokenSchema,
  RecoveryCodeListSchema,
  UserSchema,
} from '../components'

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['Users'],
    summary: 'Retrieve the current user',
    description: 'Returns the user object for the currently logged-in user.',
    successDescription: 'ok',
  })
  .input(
    z.object({
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUser = os
  .route({
    method: 'PUT',
    path: '/user',
    tags: ['Users'],
    summary: 'Update the current user',
    description: 'Updates the currently logged-in user.',
    successDescription: 'ok',
  })
  .input(
    z.object({
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      customdata: z.object({}).exactOptional(),
      first_name: z.string().exactOptional(),
      last_name: z.string().exactOptional(),
      password: z.string().exactOptional(),
      phone_number: z.string().exactOptional(),
      timezone: z.string().exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserApiKeys = os
  .route({
    method: 'GET',
    path: '/user/api-keys',
    tags: ['Authentication'],
    summary: 'Retrieve all user API keys',
    description: 'Returns all API keys for the current user.',
    successDescription: 'ok',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(AuthTokenListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserApiKeys = os
  .route({
    method: 'POST',
    path: '/user/api-keys',
    tags: ['Authentication'],
    summary: 'Create an API key',
    description: 'Creates a API key for the current user.',
    successStatus: 201,
    successDescription: 'created',
  })
  .input(
    z.object({
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      description: z.string().exactOptional(),
      read_only: z.boolean().exactOptional(),
    }),
  )
  .output(AuthTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserApiKeysId = os
  .route({
    method: 'DELETE',
    path: '/user/api-keys/{id}',
    tags: ['Authentication'],
    summary: 'Delete the API key',
    description: 'Deletes the current user API key.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserOtpApp = os
  .route({
    method: 'POST',
    path: '/user/otp/app',
    tags: ['TwoFactorAuth'],
    summary: 'Enable two factor auth using app',
    description: 'Enables two factor authentication using authenticator app.',
    successDescription: 'ok',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserOtpApp = os
  .route({
    method: 'DELETE',
    path: '/user/otp/app',
    tags: ['TwoFactorAuth'],
    summary: 'Disable two factor authentication',
    description: 'Disables two factor authentication.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserOtpRecoveryCodes = os
  .route({
    method: 'GET',
    path: '/user/otp/recovery-codes',
    tags: ['OTPs'],
    summary: 'Retrieve my recovery codes',
    description: 'Returns my recovery codes.',
    successDescription: 'ok',
  })
  .output(RecoveryCodeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserOtpRecoveryCodes = os
  .route({
    method: 'POST',
    path: '/user/otp/recovery-codes',
    tags: ['OTPs'],
    summary: 'Generate new recovery codes',
    description: 'Generate a new set of recovery codes.',
    successDescription: 'ok',
  })
  .output(RecoveryCodeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserOtpSms = os
  .route({
    method: 'POST',
    path: '/user/otp/sms',
    tags: ['TwoFactorAuth'],
    summary: 'Enable two factor auth using sms',
    description: 'Enables two factor authentication with sms.',
    successDescription: 'ok',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserOtpSms = os
  .route({
    method: 'DELETE',
    path: '/user/otp/sms',
    tags: ['TwoFactorAuth'],
    summary: 'Disable two factor authentication',
    description: 'Disables two factor authentication.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserOtpSmsReceive = os
  .route({
    method: 'POST',
    path: '/user/otp/sms/receive',
    tags: ['OTPs'],
    summary: 'Receive an OTP per sms',
    description: "Sends an OTP to the user's mobile phone.",
    successStatus: 204,
    successDescription: 'no content',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserOtpVerifyOtp = os
  .route({
    method: 'POST',
    path: '/user/otp/verify/{otp}',
    tags: ['OTPs'],
    summary: 'Verify user by providing an OTP',
    description:
      'It verifies the user once a valid OTP is provided. It gives back a session token, essentially logging in the user.',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(z.object({ otp: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
