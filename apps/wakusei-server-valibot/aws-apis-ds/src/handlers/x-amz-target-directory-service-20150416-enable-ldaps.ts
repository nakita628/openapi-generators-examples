import { os } from '@orpc/server'
import { EnableLDAPSRequestSchema, EnableLDAPSResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416EnableLDAPS = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.EnableLDAPS',
    description: 'Activates the switch for the specific directory to always use LDAP secure calls.',
    successDescription: 'Success',
  })
  .input(EnableLDAPSRequestSchema)
  .output(EnableLDAPSResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
