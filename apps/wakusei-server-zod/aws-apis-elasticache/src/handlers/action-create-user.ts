import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      UserId: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
        .min(1),
      UserName: z.string().min(1),
      Engine: z.string().regex(/[a-zA-Z]*/),
      Passwords: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema).min(1),
        )
        .exactOptional(),
      AccessString: z.string().regex(/.*\S.*/),
      NoPasswordRequired: z.stringbool().exactOptional(),
      Tags: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(TagSchema, z.any())),
        )
        .exactOptional(),
      AuthenticationMode: z
        .object({
          Type: z
            .intersection(
              InputAuthenticationTypeSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the authentication type. Possible options are IAM authentication, password and no password.',
                }),
            )
            .exactOptional(),
          Passwords: z
            .intersection(
              PasswordListInputSchema,
              z
                .any()
                .meta({
                  description:
                    'Specifies the passwords to use for authentication if <code>Type</code> is set to <code>password</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Specifies the authentication mode to use.' })
        .exactOptional(),
      Action: z.literal('CreateUser'),
      Version: z.literal('2015-02-02'),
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
  .input(z.object({ Action: z.literal('CreateUser'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
