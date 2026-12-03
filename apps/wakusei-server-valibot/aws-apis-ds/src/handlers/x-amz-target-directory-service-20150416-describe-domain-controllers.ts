import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      Limit: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      DirectoryId: v.intersect([
        DirectoryIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier of the directory for which to retrieve the domain controller information.',
          ),
        ),
      ]),
      DomainControllerIds: v.optional(
        v.intersect([
          DomainControllerIdsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of identifiers for the domain controllers whose information will be provided.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(DescribeDomainControllersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
