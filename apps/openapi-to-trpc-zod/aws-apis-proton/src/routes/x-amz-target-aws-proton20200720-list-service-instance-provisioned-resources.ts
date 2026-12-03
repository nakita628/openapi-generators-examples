import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListServiceInstanceProvisionedResourcesOutputSchema,
  ResourceNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResources: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        serviceInstanceName: z.intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the service instance whose provisioned resources you want.',
            }),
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
    .output(ListServiceInstanceProvisionedResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
