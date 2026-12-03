import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeLDAPSSettingsResultSchema,
  DirectoryIdSchema,
  LDAPSTypeSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416DescribeLDAPSSettings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeLDAPSSettings',
    description: 'Describes the status of LDAP security for the specified directory.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      DirectoryId: type(DirectoryIdSchema).and(
        type('unknown').describe('The identifier of the directory.'),
      ),
      'Type?': type(LDAPSTypeSchema).and(
        type('unknown').describe(
          'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
        ),
      ),
    }),
  )
  .output(DescribeLDAPSSettingsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
