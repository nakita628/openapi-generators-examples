import { os } from '@orpc/server'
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

export const getConfig = os
  .route({
    method: 'GET',
    path: '/config',
    description: 'Returns a list of <code>Config</code> objects.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(100),
        )
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9-\/+_.=]+$/)
        .min(3)
        .max(1000)
        .exactOptional(),
    }),
  )
  .output(ListConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConfig = os
  .route({
    method: 'POST',
    path: '/config',
    description:
      '<p>Creates a <code>Config</code> with the specified <code>configData</code> parameters.</p> <p>Only one type of <code>configData</code> can be specified.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConfigConfigTypeConfigId = os
  .route({
    method: 'GET',
    path: '/config/{configType}/{configId}',
    description:
      '<p>Returns <code>Config</code> information.</p> <p>Only one <code>Config</code> response can be returned.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putConfigConfigTypeConfigId = os
  .route({
    method: 'PUT',
    path: '/config/{configType}/{configId}',
    description:
      '<p>Updates the <code>Config</code> used when scheduling contacts.</p> <p>Updating a <code>Config</code> will not update the execution parameters for existing future contacts scheduled with this <code>Config</code>.</p>',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteConfigConfigTypeConfigId = os
  .route({
    method: 'DELETE',
    path: '/config/{configType}/{configId}',
    description: 'Deletes a <code>Config</code>.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
