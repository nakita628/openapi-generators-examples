import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptyResponseSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  SectionTaskInsertRequestSchema,
  TaskCompactSchema,
} from '../components'

const t = initTRPC.create()

export const sectionsRouter = t.router({
  getSectionsSectionGid: t.procedure
    .input(
      v.object({
        section_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: SectionResponseSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSectionsSectionGid: t.procedure
    .input(
      v.object({
        section_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(SectionRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: SectionResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSectionsSectionGid: t.procedure
    .input(
      v.object({
        section_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSectionsSectionGidAddTask: t.procedure
    .input(
      v.object({
        section_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        data: v.optional(SectionTaskInsertRequestSchema),
      }),
    )
    .output(v.partial(v.object({ data: EmptyResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSectionsSectionGidTasks: t.procedure
    .input(
      v.object({
        section_gid: v.string(),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(TaskCompactSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
