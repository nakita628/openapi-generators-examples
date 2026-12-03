import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccountBalanceSchema,
  AccountSettingsSchema,
  RegisterEmailResponseSchema,
  SuccessSchema,
} from '../components'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccountGetBalance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ jsonSchemaExamples: ['abcd1234'] }),
          api_secret: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234abc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountBalanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRegisterSender: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ jsonSchemaExamples: ['abcd1234'] }),
          api_secret: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234abc'] }),
          application_ids: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "An optional array of additional ApplicationID's that the value is to be assigned to.",
              jsonSchemaExamples: [
                ['6ec9eb7de1d34e77ac2c0ad597c9554a', '5dba5838689f402dba0c77957e2181f3'],
              ],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An optional name to be attached to this binding',
              jsonSchemaExamples: ['my-email-link'],
            }),
          ),
          provider: Schema.Literal('email').annotate({
            description: 'The delivery method by which the value would be assigned. Always `email`',
            jsonSchemaExamples: ['email'],
          }),
          value: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description: 'The email adress to attach to the application(s)',
            jsonSchemaExamples: ['bob@company.com'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisterEmailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ jsonSchemaExamples: ['abcd1234'] }),
          api_secret: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234abc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSettingsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountTopUp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.String.annotate({ jsonSchemaExamples: ['abcd1234'] }),
          api_secret: Schema.String.annotate({ jsonSchemaExamples: ['ABCDEFGH01234abc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
