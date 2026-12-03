import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListComponentOutputsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListComponentOutputsRouter = t.router({
  postXAmzTargetAwsProton20200720ListComponentOutputs: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        componentName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The name of the component whose outputs you want.')),
        ]),
      }),
    )
    .output(ListComponentOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
