import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountIdsSchema,
  DescribeLogGroupsResponseSchema,
  IncludeLinkedAccountsSchema,
  LogGroupNamePatternSchema,
  LogGroupNameSchema,
} from '../components'

export const postXAmzTargetLogs20140328DescribeLogGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Logs_20140328.DescribeLogGroups',
    description:
      '<p>Lists the specified log groups. You can list all your log groups or filter the results by prefix. The results are ASCII-sorted by log group name.</p> <p>CloudWatch Logs doesn’t support IAM policies that control access to the <code>DescribeLogGroups</code> action by using the <code>aws:ResourceTag/<i>key-name</i> </code> condition key. Other CloudWatch Logs actions do support the use of the <code>aws:ResourceTag/<i>key-name</i> </code> condition key to control access. For more information about using tags to control access, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_tags.html">Controlling access to Amazon Web Services resources using tags</a>.</p> <p>If you are using CloudWatch cross-account observability, you can use this operation in a monitoring account and view data from the linked source accounts. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Unified-Cross-Account.html">CloudWatch cross-account observability</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      limit: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      accountIdentifiers: z
        .intersection(
          AccountIdsSchema,
          z
            .any()
            .meta({
              description:
                'When <code>includeLinkedAccounts</code> is set to <code>True</code>, use this parameter to specify the list of accounts to search. You can specify as many as 20 account IDs in the array. ',
            }),
        )
        .exactOptional(),
      logGroupNamePrefix: z
        .intersection(
          LogGroupNameSchema,
          z
            .any()
            .meta({
              description:
                '<p>The prefix to match.</p> <note> <p> <code>logGroupNamePrefix</code> and <code>logGroupNamePattern</code> are mutually exclusive. Only one of these parameters can be passed. </p> </note>',
            }),
        )
        .exactOptional(),
      logGroupNamePattern: z
        .intersection(
          LogGroupNamePatternSchema,
          z
            .any()
            .meta({
              description:
                '<p>If you specify a string for this parameter, the operation returns only log groups that have names that match the string based on a case-sensitive substring search. For example, if you specify <code>Foo</code>, log groups named <code>FooBar</code>, <code>aws/Foo</code>, and <code>GroupFoo</code> would match, but <code>foo</code>, <code>F/o/o</code> and <code>Froo</code> would not match.</p> <p>If you specify <code>logGroupNamePattern</code> in your request, then only <code>arn</code>, <code>creationTime</code>, and <code>logGroupName</code> are included in the response. </p> <note> <p> <code>logGroupNamePattern</code> and <code>logGroupNamePrefix</code> are mutually exclusive. Only one of these parameters can be passed. </p> </note>',
            }),
        )
        .exactOptional(),
      includeLinkedAccounts: z
        .intersection(
          IncludeLinkedAccountsSchema,
          z
            .any()
            .meta({
              description:
                '<p>If you are using a monitoring account, set this to <code>True</code> to have the operation return log groups in the accounts listed in <code>accountIdentifiers</code>.</p> <p>If this parameter is set to <code>true</code> and <code>accountIdentifiers</code> contains a null value, the operation returns all log groups in the monitoring account and all log groups in all source accounts that are linked to the monitoring account. </p>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(DescribeLogGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
