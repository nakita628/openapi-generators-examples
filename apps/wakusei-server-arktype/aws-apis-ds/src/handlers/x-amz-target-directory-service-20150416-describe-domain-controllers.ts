import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeDomainControllersResultSchema,
  DirectoryIdSchema,
  DomainControllerIdsSchema,
} from '../components'

export const postXAmzTargetDirectoryService20150416DescribeDomainControllers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DescribeDomainControllers',
    description: 'Provides information about any domain controllers in your directory.',
    successDescription: 'Success',
  })
  .input(
    type({
      'Limit?': type('string'),
      'NextToken?': type('string'),
      DirectoryId: type(DirectoryIdSchema).and(
        type('unknown').describe(
          'Identifier of the directory for which to retrieve the domain controller information.',
        ),
      ),
      'DomainControllerIds?': type(DomainControllerIdsSchema).and(
        type('unknown').describe(
          'A list of identifiers for the domain controllers whose information will be provided.',
        ),
      ),
    }),
  )
  .output(DescribeDomainControllersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
