import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['user'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1Users: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          activate: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
          groupIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['{{groupId}}'] })),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['isaac@{{email-suffix}}'] }),
              ),
              firstName: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Isaac'] }),
              ),
              lastName: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Brock'] }),
              ),
              login: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['isaac@{{email-suffix}}'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersMe: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1UsersUserId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1UsersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          credentials: Schema.optionalKey(
            Schema.Struct({
              recovery_question: Schema.optionalKey(
                Schema.Struct({
                  answer: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Annie Oakley'] }),
                  ),
                  question: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ["Who's a major player in the cowboy scene?"],
                    }),
                  ),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdAppLinks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdCredentialsChangePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          newPassword: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['uTVM,TPw55'] }),
              ),
            }),
          ),
          oldPassword: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['{{password}}'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdCredentialsChangeRecoveryQuestion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          password: Schema.optionalKey(
            Schema.Struct({
              value: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['{{password}}'] }),
              ),
            }),
          ),
          recovery_question: Schema.optionalKey(
            Schema.Struct({
              answer: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['My recovery credentials are updated'],
                }),
              ),
              question: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['What happens when I update my question'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdCredentialsForgotPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          sendEmail: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1UsersUserIdGroups: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          sendEmail: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleDeactivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleExpirePassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          tempPassword: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleResetFactors: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleResetPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String,
          sendEmail: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['false'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleSuspend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleUnlock: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1UsersUserIdLifecycleUnsuspend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1UsersUserIdSessions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
