import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'nextToken?': type('string')
        .and(/[A-Za-z0-9+\/=]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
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
    type({
      gatewayName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A unique, friendly name for the gateway.'),
      gatewayPlatform: type({
        'greengrass?': type(GreengrassSchema).and(
          type('unknown').describe('A gateway that runs on IoT Greengrass.'),
        ),
        'greengrassV2?': type(GreengrassV2Schema).and(
          type('unknown').describe('A gateway that runs on IoT Greengrass V2.'),
        ),
      }).describe("Contains a gateway's platform information."),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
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
    type({
      gatewayId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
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
    type({
      gatewayId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      gatewayName: type('string')
        .and(/[^\u0000-\u001F\u007F]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('A unique, friendly name for the gateway.'),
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
    type({
      gatewayId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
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
    type({
      gatewayId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      capabilityNamespace: type('string')
        .and(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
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
    type({
      gatewayId: type('string')
        .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      capabilityNamespace: type('string')
        .and(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe(
          'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
        ),
      capabilityConfiguration: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) =>
            [...data].length <= 104857600 || ctx.mustBe('at most 104857600 characters'),
        )
        .describe(
          'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
    }),
  )
  .output(UpdateGatewayCapabilityConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
