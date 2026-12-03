import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteServiceSpecificCredential = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteServiceSpecificCredential',
    description: 'Deletes the specified service-specific credential.',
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
      Action: type("'DeleteServiceSpecificCredential'"),
      Version: type("'2010-05-08'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteServiceSpecificCredential = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteServiceSpecificCredential',
    description: 'Deletes the specified service-specific credential.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteServiceSpecificCredential'"), Version: type("'2010-05-08'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
