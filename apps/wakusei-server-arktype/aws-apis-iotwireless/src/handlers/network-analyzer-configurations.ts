import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateNetworkAnalyzerConfigurationResponseSchema,
  DeleteNetworkAnalyzerConfigurationResponseSchema,
  GetNetworkAnalyzerConfigurationResponseSchema,
  ListNetworkAnalyzerConfigurationsResponseSchema,
  LogLevelSchema,
  TagSchema,
  UpdateNetworkAnalyzerConfigurationResponseSchema,
  WirelessDeviceFrameInfoSchema,
  WirelessDeviceIdSchema,
  WirelessGatewayIdSchema,
} from '../components'

export const getNetworkAnalyzerConfigurations = os
  .route({
    method: 'GET',
    path: '/network-analyzer-configurations',
    description: 'Lists the network analyzer configurations.',
    successDescription: 'Success',
  })
  .input(
    type({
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
  .output(ListNetworkAnalyzerConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNetworkAnalyzerConfigurations = os
  .route({
    method: 'POST',
    path: '/network-analyzer-configurations',
    description: 'Creates a new network analyzer configuration.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Name of the network analyzer configuration.'),
      'TraceContent?': type({
        'WirelessDeviceFrameInfo?': WirelessDeviceFrameInfoSchema,
        'LogLevel?': LogLevelSchema,
      }).describe('Trace content for your wireless gateway and wireless device resources.'),
      'WirelessDevices?': type(type(WirelessDeviceIdSchema).array())
        .and(type('0 <= unknown[] <= 250'))
        .describe(
          'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
        ),
      'WirelessGateways?': type(WirelessGatewayIdSchema)
        .array()
        .describe(
          'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
        ),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The description of the new resource.'),
      'Tags?': type(type(TagSchema).array())
        .and(type('0 <= unknown[] <= 200'))
        .describe(
          'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        ),
      'ClientRequestToken?': type('string')
        .and(/^[a-zA-Z0-9-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe(
          'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        ),
    }),
  )
  .output(CreateNetworkAnalyzerConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNetworkAnalyzerConfigurationsConfigurationName = os
  .route({
    method: 'GET',
    path: '/network-analyzer-configurations/{ConfigurationName}',
    description: 'Get network analyzer configuration.',
    successDescription: 'Success',
  })
  .input(
    type({
      ConfigurationName: type('string')
        .and(/[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Name of the network analyzer configuration.'),
    }),
  )
  .output(GetNetworkAnalyzerConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNetworkAnalyzerConfigurationsConfigurationName = os
  .route({
    method: 'DELETE',
    path: '/network-analyzer-configurations/{ConfigurationName}',
    description: 'Deletes a network analyzer configuration.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      ConfigurationName: type('string')
        .and(/[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Name of the network analyzer configuration.'),
    }),
  )
  .output(DeleteNetworkAnalyzerConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchNetworkAnalyzerConfigurationsConfigurationName = os
  .route({
    method: 'PATCH',
    path: '/network-analyzer-configurations/{ConfigurationName}',
    description: 'Update network analyzer configuration.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      ConfigurationName: type('string')
        .and(/[a-zA-Z0-9-_]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Name of the network analyzer configuration.'),
      'TraceContent?': type({
        'WirelessDeviceFrameInfo?': WirelessDeviceFrameInfoSchema,
        'LogLevel?': LogLevelSchema,
      }).describe('Trace content for your wireless gateway and wireless device resources.'),
      'WirelessDevicesToAdd?': type(type(WirelessDeviceIdSchema).array())
        .and(type('0 <= unknown[] <= 250'))
        .describe(
          'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
        ),
      'WirelessDevicesToRemove?': type(type(WirelessDeviceIdSchema).array())
        .and(type('0 <= unknown[] <= 250'))
        .describe(
          'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
        ),
      'WirelessGatewaysToAdd?': type(WirelessGatewayIdSchema)
        .array()
        .describe(
          'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
        ),
      'WirelessGatewaysToRemove?': type(WirelessGatewayIdSchema)
        .array()
        .describe(
          'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
        ),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe('The description of the new resource.'),
    }),
  )
  .output(UpdateNetworkAnalyzerConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
