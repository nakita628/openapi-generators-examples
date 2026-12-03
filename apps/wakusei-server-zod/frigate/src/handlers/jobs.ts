import { os } from '@orpc/server'
import * as z from 'zod'
import { ExportJobModelSchema } from '../components'

export const getJobsExport = os
  .route({
    method: 'GET',
    path: '/jobs/export',
    tags: ['Export'],
    summary: 'Get active export jobs',
    description: '**Access:** Any authenticated user.\n\nGets queued and running export jobs.',
    successDescription: 'Successful Response',
  })
  .output(z.array(ExportJobModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getJobsExportExportId = os
  .route({
    method: 'GET',
    path: '/jobs/export/{export_id}',
    tags: ['Export'],
    summary: 'Get export job status',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nGets queued, running, or completed status for a specific export job.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ export_id: z.string() }))
  .output(ExportJobModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
