import { os } from '@orpc/server'
import * as z from 'zod'
import { ImportStatusSchema } from '../components'

export const getImportSubscribers = os
  .route({
    method: 'GET',
    path: '/import/subscribers',
    tags: ['Import'],
    description: 'returns import status.',
    successDescription: 'import status',
  })
  .output(z.object({ data: ImportStatusSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImportSubscribers = os
  .route({
    method: 'POST',
    path: '/import/subscribers',
    tags: ['Import'],
    description: 'handles the uploading and bulk importing of a ZIP file of one or more CSV files.',
    successDescription: 'updated import status',
  })
  .output(z.object({ data: ImportStatusSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteImportSubscribers = os
  .route({
    method: 'DELETE',
    path: '/import/subscribers',
    tags: ['Import'],
    description: 'sends a stop signal to the importer.',
    successDescription: 'response',
  })
  .output(z.object({ data: ImportStatusSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getImportSubscribersLogs = os
  .route({
    method: 'GET',
    path: '/import/subscribers/logs',
    tags: ['Import'],
    description: 'returns import logs from an ongoing import',
    successDescription: 'import statistics',
  })
  .output(z.object({ data: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
