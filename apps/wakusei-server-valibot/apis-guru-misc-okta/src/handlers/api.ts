import { os } from '@orpc/server'
import * as v from 'valibot'

export const getApiV1Users = os
  .route({ method: 'GET', path: '/api/v1/users', summary: 'Find User', description: 'Find User' })
  .input(v.object({ q: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))) }))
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
    v.object({
      activate: v.optional(v.pipe(v.string(), v.metadata({ examples: ['false'] }))),
      groupIds: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['{{groupId}}'] })))),
      profile: v.optional(
        v.partial(
          v.object({
            email: v.pipe(v.string(), v.metadata({ examples: ['isaac@{{email-suffix}}'] })),
            firstName: v.pipe(v.string(), v.metadata({ examples: ['Isaac'] })),
            lastName: v.pipe(v.string(), v.metadata({ examples: ['Brock'] })),
            login: v.pipe(v.string(), v.metadata({ examples: ['isaac@{{email-suffix}}'] })),
          }),
        ),
      ),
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
  .input(v.object({ userId: v.string() }))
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
    v.object({
      userId: v.string(),
      credentials: v.optional(
        v.partial(
          v.object({
            recovery_question: v.partial(
              v.object({
                answer: v.pipe(v.string(), v.metadata({ examples: ['Annie Oakley'] })),
                question: v.pipe(
                  v.string(),
                  v.metadata({ examples: ["Who's a major player in the cowboy scene?"] }),
                ),
              }),
            ),
          }),
        ),
      ),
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
  .input(v.object({ userId: v.string() }))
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
    v.object({
      userId: v.string(),
      newPassword: v.optional(
        v.partial(
          v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['uTVM,TPw55'] })) }),
        ),
      ),
      oldPassword: v.optional(
        v.partial(
          v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })) }),
        ),
      ),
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
    v.object({
      userId: v.string(),
      password: v.optional(
        v.partial(
          v.object({ value: v.pipe(v.string(), v.metadata({ examples: ['{{password}}'] })) }),
        ),
      ),
      recovery_question: v.optional(
        v.partial(
          v.object({
            answer: v.pipe(
              v.string(),
              v.metadata({ examples: ['My recovery credentials are updated'] }),
            ),
            question: v.pipe(
              v.string(),
              v.metadata({ examples: ['What happens when I update my question'] }),
            ),
          }),
        ),
      ),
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
    v.object({
      userId: v.string(),
      sendEmail: v.optional(v.pipe(v.string(), v.metadata({ examples: ['false'] }))),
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
  .input(v.object({ userId: v.string() }))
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
    v.object({
      userId: v.string(),
      sendEmail: v.optional(v.pipe(v.string(), v.metadata({ examples: ['false'] }))),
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
  .input(v.object({ userId: v.string() }))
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
    v.object({
      userId: v.string(),
      tempPassword: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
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
  .input(v.object({ userId: v.string() }))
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
    v.object({
      userId: v.string(),
      sendEmail: v.optional(v.pipe(v.string(), v.metadata({ examples: ['false'] }))),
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
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdLifecycleUnlock = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/lifecycle/unlock',
    tags: ['Lifecycle Operations'],
    summary: 'Unlock User',
    description: 'Unlock User',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiV1UsersUserIdLifecycleUnsuspend = os
  .route({
    method: 'POST',
    path: '/api/v1/users/{userId}/lifecycle/unsuspend',
    tags: ['Lifecycle Operations'],
    summary: 'Unsuspend User',
    description: 'Unsuspend User',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiV1UsersUserIdSessions = os
  .route({
    method: 'DELETE',
    path: '/api/v1/users/{userId}/sessions',
    summary: 'Clear User Sessions',
    description: 'Clear User Sessions',
  })
  .input(v.object({ userId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
