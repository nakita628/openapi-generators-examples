import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocumentModelGetSchema,
  DocumentModelPaginatedSchema,
  InboxModelGetSchema,
  InboxModelPostSchema,
} from '../components'

const t = initTRPC.create()

export const inboxesRouter = t.router({
  getInboxes: t.procedure.output(z.array(InboxModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postInboxes: t.procedure
    .input(InboxModelPostSchema)
    .output(InboxModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxId: t.procedure
    .input(z.object({ inbox_id: z.string() }))
    .output(InboxModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxId: t.procedure.input(z.object({ inbox_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchInboxesInboxId: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        name: z.string().exactOptional(),
        project: z
          .string()
          .regex(/[A-z0-9]/)
          .length(24)
          .meta({ examples: ['abcdef123456789abcdef123'] })
          .exactOptional(),
      }),
    )
    .output(InboxModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdDocumentVersions: t.procedure
    .input(z.object({ inbox_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdDocuments: t.procedure
    .input(z.object({ inbox_id: z.string() }))
    .output(z.array(DocumentModelGetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInboxesInboxIdDocuments: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        how: z.enum(['FULL', 'SOURCE_FILES']).default('FULL').exactOptional(),
        what: z.enum(['ALL', 'DONE']).default('ALL').exactOptional(),
        start_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_date: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInboxesInboxIdPaginated: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(20).exactOptional(),
        start_receive_date: z.iso.datetime({ offset: true }).exactOptional(),
        end_receive_date: z.iso.datetime({ offset: true }).exactOptional(),
        order_by: z.string().exactOptional(),
      }),
    )
    .output(z.array(DocumentModelPaginatedSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInboxesInboxIdReprocess: t.procedure
    .input(
      z.object({
        inbox_id: z.string(),
        name: z.string().default('predicted').exactOptional(),
        reviewer: z.enum(['Human', 'Machine']).default('Machine').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
