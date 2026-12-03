import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const versionsRouter = t.router({
  postVersionsPublishAnon: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          specData: Schema.optionalKey(Schema.Union([Schema.Struct({}), Schema.String])),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ url: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionsVersionIdExportFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          format: Schema.Literals([
            'oas.json',
            'oas.yaml',
            'raml08.yaml',
            'raml10.yaml',
            'stoplight.json',
            'stoplight.yaml',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('oas.json'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVersionsVersionIdImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versionId: Schema.String,
          options: Schema.optionalKey(
            Schema.Struct({
              removeExtraEndpoints: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Default: false.' }),
              ),
              removeExtraSchemas: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Default: false.' }),
              ),
              removeExtraTextSections: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Default: false.' }),
              ),
              removeExtraTraits: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Default: false.' }),
              ),
            }),
          ),
          specData: Schema.optionalKey(Schema.Union([Schema.Struct({}), Schema.String])),
          url: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.Struct({
            endpointCount: Schema.Number,
            format: Schema.Literals(['RAML08', 'RAML10', 'SWAGGER', 'STOPLIGHTX']),
            projectId: Schema.String,
            schemaCount: Schema.Number,
            testCount: Schema.Number,
            textSectionCount: Schema.Number,
            traitCount: Schema.Number,
            versionId: Schema.String,
            workspaceId: Schema.String,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionsVersionIdPublish: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ customDomain: Schema.optionalKey(Schema.String), url: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVersionsVersionIdUnpublish: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(Schema.Struct({})) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
