import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommandFilterListSchema,
  CommandIdSchema,
  InstanceIdSchema,
  ListCommandsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListCommandsRouter = t.router({
  postXAmzTargetAmazonSSMListCommands: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CommandId: v.intersect([
            CommandIdSchema,
            v.pipe(
              v.any(),
              v.description('(Optional) If provided, lists only the specified command.'),
            ),
          ]),
          InstanceId: v.intersect([
            InstanceIdSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>(Optional) Lists commands issued against this managed node ID.</p> <note> <p>You can't specify a managed node ID in the same command that you specify <code>Status</code> = <code>Pending</code>. This is because the command hasn't reached the managed node yet.</p> </note>",
              ),
            ),
          ]),
          Filters: v.intersect([
            CommandFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                '(Optional) One or more filters. Use a filter to return a more specific list of results. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListCommandsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
