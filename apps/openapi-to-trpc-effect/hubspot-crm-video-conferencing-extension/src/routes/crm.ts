import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ExternalSettingsSchema } from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmExtensionsVideoconferencing202609SettingsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalSettingsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmExtensionsVideoconferencing202609SettingsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          createMeetingUrl: Schema.String.annotate({
            description:
              'A string representing the URL used to create a new meeting. This property is required.',
            jsonSchemaExamples: [null],
          }),
          deleteMeetingUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string representing the URL used to delete a meeting.',
              jsonSchemaExamples: [null],
            }),
          ),
          fetchAccountsUri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string representing the URI used to fetch account information.',
              jsonSchemaExamples: [null],
            }),
          ),
          updateMeetingUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A string representing the URL used to update an existing meeting.',
              jsonSchemaExamples: [null],
            }),
          ),
          userVerifyUrl: Schema.optionalKey(
            Schema.String.annotate({
              description: "A string representing the URL used to verify a user's identity.",
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExternalSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmExtensionsVideoconferencing202609SettingsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
