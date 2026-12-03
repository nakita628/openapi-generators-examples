import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddBridgeOutputRequestSchema,
  AddBridgeOutputsResponseSchema,
  AddBridgeSourceRequestSchema,
  AddBridgeSourcesResponseSchema,
  AddFlowMediaStreamsResponseSchema,
  AddFlowOutputsResponseSchema,
  AddFlowSourcesResponseSchema,
  AddFlowVpcInterfacesResponseSchema,
  AddMediaStreamRequestSchema,
  AddOutputRequestSchema,
  AlgorithmSchema,
  CreateBridgeResponseSchema,
  CreateFlowResponseSchema,
  CreateGatewayResponseSchema,
  DeleteBridgeResponseSchema,
  DeleteFlowResponseSchema,
  DeleteGatewayResponseSchema,
  DeregisterGatewayInstanceResponseSchema,
  DescribeBridgeResponseSchema,
  DescribeFlowResponseSchema,
  DescribeGatewayInstanceResponseSchema,
  DescribeGatewayResponseSchema,
  DescribeOfferingResponseSchema,
  DescribeReservationResponseSchema,
  EncryptionSchema,
  FailoverModeSchema,
  FmtpRequestSchema,
  GatewayNetworkSchema,
  GrantEntitlementRequestSchema,
  GrantFlowEntitlementsResponseSchema,
  IntegerSchema,
  KeyTypeSchema,
  ListBridgesResponseSchema,
  ListEntitlementsResponseSchema,
  ListFlowsResponseSchema,
  ListGatewayInstancesResponseSchema,
  ListGatewaysResponseSchema,
  ListOfMediaStreamSourceConfigurationRequestSchema,
  ListOfferingsResponseSchema,
  ListReservationsResponseSchema,
  ListTagsForResourceResponseSchema,
  MaintenanceDaySchema,
  MediaStreamOutputConfigurationRequestSchema,
  MediaStreamSourceConfigurationRequestSchema,
  ProtocolSchema,
  PurchaseOfferingResponseSchema,
  RemoveBridgeOutputResponseSchema,
  RemoveBridgeSourceResponseSchema,
  RemoveFlowMediaStreamResponseSchema,
  RemoveFlowOutputResponseSchema,
  RemoveFlowSourceResponseSchema,
  RemoveFlowVpcInterfaceResponseSchema,
  RevokeFlowEntitlementResponseSchema,
  SetGatewayBridgeSourceRequestSchema,
  SetSourceRequestSchema,
  SourcePrioritySchema,
  StartFlowResponseSchema,
  StateSchema,
  StopFlowResponseSchema,
  StringSchema,
  UpdateBridgeOutputResponseSchema,
  UpdateBridgeResponseSchema,
  UpdateBridgeSourceResponseSchema,
  UpdateBridgeStateResponseSchema,
  UpdateFlowEntitlementResponseSchema,
  UpdateFlowMediaStreamResponseSchema,
  UpdateFlowOutputResponseSchema,
  UpdateFlowResponseSchema,
  UpdateFlowSourceResponseSchema,
  UpdateGatewayInstanceResponseSchema,
  VpcInterfaceAttachmentSchema,
  VpcInterfaceRequestSchema,
} from './components'

export const contract = {
  postV1BridgesBridgeArnOutputs: oc
    .route({
      method: 'POST',
      path: '/v1/bridges/{bridgeArn}/outputs',
      description: 'Adds outputs to an existing bridge.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        bridgeArn: v.string(),
        outputs: v.pipe(
          v.array(AddBridgeOutputRequestSchema),
          v.description('The outputs that you want to add to this bridge.'),
        ),
      }),
    )
    .output(AddBridgeOutputsResponseSchema),
  postV1BridgesBridgeArnSources: oc
    .route({
      method: 'POST',
      path: '/v1/bridges/{bridgeArn}/sources',
      description: 'Adds sources to an existing bridge.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        bridgeArn: v.string(),
        sources: v.pipe(
          v.array(AddBridgeSourceRequestSchema),
          v.description('The sources that you want to add to this bridge.'),
        ),
      }),
    )
    .output(AddBridgeSourcesResponseSchema),
  postV1FlowsFlowArnMediaStreams: oc
    .route({
      method: 'POST',
      path: '/v1/flows/{flowArn}/mediaStreams',
      description:
        'Adds media streams to an existing flow. After you add a media stream to a flow, you can associate it with a source and/or an output that uses the ST 2110 JPEG XS or CDI protocol.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        flowArn: v.string(),
        mediaStreams: v.pipe(
          v.array(AddMediaStreamRequestSchema),
          v.description('The media streams that you want to add to the flow.'),
        ),
      }),
    )
    .output(AddFlowMediaStreamsResponseSchema),
  postV1FlowsFlowArnOutputs: oc
    .route({
      method: 'POST',
      path: '/v1/flows/{flowArn}/outputs',
      description: 'Adds outputs to an existing flow. You can create up to 50 outputs per flow.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        flowArn: v.string(),
        outputs: v.pipe(
          v.array(AddOutputRequestSchema),
          v.description('A list of outputs that you want to add.'),
        ),
      }),
    )
    .output(AddFlowOutputsResponseSchema),
  postV1FlowsFlowArnSource: oc
    .route({
      method: 'POST',
      path: '/v1/flows/{flowArn}/source',
      description: 'Adds Sources to flow',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        flowArn: v.string(),
        sources: v.pipe(
          v.array(SetSourceRequestSchema),
          v.description('A list of sources that you want to add.'),
        ),
      }),
    )
    .output(AddFlowSourcesResponseSchema),
  postV1FlowsFlowArnVpcInterfaces: oc
    .route({
      method: 'POST',
      path: '/v1/flows/{flowArn}/vpcInterfaces',
      description: 'Adds VPC interfaces to flow',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        flowArn: v.string(),
        vpcInterfaces: v.pipe(
          v.array(VpcInterfaceRequestSchema),
          v.description('A list of VPC interfaces that you want to add.'),
        ),
      }),
    )
    .output(AddFlowVpcInterfacesResponseSchema),
  getV1Bridges: oc
    .route({
      method: 'GET',
      path: '/v1/bridges',
      description:
        'Displays a list of bridges that are associated with this account and an optionally specified Arn. This request returns a paginated result.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        filterArn: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListBridgesResponseSchema),
  postV1Bridges: oc
    .route({
      method: 'POST',
      path: '/v1/bridges',
      description: 'Creates a new bridge. The request must include one source.',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        egressGatewayBridge: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The maximum expected bitrate (in bps).')),
                ]),
              }),
            ),
            v.description(
              'Create a bridge with the egress bridge type. An egress bridge is a cloud-to-ground bridge. The content comes from an existing MediaConnect flow and is delivered to your premises.',
            ),
          ),
        ),
        ingressGatewayBridge: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The maximum expected bitrate (in bps).')),
                ]),
                MaxOutputs: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The maximum number of expected outputs.')),
                ]),
              }),
            ),
            v.description(
              'Create a bridge with the ingress bridge type. An ingress bridge is a ground-to-cloud bridge. The content originates at your premises and is delivered to the cloud.',
            ),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the bridge. This name can not be modified after the bridge is created.',
          ),
        ),
        outputs: v.optional(
          v.pipe(
            v.array(AddBridgeOutputRequestSchema),
            v.description('The outputs that you want to add to this bridge.'),
          ),
        ),
        placementArn: v.pipe(
          v.string(),
          v.description('The bridge placement Amazon Resource Number (ARN).'),
        ),
        sourceFailoverConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FailoverMode: v.intersect([
                  FailoverModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
                    ),
                  ),
                ]),
                RecoveryWindow: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Search window time to look for dash-7 packets')),
                ]),
                SourcePriority: v.intersect([
                  SourcePrioritySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
                    ),
                  ),
                ]),
                State: v.intersect([StateSchema, v.any()]),
              }),
            ),
            v.description('The settings for source failover.'),
          ),
        ),
        sources: v.pipe(
          v.array(AddBridgeSourceRequestSchema),
          v.description('The sources that you want to add to this bridge.'),
        ),
      }),
    )
    .output(CreateBridgeResponseSchema),
  getV1Flows: oc
    .route({
      method: 'GET',
      path: '/v1/flows',
      description:
        'Displays a list of flows that are associated with this account. This request returns a paginated result.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListFlowsResponseSchema),
  postV1Flows: oc
    .route({
      method: 'POST',
      path: '/v1/flows',
      description:
        'Creates a new flow. The request must include one source. The request optionally can include outputs (up to 50) and entitlements (up to 50).',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        availabilityZone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS Region.',
            ),
          ),
        ),
        entitlements: v.optional(
          v.pipe(
            v.array(GrantEntitlementRequestSchema),
            v.description('The entitlements that you want to grant on a flow.'),
          ),
        ),
        mediaStreams: v.optional(
          v.pipe(
            v.array(AddMediaStreamRequestSchema),
            v.description(
              'The media streams that you want to add to the flow. You can associate these media streams with sources and outputs on the flow.',
            ),
          ),
        ),
        name: v.pipe(v.string(), v.description('The name of the flow.')),
        outputs: v.optional(
          v.pipe(
            v.array(AddOutputRequestSchema),
            v.description('The outputs that you want to add to this flow.'),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Decryption: v.intersect([
                  EncryptionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of encryption that is used on the content ingested from this source. Allowable encryption types: static-key.',
                    ),
                  ),
                ]),
                Description: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
                    ),
                  ),
                ]),
                EntitlementArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
                    ),
                  ),
                ]),
                IngestPort: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The port that the flow will be listening on for incoming content.',
                    ),
                  ),
                ]),
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
                    ),
                  ),
                ]),
                MaxLatency: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
                    ),
                  ),
                ]),
                MaxSyncBuffer: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The size of the buffer (in milliseconds) to use to sync incoming source data.',
                    ),
                  ),
                ]),
                MediaStreamSourceConfigurations: v.intersect([
                  ListOfMediaStreamSourceConfigurationRequestSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The media streams that are associated with the source, and the parameters for those associations.',
                    ),
                  ),
                ]),
                MinLatency: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
                    ),
                  ),
                ]),
                Name: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The name of the source.')),
                ]),
                Protocol: v.intersect([
                  ProtocolSchema,
                  v.pipe(v.any(), v.description('The protocol that is used by the source.')),
                ]),
                SenderControlPort: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The port that the flow uses to send outbound requests to initiate connection with the sender.',
                    ),
                  ),
                ]),
                SenderIpAddress: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The IP address that the flow communicates with to initiate connection with the sender.',
                    ),
                  ),
                ]),
                SourceListenerAddress: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('Source IP or domain name for SRT-caller protocol.'),
                  ),
                ]),
                SourceListenerPort: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Source port for SRT-caller protocol.')),
                ]),
                StreamId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
                    ),
                  ),
                ]),
                VpcInterfaceName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the VPC interface to use for this source.'),
                  ),
                ]),
                WhitelistCidr: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
                    ),
                  ),
                ]),
                GatewayBridgeSource: v.intersect([
                  SetGatewayBridgeSourceRequestSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The source configuration for cloud flows receiving a stream from a bridge.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The settings for the source of the flow.'),
          ),
        ),
        sourceFailoverConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FailoverMode: v.intersect([
                  FailoverModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
                    ),
                  ),
                ]),
                RecoveryWindow: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Search window time to look for dash-7 packets')),
                ]),
                SourcePriority: v.intersect([
                  SourcePrioritySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
                    ),
                  ),
                ]),
                State: v.intersect([StateSchema, v.any()]),
              }),
            ),
            v.description('The settings for source failover.'),
          ),
        ),
        sources: v.optional(v.pipe(v.array(SetSourceRequestSchema), v.description(''))),
        vpcInterfaces: v.optional(
          v.pipe(
            v.array(VpcInterfaceRequestSchema),
            v.description('The VPC interfaces you want on the flow.'),
          ),
        ),
        maintenance: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MaintenanceDay: v.intersect([
                  MaintenanceDaySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
                    ),
                  ),
                ]),
                MaintenanceStartHour: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Create maintenance setting for a flow'),
          ),
        ),
      }),
    )
    .output(CreateFlowResponseSchema),
  getV1Gateways: oc
    .route({
      method: 'GET',
      path: '/v1/gateways',
      description:
        'Displays a list of gateways that are associated with this account. This request returns a paginated result.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListGatewaysResponseSchema),
  postV1Gateways: oc
    .route({
      method: 'POST',
      path: '/v1/gateways',
      description:
        'Creates a new gateway. The request must include at least one network (up to 4).',
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        egressCidrBlocks: v.pipe(
          v.array(StringSchema),
          v.description(
            'The range of IP addresses that are allowed to contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the gateway. This name can not be modified after the gateway is created.',
          ),
        ),
        networks: v.pipe(
          v.array(GatewayNetworkSchema),
          v.description('The list of networks that you want to add.'),
        ),
      }),
    )
    .output(CreateGatewayResponseSchema),
  getV1BridgesBridgeArn: oc
    .route({
      method: 'GET',
      path: '/v1/bridges/{bridgeArn}',
      description: 'Displays the details of a bridge.',
      successDescription: 'Success',
    })
    .input(v.object({ bridgeArn: v.string() }))
    .output(DescribeBridgeResponseSchema),
  putV1BridgesBridgeArn: oc
    .route({
      method: 'PUT',
      path: '/v1/bridges/{bridgeArn}',
      description: 'Updates the bridge',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        bridgeArn: v.string(),
        egressGatewayBridge: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Update an existing egress-type bridge.')),
                ]),
              }),
            ),
            v.description(''),
          ),
        ),
        ingressGatewayBridge: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The maximum expected bitrate (in bps).')),
                ]),
                MaxOutputs: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The maximum number of expected outputs.')),
                ]),
              }),
            ),
            v.description(''),
          ),
        ),
        sourceFailoverConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FailoverMode: v.intersect([
                  FailoverModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
                    ),
                  ),
                ]),
                RecoveryWindow: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Recovery window time to look for dash-7 packets')),
                ]),
                SourcePriority: v.intersect([
                  SourcePrioritySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
                    ),
                  ),
                ]),
                State: v.intersect([StateSchema, v.any()]),
              }),
            ),
            v.description('The settings for source failover.'),
          ),
        ),
      }),
    )
    .output(UpdateBridgeResponseSchema),
  deleteV1BridgesBridgeArn: oc
    .route({
      method: 'DELETE',
      path: '/v1/bridges/{bridgeArn}',
      description: 'Deletes a bridge. Before you can delete a bridge, you must stop the bridge.',
      successDescription: 'Success',
    })
    .input(v.object({ bridgeArn: v.string() }))
    .output(DeleteBridgeResponseSchema),
  getV1FlowsFlowArn: oc
    .route({
      method: 'GET',
      path: '/v1/flows/{flowArn}',
      description:
        'Displays the details of a flow. The response includes the flow ARN, name, and Availability Zone, as well as details about the source, outputs, and entitlements.',
      successDescription: 'Success',
    })
    .input(v.object({ flowArn: v.string() }))
    .output(DescribeFlowResponseSchema),
  putV1FlowsFlowArn: oc
    .route({
      method: 'PUT',
      path: '/v1/flows/{flowArn}',
      description: 'Updates flow',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        flowArn: v.string(),
        sourceFailoverConfig: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FailoverMode: v.intersect([
                  FailoverModeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
                    ),
                  ),
                ]),
                RecoveryWindow: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('Recovery window time to look for dash-7 packets')),
                ]),
                SourcePriority: v.intersect([
                  SourcePrioritySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
                    ),
                  ),
                ]),
                State: v.intersect([StateSchema, v.any()]),
              }),
            ),
            v.description('The settings for source failover.'),
          ),
        ),
        maintenance: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MaintenanceDay: v.intersect([
                  MaintenanceDaySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A day of a week when the maintenance will happen. use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
                    ),
                  ),
                ]),
                MaintenanceScheduledDate: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
                    ),
                  ),
                ]),
                MaintenanceStartHour: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Update maintenance setting for a flow'),
          ),
        ),
      }),
    )
    .output(UpdateFlowResponseSchema),
  deleteV1FlowsFlowArn: oc
    .route({
      method: 'DELETE',
      path: '/v1/flows/{flowArn}',
      description: 'Deletes a flow. Before you can delete a flow, you must stop the flow.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(v.object({ flowArn: v.string() }))
    .output(DeleteFlowResponseSchema),
  getV1GatewaysGatewayArn: oc
    .route({
      method: 'GET',
      path: '/v1/gateways/{gatewayArn}',
      description:
        'Displays the details of a gateway. The response includes the gateway ARN, name, and CIDR blocks, as well as details about the networks.',
      successDescription: 'Success',
    })
    .input(v.object({ gatewayArn: v.string() }))
    .output(DescribeGatewayResponseSchema),
  deleteV1GatewaysGatewayArn: oc
    .route({
      method: 'DELETE',
      path: '/v1/gateways/{gatewayArn}',
      description:
        'Deletes a gateway. Before you can delete a gateway, you must deregister its instances and delete its bridges.',
      successDescription: 'Success',
    })
    .input(v.object({ gatewayArn: v.string() }))
    .output(DeleteGatewayResponseSchema),
  getV1GatewayInstancesGatewayInstanceArn: oc
    .route({
      method: 'GET',
      path: '/v1/gateway-instances/{gatewayInstanceArn}',
      description: 'Displays the details of an instance.',
      successDescription: 'Success',
    })
    .input(v.object({ gatewayInstanceArn: v.string() }))
    .output(DescribeGatewayInstanceResponseSchema),
  putV1GatewayInstancesGatewayInstanceArn: oc
    .route({
      method: 'PUT',
      path: '/v1/gateway-instances/{gatewayInstanceArn}',
      description: 'Updates the configuration of an existing Gateway Instance.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        gatewayInstanceArn: v.string(),
        bridgePlacement: v.optional(
          v.pipe(
            v.picklist(['AVAILABLE', 'LOCKED']),
            v.description(
              'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateGatewayInstanceResponseSchema),
  deleteV1GatewayInstancesGatewayInstanceArn: oc
    .route({
      method: 'DELETE',
      path: '/v1/gateway-instances/{gatewayInstanceArn}',
      description:
        'Deregisters an instance. Before you deregister an instance, all bridges running on the instance must be stopped. If you want to deregister an instance without stopping the bridges, you must use the --force option.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        gatewayInstanceArn: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DeregisterGatewayInstanceResponseSchema),
  getV1OfferingsOfferingArn: oc
    .route({
      method: 'GET',
      path: '/v1/offerings/{offeringArn}',
      description:
        'Displays the details of an offering. The response includes the offering description, duration, outbound bandwidth, price, and Amazon Resource Name (ARN).',
      successDescription: 'Success',
    })
    .input(v.object({ offeringArn: v.string() }))
    .output(DescribeOfferingResponseSchema),
  postV1OfferingsOfferingArn: oc
    .route({
      method: 'POST',
      path: '/v1/offerings/{offeringArn}',
      description:
        "Submits a request to purchase an offering. If you already have an active reservation, you can't purchase another offering.",
      successStatus: 201,
      successDescription: 'Success',
    })
    .input(
      v.object({
        offeringArn: v.string(),
        reservationName: v.pipe(
          v.string(),
          v.description('The name that you want to use for the reservation.'),
        ),
        start: v.pipe(
          v.string(),
          v.description(
            "The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC). You can specify any date and time between 12:00am on the first day of the current month to the current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.",
          ),
        ),
      }),
    )
    .output(PurchaseOfferingResponseSchema),
  getV1ReservationsReservationArn: oc
    .route({
      method: 'GET',
      path: '/v1/reservations/{reservationArn}',
      description:
        'Displays the details of a reservation. The response includes the reservation name, state, start date and time, and the details of the offering that make up the rest of the reservation (such as price, duration, and outbound bandwidth).',
      successDescription: 'Success',
    })
    .input(v.object({ reservationArn: v.string() }))
    .output(DescribeReservationResponseSchema),
  postV1FlowsFlowArnEntitlements: oc
    .route({
      method: 'POST',
      path: '/v1/flows/{flowArn}/entitlements',
      description: 'Grants entitlements to an existing flow.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        flowArn: v.string(),
        entitlements: v.pipe(
          v.array(GrantEntitlementRequestSchema),
          v.description('The list of entitlements that you want to grant.'),
        ),
      }),
    )
    .output(GrantFlowEntitlementsResponseSchema),
  getV1Entitlements: oc
    .route({
      method: 'GET',
      path: '/v1/entitlements',
      description:
        'Displays a list of all entitlements that have been granted to this account. This request returns 20 results per page.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListEntitlementsResponseSchema),
  getV1GatewayInstances: oc
    .route({
      method: 'GET',
      path: '/v1/gateway-instances',
      description:
        'Displays a list of instances associated with the AWS account. This request returns a paginated result. You can use the filterArn property to display only the instances associated with the selected Gateway Amazon Resource Name (ARN).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        filterArn: v.optional(v.string()),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListGatewayInstancesResponseSchema),
  getV1Offerings: oc
    .route({
      method: 'GET',
      path: '/v1/offerings',
      description:
        "Displays a list of all offerings that are available to this account in the current AWS Region. If you have an active reservation (which means you've purchased an offering that has already started and hasn't expired yet), your account isn't eligible for other offerings.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListOfferingsResponseSchema),
  getV1Reservations: oc
    .route({
      method: 'GET',
      path: '/v1/reservations',
      description:
        'Displays a list of all reservations that have been purchased by this account in the current AWS Region. This list includes all reservations in all states (such as active and expired).',
      successDescription: 'Success',
    })
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        nextToken: v.optional(v.string()),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListReservationsResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description: 'List all tags on an AWS Elemental MediaConnect resource',
      successDescription: 'Success',
    })
    .input(v.object({ resourceArn: v.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        'Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource are not specified in the request parameters, they are not changed. When a resource is deleted, the tags associated with that resource are deleted as well.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        tags: v.pipe(
          v.record(v.string(), StringSchema),
          v.description(
            'A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
          ),
        ),
      }),
    ),
  putV1BridgesBridgeArnOutputsOutputName: oc
    .route({
      method: 'PUT',
      path: '/v1/bridges/{bridgeArn}/outputs/{outputName}',
      description: 'Updates an existing bridge output.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        bridgeArn: v.string(),
        outputName: v.string(),
        networkOutput: v.optional(
          v.pipe(
            v.partial(
              v.object({
                IpAddress: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The network output IP Address.')),
                ]),
                NetworkName: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description("The network output's gateway network name.")),
                ]),
                Port: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The network output port.')),
                ]),
                Protocol: v.intersect([
                  ProtocolSchema,
                  v.pipe(v.any(), v.description('The network output protocol.')),
                ]),
                Ttl: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The network output TTL.')),
                ]),
              }),
            ),
            v.description('Update an existing network output.'),
          ),
        ),
      }),
    )
    .output(UpdateBridgeOutputResponseSchema),
  deleteV1BridgesBridgeArnOutputsOutputName: oc
    .route({
      method: 'DELETE',
      path: '/v1/bridges/{bridgeArn}/outputs/{outputName}',
      description: 'Removes an output from a bridge.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(v.object({ bridgeArn: v.string(), outputName: v.string() }))
    .output(RemoveBridgeOutputResponseSchema),
  putV1BridgesBridgeArnSourcesSourceName: oc
    .route({
      method: 'PUT',
      path: '/v1/bridges/{bridgeArn}/sources/{sourceName}',
      description: 'Updates an existing bridge source.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        bridgeArn: v.string(),
        sourceName: v.string(),
        flowSource: v.optional(
          v.pipe(
            v.partial(
              v.object({
                FlowArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The ARN of the cloud flow to use as a source of this bridge.'),
                  ),
                ]),
                FlowVpcInterfaceAttachment: v.intersect([
                  VpcInterfaceAttachmentSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the VPC interface attachment to use for this source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Update the flow source of the bridge.'),
          ),
        ),
        networkSource: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MulticastIp: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The network source multicast IP.')),
                ]),
                NetworkName: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description("The network source's gateway network name.")),
                ]),
                Port: v.intersect([
                  IntegerSchema,
                  v.pipe(v.any(), v.description('The network source port.')),
                ]),
                Protocol: v.intersect([
                  ProtocolSchema,
                  v.pipe(v.any(), v.description('The network source protocol.')),
                ]),
              }),
            ),
            v.description('Update the network source of the bridge.'),
          ),
        ),
      }),
    )
    .output(UpdateBridgeSourceResponseSchema),
  deleteV1BridgesBridgeArnSourcesSourceName: oc
    .route({
      method: 'DELETE',
      path: '/v1/bridges/{bridgeArn}/sources/{sourceName}',
      description: 'Removes a source from a bridge.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(v.object({ bridgeArn: v.string(), sourceName: v.string() }))
    .output(RemoveBridgeSourceResponseSchema),
  putV1FlowsFlowArnMediaStreamsMediaStreamName: oc
    .route({
      method: 'PUT',
      path: '/v1/flows/{flowArn}/mediaStreams/{mediaStreamName}',
      description: 'Updates an existing media stream.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        flowArn: v.string(),
        mediaStreamName: v.string(),
        attributes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Fmtp: v.intersect([
                  FmtpRequestSchema,
                  v.pipe(
                    v.any(),
                    v.description('The settings that you want to use to define the media stream.'),
                  ),
                ]),
                Lang: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The audio language, in a format that is recognized by the receiver.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Attributes that are related to the media stream.'),
          ),
        ),
        clockRate: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Description'))),
        mediaStreamType: v.optional(
          v.pipe(
            v.picklist(['video', 'audio', 'ancillary-data']),
            v.description('The type of media stream.'),
          ),
        ),
        videoFormat: v.optional(v.pipe(v.string(), v.description('The resolution of the video.'))),
      }),
    )
    .output(UpdateFlowMediaStreamResponseSchema),
  deleteV1FlowsFlowArnMediaStreamsMediaStreamName: oc
    .route({
      method: 'DELETE',
      path: '/v1/flows/{flowArn}/mediaStreams/{mediaStreamName}',
      description:
        'Removes a media stream from a flow. This action is only available if the media stream is not associated with a source or output.',
      successDescription: 'Success',
    })
    .input(v.object({ flowArn: v.string(), mediaStreamName: v.string() }))
    .output(RemoveFlowMediaStreamResponseSchema),
  putV1FlowsFlowArnOutputsOutputArn: oc
    .route({
      method: 'PUT',
      path: '/v1/flows/{flowArn}/outputs/{outputArn}',
      description: 'Updates an existing flow output.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        flowArn: v.string(),
        outputArn: v.string(),
        cidrAllowList: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
            ),
          ),
        ),
        destination: v.optional(
          v.pipe(v.string(), v.description('The IP address where you want to send the output.')),
        ),
        encryption: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Algorithm: v.intersect([
                  AlgorithmSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
                    ),
                  ),
                ]),
                ConstantInitializationVector: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
                    ),
                  ),
                ]),
                DeviceId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                KeyType: v.intersect([
                  KeyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
                    ),
                  ),
                ]),
                Region: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                ResourceId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                RoleArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
                    ),
                  ),
                ]),
                SecretArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
                    ),
                  ),
                ]),
                Url: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about the encryption of the flow.'),
          ),
        ),
        maxLatency: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
            ),
          ),
        ),
        mediaStreamOutputConfigurations: v.optional(
          v.pipe(
            v.array(MediaStreamOutputConfigurationRequestSchema),
            v.description(
              'The media streams that are associated with the output, and the parameters for those associations.',
            ),
          ),
        ),
        minLatency: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
            ),
          ),
        ),
        port: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The port to use when content is distributed to this output.'),
          ),
        ),
        protocol: v.optional(
          v.pipe(
            v.picklist([
              'zixi-push',
              'rtp-fec',
              'rtp',
              'zixi-pull',
              'rist',
              'st2110-jpegxs',
              'cdi',
              'srt-listener',
              'srt-caller',
              'fujitsu-qos',
              'udp',
            ]),
            v.description('The protocol to use for the output.'),
          ),
        ),
        remoteId: v.optional(
          v.pipe(v.string(), v.description('The remote ID for the Zixi-pull stream.')),
        ),
        senderControlPort: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
            ),
          ),
        ),
        senderIpAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The IP address that the flow communicates with to initiate connection with the sender.',
            ),
          ),
        ),
        smoothingLatency: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
            ),
          ),
        ),
        streamId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
            ),
          ),
        ),
        vpcInterfaceAttachment: v.optional(
          v.pipe(
            v.partial(
              v.object({
                VpcInterfaceName: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description('The name of the VPC interface to use for this resource.'),
                  ),
                ]),
              }),
            ),
            v.description('The settings for attaching a VPC interface to an resource.'),
          ),
        ),
      }),
    )
    .output(UpdateFlowOutputResponseSchema),
  deleteV1FlowsFlowArnOutputsOutputArn: oc
    .route({
      method: 'DELETE',
      path: '/v1/flows/{flowArn}/outputs/{outputArn}',
      description:
        'Removes an output from an existing flow. This request can be made only on an output that does not have an entitlement associated with it. If the output has an entitlement, you must revoke the entitlement instead. When an entitlement is revoked from a flow, the service automatically removes the associated output.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(v.object({ flowArn: v.string(), outputArn: v.string() }))
    .output(RemoveFlowOutputResponseSchema),
  putV1FlowsFlowArnSourceSourceArn: oc
    .route({
      method: 'PUT',
      path: '/v1/flows/{flowArn}/source/{sourceArn}',
      description: 'Updates the source of a flow.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        flowArn: v.string(),
        sourceArn: v.string(),
        decryption: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Algorithm: v.intersect([
                  AlgorithmSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
                    ),
                  ),
                ]),
                ConstantInitializationVector: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
                    ),
                  ),
                ]),
                DeviceId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                KeyType: v.intersect([
                  KeyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
                    ),
                  ),
                ]),
                Region: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                ResourceId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                RoleArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
                    ),
                  ),
                ]),
                SecretArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
                    ),
                  ),
                ]),
                Url: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about the encryption of the flow.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
            ),
          ),
        ),
        entitlementArn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
            ),
          ),
        ),
        ingestPort: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The port that the flow will be listening on for incoming content.'),
          ),
        ),
        maxBitrate: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.'),
          ),
        ),
        maxLatency: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
            ),
          ),
        ),
        maxSyncBuffer: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The size of the buffer (in milliseconds) to use to sync incoming source data.',
            ),
          ),
        ),
        mediaStreamSourceConfigurations: v.optional(
          v.pipe(
            v.array(MediaStreamSourceConfigurationRequestSchema),
            v.description(
              'The media streams that are associated with the source, and the parameters for those associations.',
            ),
          ),
        ),
        minLatency: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
            ),
          ),
        ),
        protocol: v.optional(
          v.pipe(
            v.picklist([
              'zixi-push',
              'rtp-fec',
              'rtp',
              'zixi-pull',
              'rist',
              'st2110-jpegxs',
              'cdi',
              'srt-listener',
              'srt-caller',
              'fujitsu-qos',
              'udp',
            ]),
            v.description('The protocol that is used by the source.'),
          ),
        ),
        senderControlPort: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
            ),
          ),
        ),
        senderIpAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The IP address that the flow communicates with to initiate connection with the sender.',
            ),
          ),
        ),
        sourceListenerAddress: v.optional(
          v.pipe(v.string(), v.description('Source IP or domain name for SRT-caller protocol.')),
        ),
        sourceListenerPort: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Source port for SRT-caller protocol.'),
          ),
        ),
        streamId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
            ),
          ),
        ),
        vpcInterfaceName: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the VPC interface to use for this source.'),
          ),
        ),
        whitelistCidr: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
            ),
          ),
        ),
        gatewayBridgeSource: v.optional(
          v.pipe(
            v.partial(
              v.object({
                BridgeArn: v.intersect([
                  StringSchema,
                  v.pipe(v.any(), v.description('The ARN of the bridge feeding this flow.')),
                ]),
                VpcInterfaceAttachment: v.intersect([
                  VpcInterfaceAttachmentSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The name of the VPC interface attachment to use for this bridge source.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The source configuration for cloud flows receiving a stream from a bridge.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateFlowSourceResponseSchema),
  deleteV1FlowsFlowArnSourceSourceArn: oc
    .route({
      method: 'DELETE',
      path: '/v1/flows/{flowArn}/source/{sourceArn}',
      description:
        'Removes a source from an existing flow. This request can be made only if there is more than one source on the flow.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(v.object({ flowArn: v.string(), sourceArn: v.string() }))
    .output(RemoveFlowSourceResponseSchema),
  deleteV1FlowsFlowArnVpcInterfacesVpcInterfaceName: oc
    .route({
      method: 'DELETE',
      path: '/v1/flows/{flowArn}/vpcInterfaces/{vpcInterfaceName}',
      description:
        'Removes a VPC Interface from an existing flow. This request can be made only on a VPC interface that does not have a Source or Output associated with it. If the VPC interface is referenced by a Source or Output, you must first delete or update the Source or Output to no longer reference the VPC interface.',
      successDescription: 'Success',
    })
    .input(v.object({ flowArn: v.string(), vpcInterfaceName: v.string() }))
    .output(RemoveFlowVpcInterfaceResponseSchema),
  putV1FlowsFlowArnEntitlementsEntitlementArn: oc
    .route({
      method: 'PUT',
      path: '/v1/flows/{flowArn}/entitlements/{entitlementArn}',
      description:
        "You can change an entitlement's description, subscribers, and encryption. If you change the subscribers, the service will remove the outputs that are are used by the subscribers that are removed.",
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        entitlementArn: v.string(),
        flowArn: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
            ),
          ),
        ),
        encryption: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Algorithm: v.intersect([
                  AlgorithmSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
                    ),
                  ),
                ]),
                ConstantInitializationVector: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
                    ),
                  ),
                ]),
                DeviceId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                KeyType: v.intersect([
                  KeyTypeSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
                    ),
                  ),
                ]),
                Region: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                ResourceId: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
                RoleArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
                    ),
                  ),
                ]),
                SecretArn: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
                    ),
                  ),
                ]),
                Url: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Information about the encryption of the flow.'),
          ),
        ),
        entitlementStatus: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description(
              'An indication of whether you want to enable the entitlement to allow access, or disable it to stop streaming content to the subscriber’s flow temporarily. If you don’t specify the entitlementStatus field in your request, MediaConnect leaves the value unchanged.',
            ),
          ),
        ),
        subscribers: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description(
              'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateFlowEntitlementResponseSchema),
  deleteV1FlowsFlowArnEntitlementsEntitlementArn: oc
    .route({
      method: 'DELETE',
      path: '/v1/flows/{flowArn}/entitlements/{entitlementArn}',
      description:
        'Revokes an entitlement from a flow. Once an entitlement is revoked, the content becomes unavailable to the subscriber and the associated output is removed.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(v.object({ entitlementArn: v.string(), flowArn: v.string() }))
    .output(RevokeFlowEntitlementResponseSchema),
  postV1FlowsStartFlowArn: oc
    .route({
      method: 'POST',
      path: '/v1/flows/start/{flowArn}',
      description: 'Starts a flow.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(v.object({ flowArn: v.string() }))
    .output(StartFlowResponseSchema),
  postV1FlowsStopFlowArn: oc
    .route({
      method: 'POST',
      path: '/v1/flows/stop/{flowArn}',
      description: 'Stops a flow.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(v.object({ flowArn: v.string() }))
    .output(StopFlowResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Deletes specified tags from a resource.',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.string(),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      }),
    ),
  putV1BridgesBridgeArnState: oc
    .route({
      method: 'PUT',
      path: '/v1/bridges/{bridgeArn}/state',
      description: 'Updates the bridge state',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(
      v.object({
        bridgeArn: v.string(),
        desiredState: v.pipe(v.picklist(['ACTIVE', 'STANDBY', 'DELETED']), v.description('')),
      }),
    )
    .output(UpdateBridgeStateResponseSchema),
}
