import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AgentCpuCoresListSchema,
  AgentStatusSchema,
  AntennaDownlinkConfigSchema,
  AntennaDownlinkDemodDecodeConfigSchema,
  AntennaUplinkConfigSchema,
  CapabilityArnListSchema,
  ComponentStatusDataSchema,
  ComponentVersionListSchema,
  ConfigIdResponseSchema,
  ContactIdResponseSchema,
  ContactStatusSchema,
  DataflowEdgeSchema,
  DataflowEndpointConfigSchema,
  DataflowEndpointGroupIdResponseSchema,
  DescribeContactResponseSchema,
  DescribeEphemerisResponseSchema,
  EndpointDetailsSchema,
  EphemerisIdResponseSchema,
  EphemerisStatusSchema,
  GetAgentConfigurationResponseSchema,
  GetConfigResponseSchema,
  GetDataflowEndpointGroupResponseSchema,
  GetMinuteUsageResponseSchema,
  GetMissionProfileResponseSchema,
  GetSatelliteResponseSchema,
  InstanceIdSchema,
  InstanceTypeSchema,
  IpAddressListSchema,
  KeyAliasArnSchema,
  KeyArnSchema,
  ListConfigsResponseSchema,
  ListContactsResponseSchema,
  ListDataflowEndpointGroupsResponseSchema,
  ListEphemeridesResponseSchema,
  ListGroundStationsResponseSchema,
  ListMissionProfilesResponseSchema,
  ListSatellitesResponseSchema,
  ListTagsForResourceResponseSchema,
  MissionProfileIdResponseSchema,
  OEMEphemerisSchema,
  RegisterAgentResponseSchema,
  S3RecordingConfigSchema,
  SignatureMapSchema,
  StringSchema,
  TLEEphemerisSchema,
  TagResourceResponseSchema,
  TrackingConfigSchema,
  UnboundedStringSchema,
  UntagResourceResponseSchema,
  UpdateAgentStatusResponseSchema,
  UplinkEchoConfigSchema,
  VersionStringSchema,
} from './components'

export const contract = {
  getContactContactId: oc
    .route({
      method: 'GET',
      path: '/contact/{contactId}',
      description: 'Describes an existing contact.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        contactId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeContactResponseSchema),
  deleteContactContactId: oc
    .route({
      method: 'DELETE',
      path: '/contact/{contactId}',
      description: 'Cancels a contact with a specified contact ID.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        contactId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(ContactIdResponseSchema),
  getConfig: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(ListConfigsResponseSchema),
  postConfig: oc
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
    .output(ConfigIdResponseSchema),
  getDataflowEndpointGroup: oc
    .route({
      method: 'GET',
      path: '/dataflowEndpointGroup',
      description: 'Returns a list of <code>DataflowEndpoint</code> groups.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(ListDataflowEndpointGroupsResponseSchema),
  postDataflowEndpointGroup: oc
    .route({
      method: 'POST',
      path: '/dataflowEndpointGroup',
      description:
        '<p>Creates a <code>DataflowEndpoint</code> group containing the specified list of <code>DataflowEndpoint</code> objects.</p> <p>The <code>name</code> field in each endpoint is used in your mission profile <code>DataflowEndpointConfig</code> to specify which endpoints to use during a contact.</p> <p>When a contact uses multiple <code>DataflowEndpointConfig</code> objects, each <code>Config</code> must match a <code>DataflowEndpoint</code> in the same group.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        contactPostPassDurationSeconds: z
          .int()
          .min(120)
          .max(480)
          .meta({
            description:
              'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
          })
          .exactOptional(),
        contactPrePassDurationSeconds: z
          .int()
          .min(120)
          .max(480)
          .meta({
            description:
              'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
          })
          .exactOptional(),
        endpointDetails: z
          .array(EndpointDetailsSchema)
          .min(0)
          .max(500)
          .meta({
            description: 'Endpoint details of each endpoint in the dataflow endpoint group.',
          }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags of a dataflow endpoint group.' })
          .exactOptional(),
      }),
    )
    .output(DataflowEndpointGroupIdResponseSchema),
  postEphemeris: oc
    .route({
      method: 'POST',
      path: '/ephemeris',
      description: 'Creates an Ephemeris with the specified <code>EphemerisData</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        enabled: z
          .boolean()
          .meta({
            description:
              '<p>Whether to set the ephemeris status to <code>ENABLED</code> after validation.</p> <p>Setting this to false will set the ephemeris status to <code>DISABLED</code> after validation.</p>',
          })
          .exactOptional(),
        ephemeris: z
          .object({
            oem: OEMEphemerisSchema.exactOptional(),
            tle: TLEEphemerisSchema.exactOptional(),
          })
          .meta({ description: 'Ephemeris data.' })
          .exactOptional(),
        expirationTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'An overall expiration time for the ephemeris in UTC, after which it will become <code>EXPIRED</code>.',
          })
          .exactOptional(),
        kmsKeyArn: z
          .string()
          .meta({
            description: 'The ARN of a KMS key used to encrypt the ephemeris in Ground Station.',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({
            description:
              'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
          }),
        priority: z
          .int()
          .min(1)
          .max(99999)
          .meta({
            description:
              '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
          })
          .exactOptional(),
        satelliteId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128)
          .meta({ description: 'AWS Ground Station satellite ID for this ephemeris.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags assigned to an ephemeris.' })
          .exactOptional(),
      }),
    )
    .output(EphemerisIdResponseSchema),
  getMissionprofile: oc
    .route({
      method: 'GET',
      path: '/missionprofile',
      description: 'Returns a list of mission profiles.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(ListMissionProfilesResponseSchema),
  postMissionprofile: oc
    .route({
      method: 'POST',
      path: '/missionprofile',
      description:
        '<p>Creates a mission profile.</p> <p> <code>dataflowEdges</code> is a list of lists of strings. Each lower level list of strings has two elements: a <i>from</i> ARN and a <i>to</i> ARN.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        contactPostPassDurationSeconds: z
          .int()
          .min(0)
          .max(21600)
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          })
          .exactOptional(),
        contactPrePassDurationSeconds: z
          .int()
          .min(0)
          .max(21600)
          .meta({
            description:
              'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
          })
          .exactOptional(),
        dataflowEdges: z
          .array(DataflowEdgeSchema)
          .min(0)
          .max(500)
          .meta({
            description:
              'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          }),
        minimumViableContactDurationSeconds: z
          .int()
          .min(1)
          .max(21600)
          .meta({
            description:
              'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          }),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({ description: 'Name of a mission profile.' }),
        streamsKmsKey: z
          .object({
            kmsAliasArn: z
              .intersection(KeyAliasArnSchema, z.any().meta({ description: 'KMS Alias Arn.' }))
              .exactOptional(),
            kmsKeyArn: z
              .intersection(KeyArnSchema, z.any().meta({ description: 'KMS Key Arn.' }))
              .exactOptional(),
          })
          .meta({ description: 'AWS Key Management Service (KMS) Key.' })
          .exactOptional(),
        streamsKmsRole: z
          .string()
          .meta({ description: 'Role to use for encrypting streams with KMS key.' })
          .exactOptional(),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags assigned to a mission profile.' })
          .exactOptional(),
        trackingConfigArn: z
          .string()
          .meta({ description: 'ARN of a tracking <code>Config</code>.' }),
      }),
    )
    .output(MissionProfileIdResponseSchema),
  getConfigConfigTypeConfigId: oc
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
    .output(GetConfigResponseSchema),
  putConfigConfigTypeConfigId: oc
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
    .output(ConfigIdResponseSchema),
  deleteConfigConfigTypeConfigId: oc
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
    .output(ConfigIdResponseSchema),
  getDataflowEndpointGroupDataflowEndpointGroupId: oc
    .route({
      method: 'GET',
      path: '/dataflowEndpointGroup/{dataflowEndpointGroupId}',
      description: 'Returns the dataflow endpoint group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        dataflowEndpointGroupId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(GetDataflowEndpointGroupResponseSchema),
  deleteDataflowEndpointGroupDataflowEndpointGroupId: oc
    .route({
      method: 'DELETE',
      path: '/dataflowEndpointGroup/{dataflowEndpointGroupId}',
      description: 'Deletes a dataflow endpoint group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        dataflowEndpointGroupId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DataflowEndpointGroupIdResponseSchema),
  getEphemerisEphemerisId: oc
    .route({
      method: 'GET',
      path: '/ephemeris/{ephemerisId}',
      description: 'Describes an existing ephemeris.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ephemerisId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeEphemerisResponseSchema),
  putEphemerisEphemerisId: oc
    .route({
      method: 'PUT',
      path: '/ephemeris/{ephemerisId}',
      description: 'Updates an existing ephemeris',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ephemerisId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
        enabled: z
          .boolean()
          .meta({
            description:
              'Whether the ephemeris is enabled or not. Changing this value will not require the ephemeris to be re-validated.',
          }),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({
            description:
              'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
          })
          .exactOptional(),
        priority: z
          .int()
          .min(0)
          .max(99999)
          .meta({
            description:
              '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
          })
          .exactOptional(),
      }),
    )
    .output(EphemerisIdResponseSchema),
  deleteEphemerisEphemerisId: oc
    .route({
      method: 'DELETE',
      path: '/ephemeris/{ephemerisId}',
      description: 'Deletes an ephemeris',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ephemerisId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(EphemerisIdResponseSchema),
  getMissionprofileMissionProfileId: oc
    .route({
      method: 'GET',
      path: '/missionprofile/{missionProfileId}',
      description: 'Returns a mission profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        missionProfileId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(GetMissionProfileResponseSchema),
  putMissionprofileMissionProfileId: oc
    .route({
      method: 'PUT',
      path: '/missionprofile/{missionProfileId}',
      description:
        '<p>Updates a mission profile.</p> <p>Updating a mission profile will not update the execution parameters for existing future contacts.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        missionProfileId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
        contactPostPassDurationSeconds: z
          .int()
          .min(0)
          .max(21600)
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          })
          .exactOptional(),
        contactPrePassDurationSeconds: z
          .int()
          .min(0)
          .max(21600)
          .meta({
            description:
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
          })
          .exactOptional(),
        dataflowEdges: z
          .array(DataflowEdgeSchema)
          .min(0)
          .max(500)
          .meta({
            description:
              'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          })
          .exactOptional(),
        minimumViableContactDurationSeconds: z
          .int()
          .min(1)
          .max(21600)
          .meta({
            description:
              'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          })
          .exactOptional(),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({ description: 'Name of a mission profile.' })
          .exactOptional(),
        streamsKmsKey: z
          .object({
            kmsAliasArn: z
              .intersection(KeyAliasArnSchema, z.any().meta({ description: 'KMS Alias Arn.' }))
              .exactOptional(),
            kmsKeyArn: z
              .intersection(KeyArnSchema, z.any().meta({ description: 'KMS Key Arn.' }))
              .exactOptional(),
          })
          .meta({ description: 'AWS Key Management Service (KMS) Key.' })
          .exactOptional(),
        streamsKmsRole: z
          .string()
          .meta({ description: 'Role to use for encrypting streams with KMS key.' })
          .exactOptional(),
        trackingConfigArn: z
          .string()
          .meta({ description: 'ARN of a tracking <code>Config</code>.' })
          .exactOptional(),
      }),
    )
    .output(MissionProfileIdResponseSchema),
  deleteMissionprofileMissionProfileId: oc
    .route({
      method: 'DELETE',
      path: '/missionprofile/{missionProfileId}',
      description: 'Deletes a mission profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        missionProfileId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(MissionProfileIdResponseSchema),
  getAgentAgentIdConfiguration: oc
    .route({
      method: 'GET',
      path: '/agent/{agentId}/configuration',
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p>Gets the latest configuration information for a registered agent.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        agentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(GetAgentConfigurationResponseSchema),
  postMinuteUsage: oc
    .route({
      method: 'POST',
      path: '/minute-usage',
      description: 'Returns the number of minutes used by account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        month: z
          .int()
          .min(1)
          .max(12)
          .meta({ description: 'The month being requested, with a value of 1-12.' }),
        year: z
          .int()
          .min(2018)
          .max(3000)
          .meta({ description: 'The year being requested, in the format of YYYY.' }),
      }),
    )
    .output(GetMinuteUsageResponseSchema),
  getSatelliteSatelliteId: oc
    .route({
      method: 'GET',
      path: '/satellite/{satelliteId}',
      description: 'Returns a satellite.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        satelliteId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
      }),
    )
    .output(GetSatelliteResponseSchema),
  postContacts: oc
    .route({
      method: 'POST',
      path: '/contacts',
      description:
        '<p>Returns a list of contacts.</p> <p>If <code>statusList</code> contains AVAILABLE, the request must include <code>groundStation</code>, <code>missionprofileArn</code>, and <code>satelliteArn</code>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'End time of a contact in UTC.' }),
        groundStation: z
          .string()
          .regex(/^[ a-zA-Z0-9-._:=]{4,256}$/)
          .min(4)
          .max(500)
          .meta({ description: 'Name of a ground station.' })
          .exactOptional(),
        missionProfileArn: z
          .string()
          .meta({ description: 'ARN of a mission profile.' })
          .exactOptional(),
        satelliteArn: z.string().meta({ description: 'ARN of a satellite.' }).exactOptional(),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Start time of a contact in UTC.' }),
        statusList: z
          .array(ContactStatusSchema)
          .min(0)
          .max(500)
          .meta({ description: 'Status of a contact reservation.' }),
      }),
    )
    .output(ListContactsResponseSchema),
  postEphemerides: oc
    .route({
      method: 'POST',
      path: '/ephemerides',
      description: 'List existing ephemerides.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9-\/+_.=]+$/)
          .min(3)
          .max(1000)
          .exactOptional(),
        endTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The end time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
          }),
        satelliteId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128)
          .meta({ description: 'The AWS Ground Station satellite ID to list ephemeris for.' }),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The start time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
          }),
        statusList: z
          .array(EphemerisStatusSchema)
          .min(0)
          .max(500)
          .meta({ description: 'The list of ephemeris status to return.' })
          .exactOptional(),
      }),
    )
    .output(ListEphemeridesResponseSchema),
  getGroundstation: oc
    .route({
      method: 'GET',
      path: '/groundstation',
      description: 'Returns a list of ground stations. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9-\/+_.=]+$/)
          .min(3)
          .max(1000)
          .exactOptional(),
        satelliteId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128)
          .exactOptional(),
      }),
    )
    .output(ListGroundStationsResponseSchema),
  getSatellite: oc
    .route({
      method: 'GET',
      path: '/satellite',
      description: 'Returns a list of satellites.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
    .output(ListSatellitesResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'Returns a list of tags for a specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^(arn:aws:)[\s\S]{0,1024}$/)
          .min(5)
          .max(1024),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description: 'Assigns a tag to a resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^(arn:aws:)[\s\S]{0,1024}$/)
          .min(5)
          .max(1024),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags assigned to a resource.' }),
      }),
    )
    .output(TagResourceResponseSchema),
  postAgent: oc
    .route({
      method: 'POST',
      path: '/agent',
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p> Registers a new agent with AWS Ground Station. </p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        agentDetails: z
          .object({
            agentCpuCores: z
              .intersection(
                AgentCpuCoresListSchema,
                z.any().meta({ description: 'List of CPU cores reserved for the agent.' }),
              )
              .exactOptional(),
            agentVersion: z
              .intersection(
                VersionStringSchema,
                z.any().meta({ description: 'Current agent version.' }),
              )
              .exactOptional(),
            componentVersions: z
              .intersection(
                ComponentVersionListSchema,
                z.any().meta({ description: 'List of versions being used by agent components.' }),
              )
              .exactOptional(),
            instanceId: z
              .intersection(
                InstanceIdSchema,
                z.any().meta({ description: 'ID of EC2 instance agent is running on.' }),
              )
              .exactOptional(),
            instanceType: z
              .intersection(
                InstanceTypeSchema,
                z.any().meta({ description: 'Type of EC2 instance agent is running on.' }),
              )
              .exactOptional(),
            reservedCpuCores: z
              .intersection(
                AgentCpuCoresListSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Detailed information about the agent.' }),
        discoveryData: z
          .object({
            capabilityArns: z
              .intersection(
                CapabilityArnListSchema,
                z.any().meta({ description: 'List of capabilities to associate with agent.' }),
              )
              .exactOptional(),
            privateIpAddresses: z
              .intersection(
                IpAddressListSchema,
                z
                  .any()
                  .meta({ description: 'List of private IP addresses to associate with agent.' }),
              )
              .exactOptional(),
            publicIpAddresses: z
              .intersection(
                IpAddressListSchema,
                z
                  .any()
                  .meta({ description: 'List of public IP addresses to associate with agent.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Data for agent discovery.' }),
      }),
    )
    .output(RegisterAgentResponseSchema),
  postContact: oc
    .route({
      method: 'POST',
      path: '/contact',
      description: 'Reserves a contact using specified parameters.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        endTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'End time of a contact in UTC.' }),
        groundStation: z
          .string()
          .regex(/^[ a-zA-Z0-9-._:=]{4,256}$/)
          .min(4)
          .max(500)
          .meta({ description: 'Name of a ground station.' }),
        missionProfileArn: z.string().meta({ description: 'ARN of a mission profile.' }),
        satelliteArn: z.string().meta({ description: 'ARN of a satellite' }),
        startTime: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Start time of a contact in UTC.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags assigned to a contact.' })
          .exactOptional(),
      }),
    )
    .output(ContactIdResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Deassigns a resource tag.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z
          .string()
          .regex(/^(arn:aws:)[\s\S]{0,1024}$/)
          .min(5)
          .max(1024),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(UnboundedStringSchema).min(0).max(500),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
  putAgentAgentId: oc
    .route({
      method: 'PUT',
      path: '/agent/{agentId}',
      description:
        "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p>Update the status of the agent.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        agentId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
        aggregateStatus: z
          .object({
            signatureMap: z
              .intersection(
                SignatureMapSchema,
                z.any().meta({ description: 'Sparse map of failure signatures.' }),
              )
              .exactOptional(),
            status: z
              .intersection(AgentStatusSchema, z.any().meta({ description: 'Aggregate status.' }))
              .exactOptional(),
          })
          .meta({ description: 'Aggregate status of Agent components.' }),
        componentStatuses: z
          .array(ComponentStatusDataSchema)
          .min(0)
          .max(20)
          .meta({ description: 'List of component statuses for agent.' }),
        taskId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128)
          .meta({ description: 'GUID of agent task.' }),
      }),
    )
    .output(UpdateAgentStatusResponseSchema),
}
