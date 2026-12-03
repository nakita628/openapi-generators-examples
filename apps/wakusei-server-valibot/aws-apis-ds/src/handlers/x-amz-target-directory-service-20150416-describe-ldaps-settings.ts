import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description('The identifier of the directory.')),
      ]),
      Type: v.optional(
        v.intersect([
          LDAPSTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeLDAPSSettingsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
