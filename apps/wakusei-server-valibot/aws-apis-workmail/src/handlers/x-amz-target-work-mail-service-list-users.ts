import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListUsersResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListUsers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListUsers',
    description: "Returns summaries of the organization's users.",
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
          v.description('The identifier for the organization under which the users exist.'),
        ),
      ]),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
