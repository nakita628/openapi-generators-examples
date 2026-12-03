import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TermsOfServiceUserStatusSchema, TermsOfServiceUserStatusesSchema } from '../components'

const t = initTRPC.create()

export const termsOfServiceUserStatusesRouter = t.router({
  getTermsOfServiceUserStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tos_id: Schema.String, user_id: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TermsOfServiceUserStatusesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTermsOfServiceUserStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tos: Schema.Struct({
            type: Schema.Literal('terms_of_service').annotate({
              description: 'The type of object.',
              jsonSchemaExamples: ['terms_of_service'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of terms of service.',
              jsonSchemaExamples: ['1232132'],
            }),
          }).annotate({ description: 'The terms of service to set the status for.' }),
          user: Schema.Struct({
            type: Schema.Literal('user').annotate({
              description: 'The type of object.',
              jsonSchemaExamples: ['user'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of user.',
              jsonSchemaExamples: ['3423423'],
            }),
          }).annotate({ description: 'The user to set the status for.' }),
          is_accepted: Schema.Boolean.annotate({
            description: 'Whether the user has accepted the terms.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TermsOfServiceUserStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTermsOfServiceUserStatusesTermsOfServiceUserStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          terms_of_service_user_status_id: Schema.String,
          is_accepted: Schema.Boolean.annotate({
            description: 'Whether the user has accepted the terms.',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TermsOfServiceUserStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
