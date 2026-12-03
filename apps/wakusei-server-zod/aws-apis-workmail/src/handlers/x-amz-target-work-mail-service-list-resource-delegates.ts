import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ListResourceDelegatesResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceListResourceDelegates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListResourceDelegates',
    description:
      'Lists the delegates associated with a resource. Users and groups can be resource delegates and answer requests on behalf of the resource.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      OrganizationId: z.intersection(
        OrganizationIdSchema,
        z
          .any()
          .meta({
            description:
              'The identifier for the organization that contains the resource for which delegates are listed.',
          }),
      ),
      ResourceId: z.intersection(
        WorkMailIdentifierSchema,
        z
          .any()
          .meta({ description: 'The identifier for the resource whose delegates are listed.' }),
      ),
    }),
  )
  .output(ListResourceDelegatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
