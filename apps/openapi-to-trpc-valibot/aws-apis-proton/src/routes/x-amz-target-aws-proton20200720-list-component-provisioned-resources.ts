import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListComponentProvisionedResourcesOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListComponentProvisionedResourcesRouter = t.router({
  postXAmzTargetAwsProton20200720ListComponentProvisionedResources: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        componentName: v.intersect([
          ResourceNameSchema,
          v.pipe(
            v.any(),
            v.description('The name of the component whose provisioned resources you want.'),
          ),
        ]),
      }),
    )
    .output(ListComponentProvisionedResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
