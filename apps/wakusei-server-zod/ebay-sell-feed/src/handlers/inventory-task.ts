import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateInventoryTaskRequestSchema,
  InventoryTaskCollectionSchema,
  InventoryTaskSchema,
} from '../components'

export const getInventoryTask = os
  .route({
    method: 'GET',
    path: '/inventory_task',
    tags: ['inventory_task'],
    description:
      'This method searches for multiple tasks of a specific feed type, and includes date filters and pagination.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInventoryTask = os
  .route({
    method: 'POST',
    path: '/inventory_task',
    tags: ['inventory_task'],
    description:
      'This method creates an inventory-related download task for a specified feed type with optional filter criteria. When using this method, specify the <strong>feedType</strong>. <br/><br/>This method returns the location response header containing the <strong>getInventoryTask</strong> call URI to retrieve the inventory task you just created. The URL includes the eBay-assigned task ID, which you can use to reference the inventory task.<br/><br/>To retrieve the status of the task, use the <strong>getInventoryTask</strong> method to retrieve a single task ID or the <strong>getInventoryTasks</strong> method to retrieve multiple task IDs.<p> <span class="tablenote"><strong>Note:</strong> The scope depends on the feed type. An error message results when an unsupported scope or feed type is specified.</span></p>Presently, this method supports Active Inventory Report. The <strong>ActiveInventoryReport</strong> returns a report that contains price and quantity information for all of the active listings for a specific seller. A seller can use this information to maintain their inventory on eBay.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(CreateInventoryTaskRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInventoryTaskTaskId = os
  .route({
    method: 'GET',
    path: '/inventory_task/{task_id}',
    tags: ['inventory_task'],
    description:
      'This method retrieves the task details and status of the specified inventory-related task. The input is <strong>task_id</strong>.',
    successDescription: 'Success',
  })
  .input(z.object({ task_id: z.string() }))
  .output(InventoryTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
