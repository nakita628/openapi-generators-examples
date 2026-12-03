import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ActionResponseSchema,
  AssetFileMetadataSchema,
  FileExtractRequestSchema,
  TaskLocatorSchema,
} from '../components'

const t = initTRPC.create()

export const cmsRouter = t.router({
  postCmsSourceCode202609ExtractAsync: t.procedure
    .input(FileExtractRequestSchema)
    .output(TaskLocatorSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsSourceCode202609ExtractAsyncTasksTaskIdStatus: t.procedure
    .input(
      v.object({
        taskId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(ActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    )
    .output(AssetFileMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    )
    .output(AssetFileMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsSourceCode202609EnvironmentMetadataPath: t.procedure
    .input(
      v.object({
        environment: v.pipe(v.string(), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
        properties: v.optional(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      }),
    )
    .output(AssetFileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsSourceCode202609EnvironmentValidatePath: t.procedure
    .input(
      v.object({
        environment: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
        path: v.pipe(v.pipe(v.string(), v.regex(/.+/)), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
