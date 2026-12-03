import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListServicePipelineProvisionedResourcesOutputSchema,
  ResourceNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServicePipelineProvisionedResourcesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServicePipelineProvisionedResources: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        serviceName: v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description(
              "The name of the service whose pipeline's provisioned resources you want.",
            ),
          ),
        ]),
      }),
    )
    .output(ListServicePipelineProvisionedResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
