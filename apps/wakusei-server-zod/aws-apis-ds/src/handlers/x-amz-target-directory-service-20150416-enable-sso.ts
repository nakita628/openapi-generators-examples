import { os } from '@orpc/server'
import { EnableSsoRequestSchema, EnableSsoResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416EnableSso = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.EnableSso',
    description:
      'Enables single sign-on for a directory. Single sign-on allows users in your directory to access certain Amazon Web Services services from a computer joined to the directory without having to enter their credentials separately.',
    successDescription: 'Success',
  })
  .input(EnableSsoRequestSchema)
  .output(EnableSsoResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
