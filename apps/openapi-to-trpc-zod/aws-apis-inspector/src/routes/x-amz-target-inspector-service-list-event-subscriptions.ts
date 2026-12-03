import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListEventSubscriptionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListEventSubscriptionsRouter = t.router({
  postXAmzTargetInspectorServiceListEventSubscriptions: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({
                description:
                  'The ARN of the assessment template for which you want to list the existing event subscriptions.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListEventSubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
