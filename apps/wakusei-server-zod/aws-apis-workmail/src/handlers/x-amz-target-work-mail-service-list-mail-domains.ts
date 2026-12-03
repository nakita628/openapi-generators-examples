import { os } from '@orpc/server'
import * as z from 'zod'
import { ListMailDomainsResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListMailDomains = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListMailDomains',
    description: 'Lists the mail domains in a given WorkMail organization.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      OrganizationId: z.intersection(
        OrganizationIdSchema,
        z.any().meta({ description: 'The WorkMail organization for which to list domains.' }),
      ),
    }),
  )
  .output(ListMailDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
