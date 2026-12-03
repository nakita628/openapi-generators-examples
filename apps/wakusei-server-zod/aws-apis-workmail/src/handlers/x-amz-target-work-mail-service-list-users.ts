import { os } from '@orpc/server'
import * as z from 'zod'
import { ListUsersResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListUsers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListUsers',
    description: "Returns summaries of the organization's users.",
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
            description: 'The identifier for the organization under which the users exist.',
          }),
      ),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
