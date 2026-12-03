import { os } from '@orpc/server'
import * as z from 'zod'
import { ExportProjectResultSchema } from '../components'

export const postExportsProjectId = os
  .route({
    method: 'POST',
    path: '/exports/{projectId}',
    description:
      ' Exports project configuration to a snapshot which can be downloaded and shared. Note that mobile app push credentials are encrypted in exported projects, so they can only be shared successfully within the same AWS account. ',
    successDescription: 'Success',
  })
  .input(z.object({ projectId: z.string().meta({ description: ' Unique project identifier. ' }) }))
  .output(ExportProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
