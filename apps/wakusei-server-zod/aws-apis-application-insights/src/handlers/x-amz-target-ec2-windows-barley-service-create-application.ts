import { os } from '@orpc/server'
import { CreateApplicationRequestSchema, CreateApplicationResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceCreateApplication = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.CreateApplication',
    description: 'Adds an application that is created from a resource group.',
    successDescription: 'Success',
  })
  .input(CreateApplicationRequestSchema)
  .output(CreateApplicationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
