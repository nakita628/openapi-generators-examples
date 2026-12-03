import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  InputAuthenticationTypeSchema,
  PasswordListInputSchema,
  StringSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const ActionCreateUserRouter = t.router({
  getActionCreateUser: t.procedure
    .input(
      z.object({
        UserId: z
          .string()
          .regex(/[a-zA-Z][a-zA-Z0-9\-]*/)
          .min(1),
        UserName: z.string().min(1),
        Engine: z.string().regex(/[a-zA-Z]*/),
        Passwords: z.array(StringSchema).min(1).exactOptional(),
        AccessString: z.string().regex(/.*\S.*/),
        NoPasswordRequired: z.boolean().exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateUser: t.procedure
    .input(z.object({ Action: z.literal('CreateUser'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
