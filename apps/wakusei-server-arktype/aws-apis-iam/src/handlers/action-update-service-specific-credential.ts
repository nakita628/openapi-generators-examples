import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionUpdateServiceSpecificCredential = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateServiceSpecificCredential',
    description:
      "Sets the status of a service-specific credential to <code>Active</code> or <code>Inactive</code>. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow.",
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
      Status: type("'Active' | 'Inactive'"),
      Action: type("'UpdateServiceSpecificCredential'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateServiceSpecificCredential = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateServiceSpecificCredential',
    description:
      "Sets the status of a service-specific credential to <code>Active</code> or <code>Inactive</code>. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow.",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'UpdateServiceSpecificCredential'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
