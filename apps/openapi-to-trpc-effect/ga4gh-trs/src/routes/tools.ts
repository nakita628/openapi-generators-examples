import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DescriptorTypeSchema,
  DescriptorTypeWithPlainSchema,
  FileWrapperSchema,
  ToolFileSchema,
  ToolSchema,
  ToolVersionSchema,
} from '../components'

const t = initTRPC.create()

export const toolsRouter = t.router({
  getToolsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          includeVersions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ToolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          offset: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ToolVersionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, version_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ToolVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTools: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          alias: Schema.optionalKey(Schema.String),
          toolClass: Schema.optionalKey(Schema.String),
          descriptorType: Schema.optionalKey(DescriptorTypeSchema),
          tags: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
          registry: Schema.optionalKey(Schema.String),
          organization: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          toolname: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          author: Schema.optionalKey(Schema.String),
          checker: Schema.optionalKey(Schema.Boolean),
          includeVersions: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          offset: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ToolSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeDescriptor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: DescriptorTypeWithPlainSchema,
          version_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileWrapperSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeDescriptorRelativePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: DescriptorTypeWithPlainSchema,
          version_id: Schema.String,
          relative_path: Schema.String.check(Schema.isPattern(/.+/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FileWrapperSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeTests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: DescriptorTypeWithPlainSchema,
          version_id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FileWrapperSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          type: DescriptorTypeSchema,
          version_id: Schema.String,
          format: Schema.optionalKey(Schema.Literal('zip')),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ToolFileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdContainerfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, version_id: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(FileWrapperSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
