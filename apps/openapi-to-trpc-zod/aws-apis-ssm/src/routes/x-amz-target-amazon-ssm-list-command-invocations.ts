import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CommandId: z
          .intersection(
            CommandIdSchema,
            z.any().meta({ description: '(Optional) The invocations for a specific command ID.' }),
          )
          .exactOptional(),
        InstanceId: z
          .intersection(
            InstanceIdSchema,
            z
              .any()
              .meta({
                description:
                  '(Optional) The command execution details for a specific managed node ID.',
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
                  '(Optional) One or more filters. Use a filter to return a more specific list of results.',
              }),
          )
          .exactOptional(),
        Details: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  '(Optional) If set this returns the response of the command executions and any command output. The default value is <code>false</code>. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCommandInvocationsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
