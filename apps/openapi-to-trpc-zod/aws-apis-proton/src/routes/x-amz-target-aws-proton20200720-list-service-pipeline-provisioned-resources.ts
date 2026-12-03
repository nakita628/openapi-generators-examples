import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListServicePipelineProvisionedResourcesOutputSchema,
  ResourceNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServicePipelineProvisionedResources: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        serviceName: z.intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({
              description:
                "The name of the service whose pipeline's provisioned resources you want.",
            }),
        ),
      }),
    )
    .output(ListServicePipelineProvisionedResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
