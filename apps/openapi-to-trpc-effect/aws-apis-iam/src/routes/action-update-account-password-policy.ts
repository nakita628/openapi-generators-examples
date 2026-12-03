import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionUpdateAccountPasswordPolicyRouter = t.router({
  getActionUpdateAccountPasswordPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MinimumPasswordLength: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(6),
              Schema.isLessThanOrEqualTo(128),
            ),
          ),
          RequireSymbols: Schema.optionalKey(Schema.Boolean),
          RequireNumbers: Schema.optionalKey(Schema.Boolean),
          RequireUppercaseCharacters: Schema.optionalKey(Schema.Boolean),
          RequireLowercaseCharacters: Schema.optionalKey(Schema.Boolean),
          AllowUsersToChangePassword: Schema.optionalKey(Schema.Boolean),
          MaxPasswordAge: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1095),
            ),
          ),
          PasswordReusePrevention: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(24),
            ),
          ),
          HardExpiry: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('UpdateAccountPasswordPolicy'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateAccountPasswordPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdateAccountPasswordPolicy'),
          Version: Schema.Literal('2010-05-08'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
