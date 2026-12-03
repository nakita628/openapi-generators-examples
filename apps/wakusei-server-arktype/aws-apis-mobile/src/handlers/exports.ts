import { os } from '@orpc/server'
import { type } from 'arktype'
import { ExportProjectResultSchema } from '../components'

export const postExportsProjectId = os
  .route({
    method: 'POST',
    path: '/exports/{projectId}',
    description:
      ' Exports project configuration to a snapshot which can be downloaded and shared. Note that mobile app push credentials are encrypted in exported projects, so they can only be shared successfully within the same AWS account. ',
    successDescription: 'Success',
  })
  .input(type({ projectId: type('string').describe(' Unique project identifier. ') }))
  .output(ExportProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
