import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionUpdateAccountPasswordPolicyRouter = t.router({
  getActionUpdateAccountPasswordPolicy: t.procedure
    .input(
      v.object({
        MinimumPasswordLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(6), v.maxValue(128)),
        ),
        RequireSymbols: v.optional(v.boolean()),
        RequireNumbers: v.optional(v.boolean()),
        RequireUppercaseCharacters: v.optional(v.boolean()),
        RequireLowercaseCharacters: v.optional(v.boolean()),
        AllowUsersToChangePassword: v.optional(v.boolean()),
        MaxPasswordAge: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1095)),
        ),
        PasswordReusePrevention: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(24)),
        ),
        HardExpiry: v.optional(v.boolean()),
        Action: v.literal('UpdateAccountPasswordPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateAccountPasswordPolicy: t.procedure
    .input(
      v.object({
        Action: v.literal('UpdateAccountPasswordPolicy'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
