import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const _20200301Router = t.router({
  get20200301Gateways: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListGatewaysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200301Gateways: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200301GatewaysGatewayId: t.procedure
    .input(
      z.object({
        gatewayId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    )
    .output(DescribeGatewayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200301GatewaysGatewayId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200301GatewaysGatewayId: t.procedure
    .input(
      z.object({
        gatewayId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200301GatewaysGatewayIdCapabilityCapabilityNamespace: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200301GatewaysGatewayIdCapability: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
