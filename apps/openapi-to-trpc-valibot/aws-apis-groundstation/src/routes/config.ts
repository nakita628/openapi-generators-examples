import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AntennaDownlinkConfigSchema,
  AntennaDownlinkDemodDecodeConfigSchema,
  AntennaUplinkConfigSchema,
  ConfigIdResponseSchema,
  DataflowEndpointConfigSchema,
  GetConfigResponseSchema,
  ListConfigsResponseSchema,
  S3RecordingConfigSchema,
  StringSchema,
  TrackingConfigSchema,
  UplinkEchoConfigSchema,
} from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
            v.minCodePoints(3),
            v.maxCodePoints(1000),
          ),
        }),
      ),
    )
    .output(ListConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfig: t.procedure
    .input(
      v.object({
        configData: v.pipe(
          v.partial(
            v.object({
              antennaDownlinkConfig: v.intersect([
                AntennaDownlinkConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
                  ),
                ),
              ]),
              antennaDownlinkDemodDecodeConfig: v.intersect([
                AntennaDownlinkDemodDecodeConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
                  ),
                ),
              ]),
              antennaUplinkConfig: v.intersect([
                AntennaUplinkConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
                  ),
                ),
              ]),
              dataflowEndpointConfig: v.intersect([
                DataflowEndpointConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Information about the dataflow endpoint <code>Config</code>.'),
                ),
              ]),
              s3RecordingConfig: v.intersect([
                S3RecordingConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Information about an S3 recording <code>Config</code>.'),
                ),
              ]),
              trackingConfig: v.intersect([
                TrackingConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
                  ),
                ),
              ]),
              uplinkEchoConfig: v.intersect([
                UplinkEchoConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Name of a <code>Config</code>.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Tags assigned to a <code>Config</code>.'),
          ),
        ),
      }),
    )
    .output(ConfigIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigConfigTypeConfigId: t.procedure
    .input(
      v.object({
        configId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        configType: v.picklist([
          'antenna-downlink',
          'antenna-downlink-demod-decode',
          'antenna-uplink',
          'dataflow-endpoint',
          'tracking',
          'uplink-echo',
          's3-recording',
        ]),
      }),
    )
    .output(GetConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConfigConfigTypeConfigId: t.procedure
    .input(
      v.object({
        configId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        configType: v.picklist([
          'antenna-downlink',
          'antenna-downlink-demod-decode',
          'antenna-uplink',
          'dataflow-endpoint',
          'tracking',
          'uplink-echo',
          's3-recording',
        ]),
        configData: v.pipe(
          v.partial(
            v.object({
              antennaDownlinkConfig: v.intersect([
                AntennaDownlinkConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
                  ),
                ),
              ]),
              antennaDownlinkDemodDecodeConfig: v.intersect([
                AntennaDownlinkDemodDecodeConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
                  ),
                ),
              ]),
              antennaUplinkConfig: v.intersect([
                AntennaUplinkConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
                  ),
                ),
              ]),
              dataflowEndpointConfig: v.intersect([
                DataflowEndpointConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Information about the dataflow endpoint <code>Config</code>.'),
                ),
              ]),
              s3RecordingConfig: v.intersect([
                S3RecordingConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Information about an S3 recording <code>Config</code>.'),
                ),
              ]),
              trackingConfig: v.intersect([
                TrackingConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
                  ),
                ),
              ]),
              uplinkEchoConfig: v.intersect([
                UplinkEchoConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Name of a <code>Config</code>.'),
        ),
      }),
    )
    .output(ConfigIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConfigConfigTypeConfigId: t.procedure
    .input(
      v.object({
        configId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        configType: v.picklist([
          'antenna-downlink',
          'antenna-downlink-demod-decode',
          'antenna-uplink',
          'dataflow-endpoint',
          'tracking',
          'uplink-echo',
          's3-recording',
        ]),
      }),
    )
    .output(ConfigIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
