import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ taskId: z.int32().meta({ examples: [null] }) }))
    .output(ActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    )
    .output(AssetFileMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    )
    .output(AssetFileMetadataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCmsSourceCode202609EnvironmentContentPath: t.procedure
    .input(
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCmsSourceCode202609EnvironmentMetadataPath: t.procedure
    .input(
      z.object({
        environment: z.string().meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        properties: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(AssetFileMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCmsSourceCode202609EnvironmentValidatePath: t.procedure
    .input(
      z.object({
        environment: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
