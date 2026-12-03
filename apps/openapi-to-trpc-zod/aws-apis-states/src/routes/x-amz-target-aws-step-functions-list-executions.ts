import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ArnSchema,
  ExecutionStatusSchema,
  ListExecutionsOutputSchema,
  LongArnSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSStepFunctionsListExecutionsRouter = t.router({
  postXAmzTargetAWSStepFunctionsListExecutions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        stateMachineArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The Amazon Resource Name (ARN) of the state machine whose executions is listed.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p> <p>You can also return a list of executions associated with a specific <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-alias.html">alias</a> or <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-state-machine-version.html">version</a>, by specifying an alias ARN or a version ARN in the <code>stateMachineArn</code> parameter.</p>',
              }),
          )
          .exactOptional(),
        statusFilter: z
          .intersection(
            ExecutionStatusSchema,
            z
              .any()
              .meta({
                description:
                  'If specified, only list the executions whose current execution status matches the given filter.',
              }),
          )
          .exactOptional(),
        mapRunArn: z
          .intersection(
            LongArnSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The Amazon Resource Name (ARN) of the Map Run that started the child workflow executions. If the <code>mapRunArn</code> field is specified, a list of all of the child workflow executions started by a Map Run is returned. For more information, see <a href="https://docs.aws.amazon.com/step-functions/latest/dg/concepts-examine-map-run.html">Examining Map Run</a> in the <i>Step Functions Developer Guide</i>.</p> <p>You can specify either a <code>mapRunArn</code> or a <code>stateMachineArn</code>, but not both.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListExecutionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
