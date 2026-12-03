import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DirectoryId: z.intersection(
        DirectoryIdSchema,
        z.any().meta({ description: 'The identifier of the directory.' }),
      ),
      Type: z
        .intersection(
          LDAPSTypeSchema,
          z
            .any()
            .meta({
              description:
                'The type of LDAP security to enable. Currently only the value <code>Client</code> is supported.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeLDAPSSettingsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
