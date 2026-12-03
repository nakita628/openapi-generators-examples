import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maxResults: z.int().min(0).max(100).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9-\/+_.=]+$/)
          .min(3)
          .max(1000)
          .exactOptional(),
      }),
    )
    .output(ListConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfig: t.procedure
    .input(
      z.object({
        configData: z
          .object({
            antennaDownlinkConfig: z
              .intersection(
                AntennaDownlinkConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
                  }),
              )
              .exactOptional(),
            antennaDownlinkDemodDecodeConfig: z
              .intersection(
                AntennaDownlinkDemodDecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
                  }),
              )
              .exactOptional(),
            antennaUplinkConfig: z
              .intersection(
                AntennaUplinkConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
                  }),
              )
              .exactOptional(),
            dataflowEndpointConfig: z
              .intersection(
                DataflowEndpointConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'Information about the dataflow endpoint <code>Config</code>.',
                  }),
              )
              .exactOptional(),
            s3RecordingConfig: z
              .intersection(
                S3RecordingConfigSchema,
                z
                  .any()
                  .meta({ description: 'Information about an S3 recording <code>Config</code>.' }),
              )
              .exactOptional(),
            trackingConfig: z
              .intersection(
                TrackingConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
                  }),
              )
              .exactOptional(),
            uplinkEchoConfig: z
              .intersection(
                UplinkEchoConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
          }),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({ description: 'Name of a <code>Config</code>.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags assigned to a <code>Config</code>.' })
          .exactOptional(),
      }),
    )
    .output(ConfigIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigConfigTypeConfigId: t.procedure
    .input(
      z.object({
        configId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
        configType: z.enum([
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
      z.object({
        configId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
        configType: z.enum([
          'antenna-downlink',
          'antenna-downlink-demod-decode',
          'antenna-uplink',
          'dataflow-endpoint',
          'tracking',
          'uplink-echo',
          's3-recording',
        ]),
        configData: z
          .object({
            antennaDownlinkConfig: z
              .intersection(
                AntennaDownlinkConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
                  }),
              )
              .exactOptional(),
            antennaDownlinkDemodDecodeConfig: z
              .intersection(
                AntennaDownlinkDemodDecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
                  }),
              )
              .exactOptional(),
            antennaUplinkConfig: z
              .intersection(
                AntennaUplinkConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
                  }),
              )
              .exactOptional(),
            dataflowEndpointConfig: z
              .intersection(
                DataflowEndpointConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'Information about the dataflow endpoint <code>Config</code>.',
                  }),
              )
              .exactOptional(),
            s3RecordingConfig: z
              .intersection(
                S3RecordingConfigSchema,
                z
                  .any()
                  .meta({ description: 'Information about an S3 recording <code>Config</code>.' }),
              )
              .exactOptional(),
            trackingConfig: z
              .intersection(
                TrackingConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
                  }),
              )
              .exactOptional(),
            uplinkEchoConfig: z
              .intersection(
                UplinkEchoConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
          }),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({ description: 'Name of a <code>Config</code>.' }),
      }),
    )
    .output(ConfigIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConfigConfigTypeConfigId: t.procedure
    .input(
      z.object({
        configId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
        configType: z.enum([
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
