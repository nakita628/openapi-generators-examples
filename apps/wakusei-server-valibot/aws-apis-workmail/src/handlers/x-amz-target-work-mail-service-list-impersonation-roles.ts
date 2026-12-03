import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListImpersonationRolesResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListImpersonationRoles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListImpersonationRoles',
    description: 'Lists all the impersonation roles for the given WorkMail organization.',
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
            'The WorkMail organization to which the listed impersonation roles belong.',
          ),
        ),
      ]),
    }),
  )
  .output(ListImpersonationRolesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
