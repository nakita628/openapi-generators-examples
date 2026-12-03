import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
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
    v.object({
      gatewayName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('A unique, friendly name for the gateway.'),
      ),
      gatewayPlatform: v.pipe(
        v.partial(
          v.object({
            greengrass: v.intersect([
              GreengrassSchema,
              v.pipe(v.any(), v.description('A gateway that runs on IoT Greengrass.')),
            ]),
            greengrassV2: v.intersect([
              GreengrassV2Schema,
              v.pipe(v.any(), v.description('A gateway that runs on IoT Greengrass V2.')),
            ]),
          }),
        ),
        v.description("Contains a gateway's platform information."),
      ),
      tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
        ),
      ),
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
    v.object({
      gatewayId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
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
    v.object({
      gatewayId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      gatewayName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[^\u0000-\u001F\u007F]+/),
          v.minCodePoints(1),
          v.maxCodePoints(256),
        ),
        v.description('A unique, friendly name for the gateway.'),
      ),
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
    v.object({
      gatewayId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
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
    v.object({
      gatewayId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      capabilityNamespace: v.pipe(
        v.string(),
        v.regex(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/),
        v.minCodePoints(1),
        v.maxCodePoints(512),
      ),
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
    v.object({
      gatewayId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      capabilityNamespace: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(512),
        ),
        v.description(
          'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
        ),
      ),
      capabilityConfiguration: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(104857600)),
        v.description(
          'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      ),
    }),
  )
  .output(UpdateGatewayCapabilityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
