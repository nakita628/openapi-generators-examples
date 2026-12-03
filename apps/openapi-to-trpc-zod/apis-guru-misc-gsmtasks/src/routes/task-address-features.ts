import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginatedTaskAddressFeatureListSchema, TaskAddressFeatureSchema } from '../components'

const t = initTRPC.create()

export const taskAddressFeaturesRouter = t.router({
  getTaskAddressFeatures: t.procedure
    .input(
      z.object({
        account: z.string().exactOptional(),
        assignee: z.string().exactOptional(),
        category: z.enum(['assignment', 'pick_up', 'drop_off', 'warehouse']).exactOptional(),
        complete_after__date: z.iso.date().exactOptional(),
        complete_after__date_or_isnull: z.iso.date().exactOptional(),
        complete_after__gt: z.string().exactOptional(),
        complete_after__gt_or_isnull: z.string().exactOptional(),
        complete_after__gte: z.string().exactOptional(),
        complete_after__gte_or_isnull: z.string().exactOptional(),
        complete_after__lt: z.string().exactOptional(),
        complete_after__lt_or_isnull: z.string().exactOptional(),
        complete_after__lte: z.string().exactOptional(),
        complete_after__lte_or_isnull: z.string().exactOptional(),
        complete_before__date: z.iso.date().exactOptional(),
        complete_before__date_or_isnull: z.iso.date().exactOptional(),
        complete_before__gt: z.string().exactOptional(),
        complete_before__gt_or_isnull: z.string().exactOptional(),
        complete_before__gte: z.string().exactOptional(),
        complete_before__gte_or_isnull: z.string().exactOptional(),
        complete_before__lt: z.string().exactOptional(),
        complete_before__lt_or_isnull: z.string().exactOptional(),
        complete_before__lte: z.string().exactOptional(),
        complete_before__lte_or_isnull: z.string().exactOptional(),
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
        format: z.enum(['json', 'xlsx']).exactOptional(),
        owner: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        position__date: z.iso.date().exactOptional(),
        position__date_or_isnull: z.iso.date().exactOptional(),
        position__gt: z.string().exactOptional(),
        position__gt_or_isnull: z.string().exactOptional(),
        position__gte: z.string().exactOptional(),
        position__gte_or_isnull: z.string().exactOptional(),
        position__lt: z.string().exactOptional(),
        position__lt_or_isnull: z.string().exactOptional(),
        position__lte: z.string().exactOptional(),
        position__lte_or_isnull: z.string().exactOptional(),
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
    .output(PaginatedTaskAddressFeatureListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaskAddressFeaturesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(TaskAddressFeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
