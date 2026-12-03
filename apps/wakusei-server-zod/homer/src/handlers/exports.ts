import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ exportId: z.string() }))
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
  .input(z.object({ exportId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
