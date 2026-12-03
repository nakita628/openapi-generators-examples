import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.string(), includeVersions: v.optional(v.boolean(), true) }))
    .output(ToolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersions: t.procedure
    .input(
      v.object({
        id: v.string(),
        offset: v.optional(v.string()),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1000,
        ),
      }),
    )
    .output(v.array(ToolVersionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionId: t.procedure
    .input(v.object({ id: v.string(), version_id: v.string() }))
    .output(ToolVersionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTools: t.procedure
    .input(
      v.object({
        id: v.optional(v.string()),
        alias: v.optional(v.string()),
        toolClass: v.optional(v.string()),
        descriptorType: v.optional(DescriptorTypeSchema),
        tags: v.optional(v.pipe(v.array(v.string()), v.minLength(1))),
        registry: v.optional(v.string()),
        organization: v.optional(v.string()),
        name: v.optional(v.string()),
        toolname: v.optional(v.string()),
        description: v.optional(v.string()),
        author: v.optional(v.string()),
        checker: v.optional(v.boolean()),
        includeVersions: v.optional(v.boolean(), true),
        offset: v.optional(v.string()),
        limit: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1000,
        ),
      }),
    )
    .output(v.array(ToolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeDescriptor: t.procedure
    .input(
      v.object({ id: v.string(), type: DescriptorTypeWithPlainSchema, version_id: v.string() }),
    )
    .output(FileWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeDescriptorRelativePath: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: DescriptorTypeWithPlainSchema,
        version_id: v.string(),
        relative_path: v.pipe(v.string(), v.regex(/.+/)),
      }),
    )
    .output(FileWrapperSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeTests: t.procedure
    .input(
      v.object({ id: v.string(), type: DescriptorTypeWithPlainSchema, version_id: v.string() }),
    )
    .output(v.array(FileWrapperSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdTypeFiles: t.procedure
    .input(
      v.object({
        id: v.string(),
        type: DescriptorTypeSchema,
        version_id: v.string(),
        format: v.optional(v.literal('zip')),
      }),
    )
    .output(v.array(ToolFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getToolsIdVersionsVersionIdContainerfile: t.procedure
    .input(v.object({ id: v.string(), version_id: v.string() }))
    .output(v.array(FileWrapperSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
