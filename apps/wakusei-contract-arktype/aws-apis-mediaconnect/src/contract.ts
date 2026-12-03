import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        bridgeArn: type('string'),
        outputs: type(AddBridgeOutputRequestSchema)
          .array()
          .describe('The outputs that you want to add to this bridge.'),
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
      type({
        bridgeArn: type('string'),
        sources: type(AddBridgeSourceRequestSchema)
          .array()
          .describe('The sources that you want to add to this bridge.'),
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
      type({
        flowArn: type('string'),
        mediaStreams: type(AddMediaStreamRequestSchema)
          .array()
          .describe('The media streams that you want to add to the flow.'),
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
      type({
        flowArn: type('string'),
        outputs: type(AddOutputRequestSchema)
          .array()
          .describe('A list of outputs that you want to add.'),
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
      type({
        flowArn: type('string'),
        sources: type(SetSourceRequestSchema)
          .array()
          .describe('A list of sources that you want to add.'),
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
      type({
        flowArn: type('string'),
        vpcInterfaces: type(VpcInterfaceRequestSchema)
          .array()
          .describe('A list of VPC interfaces that you want to add.'),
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
      type({
        'filterArn?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        'egressGatewayBridge?': type({
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe('The maximum expected bitrate (in bps).'),
          ),
        }).describe(
          'Create a bridge with the egress bridge type. An egress bridge is a cloud-to-ground bridge. The content comes from an existing MediaConnect flow and is delivered to your premises.',
        ),
        'ingressGatewayBridge?': type({
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe('The maximum expected bitrate (in bps).'),
          ),
          'MaxOutputs?': type(IntegerSchema).and(
            type('unknown').describe('The maximum number of expected outputs.'),
          ),
        }).describe(
          'Create a bridge with the ingress bridge type. An ingress bridge is a ground-to-cloud bridge. The content originates at your premises and is delivered to the cloud.',
        ),
        name: type('string').describe(
          'The name of the bridge. This name can not be modified after the bridge is created.',
        ),
        'outputs?': type(AddBridgeOutputRequestSchema)
          .array()
          .describe('The outputs that you want to add to this bridge.'),
        placementArn: type('string').describe('The bridge placement Amazon Resource Number (ARN).'),
        'sourceFailoverConfig?': type({
          'FailoverMode?': type(FailoverModeSchema).and(
            type('unknown').describe(
              'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
            ),
          ),
          'RecoveryWindow?': type(IntegerSchema).and(
            type('unknown').describe('Search window time to look for dash-7 packets'),
          ),
          'SourcePriority?': type(SourcePrioritySchema).and(
            type('unknown').describe(
              'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
            ),
          ),
          'State?': type(StateSchema).and('unknown'),
        }).describe('The settings for source failover.'),
        sources: type(AddBridgeSourceRequestSchema)
          .array()
          .describe('The sources that you want to add to this bridge.'),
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        'availabilityZone?': type('string').describe(
          'The Availability Zone that you want to create the flow in. These options are limited to the Availability Zones within the current AWS Region.',
        ),
        'entitlements?': type(GrantEntitlementRequestSchema)
          .array()
          .describe('The entitlements that you want to grant on a flow.'),
        'mediaStreams?': type(AddMediaStreamRequestSchema)
          .array()
          .describe(
            'The media streams that you want to add to the flow. You can associate these media streams with sources and outputs on the flow.',
          ),
        name: type('string').describe('The name of the flow.'),
        'outputs?': type(AddOutputRequestSchema)
          .array()
          .describe('The outputs that you want to add to this flow.'),
        'source?': type({
          'Decryption?': type(EncryptionSchema).and(
            type('unknown').describe(
              'The type of encryption that is used on the content ingested from this source. Allowable encryption types: static-key.',
            ),
          ),
          'Description?': type(StringSchema).and(
            type('unknown').describe(
              'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
            ),
          ),
          'EntitlementArn?': type(StringSchema).and(
            type('unknown').describe(
              "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
            ),
          ),
          'IngestPort?': type(IntegerSchema).and(
            type('unknown').describe(
              'The port that the flow will be listening on for incoming content.',
            ),
          ),
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe(
              'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
            ),
          ),
          'MaxLatency?': type(IntegerSchema).and(
            type('unknown').describe(
              'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
            ),
          ),
          'MaxSyncBuffer?': type(IntegerSchema).and(
            type('unknown').describe(
              'The size of the buffer (in milliseconds) to use to sync incoming source data.',
            ),
          ),
          'MediaStreamSourceConfigurations?': type(
            ListOfMediaStreamSourceConfigurationRequestSchema,
          ).and(
            type('unknown').describe(
              'The media streams that are associated with the source, and the parameters for those associations.',
            ),
          ),
          'MinLatency?': type(IntegerSchema).and(
            type('unknown').describe(
              'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
            ),
          ),
          'Name?': type(StringSchema).and(type('unknown').describe('The name of the source.')),
          'Protocol?': type(ProtocolSchema).and(
            type('unknown').describe('The protocol that is used by the source.'),
          ),
          'SenderControlPort?': type(IntegerSchema).and(
            type('unknown').describe(
              'The port that the flow uses to send outbound requests to initiate connection with the sender.',
            ),
          ),
          'SenderIpAddress?': type(StringSchema).and(
            type('unknown').describe(
              'The IP address that the flow communicates with to initiate connection with the sender.',
            ),
          ),
          'SourceListenerAddress?': type(StringSchema).and(
            type('unknown').describe('Source IP or domain name for SRT-caller protocol.'),
          ),
          'SourceListenerPort?': type(IntegerSchema).and(
            type('unknown').describe('Source port for SRT-caller protocol.'),
          ),
          'StreamId?': type(StringSchema).and(
            type('unknown').describe(
              'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
            ),
          ),
          'VpcInterfaceName?': type(StringSchema).and(
            type('unknown').describe('The name of the VPC interface to use for this source.'),
          ),
          'WhitelistCidr?': type(StringSchema).and(
            type('unknown').describe(
              'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
            ),
          ),
          'GatewayBridgeSource?': type(SetGatewayBridgeSourceRequestSchema).and(
            type('unknown').describe(
              'The source configuration for cloud flows receiving a stream from a bridge.',
            ),
          ),
        }).describe('The settings for the source of the flow.'),
        'sourceFailoverConfig?': type({
          'FailoverMode?': type(FailoverModeSchema).and(
            type('unknown').describe(
              'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
            ),
          ),
          'RecoveryWindow?': type(IntegerSchema).and(
            type('unknown').describe('Search window time to look for dash-7 packets'),
          ),
          'SourcePriority?': type(SourcePrioritySchema).and(
            type('unknown').describe(
              'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
            ),
          ),
          'State?': type(StateSchema).and('unknown'),
        }).describe('The settings for source failover.'),
        'sources?': type(SetSourceRequestSchema).array().describe(''),
        'vpcInterfaces?': type(VpcInterfaceRequestSchema)
          .array()
          .describe('The VPC interfaces you want on the flow.'),
        'maintenance?': type({
          'MaintenanceDay?': type(MaintenanceDaySchema).and(
            type('unknown').describe(
              'A day of a week when the maintenance will happen. Use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
            ),
          ),
          'MaintenanceStartHour?': type(StringSchema).and(
            type('unknown').describe(
              'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
            ),
          ),
        }).describe('Create maintenance setting for a flow'),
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        egressCidrBlocks: type(StringSchema)
          .array()
          .describe(
            'The range of IP addresses that are allowed to contribute content or initiate output requests for flows communicating with this gateway. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          ),
        name: type('string').describe(
          'The name of the gateway. This name can not be modified after the gateway is created.',
        ),
        networks: type(GatewayNetworkSchema)
          .array()
          .describe('The list of networks that you want to add.'),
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
    .input(type({ bridgeArn: type('string') }))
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
      type({
        bridgeArn: type('string'),
        'egressGatewayBridge?': type({
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe('Update an existing egress-type bridge.'),
          ),
        }).describe(''),
        'ingressGatewayBridge?': type({
          'MaxBitrate?': type(IntegerSchema).and(
            type('unknown').describe('The maximum expected bitrate (in bps).'),
          ),
          'MaxOutputs?': type(IntegerSchema).and(
            type('unknown').describe('The maximum number of expected outputs.'),
          ),
        }).describe(''),
        'sourceFailoverConfig?': type({
          'FailoverMode?': type(FailoverModeSchema).and(
            type('unknown').describe(
              'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
            ),
          ),
          'RecoveryWindow?': type(IntegerSchema).and(
            type('unknown').describe('Recovery window time to look for dash-7 packets'),
          ),
          'SourcePriority?': type(SourcePrioritySchema).and(
            type('unknown').describe(
              'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
            ),
          ),
          'State?': type(StateSchema).and('unknown'),
        }).describe('The settings for source failover.'),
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
    .input(type({ bridgeArn: type('string') }))
    .output(DeleteBridgeResponseSchema),
  getV1FlowsFlowArn: oc
    .route({
      method: 'GET',
      path: '/v1/flows/{flowArn}',
      description:
        'Displays the details of a flow. The response includes the flow ARN, name, and Availability Zone, as well as details about the source, outputs, and entitlements.',
      successDescription: 'Success',
    })
    .input(type({ flowArn: type('string') }))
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
      type({
        flowArn: type('string'),
        'sourceFailoverConfig?': type({
          'FailoverMode?': type(FailoverModeSchema).and(
            type('unknown').describe(
              'The type of failover you choose for this flow. MERGE combines the source streams into a single stream, allowing graceful recovery from any single-source loss. FAILOVER allows switching between different streams.',
            ),
          ),
          'RecoveryWindow?': type(IntegerSchema).and(
            type('unknown').describe('Recovery window time to look for dash-7 packets'),
          ),
          'SourcePriority?': type(SourcePrioritySchema).and(
            type('unknown').describe(
              'The priority you want to assign to a source. You can have a primary stream and a backup stream or two equally prioritized streams.',
            ),
          ),
          'State?': type(StateSchema).and('unknown'),
        }).describe('The settings for source failover.'),
        'maintenance?': type({
          'MaintenanceDay?': type(MaintenanceDaySchema).and(
            type('unknown').describe(
              'A day of a week when the maintenance will happen. use Monday/Tuesday/Wednesday/Thursday/Friday/Saturday/Sunday.',
            ),
          ),
          'MaintenanceScheduledDate?': type(StringSchema).and(
            type('unknown').describe(
              'A scheduled date in ISO UTC format when the maintenance will happen. Use YYYY-MM-DD format. Example: 2021-01-30.',
            ),
          ),
          'MaintenanceStartHour?': type(StringSchema).and(
            type('unknown').describe(
              'UTC time when the maintenance will happen. Use 24-hour HH:MM format. Minutes must be 00. Example: 13:00. The default value is 02:00.',
            ),
          ),
        }).describe('Update maintenance setting for a flow'),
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
    .input(type({ flowArn: type('string') }))
    .output(DeleteFlowResponseSchema),
  getV1GatewaysGatewayArn: oc
    .route({
      method: 'GET',
      path: '/v1/gateways/{gatewayArn}',
      description:
        'Displays the details of a gateway. The response includes the gateway ARN, name, and CIDR blocks, as well as details about the networks.',
      successDescription: 'Success',
    })
    .input(type({ gatewayArn: type('string') }))
    .output(DescribeGatewayResponseSchema),
  deleteV1GatewaysGatewayArn: oc
    .route({
      method: 'DELETE',
      path: '/v1/gateways/{gatewayArn}',
      description:
        'Deletes a gateway. Before you can delete a gateway, you must deregister its instances and delete its bridges.',
      successDescription: 'Success',
    })
    .input(type({ gatewayArn: type('string') }))
    .output(DeleteGatewayResponseSchema),
  getV1GatewayInstancesGatewayInstanceArn: oc
    .route({
      method: 'GET',
      path: '/v1/gateway-instances/{gatewayInstanceArn}',
      description: 'Displays the details of an instance.',
      successDescription: 'Success',
    })
    .input(type({ gatewayInstanceArn: type('string') }))
    .output(DescribeGatewayInstanceResponseSchema),
  putV1GatewayInstancesGatewayInstanceArn: oc
    .route({
      method: 'PUT',
      path: '/v1/gateway-instances/{gatewayInstanceArn}',
      description: 'Updates the configuration of an existing Gateway Instance.',
      successDescription: 'Success',
    })
    .input(
      type({
        gatewayInstanceArn: type('string'),
        'bridgePlacement?': type("'AVAILABLE' | 'LOCKED'").describe(
          'The availability of the instance to host new bridges. The bridgePlacement property can be LOCKED or AVAILABLE. If it is LOCKED, no new bridges can be deployed to this instance. If it is AVAILABLE, new bridges can be added to this instance.',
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
      type({
        gatewayInstanceArn: type('string'),
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    .input(type({ offeringArn: type('string') }))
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
      type({
        offeringArn: type('string'),
        reservationName: type('string').describe(
          'The name that you want to use for the reservation.',
        ),
        start: type('string').describe(
          "The date and time that you want the reservation to begin, in Coordinated Universal Time (UTC). You can specify any date and time between 12:00am on the first day of the current month to the current time on today's date, inclusive. Specify the start in a 24-hour notation. Use the following format: YYYY-MM-DDTHH:mm:SSZ, where T and Z are literal characters. For example, to specify 11:30pm on March 5, 2020, enter 2020-03-05T23:30:00Z.",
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
    .input(type({ reservationArn: type('string') }))
    .output(DescribeReservationResponseSchema),
  postV1FlowsFlowArnEntitlements: oc
    .route({
      method: 'POST',
      path: '/v1/flows/{flowArn}/entitlements',
      description: 'Grants entitlements to an existing flow.',
      successDescription: 'Success',
    })
    .input(
      type({
        flowArn: type('string'),
        entitlements: type(GrantEntitlementRequestSchema)
          .array()
          .describe('The list of entitlements that you want to grant.'),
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        'filterArn?': type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'nextToken?': type('string'),
        'MaxResults?': type('string'),
        'NextToken?': type('string'),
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
    .input(type({ resourceArn: type('string') }))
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
      type({
        resourceArn: type('string'),
        tags: type({ '[string]': StringSchema }).describe(
          'A map from tag keys to values. Tag keys can have a maximum character length of 128 characters, and tag values can have a maximum length of 256 characters.',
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
      type({
        bridgeArn: type('string'),
        outputName: type('string'),
        'networkOutput?': type({
          'IpAddress?': type(StringSchema).and(
            type('unknown').describe('The network output IP Address.'),
          ),
          'NetworkName?': type(StringSchema).and(
            type('unknown').describe("The network output's gateway network name."),
          ),
          'Port?': type(IntegerSchema).and(type('unknown').describe('The network output port.')),
          'Protocol?': type(ProtocolSchema).and(
            type('unknown').describe('The network output protocol.'),
          ),
          'Ttl?': type(IntegerSchema).and(type('unknown').describe('The network output TTL.')),
        }).describe('Update an existing network output.'),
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
    .input(type({ bridgeArn: type('string'), outputName: type('string') }))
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
      type({
        bridgeArn: type('string'),
        sourceName: type('string'),
        'flowSource?': type({
          'FlowArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the cloud flow to use as a source of this bridge.',
            ),
          ),
          'FlowVpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
            type('unknown').describe(
              'The name of the VPC interface attachment to use for this source.',
            ),
          ),
        }).describe('Update the flow source of the bridge.'),
        'networkSource?': type({
          'MulticastIp?': type(StringSchema).and(
            type('unknown').describe('The network source multicast IP.'),
          ),
          'NetworkName?': type(StringSchema).and(
            type('unknown').describe("The network source's gateway network name."),
          ),
          'Port?': type(IntegerSchema).and(type('unknown').describe('The network source port.')),
          'Protocol?': type(ProtocolSchema).and(
            type('unknown').describe('The network source protocol.'),
          ),
        }).describe('Update the network source of the bridge.'),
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
    .input(type({ bridgeArn: type('string'), sourceName: type('string') }))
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
      type({
        flowArn: type('string'),
        mediaStreamName: type('string'),
        'attributes?': type({
          'Fmtp?': type(FmtpRequestSchema).and(
            type('unknown').describe(
              'The settings that you want to use to define the media stream.',
            ),
          ),
          'Lang?': type(StringSchema).and(
            type('unknown').describe(
              'The audio language, in a format that is recognized by the receiver.',
            ),
          ),
        }).describe('Attributes that are related to the media stream.'),
        'clockRate?': type('number.integer').describe(
          'The sample rate (in Hz) for the stream. If the media stream type is video or ancillary data, set this value to 90000. If the media stream type is audio, set this value to either 48000 or 96000.',
        ),
        'description?': type('string').describe('Description'),
        'mediaStreamType?': type("'video' | 'audio' | 'ancillary-data'").describe(
          'The type of media stream.',
        ),
        'videoFormat?': type('string').describe('The resolution of the video.'),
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
    .input(type({ flowArn: type('string'), mediaStreamName: type('string') }))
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
      type({
        flowArn: type('string'),
        outputArn: type('string'),
        'cidrAllowList?': type(StringSchema)
          .array()
          .describe(
            'The range of IP addresses that should be allowed to initiate output requests to this flow. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
          ),
        'description?': type('string').describe(
          'A description of the output. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the end user.',
        ),
        'destination?': type('string').describe(
          'The IP address where you want to send the output.',
        ),
        'encryption?': type({
          'Algorithm?': type(AlgorithmSchema).and(
            type('unknown').describe(
              'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
            ),
          ),
          'ConstantInitializationVector?': type(StringSchema).and(
            type('unknown').describe(
              'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
            ),
          ),
          'DeviceId?': type(StringSchema).and(
            type('unknown').describe(
              'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'KeyType?': type(KeyTypeSchema).and(
            type('unknown').describe(
              'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
            ),
          ),
          'Region?': type(StringSchema).and(
            type('unknown').describe(
              'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'ResourceId?': type(StringSchema).and(
            type('unknown').describe(
              'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'RoleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
            ),
          ),
          'SecretArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
            ),
          ),
          'Url?': type(StringSchema).and(
            type('unknown').describe(
              'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        }).describe('Information about the encryption of the flow.'),
        'maxLatency?': type('number.integer').describe(
          'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
        ),
        'mediaStreamOutputConfigurations?': type(MediaStreamOutputConfigurationRequestSchema)
          .array()
          .describe(
            'The media streams that are associated with the output, and the parameters for those associations.',
          ),
        'minLatency?': type('number.integer').describe(
          'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
        ),
        'port?': type('number.integer').describe(
          'The port to use when content is distributed to this output.',
        ),
        'protocol?': type(
          "'zixi-push' | 'rtp-fec' | 'rtp' | 'zixi-pull' | 'rist' | 'st2110-jpegxs' | 'cdi' | 'srt-listener' | 'srt-caller' | 'fujitsu-qos' | 'udp'",
        ).describe('The protocol to use for the output.'),
        'remoteId?': type('string').describe('The remote ID for the Zixi-pull stream.'),
        'senderControlPort?': type('number.integer').describe(
          'The port that the flow uses to send outbound requests to initiate connection with the sender.',
        ),
        'senderIpAddress?': type('string').describe(
          'The IP address that the flow communicates with to initiate connection with the sender.',
        ),
        'smoothingLatency?': type('number.integer').describe(
          'The smoothing latency in milliseconds for RIST, RTP, and RTP-FEC streams.',
        ),
        'streamId?': type('string').describe(
          'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
        ),
        'vpcInterfaceAttachment?': type({
          'VpcInterfaceName?': type(StringSchema).and(
            type('unknown').describe('The name of the VPC interface to use for this resource.'),
          ),
        }).describe('The settings for attaching a VPC interface to an resource.'),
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
    .input(type({ flowArn: type('string'), outputArn: type('string') }))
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
      type({
        flowArn: type('string'),
        sourceArn: type('string'),
        'decryption?': type({
          'Algorithm?': type(AlgorithmSchema).and(
            type('unknown').describe(
              'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
            ),
          ),
          'ConstantInitializationVector?': type(StringSchema).and(
            type('unknown').describe(
              'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
            ),
          ),
          'DeviceId?': type(StringSchema).and(
            type('unknown').describe(
              'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'KeyType?': type(KeyTypeSchema).and(
            type('unknown').describe(
              'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
            ),
          ),
          'Region?': type(StringSchema).and(
            type('unknown').describe(
              'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'ResourceId?': type(StringSchema).and(
            type('unknown').describe(
              'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'RoleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
            ),
          ),
          'SecretArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
            ),
          ),
          'Url?': type(StringSchema).and(
            type('unknown').describe(
              'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        }).describe('Information about the encryption of the flow.'),
        'description?': type('string').describe(
          'A description for the source. This value is not used or seen outside of the current AWS Elemental MediaConnect account.',
        ),
        'entitlementArn?': type('string').describe(
          "The ARN of the entitlement that allows you to subscribe to this flow. The entitlement is set by the flow originator, and the ARN is generated as part of the originator's flow.",
        ),
        'ingestPort?': type('number.integer').describe(
          'The port that the flow will be listening on for incoming content.',
        ),
        'maxBitrate?': type('number.integer').describe(
          'The smoothing max bitrate (in bps) for RIST, RTP, and RTP-FEC streams.',
        ),
        'maxLatency?': type('number.integer').describe(
          'The maximum latency in milliseconds. This parameter applies only to RIST-based, Zixi-based, and Fujitsu-based streams.',
        ),
        'maxSyncBuffer?': type('number.integer').describe(
          'The size of the buffer (in milliseconds) to use to sync incoming source data.',
        ),
        'mediaStreamSourceConfigurations?': type(MediaStreamSourceConfigurationRequestSchema)
          .array()
          .describe(
            'The media streams that are associated with the source, and the parameters for those associations.',
          ),
        'minLatency?': type('number.integer').describe(
          'The minimum latency in milliseconds for SRT-based streams. In streams that use the SRT protocol, this value that you set on your MediaConnect source or output represents the minimal potential latency of that connection. The latency of the stream is set to the highest number between the sender’s minimum latency and the receiver’s minimum latency.',
        ),
        'protocol?': type(
          "'zixi-push' | 'rtp-fec' | 'rtp' | 'zixi-pull' | 'rist' | 'st2110-jpegxs' | 'cdi' | 'srt-listener' | 'srt-caller' | 'fujitsu-qos' | 'udp'",
        ).describe('The protocol that is used by the source.'),
        'senderControlPort?': type('number.integer').describe(
          'The port that the flow uses to send outbound requests to initiate connection with the sender.',
        ),
        'senderIpAddress?': type('string').describe(
          'The IP address that the flow communicates with to initiate connection with the sender.',
        ),
        'sourceListenerAddress?': type('string').describe(
          'Source IP or domain name for SRT-caller protocol.',
        ),
        'sourceListenerPort?': type('number.integer').describe(
          'Source port for SRT-caller protocol.',
        ),
        'streamId?': type('string').describe(
          'The stream ID that you want to use for this transport. This parameter applies only to Zixi and SRT caller-based streams.',
        ),
        'vpcInterfaceName?': type('string').describe(
          'The name of the VPC interface to use for this source.',
        ),
        'whitelistCidr?': type('string').describe(
          'The range of IP addresses that should be allowed to contribute content to your source. These IP addresses should be in the form of a Classless Inter-Domain Routing (CIDR) block; for example, 10.0.0.0/16.',
        ),
        'gatewayBridgeSource?': type({
          'BridgeArn?': type(StringSchema).and(
            type('unknown').describe('The ARN of the bridge feeding this flow.'),
          ),
          'VpcInterfaceAttachment?': type(VpcInterfaceAttachmentSchema).and(
            type('unknown').describe(
              'The name of the VPC interface attachment to use for this bridge source.',
            ),
          ),
        }).describe('The source configuration for cloud flows receiving a stream from a bridge.'),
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
    .input(type({ flowArn: type('string'), sourceArn: type('string') }))
    .output(RemoveFlowSourceResponseSchema),
  deleteV1FlowsFlowArnVpcInterfacesVpcInterfaceName: oc
    .route({
      method: 'DELETE',
      path: '/v1/flows/{flowArn}/vpcInterfaces/{vpcInterfaceName}',
      description:
        'Removes a VPC Interface from an existing flow. This request can be made only on a VPC interface that does not have a Source or Output associated with it. If the VPC interface is referenced by a Source or Output, you must first delete or update the Source or Output to no longer reference the VPC interface.',
      successDescription: 'Success',
    })
    .input(type({ flowArn: type('string'), vpcInterfaceName: type('string') }))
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
      type({
        entitlementArn: type('string'),
        flowArn: type('string'),
        'description?': type('string').describe(
          'A description of the entitlement. This description appears only on the AWS Elemental MediaConnect console and will not be seen by the subscriber or end user.',
        ),
        'encryption?': type({
          'Algorithm?': type(AlgorithmSchema).and(
            type('unknown').describe(
              'The type of algorithm that is used for the encryption (such as aes128, aes192, or aes256).',
            ),
          ),
          'ConstantInitializationVector?': type(StringSchema).and(
            type('unknown').describe(
              'A 128-bit, 16-byte hex value represented by a 32-character string, to be used with the key for encrypting content. This parameter is not valid for static key encryption.',
            ),
          ),
          'DeviceId?': type(StringSchema).and(
            type('unknown').describe(
              'The value of one of the devices that you configured with your digital rights management (DRM) platform key provider. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'KeyType?': type(KeyTypeSchema).and(
            type('unknown').describe(
              'The type of key that is used for the encryption. If no keyType is provided, the service will use the default setting (static-key).',
            ),
          ),
          'Region?': type(StringSchema).and(
            type('unknown').describe(
              'The AWS Region that the API Gateway proxy endpoint was created in. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'ResourceId?': type(StringSchema).and(
            type('unknown').describe(
              'An identifier for the content. The service sends this value to the key server to identify the current endpoint. The resource ID is also known as the content ID. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
          'RoleArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the role that you created during setup (when you set up AWS Elemental MediaConnect as a trusted entity).',
            ),
          ),
          'SecretArn?': type(StringSchema).and(
            type('unknown').describe(
              'The ARN of the secret that you created in AWS Secrets Manager to store the encryption key. This parameter is required for static key encryption and is not valid for SPEKE encryption.',
            ),
          ),
          'Url?': type(StringSchema).and(
            type('unknown').describe(
              'The URL from the API Gateway proxy that you set up to talk to your key server. This parameter is required for SPEKE encryption and is not valid for static key encryption.',
            ),
          ),
        }).describe('Information about the encryption of the flow.'),
        'entitlementStatus?': type("'ENABLED' | 'DISABLED'").describe(
          'An indication of whether you want to enable the entitlement to allow access, or disable it to stop streaming content to the subscriber’s flow temporarily. If you don’t specify the entitlementStatus field in your request, MediaConnect leaves the value unchanged.',
        ),
        'subscribers?': type(StringSchema)
          .array()
          .describe(
            'The AWS account IDs that you want to share your content with. The receiving accounts (subscribers) will be allowed to create their own flow using your content as the source.',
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
    .input(type({ entitlementArn: type('string'), flowArn: type('string') }))
    .output(RevokeFlowEntitlementResponseSchema),
  postV1FlowsStartFlowArn: oc
    .route({
      method: 'POST',
      path: '/v1/flows/start/{flowArn}',
      description: 'Starts a flow.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ flowArn: type('string') }))
    .output(StartFlowResponseSchema),
  postV1FlowsStopFlowArn: oc
    .route({
      method: 'POST',
      path: '/v1/flows/stop/{flowArn}',
      description: 'Stops a flow.',
      successStatus: 202,
      successDescription: 'Success',
    })
    .input(type({ flowArn: type('string') }))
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
      type({
        resourceArn: type('string'),
        tagKeys: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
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
      type({
        bridgeArn: type('string'),
        desiredState: type("'ACTIVE' | 'STANDBY' | 'DELETED'").describe(''),
      }),
    )
    .output(UpdateBridgeStateResponseSchema),
}
