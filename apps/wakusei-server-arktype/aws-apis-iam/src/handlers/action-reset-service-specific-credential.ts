import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionResetServiceSpecificCredential = os
  .route({
    method: 'GET',
    path: '/#Action=ResetServiceSpecificCredential',
    description:
      'Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user.',
    successDescription: 'Success',
  })
  .input(
    type({
      'UserName?': type('string')
        .and(/[\w+=,.@-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      ServiceSpecificCredentialId: type('string')
        .and(/[\w]+/)
        .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      Action: type("'ResetServiceSpecificCredential'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionResetServiceSpecificCredential = os
  .route({
    method: 'POST',
    path: '/#Action=ResetServiceSpecificCredential',
    description:
      'Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ResetServiceSpecificCredential'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
