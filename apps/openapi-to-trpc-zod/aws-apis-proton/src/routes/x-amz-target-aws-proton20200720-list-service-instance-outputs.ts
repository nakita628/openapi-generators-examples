import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListServiceInstanceOutputsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServiceInstanceOutputsRouter = t.router({
  postXAmzTargetAwsProton20200720ListServiceInstanceOutputs: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        serviceInstanceName: z.intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'The name of the service instance whose outputs you want.' }),
        ),
        serviceName: z.intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of the service that <code>serviceInstanceName</code> is associated to.',
            }),
        ),
      }),
    )
    .output(ListServiceInstanceOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
