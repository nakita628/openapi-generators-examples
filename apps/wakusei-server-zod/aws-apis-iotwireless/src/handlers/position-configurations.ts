import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GetPositionConfigurationResponseSchema,
  ListPositionConfigurationsResponseSchema,
  PutPositionConfigurationResponseSchema,
  SemtechGnssConfigurationSchema,
} from '../components'

export const getPositionConfigurationsResourceIdentifierResourceType = os
  .route({
    method: 'GET',
    path: '/position-configurations/{ResourceIdentifier}#resourceType',
    description:
      '<p>Get position configuration for a given resource.</p> <important> <p>This action is no longer supported. Calls to retrieve the position configuration should use the <a href="https://docs.aws.amazon.com/iot-wireless/2020-11-22/apireference/API_GetResourcePosition.html">GetResourcePosition</a> API operation instead.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceIdentifier: z
        .string()
        .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
      resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
    }),
  )
  .output(GetPositionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPositionConfigurationsResourceIdentifierResourceType = os
  .route({
    method: 'PUT',
    path: '/position-configurations/{ResourceIdentifier}#resourceType',
    description:
      '<p>Put position configuration for a given resource.</p> <important> <p>This action is no longer supported. Calls to update the position configuration should use the <a href="https://docs.aws.amazon.com/iot-wireless/2020-11-22/apireference/API_UpdateResourcePosition.html">UpdateResourcePosition</a> API operation instead.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      ResourceIdentifier: z
        .string()
        .regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
      resourceType: z.enum(['WirelessDevice', 'WirelessGateway']),
      Solvers: z
        .object({
          SemtechGnss: z
            .intersection(
              SemtechGnssConfigurationSchema,
              z.any().meta({ description: 'The Semtech GNSS solver configuration object.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The wrapper for position solver configurations.' })
        .exactOptional(),
      Destination: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .max(128)
        .meta({
          description:
            "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
        })
        .exactOptional(),
    }),
  )
  .output(PutPositionConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPositionConfigurations = os
  .route({
    method: 'GET',
    path: '/position-configurations',
    description:
      '<p>List position configurations for a given resource, such as positioning solvers.</p> <important> <p>This action is no longer supported. Calls to retrieve position information should use the <a href="https://docs.aws.amazon.com/iot-wireless/2020-11-22/apireference/API_GetResourcePosition.html">GetResourcePosition</a> API operation instead.</p> </important>',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(
    z.object({
      resourceType: z.enum(['WirelessDevice', 'WirelessGateway']).exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(250),
        )
        .meta({ description: 'The maximum number of results to return in this operation.' })
        .exactOptional(),
      nextToken: z.string().max(4096).exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListPositionConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
