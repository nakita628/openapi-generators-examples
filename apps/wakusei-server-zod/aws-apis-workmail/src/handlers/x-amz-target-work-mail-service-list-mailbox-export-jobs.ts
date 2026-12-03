import { os } from '@orpc/server'
import * as z from 'zod'
import { ListMailboxExportJobsResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListMailboxExportJobs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListMailboxExportJobs',
    description:
      'Lists the mailbox export jobs started for the specified organization within the last seven days.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      OrganizationId: z.intersection(
        OrganizationIdSchema,
        z.any().meta({ description: 'The organization ID.' }),
      ),
    }),
  )
  .output(ListMailboxExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
