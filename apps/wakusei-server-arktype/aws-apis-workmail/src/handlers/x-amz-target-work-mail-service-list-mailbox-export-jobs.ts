import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      OrganizationId: type(OrganizationIdSchema).and(
        type('unknown').describe('The organization ID.'),
      ),
    }),
  )
  .output(ListMailboxExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
