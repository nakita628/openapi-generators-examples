import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      customdata: v.optional(v.object({})),
      first_name: v.optional(v.string()),
      last_name: v.optional(v.string()),
      password: v.optional(v.string()),
      phone_number: v.optional(v.string()),
      timezone: v.optional(v.string()),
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
    v.object({
      search: v.optional(v.string()),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
    v.object({
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      description: v.optional(v.string()),
      read_only: v.optional(v.boolean()),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(v.object({ otp: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
