import { os } from '@orpc/server'
import * as z from 'zod'

export const getInventoriesInfo = os
  .route({
    method: 'GET',
    path: '/inventories/info',
    tags: ['Inventories'],
    summary: 'Get information about inventory processing queue',
    description: 'Provide information about the current state of the inventory processor',
    successDescription: 'Inventories information',
  })
  .output(
    z.object({
      action: z.literal('queueInformation').meta({ description: 'The id of the action' }),
      data: z
        .object({
          queueMaxSize: z.int().meta({ examples: [50] }),
          queueSaturated: z
            .boolean()
            .meta({ description: 'Is the inventory queue full', examples: [false] }),
        })
        .meta({ description: 'Information about the service' }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInventoriesUpload = os
  .route({
    method: 'POST',
    path: '/inventories/upload',
    tags: ['Inventories'],
    summary: 'Upload an inventory for processing',
    description: 'Upload an inventory to the web application',
    successDescription: 'Inventory uploaded',
  })
  .output(
    z.object({
      action: z.literal('uploadInventory').meta({ description: 'The id of the action' }),
      data: z
        .string()
        .meta({
          examples: [
            "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
          ],
        }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInventoriesWatcherRestart = os
  .route({
    method: 'POST',
    path: '/inventories/watcher/restart',
    tags: ['Inventories'],
    summary: 'Restart inventory watcher',
    description: 'Restart the inventory watcher if necessary',
    successDescription: 'Started',
  })
  .output(
    z.object({
      action: z.literal('fileWatcherRestart').meta({ description: 'The id of the action' }),
      data: z.string().meta({ examples: ['Incoming inventory watcher restarted'] }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInventoriesWatcherStart = os
  .route({
    method: 'POST',
    path: '/inventories/watcher/start',
    tags: ['Inventories'],
    summary: 'Start inventory watcher',
    description: 'Start the inventory watcher if necessary',
    successDescription: 'Started',
  })
  .output(
    z.object({
      action: z.literal('fileWatcherStart').meta({ description: 'The id of the action' }),
      data: z.string().meta({ examples: ['Incoming inventory watcher started'] }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInventoriesWatcherStop = os
  .route({
    method: 'POST',
    path: '/inventories/watcher/stop',
    tags: ['Inventories'],
    summary: 'Stop inventory watcher',
    description: 'Stop the inventory watcher if necessary',
    successDescription: 'Stopped',
  })
  .output(
    z.object({
      action: z.literal('fileWatcherStop').meta({ description: 'The id of the action' }),
      data: z.string().meta({ examples: ['Incoming inventory watcher stopped'] }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
