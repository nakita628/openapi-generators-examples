import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const networkAnalyzerConfigurationsRouter = t.router({
  getNetworkAnalyzerConfigurations: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(250)),
            v.description('The maximum number of results to return in this operation.'),
          ),
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListNetworkAnalyzerConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkAnalyzerConfigurations: t.procedure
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
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
      }),
    )
    .output(CreateNetworkAnalyzerConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkAnalyzerConfigurationsConfigurationName: t.procedure
    .input(
      v.object({
        ConfigurationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
      }),
    )
    .output(GetNetworkAnalyzerConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkAnalyzerConfigurationsConfigurationName: t.procedure
    .input(
      v.object({
        ConfigurationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
      }),
    )
    .output(DeleteNetworkAnalyzerConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkAnalyzerConfigurationsConfigurationName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
