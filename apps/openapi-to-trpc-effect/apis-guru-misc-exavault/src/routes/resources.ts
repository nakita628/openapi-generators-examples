import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  EmptyResponseSchema,
  PreviewFileResponseSchema,
  ResourceCollectionResponseSchema,
  ResourceCopyMoveSchema,
  ResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ resource: Schema.String, include: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the folder to create. Required if **path** is not used',
            }),
          ),
          parentResource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Resource identifier where to create a folder. Required if **path** is not used',
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({
              description: "Fully-qualified path to the new folder including folder's name",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resources: Schema.Array(Schema.String).annotate({
            description: 'Resource identifiers of items to delete.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesCompress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the zip archive to create. If left blank, current date will be used.',
            }),
          ),
          parentResource: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Resource identifier of the folder where zip archive should be created.',
            }),
          ),
          resources: Schema.Array(Schema.String).annotate({
            description: 'Resource identifiers for file(s)/folder(s) to include in new zip file',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parentResource: Schema.String.annotate({
            description: 'Resource identifier for folder where items will be copied to.',
          }),
          resources: Schema.Array(Schema.String).annotate({
            description: 'Resource identifier(s) of items to be copied to a new location',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceCopyMoveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'resources[]': Schema.Array(Schema.String),
          downloadArchiveName: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesExtract: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parentResource: Schema.String.annotate({
            description: 'Resource identifier for folder files should be extracted to.',
          }),
          resource: Schema.String.annotate({
            description: 'Resource identifier of zip archive to be extracted.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceCollectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.String,
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['name'] })),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          type: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesListId: t.procedure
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
            ),
          sort: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['name'] })),
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          type: Schema.optionalKey(Schema.String),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceCollectionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesMove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parentResource: Schema.String.annotate({
            description: 'Resource identifier of folder to move files/folders to.',
            jsonSchemaExamples: ['/copyhere'],
          }),
          resources: Schema.Array(Schema.String).annotate({
            description: 'Array containing file/folder paths to move.',
            jsonSchemaExamples: [['/testone.jpg', '/folder']],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceCopyMoveSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.String,
          size: Schema.Literals(['small', 'medium', 'large']),
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          page: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreviewFileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          fileSize: Schema.Number.check(Schema.isInt()),
          resume: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          allowOverwrite: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesId: t.procedure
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
            ),
          include: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcesId: t.procedure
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
            ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcesId: t.procedure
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
            ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new name for the resource (file or folder).',
              jsonSchemaExamples: ['my-renamed-file.txt'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
