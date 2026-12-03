import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      OrganizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(v.any(), v.description('The organization ID.')),
      ]),
    }),
  )
  .output(ListMailboxExportJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
