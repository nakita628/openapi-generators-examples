import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListComponentProvisionedResourcesOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListComponentProvisionedResourcesRouter = t.router({
  postXAmzTargetAwsProton20200720ListComponentProvisionedResources: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        componentName: z.intersection(
          ResourceNameSchema,
          z
            .any()
            .meta({
              description: 'The name of the component whose provisioned resources you want.',
            }),
        ),
      }),
    )
    .output(ListComponentProvisionedResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
