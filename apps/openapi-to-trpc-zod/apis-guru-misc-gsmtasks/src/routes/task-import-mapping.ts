import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ImportMappingLineSchema,
  ImportMappingSchema,
  PaginatedImportMappingListSchema,
} from '../components'

const t = initTRPC.create()

export const taskImportMappingRouter = t.router({
  getTaskImportMapping: t.procedure
    .input(
      z.object({
        account: z.string().exactOptional(),
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        field_names__contained_by: z.string().exactOptional(),
        field_names__contains: z.string().exactOptional(),
        field_names__isnull: z.boolean().exactOptional(),
        field_names__overlap: z.string().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
      }),
    )
    .output(PaginatedImportMappingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaskImportMapping: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xlsx']).exactOptional(),
        account: z.url(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        field_names: z.array(z.string()).meta({ writeOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        lines: z.array(ImportMappingLineSchema),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(ImportMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskImportMappingId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(ImportMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
