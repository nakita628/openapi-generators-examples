import { os } from '@orpc/server'
import { LinkCollectionSchema, LinkSchema, ReportDefinitionSchema } from '../components'

export const getReports = os
  .route({
    method: 'GET',
    path: '/Reports',
    tags: ['Reports'],
    summary: 'Gets all reports',
    description: 'Get links to all saved report definitions under authorised application',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReports = os
  .route({
    method: 'POST',
    path: '/Reports',
    tags: ['Reports'],
    summary: 'Create a new report definition',
    description: 'Creates a new report defintion object',
    successStatus: 201,
    successDescription: 'The link object.',
  })
  .input(ReportDefinitionSchema)
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
