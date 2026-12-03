import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ActionResponseSchema,
  AssetFileMetadataSchema,
  FileExtractRequestSchema,
  TaskLocatorSchema,
} from '../components'

const t = initTRPC.create()

export const cmsRouter = t.router({
  postCmsSourceCode202609ExtractAsync: t.procedure
    .input(Schema.toStandardSchemaV1(FileExtractRequestSchema))
    .output(Schema.toStandardSchemaV1(TaskLocatorSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsSourceCode202609ExtractAsyncTasksTaskIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          taskId: Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          path: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          path: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetFileMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          path: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetFileMetadataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          path: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsSourceCode202609EnvironmentMetadataPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          path: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          properties: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetFileMetadataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsSourceCode202609EnvironmentValidatePath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environment: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          path: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
