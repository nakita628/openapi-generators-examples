import { os } from '@orpc/server'
import { ListProjectsRequestSchema, ListProjectsResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419ListProjects = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.ListProjects',
    description: 'Lists all projects in AWS CodeStar associated with your AWS account.',
    successDescription: 'Success',
  })
  .input(ListProjectsRequestSchema)
  .output(ListProjectsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
