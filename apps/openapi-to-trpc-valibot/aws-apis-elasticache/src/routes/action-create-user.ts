import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        UserId: v.pipe(v.string(), v.regex(/[a-zA-Z][a-zA-Z0-9\-]*/), v.minCodePoints(1)),
        UserName: v.pipe(v.string(), v.minCodePoints(1)),
        Engine: v.pipe(v.string(), v.regex(/[a-zA-Z]*/)),
        Passwords: v.optional(v.pipe(v.array(StringSchema), v.minLength(1))),
        AccessString: v.pipe(v.string(), v.regex(/.*\S.*/)),
        NoPasswordRequired: v.optional(v.boolean()),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateUser: t.procedure
    .input(v.object({ Action: v.literal('CreateUser'), Version: v.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
