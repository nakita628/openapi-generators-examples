import { os } from '@orpc/server'
import { type } from 'arktype'
import { InputAuthenticationTypeSchema, PasswordListInputSchema, StringSchema } from '../components'

export const getActionModifyUser = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyUser',
    description: 'Changes user password(s) and/or access string.',
    successDescription: 'Success',
  })
  .input(
    type({
      UserId: type('string')
        .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      'AccessString?': type('string').and(/.*\S.*/),
      'AppendAccessString?': type('string').and(/.*\S.*/),
      'Passwords?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] >= 1')),
      ),
      'NoPasswordRequired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'AuthenticationMode?': type({
        'Type?': type(InputAuthenticationTypeSchema).and(
          type('unknown').describe(
            'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
          ),
        ),
        'Passwords?': type(PasswordListInputSchema).and(
          type('unknown').describe(
            'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
          ),
        ),
      }).describe('Specifies the authentication mode to use.'),
      Action: type("'ModifyUser'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyUser = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyUser',
    description: 'Changes user password(s) and/or access string.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ModifyUser'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
