import { os } from '@orpc/server'
import { DataReportContentSchema } from '../components'

export const postSafetyReport = os
  .route({
    method: 'POST',
    path: '/safety/report',
    tags: ['User Safety'],
    summary: 'Report Content',
    description: 'Report a piece of content to the moderation team.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(DataReportContentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
