import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CommandFilterListSchema,
  CommandIdSchema,
  InstanceIdSchema,
  ListCommandsResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMListCommands = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListCommands',
    description: 'Lists the commands requested by users of the Amazon Web Services account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CommandId: v.optional(
        v.intersect([
          CommandIdSchema,
          v.pipe(
            v.any(),
            v.description('(Optional) If provided, lists only the specified command.'),
          ),
        ]),
      ),
      InstanceId: v.optional(
        v.intersect([
          InstanceIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>(Optional) Lists commands issued against this managed node ID.</p> <note> <p>You can't specify a managed node ID in the same command that you specify <code>Status</code> = <code>Pending</code>. This is because the command hasn't reached the managed node yet.</p> </note>",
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
              '(Optional) One or more filters. Use a filter to return a more specific list of results. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListCommandsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
