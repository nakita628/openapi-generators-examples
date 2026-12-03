import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      OrganizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the organization that contains the resource for which delegates are listed.',
          ),
        ),
      ]),
      ResourceId: v.intersect([
        WorkMailIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The identifier for the resource whose delegates are listed.'),
        ),
      ]),
    }),
  )
  .output(ListResourceDelegatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
