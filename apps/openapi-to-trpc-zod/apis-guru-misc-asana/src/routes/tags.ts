import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  TagCompactSchema,
  TagRequestSchema,
  TagResponseSchema,
  TaskCompactSchema,
} from '../components'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TagCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTags: t.procedure
    .input(
      z.object({
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        data: TagRequestSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: TagResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagGid: t.procedure
    .input(
      z.object({
        tag_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: TagResponseSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTagsTagGid: t.procedure
    .input(
      z.object({
        tag_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: TagResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTagsTagGid: t.procedure
    .input(
      z.object({
        tag_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTagsTagGidTasks: t.procedure
    .input(
      z.object({
        tag_gid: z.string(),
        opt_pretty: z.boolean().exactOptional(),
        opt_fields: z.array(z.string()).exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
