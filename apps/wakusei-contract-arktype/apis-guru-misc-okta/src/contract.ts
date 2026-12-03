import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getApiV1Users: oc
    .route({ method: 'GET', path: '/api/v1/users', summary: 'Find User', description: 'Find User' })
    .input(type({ 'q?': type('string') })),
  postApiV1Users: oc
    .route({
      method: 'POST',
      path: '/api/v1/users',
      tags: ['Create User'],
      summary: 'Create User in Group',
      description: 'Create User in Group',
    })
    .input(
      type({
        'activate?': type('string'),
        'groupIds?': type('string[]'),
        'profile?': type({
          'email?': 'string',
          'firstName?': 'string',
          'lastName?': 'string',
          'login?': 'string',
        }),
      }),
    ),
  getApiV1UsersMe: oc.route({
    method: 'GET',
    path: '/api/v1/users/me',
    summary: 'Get Current User',
    description: 'Get Current User',
  }),
  getApiV1UsersUserId: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/{userId}',
      summary: 'Get User',
      description: 'Get User',
    })
    .input(type({ userId: type('string') })),
  putApiV1UsersUserId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/users/{userId}',
      tags: ['Credential Operations'],
      summary: 'Set Recovery Credential',
      description: 'Set Recovery Credential',
    })
    .input(
      type({
        userId: type('string'),
        'credentials?': type({
          'recovery_question?': type({ 'answer?': 'string', 'question?': 'string' }),
        }),
      }),
    ),
  getApiV1UsersUserIdAppLinks: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/{userId}/appLinks',
      summary: 'Get Assigned App Links',
      description: 'Get Assigned App Links',
    })
    .input(type({ userId: type('string') })),
  postApiV1UsersUserIdCredentialsChangePassword: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{userId}/credentials/change_password',
      tags: ['Credential Operations'],
      summary: 'Change Password',
      description: 'Change Password',
    })
    .input(
      type({
        userId: type('string'),
        'newPassword?': type({ 'value?': 'string' }),
        'oldPassword?': type({ 'value?': 'string' }),
      }),
    ),
  postApiV1UsersUserIdCredentialsChangeRecoveryQuestion: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{userId}/credentials/change_recovery_question',
      tags: ['Credential Operations'],
      summary: 'Change Recovery Question',
      description: 'Change Recovery Question',
    })
    .input(
      type({
        userId: type('string'),
        'password?': type({ 'value?': 'string' }),
        'recovery_question?': type({ 'answer?': 'string', 'question?': 'string' }),
      }),
    ),
  postApiV1UsersUserIdCredentialsForgotPassword: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{userId}/credentials/forgot_password',
      tags: ['Credential Operations'],
      summary: 'Forgot Password (One Time Code)',
      description: 'Forgot Password (One Time Code)',
    })
    .input(type({ userId: type('string'), 'sendEmail?': type('string') })),
  getApiV1UsersUserIdGroups: oc
    .route({
      method: 'GET',
      path: '/api/v1/users/{userId}/groups',
      summary: 'Get Groups for User',
      description: 'Get Groups for User',
    })
    .input(type({ userId: type('string') })),
  postApiV1UsersUserIdLifecycleActivate: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{userId}/lifecycle/activate',
      tags: ['Lifecycle Operations'],
      summary: 'Activate User',
      description: 'Activate User',
    })
    .input(type({ userId: type('string'), 'sendEmail?': type('string') })),
  postApiV1UsersUserIdLifecycleDeactivate: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{userId}/lifecycle/deactivate',
      tags: ['Lifecycle Operations'],
      summary: 'Deactivate User',
      description: 'Deactivate User',
    })
    .input(type({ userId: type('string') })),
  postApiV1UsersUserIdLifecycleExpirePassword: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{userId}/lifecycle/expire_password',
      tags: ['Lifecycle Operations'],
      summary: 'Set Temp Password',
      description: 'Set Temp Password',
    })
    .input(type({ userId: type('string'), 'tempPassword?': type('string') })),
  postApiV1UsersUserIdLifecycleResetFactors: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{userId}/lifecycle/reset_factors',
      summary: 'Reset Factors',
      description: 'Reset Factors',
    })
    .input(type({ userId: type('string') })),
  postApiV1UsersUserIdLifecycleResetPassword: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{userId}/lifecycle/reset_password',
      tags: ['Lifecycle Operations'],
      summary: 'Reset Password',
      description: 'Reset Password',
    })
    .input(type({ userId: type('string'), 'sendEmail?': type('string') })),
  postApiV1UsersUserIdLifecycleSuspend: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{userId}/lifecycle/suspend',
      tags: ['Lifecycle Operations'],
      summary: 'Suspend User',
      description: 'Suspend User',
    })
    .input(type({ userId: type('string') })),
  postApiV1UsersUserIdLifecycleUnlock: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{userId}/lifecycle/unlock',
      tags: ['Lifecycle Operations'],
      summary: 'Unlock User',
      description: 'Unlock User',
    })
    .input(type({ userId: type('string') })),
  postApiV1UsersUserIdLifecycleUnsuspend: oc
    .route({
      method: 'POST',
      path: '/api/v1/users/{userId}/lifecycle/unsuspend',
      tags: ['Lifecycle Operations'],
      summary: 'Unsuspend User',
      description: 'Unsuspend User',
    })
    .input(type({ userId: type('string') })),
  deleteApiV1UsersUserIdSessions: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/users/{userId}/sessions',
      summary: 'Clear User Sessions',
      description: 'Clear User Sessions',
    })
    .input(type({ userId: type('string') })),
}
