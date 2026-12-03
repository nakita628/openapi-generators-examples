import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: z.string(), includeVersions: z.boolean().default(true).exactOptional() }))
    .output(ToolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersions: t.procedure
    .input(
      z.object({
        id: z.string(),
        offset: z.string().exactOptional(),
        limit: z.int32().default(1000).exactOptional(),
      }),
    )
    .output(z.array(ToolVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionId: t.procedure
    .input(z.object({ id: z.string(), version_id: z.string() }))
    .output(ToolVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTools: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        alias: z.string().exactOptional(),
        toolClass: z.string().exactOptional(),
        descriptorType: DescriptorTypeSchema.exactOptional(),
        tags: z.array(z.string()).min(1).exactOptional(),
        registry: z.string().exactOptional(),
        organization: z.string().exactOptional(),
        name: z.string().exactOptional(),
        toolname: z.string().exactOptional(),
        description: z.string().exactOptional(),
        author: z.string().exactOptional(),
        checker: z.boolean().exactOptional(),
        includeVersions: z.boolean().default(true).exactOptional(),
        offset: z.string().exactOptional(),
        limit: z.int32().default(1000).exactOptional(),
      }),
    )
    .output(z.array(ToolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeDescriptor: t.procedure
    .input(
      z.object({ id: z.string(), type: DescriptorTypeWithPlainSchema, version_id: z.string() }),
    )
    .output(FileWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeDescriptorRelativePath: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: DescriptorTypeWithPlainSchema,
        version_id: z.string(),
        relative_path: z.string().regex(/.+/),
      }),
    )
    .output(FileWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeTests: t.procedure
    .input(
      z.object({ id: z.string(), type: DescriptorTypeWithPlainSchema, version_id: z.string() }),
    )
    .output(z.array(FileWrapperSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeFiles: t.procedure
    .input(
      z.object({
        id: z.string(),
        type: DescriptorTypeSchema,
        version_id: z.string(),
        format: z.literal('zip').exactOptional(),
      }),
    )
    .output(z.array(ToolFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdContainerfile: t.procedure
    .input(z.object({ id: z.string(), version_id: z.string() }))
    .output(z.array(FileWrapperSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
