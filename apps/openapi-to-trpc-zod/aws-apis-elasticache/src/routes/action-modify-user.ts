import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InputAuthenticationTypeSchema, PasswordListInputSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyUserRouter = t.router({
  getActionModifyUser: t.procedure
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
        Passwords: z.array(StringSchema).min(1).exactOptional(),
        NoPasswordRequired: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyUser: t.procedure
    .input(z.object({ Action: z.literal('ModifyUser'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
