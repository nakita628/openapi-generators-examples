import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ExportRequestSchema,
  ExportResponseSchema,
  ExportStatusResponseSchema,
} from '../components'

export const postExports = os
  .route({
    method: 'POST',
    path: '/exports',
    tags: ['Exports'],
    summary: 'Create export (PCAP/TEXT)',
    successStatus: 201,
    successDescription: 'Export created',
  })
  .input(ExportRequestSchema)
  .output(ExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportsExportId = os
  .route({
    method: 'GET',
    path: '/exports/{exportId}',
    tags: ['Exports'],
    summary: 'Export status',
    successDescription: 'Status',
  })
  .input(type({ exportId: type('string') }))
  .output(ExportStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportsExportIdDownload = os
  .route({
    method: 'GET',
    path: '/exports/{exportId}/download',
    tags: ['Exports'],
    summary: 'Download export file',
    successDescription: 'Export file (binary)',
  })
  .input(type({ exportId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
