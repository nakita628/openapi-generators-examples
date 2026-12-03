import { os } from '@orpc/server'
import * as z from 'zod'
import { ListApprovalRuleTemplatesOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413ListApprovalRuleTemplates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates',
    description:
      'Lists all approval rule templates in the specified AWS Region in your AWS account. If an AWS Region is not specified, the AWS Region where you are signed in is used.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListApprovalRuleTemplatesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
