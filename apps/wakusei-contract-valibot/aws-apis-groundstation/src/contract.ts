import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        contactId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        contactId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
            v.minCodePoints(3),
            v.maxCodePoints(1000),
          ),
        ),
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
    .output(ConfigIdResponseSchema),
  getDataflowEndpointGroup: oc
    .route({
      method: 'GET',
      path: '/dataflowEndpointGroup',
      description: 'Returns a list of <code>DataflowEndpoint</code> groups.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
            v.minCodePoints(3),
            v.maxCodePoints(1000),
          ),
        ),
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
      v.object({
        contactPostPassDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(120), v.maxValue(480)),
            v.description(
              'Amount of time, in seconds, after a contact ends that the Ground Station Dataflow Endpoint Group will be in a <code>POSTPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>POSTPASS</code> state.',
            ),
          ),
        ),
        contactPrePassDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(120), v.maxValue(480)),
            v.description(
              'Amount of time, in seconds, before a contact starts that the Ground Station Dataflow Endpoint Group will be in a <code>PREPASS</code> state. A Ground Station Dataflow Endpoint Group State Change event will be emitted when the Dataflow Endpoint Group enters and exits the <code>PREPASS</code> state.',
            ),
          ),
        ),
        endpointDetails: v.pipe(
          v.pipe(v.array(EndpointDetailsSchema), v.minLength(0), v.maxLength(500)),
          v.description('Endpoint details of each endpoint in the dataflow endpoint group.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Tags of a dataflow endpoint group.'),
          ),
        ),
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
      v.object({
        enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>Whether to set the ephemeris status to <code>ENABLED</code> after validation.</p> <p>Setting this to false will set the ephemeris status to <code>DISABLED</code> after validation.</p>',
            ),
          ),
        ),
        ephemeris: v.optional(
          v.pipe(
            v.partial(v.object({ oem: OEMEphemerisSchema, tle: TLEEphemerisSchema })),
            v.description('Ephemeris data.'),
          ),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'An overall expiration time for the ephemeris in UTC, after which it will become <code>EXPIRED</code>.',
            ),
          ),
        ),
        kmsKeyArn: v.optional(
          v.pipe(
            v.string(),
            v.description('The ARN of a KMS key used to encrypt the ephemeris in Ground Station.'),
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description(
            'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(99999)),
            v.description(
              '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
            ),
          ),
        ),
        satelliteId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('AWS Ground Station satellite ID for this ephemeris.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Tags assigned to an ephemeris.'),
          ),
        ),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
            v.minCodePoints(3),
            v.maxCodePoints(1000),
          ),
        ),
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
      v.object({
        contactPostPassDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21600)),
            v.description(
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
            ),
          ),
        ),
        contactPrePassDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21600)),
            v.description(
              'Amount of time prior to contact start you’d like to receive a CloudWatch event indicating an upcoming pass.',
            ),
          ),
        ),
        dataflowEdges: v.pipe(
          v.pipe(v.array(DataflowEdgeSchema), v.minLength(0), v.maxLength(500)),
          v.description(
            'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
          ),
        ),
        minimumViableContactDurationSeconds: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21600)),
          v.description(
            'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Name of a mission profile.'),
        ),
        streamsKmsKey: v.optional(
          v.pipe(
            v.partial(
              v.object({
                kmsAliasArn: v.intersect([
                  KeyAliasArnSchema,
                  v.pipe(v.any(), v.description('KMS Alias Arn.')),
                ]),
                kmsKeyArn: v.intersect([
                  KeyArnSchema,
                  v.pipe(v.any(), v.description('KMS Key Arn.')),
                ]),
              }),
            ),
            v.description('AWS Key Management Service (KMS) Key.'),
          ),
        ),
        streamsKmsRole: v.optional(
          v.pipe(v.string(), v.description('Role to use for encrypting streams with KMS key.')),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Tags assigned to a mission profile.'),
          ),
        ),
        trackingConfigArn: v.pipe(
          v.string(),
          v.description('ARN of a tracking <code>Config</code>.'),
        ),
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
    .output(ConfigIdResponseSchema),
  deleteConfigConfigTypeConfigId: oc
    .route({
      method: 'DELETE',
      path: '/config/{configType}/{configId}',
      description: 'Deletes a <code>Config</code>.',
      successDescription: 'Success',
    })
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
    .output(ConfigIdResponseSchema),
  getDataflowEndpointGroupDataflowEndpointGroupId: oc
    .route({
      method: 'GET',
      path: '/dataflowEndpointGroup/{dataflowEndpointGroupId}',
      description: 'Returns the dataflow endpoint group.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        dataflowEndpointGroupId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        dataflowEndpointGroupId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        ephemerisId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        ephemerisId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        enabled: v.pipe(
          v.boolean(),
          v.description(
            'Whether the ephemeris is enabled or not. Changing this value will not require the ephemeris to be re-validated.',
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description(
              'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
            ),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(99999)),
            v.description(
              '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
            ),
          ),
        ),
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
      v.object({
        ephemerisId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        missionProfileId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        missionProfileId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        contactPostPassDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21600)),
            v.description(
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
            ),
          ),
        ),
        contactPrePassDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(21600)),
            v.description(
              'Amount of time after a contact ends that you’d like to receive a CloudWatch event indicating the pass has finished.',
            ),
          ),
        ),
        dataflowEdges: v.optional(
          v.pipe(
            v.pipe(v.array(DataflowEdgeSchema), v.minLength(0), v.maxLength(500)),
            v.description(
              'A list of lists of ARNs. Each list of ARNs is an edge, with a <i>from</i> <code>Config</code> and a <i>to</i> <code>Config</code>.',
            ),
          ),
        ),
        minimumViableContactDurationSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(21600)),
            v.description(
              'Smallest amount of time in seconds that you’d like to see for an available contact. AWS Ground Station will not present you with contacts shorter than this duration.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('Name of a mission profile.'),
          ),
        ),
        streamsKmsKey: v.optional(
          v.pipe(
            v.partial(
              v.object({
                kmsAliasArn: v.intersect([
                  KeyAliasArnSchema,
                  v.pipe(v.any(), v.description('KMS Alias Arn.')),
                ]),
                kmsKeyArn: v.intersect([
                  KeyArnSchema,
                  v.pipe(v.any(), v.description('KMS Key Arn.')),
                ]),
              }),
            ),
            v.description('AWS Key Management Service (KMS) Key.'),
          ),
        ),
        streamsKmsRole: v.optional(
          v.pipe(v.string(), v.description('Role to use for encrypting streams with KMS key.')),
        ),
        trackingConfigArn: v.optional(
          v.pipe(v.string(), v.description('ARN of a tracking <code>Config</code>.')),
        ),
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
      v.object({
        missionProfileId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        agentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        month: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12)),
          v.description('The month being requested, with a value of 1-12.'),
        ),
        year: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(2018), v.maxValue(3000)),
          v.description('The year being requested, in the format of YYYY.'),
        ),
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
      v.object({
        satelliteId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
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
      v.object({
        maxResults: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        endTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('End time of a contact in UTC.'),
        ),
        groundStation: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[ a-zA-Z0-9-._:=]{4,256}$/),
              v.minCodePoints(4),
              v.maxCodePoints(500),
            ),
            v.description('Name of a ground station.'),
          ),
        ),
        missionProfileArn: v.optional(
          v.pipe(v.string(), v.description('ARN of a mission profile.')),
        ),
        satelliteArn: v.optional(v.pipe(v.string(), v.description('ARN of a satellite.'))),
        startTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Start time of a contact in UTC.'),
        ),
        statusList: v.pipe(
          v.pipe(v.array(ContactStatusSchema), v.minLength(0), v.maxLength(500)),
          v.description('Status of a contact reservation.'),
        ),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
            v.minCodePoints(3),
            v.maxCodePoints(1000),
          ),
        ),
        endTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The end time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
          ),
        ),
        satelliteId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('The AWS Ground Station satellite ID to list ephemeris for.'),
        ),
        startTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The start time to list in UTC. The operation will return an ephemeris if its expiration time is within the time range defined by the <code>startTime</code> and <code>endTime</code>.',
          ),
        ),
        statusList: v.optional(
          v.pipe(
            v.pipe(v.array(EphemerisStatusSchema), v.minLength(0), v.maxLength(500)),
            v.description('The list of ephemeris status to return.'),
          ),
        ),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
            v.minCodePoints(3),
            v.maxCodePoints(1000),
          ),
        ),
        satelliteId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        ),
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
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
            v.minCodePoints(3),
            v.maxCodePoints(1000),
          ),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^(arn:aws:)[\s\S]{0,1024}$/),
          v.minCodePoints(5),
          v.maxCodePoints(1024),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^(arn:aws:)[\s\S]{0,1024}$/),
          v.minCodePoints(5),
          v.maxCodePoints(1024),
        ),
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description('Tags assigned to a resource.'),
        ),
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
      v.object({
        agentDetails: v.pipe(
          v.partial(
            v.object({
              agentCpuCores: v.intersect([
                AgentCpuCoresListSchema,
                v.pipe(v.any(), v.description('List of CPU cores reserved for the agent.')),
              ]),
              agentVersion: v.intersect([
                VersionStringSchema,
                v.pipe(v.any(), v.description('Current agent version.')),
              ]),
              componentVersions: v.intersect([
                ComponentVersionListSchema,
                v.pipe(v.any(), v.description('List of versions being used by agent components.')),
              ]),
              instanceId: v.intersect([
                InstanceIdSchema,
                v.pipe(v.any(), v.description('ID of EC2 instance agent is running on.')),
              ]),
              instanceType: v.intersect([
                InstanceTypeSchema,
                v.pipe(v.any(), v.description('Type of EC2 instance agent is running on.')),
              ]),
              reservedCpuCores: v.intersect([
                AgentCpuCoresListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Detailed information about the agent.'),
        ),
        discoveryData: v.pipe(
          v.partial(
            v.object({
              capabilityArns: v.intersect([
                CapabilityArnListSchema,
                v.pipe(v.any(), v.description('List of capabilities to associate with agent.')),
              ]),
              privateIpAddresses: v.intersect([
                IpAddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('List of private IP addresses to associate with agent.'),
                ),
              ]),
              publicIpAddresses: v.intersect([
                IpAddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('List of public IP addresses to associate with agent.'),
                ),
              ]),
            }),
          ),
          v.description('Data for agent discovery.'),
        ),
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
      v.object({
        endTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('End time of a contact in UTC.'),
        ),
        groundStation: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[ a-zA-Z0-9-._:=]{4,256}$/),
            v.minCodePoints(4),
            v.maxCodePoints(500),
          ),
          v.description('Name of a ground station.'),
        ),
        missionProfileArn: v.pipe(v.string(), v.description('ARN of a mission profile.')),
        satelliteArn: v.pipe(v.string(), v.description('ARN of a satellite')),
        startTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Start time of a contact in UTC.'),
        ),
        tags: v.optional(
          v.pipe(v.record(v.string(), StringSchema), v.description('Tags assigned to a contact.')),
        ),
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
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^(arn:aws:)[\s\S]{0,1024}$/),
          v.minCodePoints(5),
          v.maxCodePoints(1024),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(UnboundedStringSchema),
          v.minLength(0),
          v.maxLength(500),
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
      v.object({
        agentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        aggregateStatus: v.pipe(
          v.partial(
            v.object({
              signatureMap: v.intersect([
                SignatureMapSchema,
                v.pipe(v.any(), v.description('Sparse map of failure signatures.')),
              ]),
              status: v.intersect([
                AgentStatusSchema,
                v.pipe(v.any(), v.description('Aggregate status.')),
              ]),
            }),
          ),
          v.description('Aggregate status of Agent components.'),
        ),
        componentStatuses: v.pipe(
          v.pipe(v.array(ComponentStatusDataSchema), v.minLength(0), v.maxLength(20)),
          v.description('List of component statuses for agent.'),
        ),
        taskId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('GUID of agent task.'),
        ),
      }),
    )
    .output(UpdateAgentStatusResponseSchema),
}
