import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListMailDomainsResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListMailDomains = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListMailDomains',
    description: 'Lists the mail domains in a given WorkMail organization.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      OrganizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(v.any(), v.description('The WorkMail organization for which to list domains.')),
      ]),
    }),
  )
  .output(ListMailDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
