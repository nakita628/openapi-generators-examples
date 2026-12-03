import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListEnvironmentProvisionedResourcesOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentProvisionedResources: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        environmentName: z.intersection(
          ResourceNameSchema,
          z.any().meta({ description: 'The environment name.' }),
        ),
      }),
    )
    .output(ListEnvironmentProvisionedResourcesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
