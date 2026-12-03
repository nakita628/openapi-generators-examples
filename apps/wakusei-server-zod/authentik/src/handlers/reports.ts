import { os } from '@orpc/server'
import * as z from 'zod'
import { DataExportSchema, PaginatedDataExportListSchema } from '../components'

export const getReportsExports = os
  .route({ method: 'GET', path: '/reports/exports/', tags: ['reports'] })
  .input(
    z.object({
      ordering: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .output(PaginatedDataExportListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReportsExportsId = os
  .route({ method: 'GET', path: '/reports/exports/{id}/', tags: ['reports'] })
  .input(z.object({ id: z.uuid() }))
  .output(DataExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteReportsExportsId = os
  .route({
    method: 'DELETE',
    path: '/reports/exports/{id}/',
    tags: ['reports'],
    successStatus: 204,
    successDescription: 'No response body',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
