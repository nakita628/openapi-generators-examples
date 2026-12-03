import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  InputAuthenticationTypeSchema,
  PasswordListInputSchema,
  StringSchema,
  TagSchema,
} from '../components'

export const getActionCreateUser = os
  .route({
    method: 'GET',
    path: '/#Action=CreateUser',
    description:
      'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
    successDescription: 'Success',
  })
  .input(
    type({
      UserId: type('string')
        .and(/[a-zA-Z][a-zA-Z0-9\-]*/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      UserName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      Engine: type('string').and(/[a-zA-Z]*/),
      'Passwords?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).array()).and(type('unknown[] >= 1')),
      ),
      AccessString: type('string').and(/.*\S.*/),
      'NoPasswordRequired?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'Tags?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).and('unknown')).array(),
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
      Action: type("'CreateUser'"),
      Version: type("'2015-02-02'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateUser = os
  .route({
    method: 'POST',
    path: '/#Action=CreateUser',
    description:
      'For Redis engine version 6.0 onwards: Creates a Redis user. For more information, see <a href="http://docs.aws.amazon.com/AmazonElastiCache/latest/red-ug/Clusters.RBAC.html">Using Role Based Access Control (RBAC)</a>.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'CreateUser'"), Version: type("'2015-02-02'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
