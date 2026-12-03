import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcceptInputDeviceTransferResponseSchema,
  AvailBlankingSchema,
  AvailConfigurationSchema,
  BatchDeleteResponseSchema,
  BatchStartResponseSchema,
  BatchStopResponseSchema,
  BatchUpdateScheduleResponseSchema,
  BlackoutSlateSchema,
  CancelInputDeviceTransferResponseSchema,
  CdiInputResolutionSchema,
  ClaimDeviceResponseSchema,
  CreateChannelResponseSchema,
  CreateInputResponseSchema,
  CreateInputSecurityGroupResponseSchema,
  CreateMultiplexProgramResponseSchema,
  CreateMultiplexResponseSchema,
  CreatePartnerInputResponseSchema,
  DeleteChannelResponseSchema,
  DeleteInputResponseSchema,
  DeleteInputSecurityGroupResponseSchema,
  DeleteMultiplexProgramResponseSchema,
  DeleteMultiplexResponseSchema,
  DeleteReservationResponseSchema,
  DeleteScheduleResponseSchema,
  DescribeChannelResponseSchema,
  DescribeInputDeviceResponseSchema,
  DescribeInputDeviceThumbnailResponseSchema,
  DescribeInputResponseSchema,
  DescribeInputSecurityGroupResponseSchema,
  DescribeMultiplexProgramResponseSchema,
  DescribeMultiplexResponseSchema,
  DescribeOfferingResponseSchema,
  DescribeReservationResponseSchema,
  DescribeScheduleResponseSchema,
  FeatureActivationsSchema,
  GlobalConfigurationSchema,
  InputAttachmentSchema,
  InputCodecSchema,
  InputDestinationRequestSchema,
  InputDeviceConfiguredInputSchema,
  InputDeviceRequestSchema,
  InputDeviceSettingsSchema,
  InputMaximumBitrateSchema,
  InputResolutionSchema,
  InputSourceRequestSchema,
  InputWhitelistRuleCidrSchema,
  IntegerMin0Max100000000Schema,
  IntegerMin0Max65535Schema,
  IntegerMin1000000Max100000000Schema,
  IntegerMin1Schema,
  IntegerMin800Max3000Schema,
  IntegerSchema,
  ListChannelsResponseSchema,
  ListInputDeviceTransfersResponseSchema,
  ListInputDevicesResponseSchema,
  ListInputSecurityGroupsResponseSchema,
  ListInputsResponseSchema,
  ListMultiplexProgramsResponseSchema,
  ListMultiplexesResponseSchema,
  ListOfAudioDescriptionSchema,
  ListOfCaptionDescriptionSchema,
  ListOfOutputGroupSchema,
  ListOfScheduleActionSchema,
  ListOfStringSchema,
  ListOfVideoDescriptionSchema,
  ListOfferingsResponseSchema,
  ListReservationsResponseSchema,
  ListTagsForResourceResponseSchema,
  MaintenanceDaySchema,
  MediaConnectFlowRequestSchema,
  MotionGraphicsConfigurationSchema,
  MultiplexProgramServiceDescriptorSchema,
  MultiplexVideoSettingsSchema,
  NielsenConfigurationSchema,
  OutputDestinationSchema,
  PreferredChannelPipelineSchema,
  PurchaseOfferingResponseSchema,
  RebootInputDeviceResponseSchema,
  RejectInputDeviceTransferResponseSchema,
  ReservationAutomaticRenewalSchema,
  StartChannelResponseSchema,
  StartInputDeviceMaintenanceWindowResponseSchema,
  StartMultiplexResponseSchema,
  StopChannelResponseSchema,
  StopMultiplexResponseSchema,
  StringPattern010920300Schema,
  StringSchema,
  TimecodeConfigSchema,
  TransferInputDeviceResponseSchema,
  UpdateChannelClassResponseSchema,
  UpdateChannelResponseSchema,
  UpdateInputDeviceResponseSchema,
  UpdateInputResponseSchema,
  UpdateInputSecurityGroupResponseSchema,
  UpdateMultiplexProgramResponseSchema,
  UpdateMultiplexResponseSchema,
  UpdateReservationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const prodRouter = t.router({
  postProdInputDevicesInputDeviceIdAccept: t.procedure
    .input(
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(AcceptInputDeviceTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdBatchDelete: t.procedure
    .input(
      v.partial(
        v.object({
          channelIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          inputIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          inputSecurityGroupIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          multiplexIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
        }),
      ),
    )
    .output(BatchDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdBatchStart: t.procedure
    .input(
      v.partial(
        v.object({
          channelIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          multiplexIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
        }),
      ),
    )
    .output(BatchStartResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdBatchStop: t.procedure
    .input(
      v.partial(
        v.object({
          channelIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          multiplexIds: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
        }),
      ),
    )
    .output(BatchStopResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdChannelsChannelIdSchedule: t.procedure
    .input(
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Placeholder documentation for MaxResults'),
          ),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(DescribeScheduleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdChannelsChannelIdSchedule: t.procedure
    .input(
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        creates: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ScheduleActions: v.intersect([
                  ListOfScheduleActionSchema,
                  v.pipe(v.any(), v.description('A list of schedule actions to create.')),
                ]),
              }),
            ),
            v.description(
              'A list of schedule actions to create (in a request) or that have been created (in a response).',
            ),
          ),
        ),
        deletes: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ActionNames: v.intersect([
                  ListOfStringSchema,
                  v.pipe(v.any(), v.description('A list of schedule actions to delete.')),
                ]),
              }),
            ),
            v.description('A list of schedule actions to delete.'),
          ),
        ),
      }),
    )
    .output(BatchUpdateScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdChannelsChannelIdSchedule: t.procedure
    .input(
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DeleteScheduleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdCancel: t.procedure
    .input(
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(CancelInputDeviceTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdClaimDevice: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        }),
      ),
    )
    .output(ClaimDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdChannels: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListChannelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdChannels: t.procedure
    .input(
      v.partial(
        v.object({
          cdiInputSpecification: v.pipe(
            v.partial(
              v.object({
                Resolution: v.intersect([
                  CdiInputResolutionSchema,
                  v.pipe(v.any(), v.description('Maximum CDI input resolution')),
                ]),
              }),
            ),
            v.description('Placeholder documentation for CdiInputSpecification'),
          ),
          channelClass: v.pipe(
            v.picklist(['STANDARD', 'SINGLE_PIPELINE']),
            v.description(
              'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
            ),
          ),
          destinations: v.pipe(
            v.array(OutputDestinationSchema),
            v.description('Placeholder documentation for __listOfOutputDestination'),
          ),
          encoderSettings: v.pipe(
            v.partial(
              v.object({
                AudioDescriptions: v.intersect([ListOfAudioDescriptionSchema, v.any()]),
                AvailBlanking: v.intersect([
                  AvailBlankingSchema,
                  v.pipe(v.any(), v.description('Settings for ad avail blanking.')),
                ]),
                AvailConfiguration: v.intersect([
                  AvailConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Event-wide configuration settings for ad avail insertion.'),
                  ),
                ]),
                BlackoutSlate: v.intersect([
                  BlackoutSlateSchema,
                  v.pipe(v.any(), v.description('Settings for blackout slate.')),
                ]),
                CaptionDescriptions: v.intersect([
                  ListOfCaptionDescriptionSchema,
                  v.pipe(v.any(), v.description('Settings for caption decriptions')),
                ]),
                FeatureActivations: v.intersect([
                  FeatureActivationsSchema,
                  v.pipe(v.any(), v.description('Feature Activations')),
                ]),
                GlobalConfiguration: v.intersect([
                  GlobalConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Configuration settings that apply to the event as a whole.'),
                  ),
                ]),
                MotionGraphicsConfiguration: v.intersect([
                  MotionGraphicsConfigurationSchema,
                  v.pipe(v.any(), v.description('Settings for motion graphics.')),
                ]),
                NielsenConfiguration: v.intersect([
                  NielsenConfigurationSchema,
                  v.pipe(v.any(), v.description('Nielsen configuration settings.')),
                ]),
                OutputGroups: v.intersect([ListOfOutputGroupSchema, v.any()]),
                TimecodeConfig: v.intersect([
                  TimecodeConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                    ),
                  ),
                ]),
                VideoDescriptions: v.intersect([ListOfVideoDescriptionSchema, v.any()]),
              }),
            ),
            v.description('Encoder Settings'),
          ),
          inputAttachments: v.pipe(
            v.array(InputAttachmentSchema),
            v.description('Placeholder documentation for __listOfInputAttachment'),
          ),
          inputSpecification: v.pipe(
            v.partial(
              v.object({
                Codec: v.intersect([
                  InputCodecSchema,
                  v.pipe(v.any(), v.description('Input codec')),
                ]),
                MaximumBitrate: v.intersect([
                  InputMaximumBitrateSchema,
                  v.pipe(v.any(), v.description('Maximum input bitrate, categorized coarsely')),
                ]),
                Resolution: v.intersect([
                  InputResolutionSchema,
                  v.pipe(v.any(), v.description('Input resolution, categorized coarsely')),
                ]),
              }),
            ),
            v.description('Placeholder documentation for InputSpecification'),
          ),
          logLevel: v.pipe(
            v.picklist(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED']),
            v.description('The log level the user wants for their channel.'),
          ),
          maintenance: v.pipe(
            v.partial(
              v.object({
                MaintenanceDay: v.intersect([
                  MaintenanceDaySchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                    ),
                  ),
                ]),
                MaintenanceStartTime: v.intersect([
                  StringPattern010920300Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Placeholder documentation for MaintenanceCreateSettings'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          reserved: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
          vpc: v.pipe(
            v.partial(
              v.object({
                PublicAddressAllocationIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
                    ),
                  ),
                ]),
                SecurityGroupIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
                    ),
                  ),
                ]),
                SubnetIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
            ),
          ),
        }),
      ),
    )
    .output(CreateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputs: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListInputsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputs: t.procedure
    .input(
      v.partial(
        v.object({
          destinations: v.pipe(
            v.array(InputDestinationRequestSchema),
            v.description('Placeholder documentation for __listOfInputDestinationRequest'),
          ),
          inputDevices: v.pipe(
            v.array(InputDeviceSettingsSchema),
            v.description('Placeholder documentation for __listOfInputDeviceSettings'),
          ),
          inputSecurityGroups: v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
          mediaConnectFlows: v.pipe(
            v.array(MediaConnectFlowRequestSchema),
            v.description('Placeholder documentation for __listOfMediaConnectFlowRequest'),
          ),
          name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          roleArn: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          sources: v.pipe(
            v.array(InputSourceRequestSchema),
            v.description('Placeholder documentation for __listOfInputSourceRequest'),
          ),
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
          type: v.pipe(
            v.picklist([
              'UDP_PUSH',
              'RTP_PUSH',
              'RTMP_PUSH',
              'RTMP_PULL',
              'URL_PULL',
              'MP4_FILE',
              'MEDIACONNECT',
              'INPUT_DEVICE',
              'AWS_CDI',
              'TS_FILE',
            ]),
            v.description('The different types of inputs that AWS Elemental MediaLive supports.'),
          ),
          vpc: v.pipe(
            v.partial(
              v.object({
                SecurityGroupIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
                    ),
                  ),
                ]),
                SubnetIds: v.intersect([
                  ListOfStringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
            ),
          ),
        }),
      ),
    )
    .output(CreateInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputSecurityGroups: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListInputSecurityGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputSecurityGroups: t.procedure
    .input(
      v.partial(
        v.object({
          tags: v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
          whitelistRules: v.pipe(
            v.array(InputWhitelistRuleCidrSchema),
            v.description('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
          ),
        }),
      ),
    )
    .output(CreateInputSecurityGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexes: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListMultiplexesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexes: t.procedure
    .input(
      v.object({
        availabilityZones: v.pipe(
          v.array(StringSchema),
          v.description('Placeholder documentation for __listOf__string'),
        ),
        multiplexSettings: v.pipe(
          v.partial(
            v.object({
              MaximumVideoBufferDelayMilliseconds: v.intersect([
                IntegerMin800Max3000Schema,
                v.pipe(v.any(), v.description('Maximum video buffer delay in milliseconds.')),
              ]),
              TransportStreamBitrate: v.intersect([
                IntegerMin1000000Max100000000Schema,
                v.pipe(v.any(), v.description('Transport stream bit rate.')),
              ]),
              TransportStreamId: v.intersect([
                IntegerMin0Max65535Schema,
                v.pipe(v.any(), v.description('Transport stream ID.')),
              ]),
              TransportStreamReservedBitrate: v.intersect([
                IntegerMin0Max100000000Schema,
                v.pipe(v.any(), v.description('Transport stream reserved bit rate.')),
              ]),
            }),
          ),
          v.description('Contains configuration for a Multiplex event'),
        ),
        name: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
        ),
      }),
    )
    .output(CreateMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexesMultiplexIdPrograms: t.procedure
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Placeholder documentation for MaxResults'),
          ),
        ),
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        nextToken: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListMultiplexProgramsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexesMultiplexIdPrograms: t.procedure
    .input(
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        multiplexProgramSettings: v.pipe(
          v.partial(
            v.object({
              PreferredChannelPipeline: v.intersect([
                PreferredChannelPipelineSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Indicates which pipeline is preferred by the multiplex for program ingest.',
                  ),
                ),
              ]),
              ProgramNumber: v.intersect([
                IntegerMin0Max65535Schema,
                v.pipe(v.any(), v.description('Unique program number.')),
              ]),
              ServiceDescriptor: v.intersect([
                MultiplexProgramServiceDescriptorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Transport stream service descriptor configuration for the Multiplex program.',
                  ),
                ),
              ]),
              VideoSettings: v.intersect([
                MultiplexVideoSettingsSchema,
                v.pipe(v.any(), v.description('Program video settings configuration.')),
              ]),
            }),
          ),
          v.description('Multiplex Program settings configuration.'),
        ),
        programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        requestId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(CreateMultiplexProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputsInputIdPartners: t.procedure
    .input(
      v.object({
        inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        requestId: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
        ),
      }),
    )
    .output(CreatePartnerInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdTagsResourceArn: t.procedure
    .input(
      v.object({
        'resource-arn': v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdTagsResourceArn: t.procedure
    .input(
      v.object({
        'resource-arn': v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdChannelsChannelId: t.procedure
    .input(
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DescribeChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdChannelsChannelId: t.procedure
    .input(
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        cdiInputSpecification: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Resolution: v.intersect([
                  CdiInputResolutionSchema,
                  v.pipe(v.any(), v.description('Maximum CDI input resolution')),
                ]),
              }),
            ),
            v.description('Placeholder documentation for CdiInputSpecification'),
          ),
        ),
        destinations: v.optional(
          v.pipe(
            v.array(OutputDestinationSchema),
            v.description('Placeholder documentation for __listOfOutputDestination'),
          ),
        ),
        encoderSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AudioDescriptions: v.intersect([ListOfAudioDescriptionSchema, v.any()]),
                AvailBlanking: v.intersect([
                  AvailBlankingSchema,
                  v.pipe(v.any(), v.description('Settings for ad avail blanking.')),
                ]),
                AvailConfiguration: v.intersect([
                  AvailConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Event-wide configuration settings for ad avail insertion.'),
                  ),
                ]),
                BlackoutSlate: v.intersect([
                  BlackoutSlateSchema,
                  v.pipe(v.any(), v.description('Settings for blackout slate.')),
                ]),
                CaptionDescriptions: v.intersect([
                  ListOfCaptionDescriptionSchema,
                  v.pipe(v.any(), v.description('Settings for caption decriptions')),
                ]),
                FeatureActivations: v.intersect([
                  FeatureActivationsSchema,
                  v.pipe(v.any(), v.description('Feature Activations')),
                ]),
                GlobalConfiguration: v.intersect([
                  GlobalConfigurationSchema,
                  v.pipe(
                    v.any(),
                    v.description('Configuration settings that apply to the event as a whole.'),
                  ),
                ]),
                MotionGraphicsConfiguration: v.intersect([
                  MotionGraphicsConfigurationSchema,
                  v.pipe(v.any(), v.description('Settings for motion graphics.')),
                ]),
                NielsenConfiguration: v.intersect([
                  NielsenConfigurationSchema,
                  v.pipe(v.any(), v.description('Nielsen configuration settings.')),
                ]),
                OutputGroups: v.intersect([ListOfOutputGroupSchema, v.any()]),
                TimecodeConfig: v.intersect([
                  TimecodeConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Contains settings used to acquire and adjust timecode information from inputs.',
                    ),
                  ),
                ]),
                VideoDescriptions: v.intersect([ListOfVideoDescriptionSchema, v.any()]),
              }),
            ),
            v.description('Encoder Settings'),
          ),
        ),
        inputAttachments: v.optional(
          v.pipe(
            v.array(InputAttachmentSchema),
            v.description('Placeholder documentation for __listOfInputAttachment'),
          ),
        ),
        inputSpecification: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Codec: v.intersect([
                  InputCodecSchema,
                  v.pipe(v.any(), v.description('Input codec')),
                ]),
                MaximumBitrate: v.intersect([
                  InputMaximumBitrateSchema,
                  v.pipe(v.any(), v.description('Maximum input bitrate, categorized coarsely')),
                ]),
                Resolution: v.intersect([
                  InputResolutionSchema,
                  v.pipe(v.any(), v.description('Input resolution, categorized coarsely')),
                ]),
              }),
            ),
            v.description('Placeholder documentation for InputSpecification'),
          ),
        ),
        logLevel: v.optional(
          v.pipe(
            v.picklist(['ERROR', 'WARNING', 'INFO', 'DEBUG', 'DISABLED']),
            v.description('The log level the user wants for their channel.'),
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
                      'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
                    ),
                  ),
                ]),
                MaintenanceScheduledDate: v.intersect([
                  StringSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
                    ),
                  ),
                ]),
                MaintenanceStartTime: v.intersect([
                  StringPattern010920300Schema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Placeholder documentation for MaintenanceUpdateSettings'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        roleArn: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
      }),
    )
    .output(UpdateChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdChannelsChannelId: t.procedure
    .input(
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DeleteChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputsInputId: t.procedure
    .input(
      v.object({
        inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DescribeInputResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdInputsInputId: t.procedure
    .input(
      v.object({
        inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        destinations: v.optional(
          v.pipe(
            v.array(InputDestinationRequestSchema),
            v.description('Placeholder documentation for __listOfInputDestinationRequest'),
          ),
        ),
        inputDevices: v.optional(
          v.pipe(
            v.array(InputDeviceRequestSchema),
            v.description('Placeholder documentation for __listOfInputDeviceRequest'),
          ),
        ),
        inputSecurityGroups: v.optional(
          v.pipe(
            v.array(StringSchema),
            v.description('Placeholder documentation for __listOf__string'),
          ),
        ),
        mediaConnectFlows: v.optional(
          v.pipe(
            v.array(MediaConnectFlowRequestSchema),
            v.description('Placeholder documentation for __listOfMediaConnectFlowRequest'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        roleArn: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        sources: v.optional(
          v.pipe(
            v.array(InputSourceRequestSchema),
            v.description('Placeholder documentation for __listOfInputSourceRequest'),
          ),
        ),
      }),
    )
    .output(UpdateInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdInputsInputId: t.procedure
    .input(
      v.object({
        inputId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DeleteInputResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputSecurityGroupsInputSecurityGroupId: t.procedure
    .input(
      v.object({
        inputSecurityGroupId: v.pipe(
          v.string(),
          v.description('Placeholder documentation for __string'),
        ),
      }),
    )
    .output(DescribeInputSecurityGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdInputSecurityGroupsInputSecurityGroupId: t.procedure
    .input(
      v.object({
        inputSecurityGroupId: v.pipe(
          v.string(),
          v.description('Placeholder documentation for __string'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
        ),
        whitelistRules: v.optional(
          v.pipe(
            v.array(InputWhitelistRuleCidrSchema),
            v.description('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
          ),
        ),
      }),
    )
    .output(UpdateInputSecurityGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdInputSecurityGroupsInputSecurityGroupId: t.procedure
    .input(
      v.object({
        inputSecurityGroupId: v.pipe(
          v.string(),
          v.description('Placeholder documentation for __string'),
        ),
      }),
    )
    .output(DeleteInputSecurityGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexesMultiplexId: t.procedure
    .input(
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DescribeMultiplexResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdMultiplexesMultiplexId: t.procedure
    .input(
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        multiplexSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                MaximumVideoBufferDelayMilliseconds: v.intersect([
                  IntegerMin800Max3000Schema,
                  v.pipe(v.any(), v.description('Maximum video buffer delay in milliseconds.')),
                ]),
                TransportStreamBitrate: v.intersect([
                  IntegerMin1000000Max100000000Schema,
                  v.pipe(v.any(), v.description('Transport stream bit rate.')),
                ]),
                TransportStreamId: v.intersect([
                  IntegerMin0Max65535Schema,
                  v.pipe(v.any(), v.description('Transport stream ID.')),
                ]),
                TransportStreamReservedBitrate: v.intersect([
                  IntegerMin0Max100000000Schema,
                  v.pipe(v.any(), v.description('Transport stream reserved bit rate.')),
                ]),
              }),
            ),
            v.description('Contains configuration for a Multiplex event'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
      }),
    )
    .output(UpdateMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdMultiplexesMultiplexId: t.procedure
    .input(
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DeleteMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdMultiplexesMultiplexIdProgramsProgramName: t.procedure
    .input(
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DescribeMultiplexProgramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdMultiplexesMultiplexIdProgramsProgramName: t.procedure
    .input(
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        multiplexProgramSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                PreferredChannelPipeline: v.intersect([
                  PreferredChannelPipelineSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Indicates which pipeline is preferred by the multiplex for program ingest.',
                    ),
                  ),
                ]),
                ProgramNumber: v.intersect([
                  IntegerMin0Max65535Schema,
                  v.pipe(v.any(), v.description('Unique program number.')),
                ]),
                ServiceDescriptor: v.intersect([
                  MultiplexProgramServiceDescriptorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Transport stream service descriptor configuration for the Multiplex program.',
                    ),
                  ),
                ]),
                VideoSettings: v.intersect([
                  MultiplexVideoSettingsSchema,
                  v.pipe(v.any(), v.description('Program video settings configuration.')),
                ]),
              }),
            ),
            v.description('Multiplex Program settings configuration.'),
          ),
        ),
      }),
    )
    .output(UpdateMultiplexProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdMultiplexesMultiplexIdProgramsProgramName: t.procedure
    .input(
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        programName: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DeleteMultiplexProgramResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdReservationsReservationId: t.procedure
    .input(
      v.object({
        reservationId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DescribeReservationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdReservationsReservationId: t.procedure
    .input(
      v.object({
        reservationId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        name: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        renewalSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AutomaticRenewal: v.intersect([
                  ReservationAutomaticRenewalSchema,
                  v.pipe(v.any(), v.description('Automatic renewal status for the reservation')),
                ]),
                RenewalCount: v.intersect([
                  IntegerMin1Schema,
                  v.pipe(v.any(), v.description('Count for the reservation renewal')),
                ]),
              }),
            ),
            v.description('The Renewal settings for Reservations'),
          ),
        ),
      }),
    )
    .output(UpdateReservationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdReservationsReservationId: t.procedure
    .input(
      v.object({
        reservationId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DeleteReservationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProdTagsResourceArnTagKeys: t.procedure
    .input(
      v.object({
        'resource-arn': v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        tagKeys: v.pipe(
          v.array(StringSchema),
          v.description('Placeholder documentation for __listOf__string'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDevicesInputDeviceId: t.procedure
    .input(
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DescribeInputDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdInputDevicesInputDeviceId: t.procedure
    .input(
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        hdDeviceSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ConfiguredInput: v.intersect([
                  InputDeviceConfiguredInputSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                    ),
                  ),
                ]),
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                    ),
                  ),
                ]),
                LatencyMs: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description("The Link device's buffer size (latency) in milliseconds (ms)."),
                  ),
                ]),
              }),
            ),
            v.description('Configurable settings for the input device.'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        uhdDeviceSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                ConfiguredInput: v.intersect([
                  InputDeviceConfiguredInputSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
                    ),
                  ),
                ]),
                MaxBitrate: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
                    ),
                  ),
                ]),
                LatencyMs: v.intersect([
                  IntegerSchema,
                  v.pipe(
                    v.any(),
                    v.description("The Link device's buffer size (latency) in milliseconds (ms)."),
                  ),
                ]),
              }),
            ),
            v.description('Configurable settings for the input device.'),
          ),
        ),
      }),
    )
    .output(UpdateInputDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDevicesInputDeviceIdThumbnailDataAccept: t.procedure
    .input(
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DescribeInputDeviceThumbnailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdOfferingsOfferingId: t.procedure
    .input(
      v.object({
        offeringId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(DescribeOfferingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDeviceTransfersTransferType: t.procedure
    .input(
      v.object({
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Placeholder documentation for MaxResults'),
          ),
        ),
        nextToken: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        transferType: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListInputDeviceTransfersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdInputDevices: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Placeholder documentation for MaxResults'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListInputDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdOfferings: t.procedure
    .input(
      v.partial(
        v.object({
          channelClass: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          channelConfiguration: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          codec: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          duration: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Placeholder documentation for MaxResults'),
          ),
          maximumBitrate: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          maximumFramerate: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          resolution: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          resourceType: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          specialFeature: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          videoQuality: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListOfferingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProdReservations: t.procedure
    .input(
      v.partial(
        v.object({
          channelClass: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          codec: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Placeholder documentation for MaxResults'),
          ),
          maximumBitrate: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          maximumFramerate: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          nextToken: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          resolution: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          resourceType: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          specialFeature: v.pipe(
            v.string(),
            v.description('Placeholder documentation for __string'),
          ),
          videoQuality: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListReservationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdOfferingsOfferingIdPurchase: t.procedure
    .input(
      v.object({
        offeringId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Placeholder documentation for __integerMin1'),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        renewalSettings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AutomaticRenewal: v.intersect([
                  ReservationAutomaticRenewalSchema,
                  v.pipe(v.any(), v.description('Automatic renewal status for the reservation')),
                ]),
                RenewalCount: v.intersect([
                  IntegerMin1Schema,
                  v.pipe(v.any(), v.description('Count for the reservation renewal')),
                ]),
              }),
            ),
            v.description('The Renewal settings for Reservations'),
          ),
        ),
        requestId: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        start: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Placeholder documentation for Tags'),
          ),
        ),
      }),
    )
    .output(PurchaseOfferingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdReboot: t.procedure
    .input(
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        force: v.optional(
          v.pipe(
            v.picklist(['NO', 'YES']),
            v.description('Whether or not to force reboot the input device.'),
          ),
        ),
      }),
    )
    .output(RebootInputDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdReject: t.procedure
    .input(
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(RejectInputDeviceTransferResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdChannelsChannelIdStart: t.procedure
    .input(
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(StartChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindow: t.procedure
    .input(
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(StartInputDeviceMaintenanceWindowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexesMultiplexIdStart: t.procedure
    .input(
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(StartMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdChannelsChannelIdStop: t.procedure
    .input(
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(StopChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdMultiplexesMultiplexIdStop: t.procedure
    .input(
      v.object({
        multiplexId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
      }),
    )
    .output(StopMultiplexResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProdInputDevicesInputDeviceIdTransfer: t.procedure
    .input(
      v.object({
        inputDeviceId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        targetCustomerId: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        targetRegion: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
        transferMessage: v.optional(
          v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        ),
      }),
    )
    .output(TransferInputDeviceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProdChannelsChannelIdChannelClass: t.procedure
    .input(
      v.object({
        channelId: v.pipe(v.string(), v.description('Placeholder documentation for __string')),
        channelClass: v.pipe(
          v.picklist(['STANDARD', 'SINGLE_PIPELINE']),
          v.description(
            'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
          ),
        ),
        destinations: v.optional(
          v.pipe(
            v.array(OutputDestinationSchema),
            v.description('Placeholder documentation for __listOfOutputDestination'),
          ),
        ),
      }),
    )
    .output(UpdateChannelClassResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
