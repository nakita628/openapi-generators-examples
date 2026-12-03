import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BatchGetMembershipDatasourcesResponseSchema, GraphArnSchema } from '../components'

const t = initTRPC.create()

export const membershipRouter = t.router({
  postMembershipDatasourcesGet: t.procedure
    .input(
      z.object({
        GraphArns: z
          .array(GraphArnSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The ARN of the behavior graph.' }),
      }),
    )
    .output(BatchGetMembershipDatasourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMembershipRemoval: t.procedure
    .input(
      z.object({
        GraphArn: z
          .string()
          .regex(/^arn:aws[-\w]{0,10}?:detective:[-\w]{2,20}?:\d{12}?:graph:[abcdef\d]{32}?$/)
          .meta({
            description:
              "<p>The ARN of the behavior graph to remove the member account from.</p> <p>The member account's member status in the behavior graph must be <code>ENABLED</code>.</p>",
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
