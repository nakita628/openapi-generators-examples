import { os } from '@orpc/server'
import * as z from 'zod'
import { ColumnsSchema } from '../components'

export const getMetadataReportTypeColumns = os
  .route({
    method: 'GET',
    path: '/metadata/{reportType}/columns',
    tags: ['metadata'],
    description: 'Lists all columns for a report type',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      reportType: z.string(),
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(ColumnsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
