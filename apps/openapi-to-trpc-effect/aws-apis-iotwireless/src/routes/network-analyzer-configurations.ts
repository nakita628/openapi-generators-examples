import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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

const t = initTRPC.create()

export const networkAnalyzerConfigurationsRouter = t.router({
  getNetworkAnalyzerConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(250),
            ).annotate({
              description: 'The maximum number of results to return in this operation.',
            }),
          ),
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 4096, {
                expected: 'a string of at most 4096 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNetworkAnalyzerConfigurationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkAnalyzerConfigurations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9-_]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Name of the network analyzer configuration.' }),
          TraceContent: Schema.optionalKey(
            Schema.Struct({
              WirelessDeviceFrameInfo: Schema.optionalKey(WirelessDeviceFrameInfoSchema),
              LogLevel: Schema.optionalKey(LogLevelSchema),
            }).annotate({
              description: 'Trace content for your wireless gateway and wireless device resources.',
            }),
          ),
          WirelessDevices: Schema.optionalKey(
            Schema.Array(WirelessDeviceIdSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(250))
              .annotate({
                description:
                  'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
              }),
          ),
          WirelessGateways: Schema.optionalKey(
            Schema.Array(WirelessGatewayIdSchema).annotate({
              description:
                'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The description of the new resource.' }),
          ),
          Tags: Schema.optionalKey(
            Schema.Array(TagSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(200))
              .annotate({
                description:
                  'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
              }),
          ),
          ClientRequestToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9-_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({
              description:
                'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateNetworkAnalyzerConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkAnalyzerConfigurationsConfigurationName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConfigurationName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9-_]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Name of the network analyzer configuration.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetNetworkAnalyzerConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkAnalyzerConfigurationsConfigurationName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConfigurationName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9-_]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Name of the network analyzer configuration.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteNetworkAnalyzerConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkAnalyzerConfigurationsConfigurationName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConfigurationName: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9-_]+/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'Name of the network analyzer configuration.' }),
          TraceContent: Schema.optionalKey(
            Schema.Struct({
              WirelessDeviceFrameInfo: Schema.optionalKey(WirelessDeviceFrameInfoSchema),
              LogLevel: Schema.optionalKey(LogLevelSchema),
            }).annotate({
              description: 'Trace content for your wireless gateway and wireless device resources.',
            }),
          ),
          WirelessDevicesToAdd: Schema.optionalKey(
            Schema.Array(WirelessDeviceIdSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(250))
              .annotate({
                description:
                  'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
              }),
          ),
          WirelessDevicesToRemove: Schema.optionalKey(
            Schema.Array(WirelessDeviceIdSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(250))
              .annotate({
                description:
                  'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
              }),
          ),
          WirelessGatewaysToAdd: Schema.optionalKey(
            Schema.Array(WirelessGatewayIdSchema).annotate({
              description:
                'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
            }),
          ),
          WirelessGatewaysToRemove: Schema.optionalKey(
            Schema.Array(WirelessGatewayIdSchema).annotate({
              description:
                'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({ description: 'The description of the new resource.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateNetworkAnalyzerConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
