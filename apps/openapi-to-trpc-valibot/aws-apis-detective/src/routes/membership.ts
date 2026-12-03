import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchGetMembershipDatasourcesResponseSchema, GraphArnSchema } from '../components'

const t = initTRPC.create()

export const membershipRouter = t.router({
  postMembershipDatasourcesGet: t.procedure
    .input(
      v.object({
        GraphArns: v.pipe(
          v.pipe(v.array(GraphArnSchema), v.minLength(1), v.maxLength(50)),
          v.description('The ARN of the behavior graph.'),
        ),
      }),
    )
    .output(BatchGetMembershipDatasourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembershipRemoval: t.procedure
    .input(
      v.object({
        GraphArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/),
          ),
          v.description(
            "<p>The ARN of the behavior graph to remove the member account from.</p> <p>The member account's member status in the behavior graph must be <code>ENABLED</code>.</p>",
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
