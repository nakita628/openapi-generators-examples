import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteResponsePlanOutputSchema } from '../components'

const t = initTRPC.create()

export const deleteResponsePlanRouter = t.router({
  postDeleteResponsePlan: t.procedure
    .input(
      v.object({
        arn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^arn:aws(-cn|-us-gov)?:[a-z0-9-]*:[a-z0-9-]*:([0-9]{12})?:.+$/),
            v.minCodePoints(0),
            v.maxCodePoints(1000),
          ),
          v.description('The Amazon Resource Name (ARN) of the response plan.'),
        ),
      }),
    )
    .output(DeleteResponsePlanOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
