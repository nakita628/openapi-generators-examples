import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      UserId: v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z0-9\-]*/), v.minCodePoints(1)),
      UserName: v.pipe(v.string(), v.minCodePoints(1)),
      Engine: v.pipe(v.string(), v.regex(/[a-zA-Z]*/)),
      Passwords: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
          v.minLength(1),
        ),
      ),
      AccessString: v.pipe(v.string(), v.regex(/.*\S.*/)),
      NoPasswordRequired: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSchema, v.any()])),
        ),
      ),
      AuthenticationMode: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Type: v.intersect([
                InputAuthenticationTypeSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
                  ),
                ),
              ]),
              Passwords: v.intersect([
                PasswordListInputSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Specifies the authentication mode to use.'),
        ),
      ),
      Action: v.literal('CreateUser'),
      Version: v.literal('2015-02-02'),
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
  .input(v.object({ Action: v.literal('CreateUser'), Version: v.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
