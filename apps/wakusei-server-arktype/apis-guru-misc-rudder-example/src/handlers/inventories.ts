import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      action: type("'queueInformation'").describe('The id of the action'),
      data: type({
        queueMaxSize: 'number.integer',
        queueSaturated: type('boolean').describe('Is the inventory queue full'),
      }).describe('Information about the service'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'uploadInventory'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'fileWatcherRestart'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'fileWatcherStart'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'fileWatcherStop'").describe('The id of the action'),
      data: 'string',
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
