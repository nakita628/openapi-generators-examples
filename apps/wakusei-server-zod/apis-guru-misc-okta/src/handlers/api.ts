import { os } from '@orpc/server'
import * as z from 'zod'

export const getApiV1Users = os
  .route({ method: 'GET', path: '/api/v1/users', summary: 'Find User', description: 'Find User' })
  .input(
    z.object({
      q: z
        .string()
        .meta({ examples: ['user'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1Users = os
  .route({
    method: 'POST',
    path: '/api/v1/users',
    tags: ['Create User'],
    summary: 'Create User in Group',
    description: 'Create User in Group',
  })
  .input(
    z.object({
      activate: z
        .string()
        .meta({ examples: ['false'] })
        .exactOptional(),
      groupIds: z.array(z.string().meta({ examples: ['{{groupId}}'] })).exactOptional(),
      profile: z
        .object({
          email: z
            .string()
            .meta({ examples: ['isaac@{{email-suffix}}'] })
            .exactOptional(),
          firstName: z
            .string()
            .meta({ examples: ['Isaac'] })
            .exactOptional(),
          lastName: z
            .string()
            .meta({ examples: ['Brock'] })
            .exactOptional(),
          login: z
            .string()
            .meta({ examples: ['isaac@{{email-suffix}}'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersMe = os
  .route({
    method: 'GET',
    path: '/api/v1/users/me',
    summary: 'Get Current User',
    description: 'Get Current User',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersUserId = os
  .route({
    method: 'GET',
    path: '/api/v1/users/{userId}',
    summary: 'Get User',
    description: 'Get User',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiV1UsersUserId = os
  .route({
    method: 'PUT',
    path: '/api/v1/users/{userId}',
    tags: ['Credential Operations'],
    summary: 'Set Recovery Credential',
    description: 'Set Recovery Credential',
  })
  .input(
    z.object({
      userId: z.string(),
      credentials: z
        .object({
          recovery_question: z
            .object({
              answer: z
                .string()
                .meta({ examples: ['Annie Oakley'] })
                .exactOptional(),
              question: z
                .string()
                .meta({ examples: ["Who's a major player in the cowboy scene?"] })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersUserIdAppLinks = os
  .route({
    method: 'GET',
    path: '/api/v1/users/{userId}/appLinks',
    summary: 'Get Assigned App Links',
    description: 'Get Assigned App Links',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdCredentialsChangePassword = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/credentials/change_password',
    tags: ['Credential Operations'],
    summary: 'Change Password',
    description: 'Change Password',
  })
  .input(
    z.object({
      userId: z.string(),
      newPassword: z
        .object({
          value: z
            .string()
            .meta({ examples: ['uTVM,TPw55'] })
            .exactOptional(),
        })
        .exactOptional(),
      oldPassword: z
        .object({
          value: z
            .string()
            .meta({ examples: ['{{password}}'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdCredentialsChangeRecoveryQuestion = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/credentials/change_recovery_question',
    tags: ['Credential Operations'],
    summary: 'Change Recovery Question',
    description: 'Change Recovery Question',
  })
  .input(
    z.object({
      userId: z.string(),
      password: z
        .object({
          value: z
            .string()
            .meta({ examples: ['{{password}}'] })
            .exactOptional(),
        })
        .exactOptional(),
      recovery_question: z
        .object({
          answer: z
            .string()
            .meta({ examples: ['My recovery credentials are updated'] })
            .exactOptional(),
          question: z
            .string()
            .meta({ examples: ['What happens when I update my question'] })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdCredentialsForgotPassword = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/credentials/forgot_password',
    tags: ['Credential Operations'],
    summary: 'Forgot Password (One Time Code)',
    description: 'Forgot Password (One Time Code)',
  })
  .input(
    z.object({
      userId: z.string(),
      sendEmail: z
        .string()
        .meta({ examples: ['false'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1UsersUserIdGroups = os
  .route({
    method: 'GET',
    path: '/api/v1/users/{userId}/groups',
    summary: 'Get Groups for User',
    description: 'Get Groups for User',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdLifecycleActivate = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/lifecycle/activate',
    tags: ['Lifecycle Operations'],
    summary: 'Activate User',
    description: 'Activate User',
  })
  .input(
    z.object({
      userId: z.string(),
      sendEmail: z
        .string()
        .meta({ examples: ['false'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdLifecycleDeactivate = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/lifecycle/deactivate',
    tags: ['Lifecycle Operations'],
    summary: 'Deactivate User',
    description: 'Deactivate User',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdLifecycleExpirePassword = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/lifecycle/expire_password',
    tags: ['Lifecycle Operations'],
    summary: 'Set Temp Password',
    description: 'Set Temp Password',
  })
  .input(
    z.object({
      userId: z.string(),
      tempPassword: z
        .string()
        .meta({ examples: ['true'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdLifecycleResetFactors = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/lifecycle/reset_factors',
    summary: 'Reset Factors',
    description: 'Reset Factors',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdLifecycleResetPassword = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/lifecycle/reset_password',
    tags: ['Lifecycle Operations'],
    summary: 'Reset Password',
    description: 'Reset Password',
  })
  .input(
    z.object({
      userId: z.string(),
      sendEmail: z
        .string()
        .meta({ examples: ['false'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdLifecycleSuspend = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/lifecycle/suspend',
    tags: ['Lifecycle Operations'],
    summary: 'Suspend User',
    description: 'Suspend User',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdLifecycleUnlock = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/lifecycle/unlock',
    tags: ['Lifecycle Operations'],
    summary: 'Unlock User',
    description: 'Unlock User',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdLifecycleUnsuspend = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/lifecycle/unsuspend',
    tags: ['Lifecycle Operations'],
    summary: 'Unsuspend User',
    description: 'Unsuspend User',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersUserIdSessions = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/{userId}/sessions',
    summary: 'Clear User Sessions',
    description: 'Clear User Sessions',
  })
  .input(z.object({ userId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
