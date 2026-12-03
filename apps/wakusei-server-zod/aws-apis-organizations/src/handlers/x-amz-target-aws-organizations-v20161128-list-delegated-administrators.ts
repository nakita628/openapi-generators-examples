import { os } from '@orpc/server'
import * as z from 'zod'
import { ListDelegatedAdministratorsResponseSchema, ServicePrincipalSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128ListDelegatedAdministrators = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators',
    description:
      "<p>Lists the Amazon Web Services accounts that are designated as delegated administrators in this organization.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      ServicePrincipal: z
        .intersection(
          ServicePrincipalSchema,
          z
            .any()
            .meta({
              description:
                "<p>Specifies a service principal name. If specified, then the operation lists the delegated administrators only for the specified service.</p> <p>If you don't specify a service principal, the operation lists all delegated administrators for all services in your organization.</p>",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListDelegatedAdministratorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
