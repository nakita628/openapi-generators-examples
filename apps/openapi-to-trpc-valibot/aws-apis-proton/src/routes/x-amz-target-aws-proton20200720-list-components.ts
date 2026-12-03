import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListComponentsOutputSchema, ResourceNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListComponentsRouter = t.router({
  postXAmzTargetAwsProton20200720ListComponents: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          environmentName: v.intersect([
            ResourceNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of an environment for result list filtering. Proton returns components associated with the environment or attached to service instances running in it.',
              ),
            ),
          ]),
          serviceInstanceName: v.intersect([
            ResourceNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of a service instance for result list filtering. Proton returns the component attached to the service instance, if any.',
              ),
            ),
          ]),
          serviceName: v.intersect([
            ResourceNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of a service for result list filtering. Proton returns components attached to service instances of the service.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListComponentsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
