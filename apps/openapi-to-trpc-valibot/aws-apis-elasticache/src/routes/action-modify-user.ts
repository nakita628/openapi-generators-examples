import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InputAuthenticationTypeSchema, PasswordListInputSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyUserRouter = t.router({
  getActionModifyUser: t.procedure
    .input(
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z0-9\-]*/), v.minCodePoints(1)),
        AccessString: v.optional(v.pipe(v.string(), v.regex(/.*\S.*/))),
        AppendAccessString: v.optional(v.pipe(v.string(), v.regex(/.*\S.*/))),
        Passwords: v.optional(v.pipe(v.array(StringSchema), v.minLength(1))),
        NoPasswordRequired: v.optional(v.boolean()),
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
        Action: v.literal('ModifyUser'),
        Version: v.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyUser: t.procedure
    .input(v.object({ Action: v.literal('ModifyUser'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
