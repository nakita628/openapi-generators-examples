import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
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
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('Name of the network analyzer configuration.'),
      ),
      TraceContent: v.optional(
        v.pipe(
          v.partial(
            v.object({
              WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema,
              LogLevel: LogLevelSchema,
            }),
          ),
          v.description('Trace content for your wireless gateway and wireless device resources.'),
        ),
      ),
      WirelessDevices: v.optional(
        v.pipe(
          v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
          v.description(
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
          ),
        ),
      ),
      WirelessGateways: v.optional(
        v.pipe(
          v.array(WirelessGatewayIdSchema),
          v.description(
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
          ),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The description of the new resource.'),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
          v.description(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      ),
      ClientRequestToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
        ),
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
    v.object({
      ConfigurationName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('Name of the network analyzer configuration.'),
      ),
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
    v.object({
      ConfigurationName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('Name of the network analyzer configuration.'),
      ),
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
    v.object({
      ConfigurationName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('Name of the network analyzer configuration.'),
      ),
      TraceContent: v.optional(
        v.pipe(
          v.partial(
            v.object({
              WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema,
              LogLevel: LogLevelSchema,
            }),
          ),
          v.description('Trace content for your wireless gateway and wireless device resources.'),
        ),
      ),
      WirelessDevicesToAdd: v.optional(
        v.pipe(
          v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
          v.description(
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
          ),
        ),
      ),
      WirelessDevicesToRemove: v.optional(
        v.pipe(
          v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
          v.description(
            'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
          ),
        ),
      ),
      WirelessGatewaysToAdd: v.optional(
        v.pipe(
          v.array(WirelessGatewayIdSchema),
          v.description(
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
          ),
        ),
      ),
      WirelessGatewaysToRemove: v.optional(
        v.pipe(
          v.array(WirelessGatewayIdSchema),
          v.description(
            'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
          ),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The description of the new resource.'),
        ),
      ),
    }),
  )
  .output(UpdateNetworkAnalyzerConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
