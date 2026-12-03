import { os } from '@orpc/server'
import * as z from 'zod'
import { ListComponentsOutputSchema, ResourceNameSchema } from '../components'

export const postXAmzTargetAwsProton20200720ListComponents = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.ListComponents',
    description:
      '<p>List components with summary data. You can filter the result list by environment, service, or a single service instance.</p> <p>For more information about components, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-components.html">Proton components</a> in the <i>Proton User Guide</i>.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
