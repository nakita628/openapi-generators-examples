import { os } from '@orpc/server'
import * as z from 'zod'
import { ListImpersonationRolesResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListImpersonationRoles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListImpersonationRoles',
    description: 'Lists all the impersonation roles for the given WorkMail organization.',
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
              'The WorkMail organization to which the listed impersonation roles belong.',
          }),
      ),
    }),
  )
  .output(ListImpersonationRolesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
