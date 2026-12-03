import { os } from '@orpc/server'
import { CreateComputerRequestSchema, CreateComputerResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416CreateComputer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.CreateComputer',
    description: 'Creates an Active Directory computer object in the specified directory.',
    successDescription: 'Success',
  })
  .input(CreateComputerRequestSchema)
  .output(CreateComputerResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
