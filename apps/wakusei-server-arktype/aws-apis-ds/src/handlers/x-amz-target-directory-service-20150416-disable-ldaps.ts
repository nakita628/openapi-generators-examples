import { os } from '@orpc/server'
import { DisableLDAPSRequestSchema, DisableLDAPSResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DisableLDAPS = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DisableLDAPS',
    description: 'Deactivates LDAP secure calls for the specified directory.',
    successDescription: 'Success',
  })
  .input(DisableLDAPSRequestSchema)
  .output(DisableLDAPSResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
