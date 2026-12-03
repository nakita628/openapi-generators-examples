import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListServicePipelineOutputsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServicePipelineOutputsRouter = t.router({
  postXAmzTargetAwsProton20200720ListServicePipelineOutputs: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        serviceName: z.intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({ description: "The name of the service whose pipeline's outputs you want." }),
        ),
      }),
    )
    .output(ListServicePipelineOutputsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
