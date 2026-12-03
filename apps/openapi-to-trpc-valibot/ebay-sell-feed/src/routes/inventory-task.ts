import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateInventoryTaskRequestSchema,
  InventoryTaskCollectionSchema,
  InventoryTaskSchema,
} from '../components'

const t = initTRPC.create()

export const inventoryTaskRouter = t.router({
  getInventoryTask: t.procedure
    .input(
      v.partial(
        v.object({
          feed_type: v.string(),
          schedule_id: v.string(),
          look_back_days: v.string(),
          date_range: v.string(),
          limit: v.string(),
          offset: v.string(),
        }),
      ),
    )
    .output(InventoryTaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoryTask: t.procedure
    .input(
      v.pipe(
        CreateInventoryTaskRequestSchema,
        v.description(
          'The request payload containing the version, feedType, and optional filterCriteria.',
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInventoryTaskTaskId: t.procedure
    .input(v.object({ task_id: v.string() }))
    .output(InventoryTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
