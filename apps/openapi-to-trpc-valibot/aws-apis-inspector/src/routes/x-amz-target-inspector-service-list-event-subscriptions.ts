import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListEventSubscriptionsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListEventSubscriptionsRouter = t.router({
  postXAmzTargetInspectorServiceListEventSubscriptions: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          resourceArn: v.intersect([
            ArnSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ARN of the assessment template for which you want to list the existing event subscriptions.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListEventSubscriptionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
