import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CollectionResponsePublicFolderForwardPagingSchema,
  CollectionResponsePublicTemplateForwardPagingSchema,
  PublicTemplateInputSchema,
  PublicTemplateSchema,
} from '../components'

const t = initTRPC.create()

export const automationRouter = t.router({
  getAutomationEmailTemplates202609: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicTemplateForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationEmailTemplates202609: t.procedure
    .input(Schema.toStandardSchemaV1(PublicTemplateInputSchema))
    .output(Schema.toStandardSchemaV1(PublicTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationEmailTemplates202609Folders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.Number.check(Schema.isInt32())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicFolderForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationEmailTemplates202609TemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAutomationEmailTemplates202609TemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An object representing the body content of the email template.',
              jsonSchemaExamples: [null],
            }),
          ),
          folderId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An object representing the identifier of the folder where the email template is stored.',
              jsonSchemaExamples: [null],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An object representing the name of the email template.',
              jsonSchemaExamples: [null],
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An object representing the subject line of the email template.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
