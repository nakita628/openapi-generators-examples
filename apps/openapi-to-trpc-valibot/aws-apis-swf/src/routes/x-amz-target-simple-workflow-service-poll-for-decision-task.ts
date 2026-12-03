import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DecisionTaskSchema,
  DomainNameSchema,
  IdentitySchema,
  ReverseOrderSchema,
  TaskListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSimpleWorkflowServicePollForDecisionTaskRouter = t.router({
  postXAmzTargetSimpleWorkflowServicePollForDecisionTask: t.procedure
    .input(
      v.object({
        maximumPageSize: v.optional(v.string()),
        nextPageToken: v.optional(v.string()),
        domain: v.intersect([
          DomainNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the domain containing the task lists to poll.'),
          ),
        ]),
        taskList: v.intersect([
          TaskListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the task list to poll for decision tasks.</p> <p>The specified string must not start or end with whitespace. It must not contain a <code>:</code> (colon), <code>/</code> (slash), <code>|</code> (vertical bar), or any control characters (<code>\\u0000-\\u001f</code> | <code>\\u007f-\\u009f</code>). Also, it must not <i>be</i> the literal string <code>arn</code>.</p>',
            ),
          ),
        ]),
        identity: v.optional(
          v.intersect([
            IdentitySchema,
            v.pipe(
              v.any(),
              v.description(
                'Identity of the decider making the request, which is recorded in the DecisionTaskStarted event in the workflow history. This enables diagnostic tracing when problems arise. The form of this identity is user defined.',
              ),
            ),
          ]),
        ),
        reverseOrder: v.optional(
          v.intersect([
            ReverseOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'When set to <code>true</code>, returns the events in reverse order. By default the results are returned in ascending order of the <code>eventTimestamp</code> of the events.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(DecisionTaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
