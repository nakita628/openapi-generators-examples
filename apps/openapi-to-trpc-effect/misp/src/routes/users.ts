import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserIdSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsersInitiatePasswordResetUserIdFirstTimeReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userId: UserIdSchema, firstTimeReset: Schema.Literals(['0', '1']) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['New credentials sent.'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersTotpDeleteUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: UserIdSchema })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['User TOTP deleted.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['User TOTP deleted.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/users/totp_delete/1'] }),
          ),
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
