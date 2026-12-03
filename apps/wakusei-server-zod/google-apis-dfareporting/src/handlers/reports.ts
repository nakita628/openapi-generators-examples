import { os } from '@orpc/server'
import * as z from 'zod'
import { FileSchema } from '../components'

export const getReportsReportIdFilesFileId = os
  .route({
    method: 'GET',
    path: '/reports/{reportId}/files/{fileId}',
    tags: ['files'],
    description:
      'Retrieves a report file by its report ID and file ID. This method supports media download.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      reportId: z.string(),
      fileId: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
