import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateInventoryTaskRequestSchema,
  InventoryTaskCollectionSchema,
  InventoryTaskSchema,
} from '../components'

const t = initTRPC.create()

export const inventoryTaskRouter = t.router({
  getInventoryTask: t.procedure
    .input(
      z.object({
        feed_type: z.string().exactOptional(),
        schedule_id: z.string().exactOptional(),
        look_back_days: z.string().exactOptional(),
        date_range: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(InventoryTaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoryTask: t.procedure
    .input(
      CreateInventoryTaskRequestSchema.meta({
        description:
          'The request payload containing the version, feedType, and optional filterCriteria.',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInventoryTaskTaskId: t.procedure
    .input(z.object({ task_id: z.string() }))
    .output(InventoryTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
