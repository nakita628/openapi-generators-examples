import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListApprovalRuleTemplatesOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413ListApprovalRuleTemplates = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.ListApprovalRuleTemplates',
    description:
      'Lists all approval rule templates in the specified AWS Region in your AWS account. If an AWS Region is not specified, the AWS Region where you are signed in is used.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListApprovalRuleTemplatesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
