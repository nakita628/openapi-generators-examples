import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListServiceInstanceProvisionedResourcesOutputSchema,
  ResourceNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListServiceInstanceProvisionedResourcesRouter = t.router({
  postXAmzTargetAwsProton20200720ListServiceInstanceProvisionedResources: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        serviceInstanceName: v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the service instance whose provisioned resources you want.'),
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
    .output(ListServiceInstanceProvisionedResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
