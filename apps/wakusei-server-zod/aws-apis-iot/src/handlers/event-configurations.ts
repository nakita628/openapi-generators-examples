import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ConfigurationSchema,
  DescribeEventConfigurationsResponseSchema,
  UpdateEventConfigurationsResponseSchema,
} from '../components'

export const getEventConfigurations = os
  .route({
    method: 'GET',
    path: '/event-configurations',
    description:
      '<p>Describes event configurations.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DescribeEventConfigurations</a> action.</p>',
    successDescription: 'Success',
  })
  .output(DescribeEventConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventConfigurations = os
  .route({
    method: 'PATCH',
    path: '/event-configurations',
    description:
      '<p>Updates the event configurations.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateEventConfigurations</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      eventConfigurations: z
        .record(z.string(), ConfigurationSchema)
        .meta({ description: 'The new event configuration values.' })
        .exactOptional(),
    }),
  )
  .output(UpdateEventConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
