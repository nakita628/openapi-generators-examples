import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'CommandId?': type(CommandIdSchema).and(
        type('unknown').describe('(Optional) If provided, lists only the specified command.'),
      ),
      'InstanceId?': type(InstanceIdSchema).and(
        type('unknown').describe(
          "<p>(Optional) Lists commands issued against this managed node ID.</p> <note> <p>You can't specify a managed node ID in the same command that you specify <code>Status</code> = <code>Pending</code>. This is because the command hasn't reached the managed node yet.</p> </note>",
        ),
      ),
      'Filters?': type(CommandFilterListSchema).and(
        type('unknown').describe(
          '(Optional) One or more filters. Use a filter to return a more specific list of results. ',
        ),
      ),
    }),
  )
  .output(ListCommandsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
