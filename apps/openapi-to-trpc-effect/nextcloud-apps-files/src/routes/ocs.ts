import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  FolderTreeSchema,
  OCSMetaSchema,
  TemplateFieldSchema,
  TemplateFileCreatorSchema,
  TemplateFileCreatorWithTemplatesSchema,
  TemplateFileSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsFilesApiV1DirectEditing: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              editors: Schema.Record(
                Schema.String,
                Schema.Struct({
                  id: Schema.String,
                  name: Schema.String,
                  mimetypes: Schema.Array(Schema.String),
                  optionalMimetypes: Schema.Array(Schema.String),
                  secure: Schema.Boolean,
                }),
              ),
              creators: Schema.Record(
                Schema.String,
                Schema.Struct({
                  id: Schema.String,
                  editor: Schema.String,
                  name: Schema.String,
                  extension: Schema.String,
                  templates: Schema.Boolean,
                  mimetypes: Schema.Array(Schema.String),
                }),
              ),
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1DirectEditingTemplatesEditorIdCreatorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          editorId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          creatorId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              templates: Schema.Record(
                Schema.String,
                Schema.Struct({
                  id: Schema.String,
                  title: Schema.String,
                  preview: Schema.NullOr(Schema.String),
                  extension: Schema.String,
                  mimetype: Schema.String,
                }),
              ),
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1DirectEditingOpen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Path of the file' }),
          editorId: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'ID of the editor' }),
          fileId: Schema.NullOr(
            Schema.Union([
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
              ),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'ID of the file' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Struct({ url: Schema.String }) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1DirectEditingCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Path of the file' }),
          editorId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'ID of the editor' }),
          creatorId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'ID of the creator' }),
          templateId: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({ description: 'ID of the template' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Struct({ url: Schema.String }) }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1Templates: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Array(TemplateFileCreatorWithTemplatesSchema),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1TemplatesFieldsFileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fileId: Schema.Union([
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
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Record(Schema.String, TemplateFieldSchema),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1TemplatesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filePath: Schema.String.annotate({ description: 'Path of the file' }),
          templatePath: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate(
            { description: 'Name of the template' },
          ),
          templateType: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('user')),
          ).annotate({ description: 'Type of the template' }),
          templateFields: Schema.Array(TemplateFieldSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Fields of the template' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: TemplateFileSchema }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1TemplatesPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templatePath: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate(
            { description: 'Path of the template directory' },
          ),
          copySystemTemplates: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Whether to copy the system templates to the template directory',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              template_path: Schema.String,
              templates: Schema.Array(TemplateFileCreatorSchema),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Transferownership: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipient: Schema.String.annotate({ description: 'Username of the recipient' }),
          path: Schema.String.annotate({ description: 'Path of the file' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1TransferownershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFilesApiV1TransferownershipId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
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
              Schema.isGreaterThanOrEqualToBigInt(1n),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Openlocaleditor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Path of the file' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              userId: Schema.NullOr(Schema.String),
              pathHash: Schema.String,
              expirationTime: Schema.Union([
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
                ),
              token: Schema.String,
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1OpenlocaleditorToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          path: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Path of the file' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              userId: Schema.String,
              pathHash: Schema.String,
              expirationTime: Schema.Union([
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
                ),
              token: Schema.String,
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFilesApiV1FolderTree: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('/'))),
          depth: Schema.Union([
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
            .pipe(Schema.withDecodingDefault(Effect.succeed(1n))),
          withParents: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderTreeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Convert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fileId: Schema.Union([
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
            .annotate({ description: 'ID of the file to be converted' }),
          targetMimeType: Schema.String.annotate({
            description: 'The MIME type to which you want to convert the file',
          }),
          destination: Schema.NullOr(Schema.String)
            .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
            .annotate({
              description:
                'The target path of the converted file. Written to a temporary file if left empty',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ocs: Schema.Struct({
            meta: OCSMetaSchema,
            data: Schema.Struct({
              path: Schema.String,
              fileId: Schema.Union([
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
                ),
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFilesApiV1Opened: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fileId: Schema.Union([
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
            .annotate({ description: 'ID of the opened file or folder' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
