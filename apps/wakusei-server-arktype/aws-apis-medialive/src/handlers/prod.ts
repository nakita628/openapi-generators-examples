import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const postProdInputDevicesInputDeviceIdAccept = os
  .route({
    method: 'POST',
    path: '/prod/inputDevices/{inputDeviceId}/accept',
    description:
      'Accept an incoming input device transfer. The ownership of the device will transfer to your AWS account.',
    successDescription: 'Success',
  })
  .input(type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }))
  .output(AcceptInputDeviceTransferResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdBatchDelete = os
  .route({
    method: 'POST',
    path: '/prod/batch/delete',
    description: 'Starts delete of resources.',
    successDescription: 'Success',
  })
  .input(
    type({
      'channelIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'inputIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'inputSecurityGroupIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'multiplexIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
    }),
  )
  .output(BatchDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdBatchStart = os
  .route({
    method: 'POST',
    path: '/prod/batch/start',
    description: 'Starts existing resources',
    successDescription: 'Success',
  })
  .input(
    type({
      'channelIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'multiplexIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
    }),
  )
  .output(BatchStartResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdBatchStop = os
  .route({
    method: 'POST',
    path: '/prod/batch/stop',
    description: 'Stops running resources',
    successDescription: 'Success',
  })
  .input(
    type({
      'channelIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'multiplexIds?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
    }),
  )
  .output(BatchStopResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdChannelsChannelIdSchedule = os
  .route({
    method: 'GET',
    path: '/prod/channels/{channelId}/schedule',
    description: 'Get a channel schedule',
    successDescription: 'Success',
  })
  .input(
    type({
      channelId: type('string').describe('Placeholder documentation for __string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(DescribeScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdChannelsChannelIdSchedule = os
  .route({
    method: 'PUT',
    path: '/prod/channels/{channelId}/schedule',
    description: 'Update a channel schedule',
    successDescription: 'Success',
  })
  .input(
    type({
      channelId: type('string').describe('Placeholder documentation for __string'),
      'creates?': type({
        'ScheduleActions?': type(ListOfScheduleActionSchema).and(
          type('unknown').describe('A list of schedule actions to create.'),
        ),
      }).describe(
        'A list of schedule actions to create (in a request) or that have been created (in a response).',
      ),
      'deletes?': type({
        'ActionNames?': type(ListOfStringSchema).and(
          type('unknown').describe('A list of schedule actions to delete.'),
        ),
      }).describe('A list of schedule actions to delete.'),
    }),
  )
  .output(BatchUpdateScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdChannelsChannelIdSchedule = os
  .route({
    method: 'DELETE',
    path: '/prod/channels/{channelId}/schedule',
    description: 'Delete all schedule actions on a channel.',
    successDescription: 'Success',
  })
  .input(type({ channelId: type('string').describe('Placeholder documentation for __string') }))
  .output(DeleteScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputDevicesInputDeviceIdCancel = os
  .route({
    method: 'POST',
    path: '/prod/inputDevices/{inputDeviceId}/cancel',
    description: 'Cancel an input device transfer that you have requested.',
    successDescription: 'Success',
  })
  .input(type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }))
  .output(CancelInputDeviceTransferResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdClaimDevice = os
  .route({
    method: 'POST',
    path: '/prod/claimDevice',
    description:
      'Send a request to claim an AWS Elemental device that you have purchased from a third-party vendor. After the request succeeds, you will own the device.',
    successDescription: 'Success',
  })
  .input(type({ 'id?': type('string').describe('Placeholder documentation for __string') }))
  .output(ClaimDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdChannels = os
  .route({
    method: 'GET',
    path: '/prod/channels',
    description: 'Produces list of channels that have been created',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListChannelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdChannels = os
  .route({
    method: 'POST',
    path: '/prod/channels',
    description: 'Creates a new channel',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      'cdiInputSpecification?': type({
        'Resolution?': type(CdiInputResolutionSchema).and(
          type('unknown').describe('Maximum CDI input resolution'),
        ),
      }).describe('Placeholder documentation for CdiInputSpecification'),
      'channelClass?': type("'STANDARD' | 'SINGLE_PIPELINE'").describe(
        'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
      ),
      'destinations?': type(OutputDestinationSchema)
        .array()
        .describe('Placeholder documentation for __listOfOutputDestination'),
      'encoderSettings?': type({
        'AudioDescriptions?': type(ListOfAudioDescriptionSchema).and('unknown'),
        'AvailBlanking?': type(AvailBlankingSchema).and(
          type('unknown').describe('Settings for ad avail blanking.'),
        ),
        'AvailConfiguration?': type(AvailConfigurationSchema).and(
          type('unknown').describe('Event-wide configuration settings for ad avail insertion.'),
        ),
        'BlackoutSlate?': type(BlackoutSlateSchema).and(
          type('unknown').describe('Settings for blackout slate.'),
        ),
        'CaptionDescriptions?': type(ListOfCaptionDescriptionSchema).and(
          type('unknown').describe('Settings for caption decriptions'),
        ),
        'FeatureActivations?': type(FeatureActivationsSchema).and(
          type('unknown').describe('Feature Activations'),
        ),
        'GlobalConfiguration?': type(GlobalConfigurationSchema).and(
          type('unknown').describe('Configuration settings that apply to the event as a whole.'),
        ),
        'MotionGraphicsConfiguration?': type(MotionGraphicsConfigurationSchema).and(
          type('unknown').describe('Settings for motion graphics.'),
        ),
        'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
          type('unknown').describe('Nielsen configuration settings.'),
        ),
        'OutputGroups?': type(ListOfOutputGroupSchema).and('unknown'),
        'TimecodeConfig?': type(TimecodeConfigSchema).and(
          type('unknown').describe(
            'Contains settings used to acquire and adjust timecode information from inputs.',
          ),
        ),
        'VideoDescriptions?': type(ListOfVideoDescriptionSchema).and('unknown'),
      }).describe('Encoder Settings'),
      'inputAttachments?': type(InputAttachmentSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputAttachment'),
      'inputSpecification?': type({
        'Codec?': type(InputCodecSchema).and(type('unknown').describe('Input codec')),
        'MaximumBitrate?': type(InputMaximumBitrateSchema).and(
          type('unknown').describe('Maximum input bitrate, categorized coarsely'),
        ),
        'Resolution?': type(InputResolutionSchema).and(
          type('unknown').describe('Input resolution, categorized coarsely'),
        ),
      }).describe('Placeholder documentation for InputSpecification'),
      'logLevel?': type("'ERROR' | 'WARNING' | 'INFO' | 'DEBUG' | 'DISABLED'").describe(
        'The log level the user wants for their channel.',
      ),
      'maintenance?': type({
        'MaintenanceDay?': type(MaintenanceDaySchema).and(
          type('unknown').describe(
            'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
          ),
        ),
        'MaintenanceStartTime?': type(StringPattern010920300Schema).and(
          type('unknown').describe(
            'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
          ),
        ),
      }).describe('Placeholder documentation for MaintenanceCreateSettings'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'requestId?': type('string').describe('Placeholder documentation for __string'),
      'reserved?': type('string').describe('Placeholder documentation for __string'),
      'roleArn?': type('string').describe('Placeholder documentation for __string'),
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      'vpc?': type({
        'PublicAddressAllocationIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'List of public address allocation ids to associate with ENIs that will be created in Output VPC.\nMust specify one for SINGLE_PIPELINE, two for STANDARD channels\n',
          ),
        ),
        'SecurityGroupIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'A list of up to 5 EC2 VPC security group IDs to attach to the Output VPC network interfaces.\nIf none are specified then the VPC default security group will be used\n',
          ),
        ),
        'SubnetIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'A list of VPC subnet IDs from the same VPC.\nIf STANDARD channel, subnet IDs must be mapped to two unique availability zones (AZ).\n',
          ),
        ),
      }).describe(
        'The properties for a private VPC Output\nWhen this property is specified, the output egress addresses will be created in a user specified VPC\n',
      ),
    }),
  )
  .output(CreateChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputs = os
  .route({
    method: 'GET',
    path: '/prod/inputs',
    description: 'Produces list of inputs that have been created',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListInputsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputs = os
  .route({
    method: 'POST',
    path: '/prod/inputs',
    description: 'Create an input',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      'destinations?': type(InputDestinationRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputDestinationRequest'),
      'inputDevices?': type(InputDeviceSettingsSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputDeviceSettings'),
      'inputSecurityGroups?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'mediaConnectFlows?': type(MediaConnectFlowRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfMediaConnectFlowRequest'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'requestId?': type('string').describe('Placeholder documentation for __string'),
      'roleArn?': type('string').describe('Placeholder documentation for __string'),
      'sources?': type(InputSourceRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputSourceRequest'),
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      'type?': type(
        "'UDP_PUSH' | 'RTP_PUSH' | 'RTMP_PUSH' | 'RTMP_PULL' | 'URL_PULL' | 'MP4_FILE' | 'MEDIACONNECT' | 'INPUT_DEVICE' | 'AWS_CDI' | 'TS_FILE'",
      ).describe('The different types of inputs that AWS Elemental MediaLive supports.'),
      'vpc?': type({
        'SecurityGroupIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'A list of up to 5 EC2 VPC security group IDs to attach to the Input VPC network interfaces.\nRequires subnetIds. If none are specified then the VPC default security group will be used.\n',
          ),
        ),
        'SubnetIds?': type(ListOfStringSchema).and(
          type('unknown').describe(
            'A list of 2 VPC subnet IDs from the same VPC.\nSubnet IDs must be mapped to two unique availability zones (AZ).\n',
          ),
        ),
      }).describe(
        'Settings for a private VPC Input.\nWhen this property is specified, the input destination addresses will be created in a VPC rather than with public Internet addresses.\nThis property requires setting the roleArn property on Input creation.\nNot compatible with the inputSecurityGroups property.\n',
      ),
    }),
  )
  .output(CreateInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputSecurityGroups = os
  .route({
    method: 'GET',
    path: '/prod/inputSecurityGroups',
    description: 'Produces a list of Input Security Groups for an account',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListInputSecurityGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputSecurityGroups = os
  .route({
    method: 'POST',
    path: '/prod/inputSecurityGroups',
    description: 'Creates a Input Security Group',
    successDescription: 'Success',
  })
  .input(
    type({
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      'whitelistRules?': type(InputWhitelistRuleCidrSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
    }),
  )
  .output(CreateInputSecurityGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdMultiplexes = os
  .route({
    method: 'GET',
    path: '/prod/multiplexes',
    description: 'Retrieve a list of the existing multiplexes.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListMultiplexesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdMultiplexes = os
  .route({
    method: 'POST',
    path: '/prod/multiplexes',
    description: 'Create a new multiplex.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      availabilityZones: type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      multiplexSettings: type({
        'MaximumVideoBufferDelayMilliseconds?': type(IntegerMin800Max3000Schema).and(
          type('unknown').describe('Maximum video buffer delay in milliseconds.'),
        ),
        'TransportStreamBitrate?': type(IntegerMin1000000Max100000000Schema).and(
          type('unknown').describe('Transport stream bit rate.'),
        ),
        'TransportStreamId?': type(IntegerMin0Max65535Schema).and(
          type('unknown').describe('Transport stream ID.'),
        ),
        'TransportStreamReservedBitrate?': type(IntegerMin0Max100000000Schema).and(
          type('unknown').describe('Transport stream reserved bit rate.'),
        ),
      }).describe('Contains configuration for a Multiplex event'),
      name: type('string').describe('Placeholder documentation for __string'),
      requestId: type('string').describe('Placeholder documentation for __string'),
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
    }),
  )
  .output(CreateMultiplexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdMultiplexesMultiplexIdPrograms = os
  .route({
    method: 'GET',
    path: '/prod/multiplexes/{multiplexId}/programs',
    description: 'List the programs that currently exist for a specific multiplex.',
    successDescription: 'Success',
  })
  .input(
    type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListMultiplexProgramsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdMultiplexesMultiplexIdPrograms = os
  .route({
    method: 'POST',
    path: '/prod/multiplexes/{multiplexId}/programs',
    description: 'Create a new program in the multiplex.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
      multiplexProgramSettings: type({
        'PreferredChannelPipeline?': type(PreferredChannelPipelineSchema).and(
          type('unknown').describe(
            'Indicates which pipeline is preferred by the multiplex for program ingest.',
          ),
        ),
        'ProgramNumber?': type(IntegerMin0Max65535Schema).and(
          type('unknown').describe('Unique program number.'),
        ),
        'ServiceDescriptor?': type(MultiplexProgramServiceDescriptorSchema).and(
          type('unknown').describe(
            'Transport stream service descriptor configuration for the Multiplex program.',
          ),
        ),
        'VideoSettings?': type(MultiplexVideoSettingsSchema).and(
          type('unknown').describe('Program video settings configuration.'),
        ),
      }).describe('Multiplex Program settings configuration.'),
      programName: type('string').describe('Placeholder documentation for __string'),
      requestId: type('string').describe('Placeholder documentation for __string'),
    }),
  )
  .output(CreateMultiplexProgramResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputsInputIdPartners = os
  .route({
    method: 'POST',
    path: '/prod/inputs/{inputId}/partners',
    description: 'Create a partner input',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      inputId: type('string').describe('Placeholder documentation for __string'),
      'requestId?': type('string').describe('Placeholder documentation for __string'),
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
    }),
  )
  .output(CreatePartnerInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdTagsResourceArn = os
  .route({
    method: 'GET',
    path: '/prod/tags/{resource-arn}',
    description: 'Produces list of tags that have been created for a resource',
    successDescription: 'Success',
  })
  .input(
    type({ 'resource-arn': type('string').describe('Placeholder documentation for __string') }),
  )
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdTagsResourceArn = os
  .route({
    method: 'POST',
    path: '/prod/tags/{resource-arn}',
    description: 'Create tags for a resource',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      'resource-arn': type('string').describe('Placeholder documentation for __string'),
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdChannelsChannelId = os
  .route({
    method: 'GET',
    path: '/prod/channels/{channelId}',
    description: 'Gets details about a channel',
    successDescription: 'Success',
  })
  .input(type({ channelId: type('string').describe('Placeholder documentation for __string') }))
  .output(DescribeChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdChannelsChannelId = os
  .route({
    method: 'PUT',
    path: '/prod/channels/{channelId}',
    description: 'Updates a channel.',
    successDescription: 'Success',
  })
  .input(
    type({
      channelId: type('string').describe('Placeholder documentation for __string'),
      'cdiInputSpecification?': type({
        'Resolution?': type(CdiInputResolutionSchema).and(
          type('unknown').describe('Maximum CDI input resolution'),
        ),
      }).describe('Placeholder documentation for CdiInputSpecification'),
      'destinations?': type(OutputDestinationSchema)
        .array()
        .describe('Placeholder documentation for __listOfOutputDestination'),
      'encoderSettings?': type({
        'AudioDescriptions?': type(ListOfAudioDescriptionSchema).and('unknown'),
        'AvailBlanking?': type(AvailBlankingSchema).and(
          type('unknown').describe('Settings for ad avail blanking.'),
        ),
        'AvailConfiguration?': type(AvailConfigurationSchema).and(
          type('unknown').describe('Event-wide configuration settings for ad avail insertion.'),
        ),
        'BlackoutSlate?': type(BlackoutSlateSchema).and(
          type('unknown').describe('Settings for blackout slate.'),
        ),
        'CaptionDescriptions?': type(ListOfCaptionDescriptionSchema).and(
          type('unknown').describe('Settings for caption decriptions'),
        ),
        'FeatureActivations?': type(FeatureActivationsSchema).and(
          type('unknown').describe('Feature Activations'),
        ),
        'GlobalConfiguration?': type(GlobalConfigurationSchema).and(
          type('unknown').describe('Configuration settings that apply to the event as a whole.'),
        ),
        'MotionGraphicsConfiguration?': type(MotionGraphicsConfigurationSchema).and(
          type('unknown').describe('Settings for motion graphics.'),
        ),
        'NielsenConfiguration?': type(NielsenConfigurationSchema).and(
          type('unknown').describe('Nielsen configuration settings.'),
        ),
        'OutputGroups?': type(ListOfOutputGroupSchema).and('unknown'),
        'TimecodeConfig?': type(TimecodeConfigSchema).and(
          type('unknown').describe(
            'Contains settings used to acquire and adjust timecode information from inputs.',
          ),
        ),
        'VideoDescriptions?': type(ListOfVideoDescriptionSchema).and('unknown'),
      }).describe('Encoder Settings'),
      'inputAttachments?': type(InputAttachmentSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputAttachment'),
      'inputSpecification?': type({
        'Codec?': type(InputCodecSchema).and(type('unknown').describe('Input codec')),
        'MaximumBitrate?': type(InputMaximumBitrateSchema).and(
          type('unknown').describe('Maximum input bitrate, categorized coarsely'),
        ),
        'Resolution?': type(InputResolutionSchema).and(
          type('unknown').describe('Input resolution, categorized coarsely'),
        ),
      }).describe('Placeholder documentation for InputSpecification'),
      'logLevel?': type("'ERROR' | 'WARNING' | 'INFO' | 'DEBUG' | 'DISABLED'").describe(
        'The log level the user wants for their channel.',
      ),
      'maintenance?': type({
        'MaintenanceDay?': type(MaintenanceDaySchema).and(
          type('unknown').describe(
            'Choose one day of the week for maintenance. The chosen day is used for all future maintenance windows.',
          ),
        ),
        'MaintenanceScheduledDate?': type(StringSchema).and(
          type('unknown').describe(
            'Choose a specific date for maintenance to occur. The chosen date is used for the next maintenance window only.',
          ),
        ),
        'MaintenanceStartTime?': type(StringPattern010920300Schema).and(
          type('unknown').describe(
            'Choose the hour that maintenance will start. The chosen time is used for all future maintenance windows.',
          ),
        ),
      }).describe('Placeholder documentation for MaintenanceUpdateSettings'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'roleArn?': type('string').describe('Placeholder documentation for __string'),
    }),
  )
  .output(UpdateChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdChannelsChannelId = os
  .route({
    method: 'DELETE',
    path: '/prod/channels/{channelId}',
    description: 'Starts deletion of channel. The associated outputs are also deleted.',
    successDescription: 'Success',
  })
  .input(type({ channelId: type('string').describe('Placeholder documentation for __string') }))
  .output(DeleteChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputsInputId = os
  .route({
    method: 'GET',
    path: '/prod/inputs/{inputId}',
    description: 'Produces details about an input',
    successDescription: 'Success',
  })
  .input(type({ inputId: type('string').describe('Placeholder documentation for __string') }))
  .output(DescribeInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdInputsInputId = os
  .route({
    method: 'PUT',
    path: '/prod/inputs/{inputId}',
    description: 'Updates an input.',
    successDescription: 'Success',
  })
  .input(
    type({
      inputId: type('string').describe('Placeholder documentation for __string'),
      'destinations?': type(InputDestinationRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputDestinationRequest'),
      'inputDevices?': type(InputDeviceRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputDeviceRequest'),
      'inputSecurityGroups?': type(StringSchema)
        .array()
        .describe('Placeholder documentation for __listOf__string'),
      'mediaConnectFlows?': type(MediaConnectFlowRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfMediaConnectFlowRequest'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'roleArn?': type('string').describe('Placeholder documentation for __string'),
      'sources?': type(InputSourceRequestSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputSourceRequest'),
    }),
  )
  .output(UpdateInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdInputsInputId = os
  .route({
    method: 'DELETE',
    path: '/prod/inputs/{inputId}',
    description: 'Deletes the input end point',
    successDescription: 'Success',
  })
  .input(type({ inputId: type('string').describe('Placeholder documentation for __string') }))
  .output(DeleteInputResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputSecurityGroupsInputSecurityGroupId = os
  .route({
    method: 'GET',
    path: '/prod/inputSecurityGroups/{inputSecurityGroupId}',
    description: 'Produces a summary of an Input Security Group',
    successDescription: 'Success',
  })
  .input(
    type({
      inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
    }),
  )
  .output(DescribeInputSecurityGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdInputSecurityGroupsInputSecurityGroupId = os
  .route({
    method: 'PUT',
    path: '/prod/inputSecurityGroups/{inputSecurityGroupId}',
    description: "Update an Input Security Group's Whilelists.",
    successDescription: 'Success',
  })
  .input(
    type({
      inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
      'whitelistRules?': type(InputWhitelistRuleCidrSchema)
        .array()
        .describe('Placeholder documentation for __listOfInputWhitelistRuleCidr'),
    }),
  )
  .output(UpdateInputSecurityGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdInputSecurityGroupsInputSecurityGroupId = os
  .route({
    method: 'DELETE',
    path: '/prod/inputSecurityGroups/{inputSecurityGroupId}',
    description: 'Deletes an Input Security Group',
    successDescription: 'Success',
  })
  .input(
    type({
      inputSecurityGroupId: type('string').describe('Placeholder documentation for __string'),
    }),
  )
  .output(DeleteInputSecurityGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdMultiplexesMultiplexId = os
  .route({
    method: 'GET',
    path: '/prod/multiplexes/{multiplexId}',
    description: 'Gets details about a multiplex.',
    successDescription: 'Success',
  })
  .input(type({ multiplexId: type('string').describe('Placeholder documentation for __string') }))
  .output(DescribeMultiplexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdMultiplexesMultiplexId = os
  .route({
    method: 'PUT',
    path: '/prod/multiplexes/{multiplexId}',
    description: 'Updates a multiplex.',
    successDescription: 'Success',
  })
  .input(
    type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
      'multiplexSettings?': type({
        'MaximumVideoBufferDelayMilliseconds?': type(IntegerMin800Max3000Schema).and(
          type('unknown').describe('Maximum video buffer delay in milliseconds.'),
        ),
        'TransportStreamBitrate?': type(IntegerMin1000000Max100000000Schema).and(
          type('unknown').describe('Transport stream bit rate.'),
        ),
        'TransportStreamId?': type(IntegerMin0Max65535Schema).and(
          type('unknown').describe('Transport stream ID.'),
        ),
        'TransportStreamReservedBitrate?': type(IntegerMin0Max100000000Schema).and(
          type('unknown').describe('Transport stream reserved bit rate.'),
        ),
      }).describe('Contains configuration for a Multiplex event'),
      'name?': type('string').describe('Placeholder documentation for __string'),
    }),
  )
  .output(UpdateMultiplexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdMultiplexesMultiplexId = os
  .route({
    method: 'DELETE',
    path: '/prod/multiplexes/{multiplexId}',
    description: 'Delete a multiplex. The multiplex must be idle.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(type({ multiplexId: type('string').describe('Placeholder documentation for __string') }))
  .output(DeleteMultiplexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdMultiplexesMultiplexIdProgramsProgramName = os
  .route({
    method: 'GET',
    path: '/prod/multiplexes/{multiplexId}/programs/{programName}',
    description: 'Get the details for a program in a multiplex.',
    successDescription: 'Success',
  })
  .input(
    type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
      programName: type('string').describe('Placeholder documentation for __string'),
    }),
  )
  .output(DescribeMultiplexProgramResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdMultiplexesMultiplexIdProgramsProgramName = os
  .route({
    method: 'PUT',
    path: '/prod/multiplexes/{multiplexId}/programs/{programName}',
    description: 'Update a program in a multiplex.',
    successDescription: 'Success',
  })
  .input(
    type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
      programName: type('string').describe('Placeholder documentation for __string'),
      'multiplexProgramSettings?': type({
        'PreferredChannelPipeline?': type(PreferredChannelPipelineSchema).and(
          type('unknown').describe(
            'Indicates which pipeline is preferred by the multiplex for program ingest.',
          ),
        ),
        'ProgramNumber?': type(IntegerMin0Max65535Schema).and(
          type('unknown').describe('Unique program number.'),
        ),
        'ServiceDescriptor?': type(MultiplexProgramServiceDescriptorSchema).and(
          type('unknown').describe(
            'Transport stream service descriptor configuration for the Multiplex program.',
          ),
        ),
        'VideoSettings?': type(MultiplexVideoSettingsSchema).and(
          type('unknown').describe('Program video settings configuration.'),
        ),
      }).describe('Multiplex Program settings configuration.'),
    }),
  )
  .output(UpdateMultiplexProgramResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdMultiplexesMultiplexIdProgramsProgramName = os
  .route({
    method: 'DELETE',
    path: '/prod/multiplexes/{multiplexId}/programs/{programName}',
    description: 'Delete a program from a multiplex.',
    successDescription: 'Success',
  })
  .input(
    type({
      multiplexId: type('string').describe('Placeholder documentation for __string'),
      programName: type('string').describe('Placeholder documentation for __string'),
    }),
  )
  .output(DeleteMultiplexProgramResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdReservationsReservationId = os
  .route({
    method: 'GET',
    path: '/prod/reservations/{reservationId}',
    description: 'Get details for a reservation.',
    successDescription: 'Success',
  })
  .input(type({ reservationId: type('string').describe('Placeholder documentation for __string') }))
  .output(DescribeReservationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdReservationsReservationId = os
  .route({
    method: 'PUT',
    path: '/prod/reservations/{reservationId}',
    description: 'Update reservation.',
    successDescription: 'Success',
  })
  .input(
    type({
      reservationId: type('string').describe('Placeholder documentation for __string'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'renewalSettings?': type({
        'AutomaticRenewal?': type(ReservationAutomaticRenewalSchema).and(
          type('unknown').describe('Automatic renewal status for the reservation'),
        ),
        'RenewalCount?': type(IntegerMin1Schema).and(
          type('unknown').describe('Count for the reservation renewal'),
        ),
      }).describe('The Renewal settings for Reservations'),
    }),
  )
  .output(UpdateReservationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdReservationsReservationId = os
  .route({
    method: 'DELETE',
    path: '/prod/reservations/{reservationId}',
    description: 'Delete an expired reservation.',
    successDescription: 'Success',
  })
  .input(type({ reservationId: type('string').describe('Placeholder documentation for __string') }))
  .output(DeleteReservationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteProdTagsResourceArnTagKeys = os
  .route({
    method: 'DELETE',
    path: '/prod/tags/{resource-arn}#tagKeys',
    description: 'Removes tags for a resource',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    type({
      'resource-arn': type('string').describe('Placeholder documentation for __string'),
      tagKeys: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StringSchema).array(),
        )
        .describe('Placeholder documentation for __listOf__string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputDevicesInputDeviceId = os
  .route({
    method: 'GET',
    path: '/prod/inputDevices/{inputDeviceId}',
    description: 'Gets the details for the input device',
    successDescription: 'Success',
  })
  .input(type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }))
  .output(DescribeInputDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdInputDevicesInputDeviceId = os
  .route({
    method: 'PUT',
    path: '/prod/inputDevices/{inputDeviceId}',
    description: 'Updates the parameters for the input device.',
    successDescription: 'Success',
  })
  .input(
    type({
      inputDeviceId: type('string').describe('Placeholder documentation for __string'),
      'hdDeviceSettings?': type({
        'ConfiguredInput?': type(InputDeviceConfiguredInputSchema).and(
          type('unknown').describe(
            "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
          ),
        ),
        'MaxBitrate?': type(IntegerSchema).and(
          type('unknown').describe(
            'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
          ),
        ),
        'LatencyMs?': type(IntegerSchema).and(
          type('unknown').describe("The Link device's buffer size (latency) in milliseconds (ms)."),
        ),
      }).describe('Configurable settings for the input device.'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'uhdDeviceSettings?': type({
        'ConfiguredInput?': type(InputDeviceConfiguredInputSchema).and(
          type('unknown').describe(
            "The input source that you want to use. If the device has a source connected to only one of its input ports, or if you don't care which source the device sends, specify Auto. If the device has sources connected to both its input ports, and you want to use a specific source, specify the source.",
          ),
        ),
        'MaxBitrate?': type(IntegerSchema).and(
          type('unknown').describe(
            'The maximum bitrate in bits per second. Set a value here to throttle the bitrate of the source video.',
          ),
        ),
        'LatencyMs?': type(IntegerSchema).and(
          type('unknown').describe("The Link device's buffer size (latency) in milliseconds (ms)."),
        ),
      }).describe('Configurable settings for the input device.'),
    }),
  )
  .output(UpdateInputDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputDevicesInputDeviceIdThumbnailDataAccept = os
  .route({
    method: 'GET',
    path: '/prod/inputDevices/{inputDeviceId}/thumbnailData#accept',
    description: 'Get the latest thumbnail data for the input device.',
    successDescription: 'Success',
  })
  .input(type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }))
  .output(DescribeInputDeviceThumbnailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdOfferingsOfferingId = os
  .route({
    method: 'GET',
    path: '/prod/offerings/{offeringId}',
    description: 'Get details for an offering.',
    successDescription: 'Success',
  })
  .input(type({ offeringId: type('string').describe('Placeholder documentation for __string') }))
  .output(DescribeOfferingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputDeviceTransfersTransferType = os
  .route({
    method: 'GET',
    path: '/prod/inputDeviceTransfers#transferType',
    description:
      'List input devices that are currently being transferred. List input devices that you are transferring from your AWS account or input devices that another AWS account is transferring to you.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      transferType: type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListInputDeviceTransfersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdInputDevices = os
  .route({
    method: 'GET',
    path: '/prod/inputDevices',
    description: 'List input devices',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListInputDevicesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdOfferings = os
  .route({
    method: 'GET',
    path: '/prod/offerings',
    description: 'List offerings available for purchase.',
    successDescription: 'Success',
  })
  .input(
    type({
      'channelClass?': type('string').describe('Placeholder documentation for __string'),
      'channelConfiguration?': type('string').describe('Placeholder documentation for __string'),
      'codec?': type('string').describe('Placeholder documentation for __string'),
      'duration?': type('string').describe('Placeholder documentation for __string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'maximumBitrate?': type('string').describe('Placeholder documentation for __string'),
      'maximumFramerate?': type('string').describe('Placeholder documentation for __string'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'resolution?': type('string').describe('Placeholder documentation for __string'),
      'resourceType?': type('string').describe('Placeholder documentation for __string'),
      'specialFeature?': type('string').describe('Placeholder documentation for __string'),
      'videoQuality?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListOfferingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProdReservations = os
  .route({
    method: 'GET',
    path: '/prod/reservations',
    description: 'List purchased reservations.',
    successDescription: 'Success',
  })
  .input(
    type({
      'channelClass?': type('string').describe('Placeholder documentation for __string'),
      'codec?': type('string').describe('Placeholder documentation for __string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000')
        .describe('Placeholder documentation for MaxResults'),
      'maximumBitrate?': type('string').describe('Placeholder documentation for __string'),
      'maximumFramerate?': type('string').describe('Placeholder documentation for __string'),
      'nextToken?': type('string').describe('Placeholder documentation for __string'),
      'resolution?': type('string').describe('Placeholder documentation for __string'),
      'resourceType?': type('string').describe('Placeholder documentation for __string'),
      'specialFeature?': type('string').describe('Placeholder documentation for __string'),
      'videoQuality?': type('string').describe('Placeholder documentation for __string'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListReservationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdOfferingsOfferingIdPurchase = os
  .route({
    method: 'POST',
    path: '/prod/offerings/{offeringId}/purchase',
    description: 'Purchase an offering and create a reservation.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    type({
      offeringId: type('string').describe('Placeholder documentation for __string'),
      count: type('number.integer >= 1').describe('Placeholder documentation for __integerMin1'),
      'name?': type('string').describe('Placeholder documentation for __string'),
      'renewalSettings?': type({
        'AutomaticRenewal?': type(ReservationAutomaticRenewalSchema).and(
          type('unknown').describe('Automatic renewal status for the reservation'),
        ),
        'RenewalCount?': type(IntegerMin1Schema).and(
          type('unknown').describe('Count for the reservation renewal'),
        ),
      }).describe('The Renewal settings for Reservations'),
      'requestId?': type('string').describe('Placeholder documentation for __string'),
      'start?': type('string').describe('Placeholder documentation for __string'),
      'tags?': type({ '[string]': StringSchema }).describe('Placeholder documentation for Tags'),
    }),
  )
  .output(PurchaseOfferingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputDevicesInputDeviceIdReboot = os
  .route({
    method: 'POST',
    path: '/prod/inputDevices/{inputDeviceId}/reboot',
    description:
      'Send a reboot command to the specified input device. The device will begin rebooting within a few seconds of sending the command. When the reboot is complete, the device’s connection status will change to connected.',
    successDescription: 'Success',
  })
  .input(
    type({
      inputDeviceId: type('string').describe('Placeholder documentation for __string'),
      'force?': type("'NO' | 'YES'").describe('Whether or not to force reboot the input device.'),
    }),
  )
  .output(RebootInputDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputDevicesInputDeviceIdReject = os
  .route({
    method: 'POST',
    path: '/prod/inputDevices/{inputDeviceId}/reject',
    description: 'Reject the transfer of the specified input device to your AWS account.',
    successDescription: 'Success',
  })
  .input(type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }))
  .output(RejectInputDeviceTransferResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdChannelsChannelIdStart = os
  .route({
    method: 'POST',
    path: '/prod/channels/{channelId}/start',
    description: 'Starts an existing channel',
    successDescription: 'Success',
  })
  .input(type({ channelId: type('string').describe('Placeholder documentation for __string') }))
  .output(StartChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputDevicesInputDeviceIdStartInputDeviceMaintenanceWindow = os
  .route({
    method: 'POST',
    path: '/prod/inputDevices/{inputDeviceId}/startInputDeviceMaintenanceWindow',
    description:
      'Start a maintenance window for the specified input device. Starting a maintenance window will give the device up to two hours to install software. If the device was streaming prior to the maintenance, it will resume streaming when the software is fully installed. Devices automatically install updates while they are powered on and their MediaLive channels are stopped. A maintenance window allows you to update a device without having to stop MediaLive channels that use the device. The device must remain powered on and connected to the internet for the duration of the maintenance.',
    successDescription: 'Success',
  })
  .input(type({ inputDeviceId: type('string').describe('Placeholder documentation for __string') }))
  .output(StartInputDeviceMaintenanceWindowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdMultiplexesMultiplexIdStart = os
  .route({
    method: 'POST',
    path: '/prod/multiplexes/{multiplexId}/start',
    description:
      'Start (run) the multiplex. Starting the multiplex does not start the channels. You must explicitly start each channel.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(type({ multiplexId: type('string').describe('Placeholder documentation for __string') }))
  .output(StartMultiplexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdChannelsChannelIdStop = os
  .route({
    method: 'POST',
    path: '/prod/channels/{channelId}/stop',
    description: 'Stops a running channel',
    successDescription: 'Success',
  })
  .input(type({ channelId: type('string').describe('Placeholder documentation for __string') }))
  .output(StopChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdMultiplexesMultiplexIdStop = os
  .route({
    method: 'POST',
    path: '/prod/multiplexes/{multiplexId}/stop',
    description:
      "Stops a running multiplex. If the multiplex isn't running, this action has no effect.",
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(type({ multiplexId: type('string').describe('Placeholder documentation for __string') }))
  .output(StopMultiplexResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProdInputDevicesInputDeviceIdTransfer = os
  .route({
    method: 'POST',
    path: '/prod/inputDevices/{inputDeviceId}/transfer',
    description:
      'Start an input device transfer to another AWS account. After you make the request, the other account must accept or reject the transfer.',
    successDescription: 'Success',
  })
  .input(
    type({
      inputDeviceId: type('string').describe('Placeholder documentation for __string'),
      'targetCustomerId?': type('string').describe('Placeholder documentation for __string'),
      'targetRegion?': type('string').describe('Placeholder documentation for __string'),
      'transferMessage?': type('string').describe('Placeholder documentation for __string'),
    }),
  )
  .output(TransferInputDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putProdChannelsChannelIdChannelClass = os
  .route({
    method: 'PUT',
    path: '/prod/channels/{channelId}/channelClass',
    description: 'Changes the class of the channel.',
    successDescription: 'Success',
  })
  .input(
    type({
      channelId: type('string').describe('Placeholder documentation for __string'),
      channelClass: type("'STANDARD' | 'SINGLE_PIPELINE'").describe(
        'A standard channel has two encoding pipelines and a single pipeline channel only has one.',
      ),
      'destinations?': type(OutputDestinationSchema)
        .array()
        .describe('Placeholder documentation for __listOfOutputDestination'),
    }),
  )
  .output(UpdateChannelClassResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
