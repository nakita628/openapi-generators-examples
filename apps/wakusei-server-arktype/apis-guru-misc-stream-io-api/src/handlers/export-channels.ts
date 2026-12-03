import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ExportChannelsRequestSchema,
  ExportChannelsResponseSchema,
  GetExportChannelsStatusResponseSchema,
} from '../components'

export const postExportChannels = os
  .route({
    method: 'POST',
    path: '/export_channels',
    tags: ['Channels'],
    summary: 'Export channels',
    description: 'Exports channel data to JSON file',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(ExportChannelsRequestSchema)
  .output(ExportChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportChannelsId = os
  .route({
    method: 'GET',
    path: '/export_channels/{id}',
    tags: ['Channels'],
    summary: 'Export channels status',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string').describe('Task ID') }))
  .output(GetExportChannelsStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
