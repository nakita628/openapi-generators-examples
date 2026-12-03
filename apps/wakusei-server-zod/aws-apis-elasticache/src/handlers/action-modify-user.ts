import { os } from '@orpc/server'
import * as z from 'zod'
import { InputAuthenticationTypeSchema, PasswordListInputSchema, StringSchema } from '../components'

export const getActionModifyUser = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyUser',
    description: 'Changes user password(s) and/or access string.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UserId: z
        .string()
        .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
        .min(1),
      AccessString: z
        .string()
        .regex(/.*\S.*/)
        .exactOptional(),
      AppendAccessString: z
        .string()
        .regex(/.*\S.*/)
        .exactOptional(),
      Passwords: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema).min(1),
        )
        .exactOptional(),
      NoPasswordRequired: z.stringbool().exactOptional(),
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
      Action: z.literal('ModifyUser'),
      Version: z.literal('2015-02-02'),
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
  .input(z.object({ Action: z.literal('ModifyUser'), Version: z.literal('2015-02-02') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
