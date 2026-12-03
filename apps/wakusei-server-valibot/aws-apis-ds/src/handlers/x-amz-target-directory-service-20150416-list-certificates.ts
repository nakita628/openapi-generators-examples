import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(v.any(), v.description('The identifier of the directory.')),
      ]),
    }),
  )
  .output(ListCertificatesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
