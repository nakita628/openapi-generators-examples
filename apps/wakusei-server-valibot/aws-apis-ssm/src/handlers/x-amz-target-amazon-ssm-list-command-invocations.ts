import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  CommandFilterListSchema,
  CommandIdSchema,
  InstanceIdSchema,
  ListCommandInvocationsResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMListCommandInvocations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListCommandInvocations',
    description:
      'An invocation is copy of a command sent to a specific managed node. A command can apply to one or more managed nodes. A command invocation applies to one managed node. For example, if a user runs <code>SendCommand</code> against three managed nodes, then a command invocation is created for each requested managed node ID. <code>ListCommandInvocations</code> provide status about command execution.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CommandId: v.optional(
        v.intersect([
          CommandIdSchema,
          v.pipe(v.any(), v.description('(Optional) The invocations for a specific command ID.')),
        ]),
      ),
      InstanceId: v.optional(
        v.intersect([
          InstanceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) The command execution details for a specific managed node ID.',
            ),
          ),
        ]),
      ),
      Filters: v.optional(
        v.intersect([
          CommandFilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) One or more filters. Use a filter to return a more specific list of results.',
            ),
          ),
        ]),
      ),
      Details: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '(Optional) If set this returns the response of the command executions and any command output. The default value is <code>false</code>. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListCommandInvocationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
