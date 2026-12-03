import { os } from '@orpc/server'
import { CreateProjectRequestSchema, CreateProjectResultSchema } from '../components'

export const postXAmzTargetCodeStar20170419CreateProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeStar_20170419.CreateProject',
    description:
      'Creates a project, including project resources. This action creates a project based on a submitted project request. A set of source code files and a toolchain template file can be included with the project request. If these are not provided, an empty project is created.',
    successDescription: 'Success',
  })
  .input(CreateProjectRequestSchema)
  .output(CreateProjectResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
