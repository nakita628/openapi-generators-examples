import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      Limit: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      DirectoryId: z.intersection(
        DirectoryIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier of the directory for which to retrieve the domain controller information.',
          }),
      ),
      DomainControllerIds: z
        .intersection(
          DomainControllerIdsSchema,
          z
            .any()
            .meta({
              description:
                'A list of identifiers for the domain controllers whose information will be provided.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeDomainControllersResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
