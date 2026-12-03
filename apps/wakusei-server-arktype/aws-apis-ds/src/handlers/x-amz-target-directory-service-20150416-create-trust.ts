import { os } from '@orpc/server'
import { CreateTrustRequestSchema, CreateTrustResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416CreateTrust = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.CreateTrust',
    description:
      '<p>Directory Service for Microsoft Active Directory allows you to configure trust relationships. For example, you can establish a trust between your Managed Microsoft AD directory, and your existing self-managed Microsoft Active Directory. This would allow you to provide users and groups access to resources in either domain, with a single set of credentials.</p> <p>This action initiates the creation of the Amazon Web Services side of a trust relationship between an Managed Microsoft AD directory and an external domain. You can create either a forest trust or an external trust.</p>',
    successDescription: 'Success',
  })
  .input(CreateTrustRequestSchema)
  .output(CreateTrustResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
