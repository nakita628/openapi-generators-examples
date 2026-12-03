import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CommandId: z
        .intersection(
          CommandIdSchema,
          z
            .any()
            .meta({ description: '(Optional) If provided, lists only the specified command.' }),
        )
        .exactOptional(),
      InstanceId: z
        .intersection(
          InstanceIdSchema,
          z
            .any()
            .meta({
              description:
                "<p>(Optional) Lists commands issued against this managed node ID.</p> <note> <p>You can't specify a managed node ID in the same command that you specify <code>Status</code> = <code>Pending</code>. This is because the command hasn't reached the managed node yet.</p> </note>",
            }),
        )
        .exactOptional(),
      Filters: z
        .intersection(
          CommandFilterListSchema,
          z
            .any()
            .meta({
              description:
                '(Optional) One or more filters. Use a filter to return a more specific list of results. ',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListCommandsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
