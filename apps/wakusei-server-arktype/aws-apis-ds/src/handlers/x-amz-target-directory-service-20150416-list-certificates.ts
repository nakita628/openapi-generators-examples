import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      DirectoryId: type(DirectoryIdSchema).and(
        type('unknown').describe('The identifier of the directory.'),
      ),
    }),
  )
  .output(ListCertificatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
