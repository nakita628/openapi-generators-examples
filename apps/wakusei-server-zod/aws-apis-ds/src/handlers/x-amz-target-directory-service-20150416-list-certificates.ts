import { os } from '@orpc/server'
import * as z from 'zod'
import { DirectoryIdSchema, ListCertificatesResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416ListCertificates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.ListCertificates',
    description:
      'For the specified directory, lists all the certificates registered for a secure LDAP or client certificate authentication.',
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
    }),
  )
  .output(ListCertificatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
