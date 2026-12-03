import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  CommandFilterListSchema,
  CommandIdSchema,
  InstanceIdSchema,
  ListCommandInvocationsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListCommandInvocationsRouter = t.router({
  postXAmzTargetAmazonSSMListCommandInvocations: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CommandId: v.intersect([
            CommandIdSchema,
            v.pipe(v.any(), v.description('(Optional) The invocations for a specific command ID.')),
          ]),
          InstanceId: v.intersect([
            InstanceIdSchema,
            v.pipe(
              v.any(),
              v.description(
                '(Optional) The command execution details for a specific managed node ID.',
              ),
            ),
          ]),
          Filters: v.intersect([
            CommandFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                '(Optional) One or more filters. Use a filter to return a more specific list of results.',
              ),
            ),
          ]),
          Details: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                '(Optional) If set this returns the response of the command executions and any command output. The default value is <code>false</code>. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListCommandInvocationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
