import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      ResourceIdentifier: type('string').and(
        /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
      ),
      resourceType: type("'WirelessDevice' | 'WirelessGateway'"),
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
    type({
      ResourceIdentifier: type('string').and(
        /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
      ),
      resourceType: type("'WirelessDevice' | 'WirelessGateway'"),
      'Solvers?': type({
        'SemtechGnss?': type(SemtechGnssConfigurationSchema).and(
          type('unknown').describe('The Semtech GNSS solver configuration object.'),
        ),
      }).describe('The wrapper for position solver configurations.'),
      'Destination?': type('string')
        .and(/[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe(
          "The position data destination that describes the AWS IoT rule that processes the device's position data for use by AWS IoT Core for LoRaWAN.",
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
    type({
      'resourceType?': type("'WirelessDevice' | 'WirelessGateway'"),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 250')
        .describe('The maximum number of results to return in this operation.'),
      'nextToken?': type('string').narrow(
        (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
      ),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListPositionConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
