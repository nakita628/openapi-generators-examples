import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ApplicationOutputSchema,
  ApplicationSchema,
  ApplicationSearchSchema,
  DeploymentOutputSchema,
  NameSearchSchema,
} from '../components'

const t = initTRPC.create()

export const applicationsRouter = t.router({
  postApplications: t.procedure
    .input(Schema.toStandardSchemaV1(ApplicationSchema))
    .output(Schema.toStandardSchemaV1(ApplicationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApplicationsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{appId}}'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApplicationsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{appId}}'))),
          name: Schema.String.annotate({ description: 'The name of the app.' }),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL by which the app is accessed, this must be URL encoded.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApplicationsAppId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{appId}}'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApplicationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdUnpublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{appId}}'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdPublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{appId}}'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{appId}}'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsAppIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('{{appId}}'))),
          encryptPassword: Schema.String.annotate({
            description: 'An optional password used to encrypt the export.',
          }),
          excludeRows: Schema.Boolean.annotate({
            description: 'Set whether the internal table rows should be excluded from the export.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApplicationsSearch: t.procedure
    .input(Schema.toStandardSchemaV1(NameSearchSchema))
    .output(Schema.toStandardSchemaV1(ApplicationSearchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
