import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      action: v.pipe(v.literal('queueInformation'), v.description('The id of the action')),
      data: v.pipe(
        v.object({
          queueMaxSize: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [50] })),
          queueSaturated: v.pipe(
            v.boolean(),
            v.description('Is the inventory queue full'),
            v.metadata({ examples: [false] }),
          ),
        }),
        v.description('Information about the service'),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('uploadInventory'), v.description('The id of the action')),
      data: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            "Inventory 'file.xml' for Node 'c1bab9fc-bcf6-4d59-a397-84c8e2fc06c0' added to processing queue.",
          ],
        }),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('fileWatcherRestart'), v.description('The id of the action')),
      data: v.pipe(v.string(), v.metadata({ examples: ['Incoming inventory watcher restarted'] })),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('fileWatcherStart'), v.description('The id of the action')),
      data: v.pipe(v.string(), v.metadata({ examples: ['Incoming inventory watcher started'] })),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('fileWatcherStop'), v.description('The id of the action')),
      data: v.pipe(v.string(), v.metadata({ examples: ['Incoming inventory watcher stopped'] })),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
