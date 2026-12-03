import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      ResourceIdentifier: v.pipe(
        v.string(),
        v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
      ),
      resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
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
    v.object({
      ResourceIdentifier: v.pipe(
        v.string(),
        v.regex(/[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/),
      ),
      resourceType: v.picklist(['WirelessDevice', 'WirelessGateway']),
      Solvers: v.optional(
        v.pipe(
          v.partial(
            v.object({
              SemtechGnss: v.intersect([
                SemtechGnssConfigurationSchema,
                v.pipe(v.any(), v.description('The Semtech GNSS solver configuration object.')),
              ]),
            }),
          ),
          v.description('The wrapper for position solver configurations.'),
        ),
      ),
      Destination: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.maxCodePoints(128)),
          v.description(
            "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
          ),
        ),
      ),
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
    v.object({
      resourceType: v.optional(v.picklist(['WirelessDevice', 'WirelessGateway'])),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(250),
          ),
          v.description('The maximum number of results to return in this operation.'),
        ),
      ),
      nextToken: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListPositionConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
