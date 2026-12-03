import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(ExportJobModelSchema).array())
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
  .input(type({ export_id: type('string') }))
  .output(ExportJobModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
