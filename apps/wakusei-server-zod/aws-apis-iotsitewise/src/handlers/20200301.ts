import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateGatewayResponseSchema,
  DescribeGatewayCapabilityConfigurationResponseSchema,
  DescribeGatewayResponseSchema,
  GreengrassSchema,
  GreengrassV2Schema,
  ListGatewaysResponseSchema,
  TagValueSchema,
  UpdateGatewayCapabilityConfigurationResponseSchema,
} from '../components'

export const get20200301Gateways = os
  .route({
    method: 'GET',
    path: '/20200301/gateways',
    description: 'Retrieves a paginated list of gateways.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z
        .string()
        .regex(/[A-Za-z0-9+\/=]+/)
        .min(1)
        .max(4096)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
    }),
  )
  .output(ListGatewaysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200301Gateways = os
  .route({
    method: 'POST',
    path: '/20200301/gateways',
    description:
      'Creates a gateway, which is a virtual or edge device that delivers industrial data streams from local servers to IoT SiteWise. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/gateway-connector.html">Ingesting data using a gateway</a> in the <i>IoT SiteWise User Guide</i>.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      gatewayName: z
        .string()
        .regex(/[^\u0000-\u001F\u007F]+/)
        .min(1)
        .max(256)
        .meta({ description: 'A unique, friendly name for the gateway.' }),
      gatewayPlatform: z
        .object({
          greengrass: z
            .intersection(
              GreengrassSchema,
              z.any().meta({ description: 'A gateway that runs on IoT Greengrass.' }),
            )
            .exactOptional(),
          greengrassV2: z
            .intersection(
              GreengrassV2Schema,
              z.any().meta({ description: 'A gateway that runs on IoT Greengrass V2.' }),
            )
            .exactOptional(),
        })
        .meta({ description: "Contains a gateway's platform information." }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200301GatewaysGatewayId = os
  .route({
    method: 'GET',
    path: '/20200301/gateways/{gatewayId}',
    description: 'Retrieves information about a gateway.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      gatewayId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
    }),
  )
  .output(DescribeGatewayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const put20200301GatewaysGatewayId = os
  .route({
    method: 'PUT',
    path: '/20200301/gateways/{gatewayId}',
    description: "Updates a gateway's name.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      gatewayId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
      gatewayName: z
        .string()
        .regex(/[^\u0000-\u001F\u007F]+/)
        .min(1)
        .max(256)
        .meta({ description: 'A unique, friendly name for the gateway.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const delete20200301GatewaysGatewayId = os
  .route({
    method: 'DELETE',
    path: '/20200301/gateways/{gatewayId}',
    description:
      "Deletes a gateway from IoT SiteWise. When you delete a gateway, some of the gateway's files remain in your gateway's file system.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      gatewayId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const get20200301GatewaysGatewayIdCapabilityCapabilityNamespace = os
  .route({
    method: 'GET',
    path: '/20200301/gateways/{gatewayId}/capability/{capabilityNamespace}',
    description:
      'Retrieves information about a gateway capability configuration. Each gateway capability defines data sources for a gateway. A capability configuration can contain multiple data source configurations. If you define OPC-UA sources for a gateway in the IoT SiteWise console, all of your OPC-UA sources are stored in one capability configuration. To list all capability configurations for a gateway, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGateway.html">DescribeGateway</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      gatewayId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
      capabilityNamespace: z
        .string()
        .regex(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
        .min(1)
        .max(512),
    }),
  )
  .output(DescribeGatewayCapabilityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const post20200301GatewaysGatewayIdCapability = os
  .route({
    method: 'POST',
    path: '/20200301/gateways/{gatewayId}/capability',
    description:
      'Updates a gateway capability configuration or defines a new capability configuration. Each gateway capability defines data sources for a gateway. A capability configuration can contain multiple data source configurations. If you define OPC-UA sources for a gateway in the IoT SiteWise console, all of your OPC-UA sources are stored in one capability configuration. To list all capability configurations for a gateway, use <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeGateway.html">DescribeGateway</a>.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    z.object({
      gatewayId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
      capabilityNamespace: z
        .string()
        .regex(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
        .min(1)
        .max(512)
        .meta({
          description:
            'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
        }),
      capabilityConfiguration: z
        .string()
        .min(1)
        .max(104857600)
        .meta({
          description:
            'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
    }),
  )
  .output(UpdateGatewayCapabilityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
