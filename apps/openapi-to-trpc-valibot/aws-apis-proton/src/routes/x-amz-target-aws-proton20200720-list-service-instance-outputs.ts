import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListServiceInstanceOutputsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServiceInstanceOutputsRouter = t.router({
  postXAmzTargetAwsProton20200720ListServiceInstanceOutputs: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        serviceInstanceName: v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the service instance whose outputs you want.'),
          ),
        ]),
        serviceName: v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the service that <code>serviceInstanceName</code> is associated to.',
            ),
          ),
        ]),
      }),
    )
    .output(ListServiceInstanceOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
