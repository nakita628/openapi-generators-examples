import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListComponentsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListComponentsRouter = t.router({
  postXAmzTargetAwsProton20200720ListComponents: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        environmentName: z
          .intersection(
            ResourceNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of an environment for result list filtering. Proton returns components associated with the environment or attached to service instances running in it.',
              }),
          )
          .exactOptional(),
        serviceInstanceName: z
          .intersection(
            ResourceNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of a service instance for result list filtering. Proton returns the component attached to the service instance, if any.',
              }),
          )
          .exactOptional(),
        serviceName: z
          .intersection(
            ResourceNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of a service for result list filtering. Proton returns components attached to service instances of the service.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListComponentsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
