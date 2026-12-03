import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListEnvironmentOutputsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentOutputsRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentOutputs: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        environmentName: v.intersect([
          ResourceNameSchema,
          v.pipe(v.any(), v.description('The environment name.')),
        ]),
      }),
    )
    .output(ListEnvironmentOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
