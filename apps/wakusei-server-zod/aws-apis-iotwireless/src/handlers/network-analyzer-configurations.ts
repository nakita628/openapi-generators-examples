import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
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
    z.object({
      Name: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .min(1)
        .max(1024)
        .meta({ description: 'Name of the network analyzer configuration.' }),
      TraceContent: z
        .object({
          WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema.exactOptional(),
          LogLevel: LogLevelSchema.exactOptional(),
        })
        .meta({
          description: 'Trace content for your wireless gateway and wireless device resources.',
        })
        .exactOptional(),
      WirelessDevices: z
        .array(WirelessDeviceIdSchema)
        .min(0)
        .max(250)
        .meta({
          description:
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
        })
        .exactOptional(),
      WirelessGateways: z
        .array(WirelessGatewayIdSchema)
        .meta({
          description:
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
        })
        .exactOptional(),
      Description: z
        .string()
        .max(2048)
        .meta({ description: 'The description of the new resource.' })
        .exactOptional(),
      Tags: z
        .array(TagSchema)
        .min(0)
        .max(200)
        .meta({
          description:
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
        })
        .exactOptional(),
      ClientRequestToken: z
        .string()
        .regex(/^[a-zA-Z0-9-_]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
        })
        .exactOptional(),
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
    z.object({
      ConfigurationName: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .min(1)
        .max(1024)
        .meta({ description: 'Name of the network analyzer configuration.' }),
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
    z.object({
      ConfigurationName: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .min(1)
        .max(1024)
        .meta({ description: 'Name of the network analyzer configuration.' }),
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
    z.object({
      ConfigurationName: z
        .string()
        .regex(/[a-zA-Z0-9-_]+/)
        .min(1)
        .max(1024)
        .meta({ description: 'Name of the network analyzer configuration.' }),
      TraceContent: z
        .object({
          WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema.exactOptional(),
          LogLevel: LogLevelSchema.exactOptional(),
        })
        .meta({
          description: 'Trace content for your wireless gateway and wireless device resources.',
        })
        .exactOptional(),
      WirelessDevicesToAdd: z
        .array(WirelessDeviceIdSchema)
        .min(0)
        .max(250)
        .meta({
          description:
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
        })
        .exactOptional(),
      WirelessDevicesToRemove: z
        .array(WirelessDeviceIdSchema)
        .min(0)
        .max(250)
        .meta({
          description:
            'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
        })
        .exactOptional(),
      WirelessGatewaysToAdd: z
        .array(WirelessGatewayIdSchema)
        .meta({
          description:
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
        })
        .exactOptional(),
      WirelessGatewaysToRemove: z
        .array(WirelessGatewayIdSchema)
        .meta({
          description:
            'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
        })
        .exactOptional(),
      Description: z
        .string()
        .max(2048)
        .meta({ description: 'The description of the new resource.' })
        .exactOptional(),
    }),
  )
  .output(UpdateNetworkAnalyzerConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
