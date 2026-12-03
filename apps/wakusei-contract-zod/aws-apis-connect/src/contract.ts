import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AfterContactWorkTimeLimitSchema,
  AgentFirstNameSchema,
  AgentLastNameSchema,
  AgentStatusTypeSchema,
  AgentsMinOneMaxHundredSchema,
  AliasArnSchema,
  AssociateDefaultVocabularyResponseSchema,
  AssociateInstanceStorageConfigResponseSchema,
  AssociateSecurityKeyResponseSchema,
  AssociationIdSchema,
  AttributeValueSchema,
  AutoAcceptSchema,
  BooleanSchema,
  BotNameSchema,
  ChannelsSchema,
  ChatContentSchema,
  ChatContentTypeSchema,
  ChatParticipantRoleConfigSchema,
  ChatStreamingEndpointARNSchema,
  ClaimPhoneNumberResponseSchema,
  ContactFilterSchema,
  ContactFlowIdSchema,
  ContactFlowTypeSchema,
  ContactIdSchema,
  ControlPlaneTagFilterSchema,
  CreateAgentStatusResponseSchema,
  CreateContactFlowModuleResponseSchema,
  CreateContactFlowResponseSchema,
  CreateHoursOfOperationResponseSchema,
  CreateInstanceResponseSchema,
  CreateIntegrationAssociationResponseSchema,
  CreateParticipantResponseSchema,
  CreateQueueResponseSchema,
  CreateQuickConnectResponseSchema,
  CreateRoutingProfileResponseSchema,
  CreateRuleResponseSchema,
  CreateSecurityProfileResponseSchema,
  CreateTaskTemplateResponseSchema,
  CreateTrafficDistributionGroupResponseSchema,
  CreateUseCaseResponseSchema,
  CreateUserHierarchyGroupResponseSchema,
  CreateUserResponseSchema,
  CreateVocabularyResponseSchema,
  CurrentMetricSchema,
  CurrentMetricSortCriteriaSchema,
  DeleteContactFlowModuleResponseSchema,
  DeleteContactFlowResponseSchema,
  DeleteTaskTemplateResponseSchema,
  DeleteTrafficDistributionGroupResponseSchema,
  DeleteVocabularyResponseSchema,
  DescribeAgentStatusResponseSchema,
  DescribeContactFlowModuleResponseSchema,
  DescribeContactFlowResponseSchema,
  DescribeContactResponseSchema,
  DescribeHoursOfOperationResponseSchema,
  DescribeInstanceAttributeResponseSchema,
  DescribeInstanceResponseSchema,
  DescribeInstanceStorageConfigResponseSchema,
  DescribePhoneNumberResponseSchema,
  DescribeQueueResponseSchema,
  DescribeQuickConnectResponseSchema,
  DescribeRoutingProfileResponseSchema,
  DescribeRuleResponseSchema,
  DescribeSecurityProfileResponseSchema,
  DescribeTrafficDistributionGroupResponseSchema,
  DescribeUserHierarchyGroupResponseSchema,
  DescribeUserHierarchyStructureResponseSchema,
  DescribeUserResponseSchema,
  DescribeVocabularyResponseSchema,
  DismissUserContactResponseSchema,
  DisplayNameSchema,
  DistributionListSchema,
  EmailSchema,
  EventSourceNameSchema,
  FilterV2Schema,
  GetContactAttributesResponseSchema,
  GetCurrentMetricDataResponseSchema,
  GetCurrentUserDataResponseSchema,
  GetFederationTokenResponseSchema,
  GetMetricDataResponseSchema,
  GetMetricDataV2ResponseSchema,
  GetTaskTemplateResponseSchema,
  GetTrafficDistributionResponseSchema,
  GroupingSchema,
  GroupingV2Schema,
  HierarchyGroupConditionSchema,
  HierarchyLevelUpdateSchema,
  HistoricalMetricSchema,
  HoursOfOperationConfigSchema,
  IntegrationAssociationIdSchema,
  InvisibleTaskTemplateFieldsSchema,
  KinesisFirehoseConfigSchema,
  KinesisStreamConfigSchema,
  KinesisVideoStreamConfigSchema,
  LexRegionSchema,
  ListAgentStatusResponseSchema,
  ListApprovedOriginsResponseSchema,
  ListBotsResponseSchema,
  ListContactFlowModulesResponseSchema,
  ListContactFlowsResponseSchema,
  ListContactReferencesResponseSchema,
  ListDefaultVocabulariesResponseSchema,
  ListHoursOfOperationsResponseSchema,
  ListInstanceAttributesResponseSchema,
  ListInstanceStorageConfigsResponseSchema,
  ListInstancesResponseSchema,
  ListIntegrationAssociationsResponseSchema,
  ListLambdaFunctionsResponseSchema,
  ListLexBotsResponseSchema,
  ListPhoneNumbersResponseSchema,
  ListPhoneNumbersV2ResponseSchema,
  ListPromptsResponseSchema,
  ListQueueQuickConnectsResponseSchema,
  ListQueuesResponseSchema,
  ListQuickConnectsResponseSchema,
  ListRoutingProfileQueuesResponseSchema,
  ListRoutingProfilesResponseSchema,
  ListRulesResponseSchema,
  ListSecurityKeysResponseSchema,
  ListSecurityProfilePermissionsResponseSchema,
  ListSecurityProfilesResponseSchema,
  ListTagsForResourceResponseSchema,
  ListTaskTemplatesResponseSchema,
  ListTrafficDistributionGroupsResponseSchema,
  ListUseCasesResponseSchema,
  ListUserHierarchyGroupsResponseSchema,
  ListUsersResponseSchema,
  MediaConcurrencySchema,
  MetricV2Schema,
  MonitorCapabilitySchema,
  MonitorContactResponseSchema,
  OutboundCallerIdNameSchema,
  ParticipantRoleSchema,
  PhoneNumberCountryCodeSchema,
  PhoneNumberIdSchema,
  PhoneNumberQuickConnectConfigSchema,
  PhoneNumberSchema,
  PhoneNumberTypeSchema,
  PhoneTypeSchema,
  PutUserStatusResponseSchema,
  QueueQuickConnectConfigSchema,
  QueueSearchConditionListSchema,
  QueueTypeSchema,
  QueuesSchema,
  QuickConnectIdSchema,
  QuickConnectTypeSchema,
  ReadOnlyTaskTemplateFieldsSchema,
  ReferenceSchema,
  ReferenceTypeSchema,
  RehydrationTypeSchema,
  ReplicateInstanceResponseSchema,
  RequiredTaskTemplateFieldsSchema,
  ResumeContactRecordingResponseSchema,
  RoutingProfileQueueConfigSchema,
  RoutingProfileQueueReferenceSchema,
  RoutingProfileSearchConditionListSchema,
  RoutingProfilesSchema,
  RuleActionSchema,
  S3ConfigSchema,
  SearchAvailablePhoneNumbersResponseSchema,
  SearchQueuesResponseSchema,
  SearchRoutingProfilesResponseSchema,
  SearchSecurityProfilesResponseSchema,
  SearchUsersResponseSchema,
  SearchVocabulariesResponseSchema,
  SearchableQueueTypeSchema,
  SecurityProfileIdSchema,
  SecurityProfilePermissionSchema,
  SecurityProfilePolicyValueSchema,
  SecurityProfileSearchConditionListSchema,
  StartChatContactResponseSchema,
  StartContactRecordingResponseSchema,
  StartContactStreamingResponseSchema,
  StartOutboundVoiceContactResponseSchema,
  StartTaskContactResponseSchema,
  StopContactRecordingResponseSchema,
  StopContactResponseSchema,
  StopContactStreamingResponseSchema,
  StorageTypeSchema,
  StringConditionSchema,
  SupportedMessagingContentTypeSchema,
  SuspendContactRecordingResponseSchema,
  TagKeySchema,
  TagRestrictedResourceNameSchema,
  TagValueSchema,
  TaskTemplateDefaultFieldValueListSchema,
  TaskTemplateFieldSchema,
  TransferContactResponseSchema,
  UpdateContactAttributesResponseSchema,
  UpdateContactFlowContentResponseSchema,
  UpdateContactFlowMetadataResponseSchema,
  UpdateContactFlowModuleContentResponseSchema,
  UpdateContactFlowModuleMetadataResponseSchema,
  UpdateContactFlowNameResponseSchema,
  UpdateContactResponseSchema,
  UpdateContactScheduleResponseSchema,
  UpdateParticipantRoleConfigResponseSchema,
  UpdatePhoneNumberResponseSchema,
  UpdateTaskTemplateResponseSchema,
  UpdateTrafficDistributionResponseSchema,
  UserDataHierarchyGroupsSchema,
  UserQuickConnectConfigSchema,
  UserSearchConditionListSchema,
  VoiceRecordingTrackSchema,
} from './components'

export const contract = {
  putInstanceInstanceIdApprovedOrigin: oc
    .route({
      method: 'PUT',
      path: '/instance/{InstanceId}/approved-origin',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates an approved origin to an Amazon Connect instance.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Origin: z.string().max(267).meta({ description: 'The domain to add to your allow list.' }),
      }),
    ),
  postInstanceInstanceIdBot: oc
    .route({
      method: 'POST',
      path: '/instance/{InstanceId}/bot',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Revokes authorization from the specified instance to access the specified Amazon Lex or Amazon Lex V2 bot. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        LexBot: z
          .object({
            Name: z
              .intersection(
                BotNameSchema,
                z.any().meta({ description: 'The name of the Amazon Lex bot.' }),
              )
              .exactOptional(),
            LexRegion: z
              .intersection(
                LexRegionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services Region where the Amazon Lex bot was created.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information of an Amazon Lex bot.' })
          .exactOptional(),
        LexV2Bot: z
          .object({
            AliasArn: z
              .intersection(
                AliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information of an Amazon Lex V2 bot.' })
          .exactOptional(),
      }),
    ),
  putInstanceInstanceIdBot: oc
    .route({
      method: 'PUT',
      path: '/instance/{InstanceId}/bot',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Allows the specified Amazon Connect instance to access the specified Amazon Lex or Amazon Lex V2 bot.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        LexBot: z
          .object({
            Name: z
              .intersection(
                BotNameSchema,
                z.any().meta({ description: 'The name of the Amazon Lex bot.' }),
              )
              .exactOptional(),
            LexRegion: z
              .intersection(
                LexRegionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services Region where the Amazon Lex bot was created.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information of an Amazon Lex bot.' })
          .exactOptional(),
        LexV2Bot: z
          .object({
            AliasArn: z
              .intersection(
                AliasArnSchema,
                z
                  .any()
                  .meta({
                    description: 'The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information of an Amazon Lex V2 bot.' })
          .exactOptional(),
      }),
    ),
  putDefaultVocabularyInstanceIdLanguageCode: oc
    .route({
      method: 'PUT',
      path: '/default-vocabulary/{InstanceId}/{LanguageCode}',
      description:
        'Associates an existing vocabulary as the default. Contact Lens for Amazon Connect uses the vocabulary in post-call and real-time analysis sessions for the given language.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        LanguageCode: z.enum([
          'ar-AE',
          'de-CH',
          'de-DE',
          'en-AB',
          'en-AU',
          'en-GB',
          'en-IE',
          'en-IN',
          'en-US',
          'en-WL',
          'es-ES',
          'es-US',
          'fr-CA',
          'fr-FR',
          'hi-IN',
          'it-IT',
          'ja-JP',
          'ko-KR',
          'pt-BR',
          'pt-PT',
          'zh-CN',
          'en-NZ',
          'en-ZA',
        ]),
        VocabularyId: z
          .string()
          .min(1)
          .max(500)
          .meta({
            description:
              'The identifier of the custom vocabulary. If this is empty, the default is set to none.',
          })
          .exactOptional(),
      }),
    )
    .output(AssociateDefaultVocabularyResponseSchema),
  putInstanceInstanceIdStorageConfig: oc
    .route({
      method: 'PUT',
      path: '/instance/{InstanceId}/storage-config',
      description:
        "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates a storage resource type for the first time. You can only associate one type of storage configuration in a single call. This means, for example, that you can't define an instance with multiple S3 buckets for storing chat transcripts.</p> <p>This API does not create a resource that doesn't exist. It only associates it to the instance. Ensure that the resource being specified in the storage configuration, like an S3 bucket, exists when being used for association.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ResourceType: z
          .enum([
            'CHAT_TRANSCRIPTS',
            'CALL_RECORDINGS',
            'SCHEDULED_REPORTS',
            'MEDIA_STREAMS',
            'CONTACT_TRACE_RECORDS',
            'AGENT_EVENTS',
            'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
            'ATTACHMENTS',
            'CONTACT_EVALUATIONS',
          ])
          .meta({ description: 'A valid resource type.' }),
        StorageConfig: z
          .object({
            AssociationId: z
              .intersection(
                AssociationIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
                  }),
              )
              .exactOptional(),
            StorageType: z
              .intersection(
                StorageTypeSchema,
                z.any().meta({ description: 'A valid storage type.' }),
              )
              .exactOptional(),
            S3Config: z
              .intersection(
                S3ConfigSchema,
                z.any().meta({ description: 'The S3 bucket configuration.' }),
              )
              .exactOptional(),
            KinesisVideoStreamConfig: z
              .intersection(
                KinesisVideoStreamConfigSchema,
                z.any().meta({ description: 'The configuration of the Kinesis video stream.' }),
              )
              .exactOptional(),
            KinesisStreamConfig: z
              .intersection(
                KinesisStreamConfigSchema,
                z.any().meta({ description: 'The configuration of the Kinesis data stream.' }),
              )
              .exactOptional(),
            KinesisFirehoseConfig: z
              .intersection(
                KinesisFirehoseConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'The configuration of the Kinesis Firehose delivery stream.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The storage configuration for the instance.' }),
      }),
    )
    .output(AssociateInstanceStorageConfigResponseSchema),
  putInstanceInstanceIdLambdaFunction: oc
    .route({
      method: 'PUT',
      path: '/instance/{InstanceId}/lambda-function',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Allows the specified Amazon Connect instance to access the specified Lambda function.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        FunctionArn: z
          .string()
          .min(1)
          .max(140)
          .meta({
            description:
              'The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of characters allowed is 140.',
          }),
      }),
    ),
  putInstanceInstanceIdLexBot: oc
    .route({
      method: 'PUT',
      path: '/instance/{InstanceId}/lex-bot',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Allows the specified Amazon Connect instance to access the specified Amazon Lex V1 bot. This API only supports the association of Amazon Lex V1 bots.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        LexBot: z
          .object({
            Name: z
              .intersection(
                BotNameSchema,
                z.any().meta({ description: 'The name of the Amazon Lex bot.' }),
              )
              .exactOptional(),
            LexRegion: z
              .intersection(
                LexRegionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Web Services Region where the Amazon Lex bot was created.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information of an Amazon Lex bot.' }),
      }),
    ),
  putPhoneNumberPhoneNumberIdContactFlow: oc
    .route({
      method: 'PUT',
      path: '/phone-number/{PhoneNumberId}/contact-flow',
      description:
        '<p>Associates a flow with a phone number claimed to your Amazon Connect instance.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PhoneNumberId: z.string(),
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactFlowId: z.string().max(500).meta({ description: 'The identifier of the flow.' }),
      }),
    ),
  postQueuesInstanceIdQueueIdAssociateQuickConnects: oc
    .route({
      method: 'POST',
      path: '/queues/{InstanceId}/{QueueId}/associate-quick-connects',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates a set of quick connects with a queue.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        QuickConnectIds: z
          .array(QuickConnectIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The quick connects to associate with this queue.' }),
      }),
    ),
  postRoutingProfilesInstanceIdRoutingProfileIdAssociateQueues: oc
    .route({
      method: 'POST',
      path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/associate-queues',
      description: 'Associates a set of queues with a routing profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        QueueConfigs: z
          .array(RoutingProfileQueueConfigSchema)
          .min(1)
          .max(10)
          .meta({ description: 'The queues to associate with this routing profile.' }),
      }),
    ),
  putInstanceInstanceIdSecurityKey: oc
    .route({
      method: 'PUT',
      path: '/instance/{InstanceId}/security-key',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates a security key to the instance.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Key: z
          .string()
          .min(1)
          .max(1024)
          .meta({ description: 'A valid security key in PEM format.' }),
      }),
    )
    .output(AssociateSecurityKeyResponseSchema),
  postPhoneNumberClaim: oc
    .route({
      method: 'POST',
      path: '/phone-number/claim',
      description:
        '<p>Claims an available phone number to your Amazon Connect instance or traffic distribution group. You can call this API only in the same Amazon Web Services Region where the Amazon Connect instance or traffic distribution group was created.</p> <p>For more information about how to use this operation, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/claim-phone-number.html">Claim a phone number in your country</a> and <a href="https://docs.aws.amazon.com/connect/latest/adminguide/claim-phone-numbers-traffic-distribution-groups.html">Claim phone numbers to traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>. </p> <important> <p>You can call the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_SearchAvailablePhoneNumbers.html">SearchAvailablePhoneNumbers</a> API for available phone numbers that you can claim. Call the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> API to verify the status of a previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ClaimPhoneNumber.html">ClaimPhoneNumber</a> operation.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        TargetArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
          }),
        PhoneNumber: z
          .string()
          .regex(/\\+[1-9]\\d{1,14}$/)
          .meta({
            description:
              'The phone number you want to claim. Phone numbers are formatted <code>[+] [country code] [subscriber number including area code]</code>.',
          }),
        PhoneNumberDescription: z
          .string()
          .regex(/^[\W\S_]*/)
          .min(0)
          .max(500)
          .meta({ description: 'The description of the phone number.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              '<p>A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.</p> <p>Pattern: <code>^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$</code> </p>',
          })
          .exactOptional(),
      }),
    )
    .output(ClaimPhoneNumberResponseSchema),
  getAgentStatusInstanceId: oc
    .route({
      method: 'GET',
      path: '/agent-status/{InstanceId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists agent statuses.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        AgentStatusTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AgentStatusTypeSchema).max(3),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAgentStatusResponseSchema),
  putAgentStatusInstanceId: oc
    .route({
      method: 'PUT',
      path: '/agent-status/{InstanceId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates an agent status for the specified Amazon Connect instance.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z.string().min(1).max(127).meta({ description: 'The name of the status.' }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the status.' })
          .exactOptional(),
        State: z.enum(['ENABLED', 'DISABLED']).meta({ description: 'The state of the status.' }),
        DisplayOrder: z
          .int()
          .min(1)
          .max(50)
          .meta({ description: 'The display order of the status.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateAgentStatusResponseSchema),
  putContactFlowsInstanceId: oc
    .route({
      method: 'PUT',
      path: '/contact-flows/{InstanceId}',
      description:
        '<p>Creates a flow for the specified Amazon Connect instance.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z.string().min(1).meta({ description: 'The name of the flow.' }),
        Type: z
          .enum([
            'CONTACT_FLOW',
            'CUSTOMER_QUEUE',
            'CUSTOMER_HOLD',
            'CUSTOMER_WHISPER',
            'AGENT_HOLD',
            'AGENT_WHISPER',
            'OUTBOUND_WHISPER',
            'AGENT_TRANSFER',
            'QUEUE_TRANSFER',
          ])
          .meta({
            description:
              'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
          }),
        Description: z
          .string()
          .meta({ description: 'The description of the flow. ' })
          .exactOptional(),
        Content: z.string().meta({ description: 'The content of the flow. ' }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateContactFlowResponseSchema),
  putContactFlowModulesInstanceId: oc
    .route({
      method: 'PUT',
      path: '/contact-flow-modules/{InstanceId}',
      description: 'Creates a flow module for the specified Amazon Connect instance. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(127)
          .meta({ description: 'The name of the flow module.' }),
        Description: z
          .string()
          .regex(/.*\S.*/)
          .min(0)
          .max(500)
          .meta({ description: 'The description of the flow module. ' })
          .exactOptional(),
        Content: z
          .string()
          .min(1)
          .max(256000)
          .meta({ description: 'The content of the flow module.' }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateContactFlowModuleResponseSchema),
  putHoursOfOperationsInstanceId: oc
    .route({
      method: 'PUT',
      path: '/hours-of-operations/{InstanceId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates hours of operation. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({ description: 'The name of the hours of operation.' }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the hours of operation.' })
          .exactOptional(),
        TimeZone: z.string().meta({ description: 'The time zone of the hours of operation.' }),
        Config: z
          .array(HoursOfOperationConfigSchema)
          .min(0)
          .max(100)
          .meta({
            description:
              'Configuration information for the hours of operation: day, start time, and end time.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateHoursOfOperationResponseSchema),
  getInstance: oc
    .route({
      method: 'GET',
      path: '/instance',
      description:
        "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Return a list of instances which are in active state, creation-in-progress state, and failed state. Instances that aren't successfully created (they are in a failed state) are returned only for 24 hours after the CreateInstance API was invoked.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInstancesResponseSchema),
  putInstance: oc
    .route({
      method: 'PUT',
      path: '/instance',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Initiates an Amazon Connect instance with all the supported channels enabled. It does not attach any storage, such as Amazon Simple Storage Service (Amazon S3) or Amazon Kinesis. It also does not allow for any configurations on features, such as Contact Lens for Amazon Connect. </p> <p>Amazon Connect enforces a limit on the total number of instances that you can create or delete in 30 days. If you exceed this limit, you will get an error message indicating there has been an excessive number of attempts at creating or deleting instances. You must wait 30 days before you can restart creating and deleting instances in your account.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ClientToken: z
          .string()
          .max(500)
          .meta({ description: 'The idempotency token.' })
          .exactOptional(),
        IdentityManagementType: z
          .enum(['SAML', 'CONNECT_MANAGED', 'EXISTING_DIRECTORY'])
          .meta({ description: 'The type of identity management for your Amazon Connect users.' }),
        InstanceAlias: z
          .string()
          .regex(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/)
          .min(1)
          .max(45)
          .meta({ description: 'The name for your instance.' })
          .exactOptional(),
        DirectoryId: z
          .string()
          .regex(/^d-[0-9a-f]{10}$/)
          .length(12)
          .meta({ description: 'The identifier for the directory.' })
          .exactOptional(),
        InboundCallsEnabled: z
          .boolean()
          .meta({ description: 'Your contact center handles incoming contacts.' }),
        OutboundCallsEnabled: z
          .boolean()
          .meta({ description: 'Your contact center allows outbound calls.' }),
      }),
    )
    .output(CreateInstanceResponseSchema),
  getInstanceInstanceIdIntegrationAssociations: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/integration-associations',
      description:
        'Provides summary information about the Amazon Web Services resource associations for the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        integrationType: z
          .enum([
            'EVENT',
            'VOICE_ID',
            'PINPOINT_APP',
            'WISDOM_ASSISTANT',
            'WISDOM_KNOWLEDGE_BASE',
            'CASES_DOMAIN',
          ])
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListIntegrationAssociationsResponseSchema),
  putInstanceInstanceIdIntegrationAssociations: oc
    .route({
      method: 'PUT',
      path: '/instance/{InstanceId}/integration-associations',
      description:
        'Creates an Amazon Web Services resource association with an Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        IntegrationType: z
          .enum([
            'EVENT',
            'VOICE_ID',
            'PINPOINT_APP',
            'WISDOM_ASSISTANT',
            'WISDOM_KNOWLEDGE_BASE',
            'CASES_DOMAIN',
          ])
          .meta({ description: 'The type of information to be ingested.' }),
        IntegrationArn: z
          .string()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) of the integration.</p> <note> <p>When integrating with Amazon Pinpoint, the Amazon Connect and Amazon Pinpoint instances must be in the same account.</p> </note>',
          }),
        SourceApplicationUrl: z
          .string()
          .min(1)
          .max(2000)
          .meta({
            description:
              'The URL for the external application. This field is only required for the EVENT integration type.',
          })
          .exactOptional(),
        SourceApplicationName: z
          .string()
          .regex(/^[a-zA-Z0-9_ -]+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              'The name of the external application. This field is only required for the EVENT integration type.',
          })
          .exactOptional(),
        SourceType: z
          .enum(['SALESFORCE', 'ZENDESK'])
          .meta({
            description:
              'The type of the data source. This field is only required for the EVENT integration type.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateIntegrationAssociationResponseSchema),
  postContactCreateParticipant: oc
    .route({
      method: 'POST',
      path: '/contact/create-participant',
      description:
        'Adds a new participant into an on-going chat contact. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-customize-flow.html">Customize chat flow experiences by integrating custom participants</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance. ',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact in this instance of Amazon Connect. Only contacts in the CHAT channel are supported.',
          }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        ParticipantDetails: z
          .object({
            ParticipantRole: z
              .intersection(
                ParticipantRoleSchema,
                z.any().meta({ description: 'The role of the participant being added.' }),
              )
              .exactOptional(),
            DisplayName: z
              .intersection(
                DisplayNameSchema,
                z.any().meta({ description: 'The display name of the participant.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The details to add for the participant.' }),
      }),
    )
    .output(CreateParticipantResponseSchema),
  putQueuesInstanceId: oc
    .route({
      method: 'PUT',
      path: '/queues/{InstanceId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates a new queue for the specified Amazon Connect instance.</p> <important> <p>If the number being used in the input is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>OutboundCallerIdNumberId</code> value of the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_OutboundCallerConfig">OutboundCallerConfig</a> request body parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z.string().min(1).max(127).meta({ description: 'The name of the queue.' }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the queue.' })
          .exactOptional(),
        OutboundCallerConfig: z
          .object({
            OutboundCallerIdName: z
              .intersection(
                OutboundCallerIdNameSchema,
                z.any().meta({ description: 'The caller ID name.' }),
              )
              .exactOptional(),
            OutboundCallerIdNumberId: z
              .intersection(
                PhoneNumberIdSchema,
                z.any().meta({ description: 'The caller ID number.' }),
              )
              .exactOptional(),
            OutboundFlowId: z
              .intersection(
                ContactFlowIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The outbound whisper flow to be used during an outbound call.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The outbound caller ID name, number, and outbound whisper flow.' })
          .exactOptional(),
        HoursOfOperationId: z
          .string()
          .meta({ description: 'The identifier for the hours of operation.' }),
        MaxContacts: z
          .int()
          .min(0)
          .meta({
            description:
              'The maximum number of contacts that can be in the queue before it is considered full.',
          })
          .exactOptional(),
        QuickConnectIds: z
          .array(QuickConnectIdSchema)
          .min(1)
          .max(50)
          .meta({
            description: 'The quick connects available to agents who are working the queue.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateQueueResponseSchema),
  getQuickConnectsInstanceId: oc
    .route({
      method: 'GET',
      path: '/quick-connects/{InstanceId}',
      description:
        'Provides information about the quick connects for the specified Amazon Connect instance. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        QuickConnectTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QuickConnectTypeSchema).max(3),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListQuickConnectsResponseSchema),
  putQuickConnectsInstanceId: oc
    .route({
      method: 'PUT',
      path: '/quick-connects/{InstanceId}',
      description: 'Creates a quick connect for the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z.string().min(1).max(127).meta({ description: 'The name of the quick connect.' }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the quick connect.' })
          .exactOptional(),
        QuickConnectConfig: z
          .object({
            QuickConnectType: z
              .intersection(
                QuickConnectTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
                  }),
              )
              .exactOptional(),
            UserConfig: z
              .intersection(
                UserQuickConnectConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The user configuration. This is required only if QuickConnectType is USER.',
                  }),
              )
              .exactOptional(),
            QueueConfig: z
              .intersection(
                QueueQuickConnectConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The queue configuration. This is required only if QuickConnectType is QUEUE.',
                  }),
              )
              .exactOptional(),
            PhoneConfig: z
              .intersection(
                PhoneNumberQuickConnectConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains configuration settings for a quick connect.' }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateQuickConnectResponseSchema),
  putRoutingProfilesInstanceId: oc
    .route({
      method: 'PUT',
      path: '/routing-profiles/{InstanceId}',
      description: 'Creates a new routing profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({
            description: 'The name of the routing profile. Must not be more than 127 characters.',
          }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({
            description:
              'Description of the routing profile. Must not be more than 250 characters.',
          }),
        DefaultOutboundQueueId: z
          .string()
          .meta({ description: 'The default outbound queue for the routing profile.' }),
        QueueConfigs: z
          .array(RoutingProfileQueueConfigSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              '<p>The inbound queues associated with the routing profile. If no queue is added, the agent can make only outbound calls.</p> <p>The limit of 10 array members applies to the maximum number of <code>RoutingProfileQueueConfig</code> objects that can be passed during a CreateRoutingProfile API request. It is different from the quota of 50 queues per routing profile per instance that is listed in <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect service quotas</a>. </p>',
          })
          .exactOptional(),
        MediaConcurrencies: z
          .array(MediaConcurrencySchema)
          .meta({
            description:
              'The channels that agents can handle in the Contact Control Panel (CCP) for this routing profile.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateRoutingProfileResponseSchema),
  getRulesInstanceId: oc
    .route({
      method: 'GET',
      path: '/rules/{InstanceId}',
      description: 'List all rules for the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        publishStatus: z.enum(['DRAFT', 'PUBLISHED']).exactOptional(),
        eventSourceName: z
          .enum([
            'OnPostCallAnalysisAvailable',
            'OnRealTimeCallAnalysisAvailable',
            'OnPostChatAnalysisAvailable',
            'OnZendeskTicketCreate',
            'OnZendeskTicketStatusUpdate',
            'OnSalesforceCaseCreate',
          ])
          .exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRulesResponseSchema),
  postRulesInstanceId: oc
    .route({
      method: 'POST',
      path: '/rules/{InstanceId}',
      description:
        '<p>Creates a rule for the specified Amazon Connect instance.</p> <p>Use the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/connect-rules-language.html">Rules Function language</a> to code conditions for the rule. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z
          .string()
          .regex(/^[0-9a-zA-Z._-]+/)
          .min(1)
          .max(200)
          .meta({ description: 'A unique name for the rule.' }),
        TriggerEventSource: z
          .object({
            EventSourceName: z
              .intersection(
                EventSourceNameSchema,
                z.any().meta({ description: 'The name of the event source.' }),
              )
              .exactOptional(),
            IntegrationAssociationId: z
              .intersection(
                IntegrationAssociationIdSchema,
                z.any().meta({ description: 'The identifier for the integration association.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The name of the event source. This field is required if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
          }),
        Function: z.string().meta({ description: 'The conditions of the rule.' }),
        Actions: z
          .array(RuleActionSchema)
          .meta({ description: 'A list of actions to be run when the rule is triggered.' }),
        PublishStatus: z
          .enum(['DRAFT', 'PUBLISHED'])
          .meta({ description: 'The publish status of the rule.' }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateRuleResponseSchema),
  putSecurityProfilesInstanceId: oc
    .route({
      method: 'PUT',
      path: '/security-profiles/{InstanceId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Creates a security profile.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        SecurityProfileName: z
          .string()
          .regex(/^[ a-zA-Z0-9_@-]+$/)
          .min(1)
          .max(127)
          .meta({ description: 'The name of the security profile.' }),
        Description: z
          .string()
          .max(250)
          .meta({ description: 'The description of the security profile.' })
          .exactOptional(),
        Permissions: z
          .array(SecurityProfilePermissionSchema)
          .max(500)
          .meta({
            description:
              'Permissions assigned to the security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>. ',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
        AllowedAccessControlTags: z
          .record(z.string(), SecurityProfilePolicyValueSchema)
          .meta({
            description:
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          })
          .exactOptional(),
        TagRestrictedResources: z
          .array(TagRestrictedResourceNameSchema)
          .max(10)
          .meta({
            description:
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect. Following are acceptable ResourceNames: <code>User</code> | <code>SecurityProfile</code> | <code>Queue</code> | <code>RoutingProfile</code> ',
          })
          .exactOptional(),
      }),
    )
    .output(CreateSecurityProfileResponseSchema),
  getInstanceInstanceIdTaskTemplate: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/task/template',
      description: 'Lists task templates for the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        status: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
        name: z.string().min(1).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListTaskTemplatesResponseSchema),
  putInstanceInstanceIdTaskTemplate: oc
    .route({
      method: 'PUT',
      path: '/instance/{InstanceId}/task/template',
      description: 'Creates a new task template in the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z.string().min(1).max(100).meta({ description: 'The name of the task template.' }),
        Description: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The description of the task template.' })
          .exactOptional(),
        ContactFlowId: z
          .string()
          .max(500)
          .meta({
            description:
              'The identifier of the flow that runs by default when a task is created by referencing this template.',
          })
          .exactOptional(),
        Constraints: z
          .object({
            RequiredFields: z
              .intersection(
                RequiredTaskTemplateFieldsSchema,
                z
                  .any()
                  .meta({
                    description: 'Lists the fields that are required to be filled by agents.',
                  }),
              )
              .exactOptional(),
            ReadOnlyFields: z
              .intersection(
                ReadOnlyTaskTemplateFieldsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Lists the fields that are read-only to agents, and cannot be edited.',
                  }),
              )
              .exactOptional(),
            InvisibleFields: z
              .intersection(
                InvisibleTaskTemplateFieldsSchema,
                z.any().meta({ description: 'Lists the fields that are invisible to agents.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes constraints that apply to the template fields.' })
          .exactOptional(),
        Defaults: z
          .object({
            DefaultFieldValues: z
              .intersection(
                TaskTemplateDefaultFieldValueListSchema,
                z.any().meta({ description: 'Default value for the field.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes default values for fields on a template.' })
          .exactOptional(),
        Status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({
            description:
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. ',
          })
          .exactOptional(),
        Fields: z
          .array(TaskTemplateFieldSchema)
          .meta({ description: 'Fields that are part of the template.' }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateTaskTemplateResponseSchema),
  putTrafficDistributionGroup: oc
    .route({
      method: 'PUT',
      path: '/traffic-distribution-group',
      description:
        '<p>Creates a traffic distribution group given an Amazon Connect instance that has been replicated. </p> <p>For more information about creating traffic distribution groups, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-traffic-distribution-groups.html">Set up traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Name: z
          .string()
          .regex(/(^[\S].*[\S]$)|(^[\S]$)/)
          .min(1)
          .max(128)
          .meta({ description: 'The name for the traffic distribution group. ' }),
        Description: z
          .string()
          .regex(/(^[\S].*[\S]$)|(^[\S]$)/)
          .min(1)
          .max(250)
          .meta({ description: 'A description for the traffic distribution group.' })
          .exactOptional(),
        InstanceId: z
          .string()
          .regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          )
          .min(1)
          .max(250)
          .meta({
            description:
              'The identifier of the Amazon Connect instance that has been replicated. You can find the <code>instanceId</code> in the ARN of the instance.',
          }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateTrafficDistributionGroupResponseSchema),
  getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases',
      description: 'Lists the use cases for the integration association. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        IntegrationAssociationId: z.string().min(1).max(200),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListUseCasesResponseSchema),
  putInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases: oc
    .route({
      method: 'PUT',
      path: '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases',
      description: 'Creates a use case for an integration association.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        IntegrationAssociationId: z.string().min(1).max(200),
        UseCaseType: z
          .enum(['RULES_EVALUATION', 'CONNECT_CAMPAIGNS'])
          .meta({
            description:
              'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateUseCaseResponseSchema),
  putUsersInstanceId: oc
    .route({
      method: 'PUT',
      path: '/users/{InstanceId}',
      description:
        '<p>Creates a user account for the specified Amazon Connect instance.</p> <p>For information about how to create user accounts using the Amazon Connect console, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/user-management.html">Add Users</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Username: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The user name for the account. For instances not using SAML for identity management, the user name can include up to 20 characters. If you are using SAML for identity management, the user name can include up to 64 characters from [a-zA-Z0-9_-.\\@]+.',
          }),
        Password: z
          .string()
          .regex(/\/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d\S]{8,64}$\//)
          .meta({
            description:
              'The password for the user account. A password is required if you are using Amazon Connect for identity management. Otherwise, it is an error to include a password.',
          })
          .exactOptional(),
        IdentityInfo: z
          .object({
            FirstName: z
              .intersection(
                AgentFirstNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
                  }),
              )
              .exactOptional(),
            LastName: z
              .intersection(
                AgentLastNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
                  }),
              )
              .exactOptional(),
            Email: z
              .intersection(
                EmailSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
                  }),
              )
              .exactOptional(),
            SecondaryEmail: z
              .intersection(
                EmailSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
                  }),
              )
              .exactOptional(),
            Mobile: z
              .intersection(
                PhoneNumberSchema,
                z.any().meta({ description: "The user's mobile number." }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about the identity of a user.' })
          .exactOptional(),
        PhoneConfig: z
          .object({
            PhoneType: z
              .intersection(PhoneTypeSchema, z.any().meta({ description: 'The phone type.' }))
              .exactOptional(),
            AutoAccept: z
              .intersection(
                AutoAcceptSchema,
                z.any().meta({ description: 'The Auto accept setting.' }),
              )
              .exactOptional(),
            AfterContactWorkTimeLimit: z
              .intersection(
                AfterContactWorkTimeLimitSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
                  }),
              )
              .exactOptional(),
            DeskPhoneNumber: z
              .intersection(
                PhoneNumberSchema,
                z.any().meta({ description: "The phone number for the user's desk phone." }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the phone configuration settings for a user.',
          }),
        DirectoryUserId: z
          .string()
          .meta({
            description:
              '<p>The identifier of the user account in the directory used for identity management. If Amazon Connect cannot access the directory, you can specify this identifier to authenticate users. If you include the identifier, we assume that Amazon Connect cannot access the directory. Otherwise, the identity information is used to authenticate users from your directory.</p> <p>This parameter is required if you are using an existing directory for identity management in Amazon Connect when Amazon Connect cannot access your directory to authenticate users. If you are using SAML for identity management and include this parameter, an error is returned.</p>',
          })
          .exactOptional(),
        SecurityProfileIds: z
          .array(SecurityProfileIdSchema)
          .min(1)
          .max(10)
          .meta({ description: 'The identifier of the security profile for the user.' }),
        RoutingProfileId: z
          .string()
          .meta({ description: 'The identifier of the routing profile for the user.' }),
        HierarchyGroupId: z
          .string()
          .meta({ description: 'The identifier of the hierarchy group for the user.' })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateUserResponseSchema),
  putUserHierarchyGroupsInstanceId: oc
    .route({
      method: 'PUT',
      path: '/user-hierarchy-groups/{InstanceId}',
      description: 'Creates a new user hierarchy group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z
          .string()
          .meta({
            description:
              'The name of the user hierarchy group. Must not be more than 100 characters.',
          }),
        ParentGroupId: z
          .string()
          .meta({
            description:
              'The identifier for the parent hierarchy group. The user hierarchy is created at level one if the parent group ID is null.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateUserHierarchyGroupResponseSchema),
  postVocabularyInstanceId: oc
    .route({
      method: 'POST',
      path: '/vocabulary/{InstanceId}',
      description:
        'Creates a custom vocabulary associated with your Amazon Connect instance. You can set a custom vocabulary to be your default vocabulary for a given language. Contact Lens for Amazon Connect uses the default vocabulary in post-call and real-time contact analysis sessions for that language.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. If a create request is received more than once with same client token, subsequent requests return the previous response without creating a vocabulary again.',
          })
          .exactOptional(),
        VocabularyName: z
          .string()
          .regex(/^[0-9a-zA-Z._-]+/)
          .min(1)
          .max(140)
          .meta({ description: 'A unique name of the custom vocabulary.' }),
        LanguageCode: z
          .enum([
            'ar-AE',
            'de-CH',
            'de-DE',
            'en-AB',
            'en-AU',
            'en-GB',
            'en-IE',
            'en-IN',
            'en-US',
            'en-WL',
            'es-ES',
            'es-US',
            'fr-CA',
            'fr-FR',
            'hi-IN',
            'it-IT',
            'ja-JP',
            'ko-KR',
            'pt-BR',
            'pt-PT',
            'zh-CN',
            'en-NZ',
            'en-ZA',
          ])
          .meta({
            description:
              'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          }),
        Content: z
          .string()
          .min(1)
          .max(60000)
          .meta({
            description:
              'The content of the custom vocabulary in plain-text format with a table of values. Each row in the table represents a word or a phrase, described with <code>Phrase</code>, <code>IPA</code>, <code>SoundsLike</code>, and <code>DisplayAs</code> fields. Separate the fields with TAB characters. The size limit is 50KB. For more information, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/custom-vocabulary.html#create-vocabulary-table">Create a custom vocabulary using a table</a>.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateVocabularyResponseSchema),
  getContactFlowsInstanceIdContactFlowId: oc
    .route({
      method: 'GET',
      path: '/contact-flows/{InstanceId}/{ContactFlowId}',
      description:
        '<p>Describes the specified flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), ContactFlowId: z.string().max(500) }))
    .output(DescribeContactFlowResponseSchema),
  deleteContactFlowsInstanceIdContactFlowId: oc
    .route({
      method: 'DELETE',
      path: '/contact-flows/{InstanceId}/{ContactFlowId}',
      description: 'Deletes a flow for the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), ContactFlowId: z.string().max(500) }))
    .output(DeleteContactFlowResponseSchema),
  getContactFlowModulesInstanceIdContactFlowModuleId: oc
    .route({
      method: 'GET',
      path: '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}',
      description: 'Describes the specified flow module.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowModuleId: z.string().min(1).max(256),
      }),
    )
    .output(DescribeContactFlowModuleResponseSchema),
  deleteContactFlowModulesInstanceIdContactFlowModuleId: oc
    .route({
      method: 'DELETE',
      path: '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}',
      description: 'Deletes the specified flow module.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowModuleId: z.string().min(1).max(256),
      }),
    )
    .output(DeleteContactFlowModuleResponseSchema),
  getHoursOfOperationsInstanceIdHoursOfOperationId: oc
    .route({
      method: 'GET',
      path: '/hours-of-operations/{InstanceId}/{HoursOfOperationId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the hours of operation.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), HoursOfOperationId: z.string() }))
    .output(DescribeHoursOfOperationResponseSchema),
  postHoursOfOperationsInstanceIdHoursOfOperationId: oc
    .route({
      method: 'POST',
      path: '/hours-of-operations/{InstanceId}/{HoursOfOperationId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the hours of operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        HoursOfOperationId: z.string(),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({ description: 'The name of the hours of operation.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(250)
          .meta({ description: 'The description of the hours of operation.' })
          .exactOptional(),
        TimeZone: z
          .string()
          .meta({ description: 'The time zone of the hours of operation.' })
          .exactOptional(),
        Config: z
          .array(HoursOfOperationConfigSchema)
          .min(0)
          .max(100)
          .meta({ description: 'Configuration information of the hours of operation.' })
          .exactOptional(),
      }),
    ),
  deleteHoursOfOperationsInstanceIdHoursOfOperationId: oc
    .route({
      method: 'DELETE',
      path: '/hours-of-operations/{InstanceId}/{HoursOfOperationId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes an hours of operation.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), HoursOfOperationId: z.string() })),
  getInstanceInstanceId: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns the current state of the specified instance identifier. It tracks the instance while it is being created and returns an error status, if applicable. </p> <p>If an instance is not created successfully, the instance status reason field returns details relevant to the reason. The instance in a failed state is returned only for 24 hours after the CreateInstance API was invoked.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100) }))
    .output(DescribeInstanceResponseSchema),
  deleteInstanceInstanceId: oc
    .route({
      method: 'DELETE',
      path: '/instance/{InstanceId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes the Amazon Connect instance.</p> <p>Amazon Connect enforces a limit on the total number of instances that you can create or delete in 30 days. If you exceed this limit, you will get an error message indicating there has been an excessive number of attempts at creating or deleting instances. You must wait 30 days before you can restart creating and deleting instances in your account.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100) })),
  deleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationId: oc
    .route({
      method: 'DELETE',
      path: '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}',
      description:
        'Deletes an Amazon Web Services resource association from an Amazon Connect instance. The association must not have any use cases associated with it.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        IntegrationAssociationId: z.string().min(1).max(200),
      }),
    ),
  getQuickConnectsInstanceIdQuickConnectId: oc
    .route({
      method: 'GET',
      path: '/quick-connects/{InstanceId}/{QuickConnectId}',
      description: 'Describes the quick connect.',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), QuickConnectId: z.string() }))
    .output(DescribeQuickConnectResponseSchema),
  deleteQuickConnectsInstanceIdQuickConnectId: oc
    .route({
      method: 'DELETE',
      path: '/quick-connects/{InstanceId}/{QuickConnectId}',
      description: 'Deletes a quick connect.',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), QuickConnectId: z.string() })),
  getRulesInstanceIdRuleId: oc
    .route({
      method: 'GET',
      path: '/rules/{InstanceId}/{RuleId}',
      description: 'Describes a rule for the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), RuleId: z.string().min(1).max(256) }))
    .output(DescribeRuleResponseSchema),
  putRulesInstanceIdRuleId: oc
    .route({
      method: 'PUT',
      path: '/rules/{InstanceId}/{RuleId}',
      description:
        '<p>Updates a rule for the specified Amazon Connect instance.</p> <p>Use the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/connect-rules-language.html">Rules Function language</a> to code conditions for the rule. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        RuleId: z.string().min(1).max(256),
        InstanceId: z.string().min(1).max(100),
        Name: z
          .string()
          .regex(/^[0-9a-zA-Z._-]+/)
          .min(1)
          .max(200)
          .meta({
            description:
              'The name of the rule. You can change the name only if <code>TriggerEventSource</code> is one of the following values: <code>OnZendeskTicketCreate</code> | <code>OnZendeskTicketStatusUpdate</code> | <code>OnSalesforceCaseCreate</code> ',
          }),
        Function: z.string().meta({ description: 'The conditions of the rule.' }),
        Actions: z
          .array(RuleActionSchema)
          .meta({ description: 'A list of actions to be run when the rule is triggered.' }),
        PublishStatus: z
          .enum(['DRAFT', 'PUBLISHED'])
          .meta({ description: 'The publish status of the rule.' }),
      }),
    ),
  deleteRulesInstanceIdRuleId: oc
    .route({
      method: 'DELETE',
      path: '/rules/{InstanceId}/{RuleId}',
      description: 'Deletes a rule for the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({ InstanceId: z.string().min(1).max(100), RuleId: z.string().min(1).max(256) }),
    ),
  getSecurityProfilesInstanceIdSecurityProfileId: oc
    .route({
      method: 'GET',
      path: '/security-profiles/{InstanceId}/{SecurityProfileId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Gets basic information about the security profle.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ SecurityProfileId: z.string(), InstanceId: z.string().min(1).max(100) }))
    .output(DescribeSecurityProfileResponseSchema),
  postSecurityProfilesInstanceIdSecurityProfileId: oc
    .route({
      method: 'POST',
      path: '/security-profiles/{InstanceId}/{SecurityProfileId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates a security profile.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SecurityProfileId: z.string(),
        InstanceId: z.string().min(1).max(100),
        Description: z
          .string()
          .max(250)
          .meta({ description: 'The description of the security profile.' })
          .exactOptional(),
        Permissions: z
          .array(SecurityProfilePermissionSchema)
          .max(500)
          .meta({
            description:
              'The permissions granted to a security profile. For a list of valid permissions, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-list.html">List of security profile permissions</a>.',
          })
          .exactOptional(),
        AllowedAccessControlTags: z
          .record(z.string(), SecurityProfilePolicyValueSchema)
          .meta({
            description:
              'The list of tags that a security profile uses to restrict access to resources in Amazon Connect.',
          })
          .exactOptional(),
        TagRestrictedResources: z
          .array(TagRestrictedResourceNameSchema)
          .max(10)
          .meta({
            description:
              'The list of resources that a security profile applies tag restrictions to in Amazon Connect.',
          })
          .exactOptional(),
      }),
    ),
  deleteSecurityProfilesInstanceIdSecurityProfileId: oc
    .route({
      method: 'DELETE',
      path: '/security-profiles/{InstanceId}/{SecurityProfileId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes a security profile.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), SecurityProfileId: z.string() })),
  getInstanceInstanceIdTaskTemplateTaskTemplateId: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/task/template/{TaskTemplateId}',
      description:
        'Gets details about a specific task template in the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        TaskTemplateId: z.string().min(1).max(500),
        snapshotVersion: z.string().exactOptional(),
      }),
    )
    .output(GetTaskTemplateResponseSchema),
  postInstanceInstanceIdTaskTemplateTaskTemplateId: oc
    .route({
      method: 'POST',
      path: '/instance/{InstanceId}/task/template/{TaskTemplateId}',
      description:
        'Updates details about a specific task template in the specified Amazon Connect instance. This operation does not support partial updates. Instead it does a full update of template content.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        TaskTemplateId: z.string().min(1).max(500),
        InstanceId: z.string().min(1).max(100),
        Name: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'The name of the task template.' })
          .exactOptional(),
        Description: z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'The description of the task template.' })
          .exactOptional(),
        ContactFlowId: z
          .string()
          .max(500)
          .meta({
            description:
              'The identifier of the flow that runs by default when a task is created by referencing this template.',
          })
          .exactOptional(),
        Constraints: z
          .object({
            RequiredFields: z
              .intersection(
                RequiredTaskTemplateFieldsSchema,
                z
                  .any()
                  .meta({
                    description: 'Lists the fields that are required to be filled by agents.',
                  }),
              )
              .exactOptional(),
            ReadOnlyFields: z
              .intersection(
                ReadOnlyTaskTemplateFieldsSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Lists the fields that are read-only to agents, and cannot be edited.',
                  }),
              )
              .exactOptional(),
            InvisibleFields: z
              .intersection(
                InvisibleTaskTemplateFieldsSchema,
                z.any().meta({ description: 'Lists the fields that are invisible to agents.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes constraints that apply to the template fields.' })
          .exactOptional(),
        Defaults: z
          .object({
            DefaultFieldValues: z
              .intersection(
                TaskTemplateDefaultFieldValueListSchema,
                z.any().meta({ description: 'Default value for the field.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes default values for fields on a template.' })
          .exactOptional(),
        Status: z
          .enum(['ACTIVE', 'INACTIVE'])
          .meta({
            description:
              'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
          })
          .exactOptional(),
        Fields: z
          .array(TaskTemplateFieldSchema)
          .meta({ description: 'Fields that are part of the template.' })
          .exactOptional(),
      }),
    )
    .output(UpdateTaskTemplateResponseSchema),
  deleteInstanceInstanceIdTaskTemplateTaskTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/instance/{InstanceId}/task/template/{TaskTemplateId}',
      description: 'Deletes the task template.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        TaskTemplateId: z.string().min(1).max(500),
      }),
    )
    .output(DeleteTaskTemplateResponseSchema),
  getTrafficDistributionGroupTrafficDistributionGroupId: oc
    .route({
      method: 'GET',
      path: '/traffic-distribution-group/{TrafficDistributionGroupId}',
      description: 'Gets details and status of a traffic distribution group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        TrafficDistributionGroupId: z
          .string()
          .regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
      }),
    )
    .output(DescribeTrafficDistributionGroupResponseSchema),
  deleteTrafficDistributionGroupTrafficDistributionGroupId: oc
    .route({
      method: 'DELETE',
      path: '/traffic-distribution-group/{TrafficDistributionGroupId}',
      description:
        '<p>Deletes a traffic distribution group. This API can be called only in the Region where the traffic distribution group is created.</p> <p>For more information about deleting traffic distribution groups, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/delete-traffic-distribution-groups.html">Delete traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        TrafficDistributionGroupId: z
          .string()
          .regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
      }),
    )
    .output(DeleteTrafficDistributionGroupResponseSchema),
  deleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseId: oc
    .route({
      method: 'DELETE',
      path: '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases/{UseCaseId}',
      description: 'Deletes a use case from an integration association.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        IntegrationAssociationId: z.string().min(1).max(200),
        UseCaseId: z.string().min(1).max(200),
      }),
    ),
  getUsersInstanceIdUserId: oc
    .route({
      method: 'GET',
      path: '/users/{InstanceId}/{UserId}',
      description:
        'Describes the specified user account. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID in the Amazon Connect console</a> (it’s the final part of the ARN). The console does not display the user IDs. Instead, list the users and note the IDs provided in the output.',
      successDescription: 'Success',
    })
    .input(z.object({ UserId: z.string(), InstanceId: z.string().min(1).max(100) }))
    .output(DescribeUserResponseSchema),
  deleteUsersInstanceIdUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{InstanceId}/{UserId}',
      description:
        '<p>Deletes a user account from the specified Amazon Connect instance.</p> <p>For information about what happens to a user\'s data when their account is deleted, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/delete-users.html">Delete Users from Your Amazon Connect Instance</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), UserId: z.string() })),
  getUserHierarchyGroupsInstanceIdHierarchyGroupId: oc
    .route({
      method: 'GET',
      path: '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}',
      description: 'Describes the specified hierarchy group.',
      successDescription: 'Success',
    })
    .input(z.object({ HierarchyGroupId: z.string(), InstanceId: z.string().min(1).max(100) }))
    .output(DescribeUserHierarchyGroupResponseSchema),
  deleteUserHierarchyGroupsInstanceIdHierarchyGroupId: oc
    .route({
      method: 'DELETE',
      path: '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}',
      description:
        'Deletes an existing user hierarchy group. It must not be associated with any agents or have any active child groups.',
      successDescription: 'Success',
    })
    .input(z.object({ HierarchyGroupId: z.string(), InstanceId: z.string().min(1).max(100) })),
  postVocabularyRemoveInstanceIdVocabularyId: oc
    .route({
      method: 'POST',
      path: '/vocabulary-remove/{InstanceId}/{VocabularyId}',
      description: 'Deletes the vocabulary that has the given identifier.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        VocabularyId: z.string().min(1).max(500),
      }),
    )
    .output(DeleteVocabularyResponseSchema),
  getAgentStatusInstanceIdAgentStatusId: oc
    .route({
      method: 'GET',
      path: '/agent-status/{InstanceId}/{AgentStatusId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes an agent status.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), AgentStatusId: z.string() }))
    .output(DescribeAgentStatusResponseSchema),
  postAgentStatusInstanceIdAgentStatusId: oc
    .route({
      method: 'POST',
      path: '/agent-status/{InstanceId}/{AgentStatusId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates agent status.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        AgentStatusId: z.string(),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({ description: 'The name of the agent status.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(250)
          .meta({ description: 'The description of the agent status.' })
          .exactOptional(),
        State: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({ description: 'The state of the agent status.' })
          .exactOptional(),
        DisplayOrder: z
          .int()
          .min(1)
          .max(50)
          .meta({ description: 'The display order of the agent status.' })
          .exactOptional(),
        ResetOrderNumber: z
          .boolean()
          .meta({ description: 'A number indicating the reset order of the agent status.' })
          .exactOptional(),
      }),
    ),
  getContactsInstanceIdContactId: oc
    .route({
      method: 'GET',
      path: '/contacts/{InstanceId}/{ContactId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified contact. </p> <important> <p>Contact information remains available in Amazon Connect for 24 months, and then it is deleted.</p> <p>Only data from November 12, 2021, and later is returned by this API.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({ InstanceId: z.string().min(1).max(100), ContactId: z.string().min(1).max(256) }),
    )
    .output(DescribeContactResponseSchema),
  postContactsInstanceIdContactId: oc
    .route({
      method: 'POST',
      path: '/contacts/{InstanceId}/{ContactId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Adds or updates user-defined contact information associated with the specified contact. At least one field to be updated must be present in the request.</p> <important> <p>You can add or update user-defined contact information for both ongoing and completed contacts.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactId: z.string().min(1).max(256),
        Name: z
          .string()
          .min(0)
          .max(512)
          .meta({ description: 'The name of the contact.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(4096)
          .meta({ description: 'The description of the contact.' })
          .exactOptional(),
        References: z
          .record(z.string(), ReferenceSchema)
          .meta({
            description:
              'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateContactResponseSchema),
  getInstanceInstanceIdAttributeAttributeType: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/attribute/{AttributeType}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified instance attribute.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        AttributeType: z.enum([
          'INBOUND_CALLS',
          'OUTBOUND_CALLS',
          'CONTACTFLOW_LOGS',
          'CONTACT_LENS',
          'AUTO_RESOLVE_BEST_VOICES',
          'USE_CUSTOM_TTS_VOICES',
          'EARLY_MEDIA',
          'MULTI_PARTY_CONFERENCE',
          'HIGH_VOLUME_OUTBOUND',
          'ENHANCED_CONTACT_MONITORING',
        ]),
      }),
    )
    .output(DescribeInstanceAttributeResponseSchema),
  postInstanceInstanceIdAttributeAttributeType: oc
    .route({
      method: 'POST',
      path: '/instance/{InstanceId}/attribute/{AttributeType}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the value for the specified attribute type.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        AttributeType: z.enum([
          'INBOUND_CALLS',
          'OUTBOUND_CALLS',
          'CONTACTFLOW_LOGS',
          'CONTACT_LENS',
          'AUTO_RESOLVE_BEST_VOICES',
          'USE_CUSTOM_TTS_VOICES',
          'EARLY_MEDIA',
          'MULTI_PARTY_CONFERENCE',
          'HIGH_VOLUME_OUTBOUND',
          'ENHANCED_CONTACT_MONITORING',
        ]),
        Value: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'The value for the attribute. Maximum character limit is 100. ' }),
      }),
    ),
  getInstanceInstanceIdStorageConfigAssociationIdResourceType: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/storage-config/{AssociationId}#resourceType',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Retrieves the current storage configurations for the specified resource type, association ID, and instance ID.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        AssociationId: z.string().min(1).max(100),
        resourceType: z.enum([
          'CHAT_TRANSCRIPTS',
          'CALL_RECORDINGS',
          'SCHEDULED_REPORTS',
          'MEDIA_STREAMS',
          'CONTACT_TRACE_RECORDS',
          'AGENT_EVENTS',
          'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
          'ATTACHMENTS',
          'CONTACT_EVALUATIONS',
        ]),
      }),
    )
    .output(DescribeInstanceStorageConfigResponseSchema),
  postInstanceInstanceIdStorageConfigAssociationIdResourceType: oc
    .route({
      method: 'POST',
      path: '/instance/{InstanceId}/storage-config/{AssociationId}#resourceType',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates an existing configuration for a resource type. This API is idempotent.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        AssociationId: z.string().min(1).max(100),
        resourceType: z.enum([
          'CHAT_TRANSCRIPTS',
          'CALL_RECORDINGS',
          'SCHEDULED_REPORTS',
          'MEDIA_STREAMS',
          'CONTACT_TRACE_RECORDS',
          'AGENT_EVENTS',
          'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
          'ATTACHMENTS',
          'CONTACT_EVALUATIONS',
        ]),
        StorageConfig: z
          .object({
            AssociationId: z
              .intersection(
                AssociationIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
                  }),
              )
              .exactOptional(),
            StorageType: z
              .intersection(
                StorageTypeSchema,
                z.any().meta({ description: 'A valid storage type.' }),
              )
              .exactOptional(),
            S3Config: z
              .intersection(
                S3ConfigSchema,
                z.any().meta({ description: 'The S3 bucket configuration.' }),
              )
              .exactOptional(),
            KinesisVideoStreamConfig: z
              .intersection(
                KinesisVideoStreamConfigSchema,
                z.any().meta({ description: 'The configuration of the Kinesis video stream.' }),
              )
              .exactOptional(),
            KinesisStreamConfig: z
              .intersection(
                KinesisStreamConfigSchema,
                z.any().meta({ description: 'The configuration of the Kinesis data stream.' }),
              )
              .exactOptional(),
            KinesisFirehoseConfig: z
              .intersection(
                KinesisFirehoseConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'The configuration of the Kinesis Firehose delivery stream.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The storage configuration for the instance.' }),
      }),
    ),
  deleteInstanceInstanceIdStorageConfigAssociationIdResourceType: oc
    .route({
      method: 'DELETE',
      path: '/instance/{InstanceId}/storage-config/{AssociationId}#resourceType',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Removes the storage type configurations for the specified resource type and association ID.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        AssociationId: z.string().min(1).max(100),
        resourceType: z.enum([
          'CHAT_TRANSCRIPTS',
          'CALL_RECORDINGS',
          'SCHEDULED_REPORTS',
          'MEDIA_STREAMS',
          'CONTACT_TRACE_RECORDS',
          'AGENT_EVENTS',
          'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
          'ATTACHMENTS',
          'CONTACT_EVALUATIONS',
        ]),
      }),
    ),
  getPhoneNumberPhoneNumberId: oc
    .route({
      method: 'GET',
      path: '/phone-number/{PhoneNumberId}',
      description:
        '<p>Gets details and status of a phone number that’s claimed to your Amazon Connect instance or traffic distribution group.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling in the Amazon Web Services Region where the traffic distribution group was created, you can use either a phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
      successDescription: 'Success',
    })
    .input(z.object({ PhoneNumberId: z.string() }))
    .output(DescribePhoneNumberResponseSchema),
  putPhoneNumberPhoneNumberId: oc
    .route({
      method: 'PUT',
      path: '/phone-number/{PhoneNumberId}',
      description:
        '<p>Updates your claimed phone number from its current Amazon Connect instance or traffic distribution group to another Amazon Connect instance or traffic distribution group in the same Amazon Web Services Region.</p> <important> <p>You can call <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_DescribePhoneNumber.html">DescribePhoneNumber</a> API to verify the status of a previous <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_UpdatePhoneNumber.html">UpdatePhoneNumber</a> operation.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        PhoneNumberId: z.string(),
        TargetArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
          }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdatePhoneNumberResponseSchema),
  deletePhoneNumberPhoneNumberId: oc
    .route({
      method: 'DELETE',
      path: '/phone-number/{PhoneNumberId}',
      description:
        '<p>Releases a phone number previously claimed to an Amazon Connect instance or traffic distribution group. You can call this API only in the Amazon Web Services Region where the number was claimed.</p> <important> <p>To release phone numbers from a traffic distribution group, use the <code>ReleasePhoneNumber</code> API, not the Amazon Connect console.</p> <p>After releasing a phone number, the phone number enters into a cooldown period of 30 days. It cannot be searched for or claimed again until the period has ended. If you accidentally release a phone number, contact Amazon Web Services Support.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({ PhoneNumberId: z.string(), clientToken: z.string().max(500).exactOptional() }),
    ),
  getQueuesInstanceIdQueueId: oc
    .route({
      method: 'GET',
      path: '/queues/{InstanceId}/{QueueId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified queue.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), QueueId: z.string() }))
    .output(DescribeQueueResponseSchema),
  getRoutingProfilesInstanceIdRoutingProfileId: oc
    .route({
      method: 'GET',
      path: '/routing-profiles/{InstanceId}/{RoutingProfileId}',
      description: 'Describes the specified routing profile.',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), RoutingProfileId: z.string() }))
    .output(DescribeRoutingProfileResponseSchema),
  getUserHierarchyStructureInstanceId: oc
    .route({
      method: 'GET',
      path: '/user-hierarchy-structure/{InstanceId}',
      description: 'Describes the hierarchy structure of the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100) }))
    .output(DescribeUserHierarchyStructureResponseSchema),
  postUserHierarchyStructureInstanceId: oc
    .route({
      method: 'POST',
      path: '/user-hierarchy-structure/{InstanceId}',
      description:
        'Updates the user hierarchy structure: add, remove, and rename user hierarchy levels.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        HierarchyStructure: z
          .object({
            LevelOne: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level one.' }),
              )
              .exactOptional(),
            LevelTwo: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level two.' }),
              )
              .exactOptional(),
            LevelThree: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level three.' }),
              )
              .exactOptional(),
            LevelFour: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level four.' }),
              )
              .exactOptional(),
            LevelFive: z
              .intersection(
                HierarchyLevelUpdateSchema,
                z.any().meta({ description: 'The update for level five.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about the level hierarchy to update.' }),
      }),
    ),
  getVocabularyInstanceIdVocabularyId: oc
    .route({
      method: 'GET',
      path: '/vocabulary/{InstanceId}/{VocabularyId}',
      description: 'Describes the specified vocabulary.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        VocabularyId: z.string().min(1).max(500),
      }),
    )
    .output(DescribeVocabularyResponseSchema),
  deleteInstanceInstanceIdApprovedOriginOrigin: oc
    .route({
      method: 'DELETE',
      path: '/instance/{InstanceId}/approved-origin#origin',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Revokes access to integrated applications from Amazon Connect.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100), origin: z.string().max(267) })),
  deleteInstanceInstanceIdLambdaFunctionFunctionArn: oc
    .route({
      method: 'DELETE',
      path: '/instance/{InstanceId}/lambda-function#functionArn',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Remove the Lambda function from the dropdown options available in the relevant flow blocks.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ InstanceId: z.string().min(1).max(100), functionArn: z.string().min(1).max(140) }),
    ),
  deleteInstanceInstanceIdLexBotBotNameLexRegion: oc
    .route({
      method: 'DELETE',
      path: '/instance/{InstanceId}/lex-bot#botName&lexRegion',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Revokes authorization from the specified instance to access the specified Amazon Lex bot.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        botName: z.string().max(50),
        lexRegion: z.string().max(60),
      }),
    ),
  deletePhoneNumberPhoneNumberIdContactFlowInstanceId: oc
    .route({
      method: 'DELETE',
      path: '/phone-number/{PhoneNumberId}/contact-flow#instanceId',
      description:
        '<p>Removes the flow association from a phone number claimed to your Amazon Connect instance.</p> <important> <p>If the number is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>PhoneNumberId</code> URI request parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
      successDescription: 'Success',
    })
    .input(z.object({ PhoneNumberId: z.string(), instanceId: z.string().min(1).max(100) })),
  postQueuesInstanceIdQueueIdDisassociateQuickConnects: oc
    .route({
      method: 'POST',
      path: '/queues/{InstanceId}/{QueueId}/disassociate-quick-connects',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Disassociates a set of quick connects from a queue.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        QuickConnectIds: z
          .array(QuickConnectIdSchema)
          .min(1)
          .max(50)
          .meta({ description: 'The quick connects to disassociate from the queue.' }),
      }),
    ),
  postRoutingProfilesInstanceIdRoutingProfileIdDisassociateQueues: oc
    .route({
      method: 'POST',
      path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/disassociate-queues',
      description: 'Disassociates a set of queues from a routing profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        QueueReferences: z
          .array(RoutingProfileQueueReferenceSchema)
          .meta({ description: 'The queues to disassociate from this routing profile.' }),
      }),
    ),
  deleteInstanceInstanceIdSecurityKeyAssociationId: oc
    .route({
      method: 'DELETE',
      path: '/instance/{InstanceId}/security-key/{AssociationId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes the specified security key.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        AssociationId: z.string().min(1).max(100),
      }),
    ),
  postUsersInstanceIdUserIdContact: oc
    .route({
      method: 'POST',
      path: '/users/{InstanceId}/{UserId}/contact',
      description:
        'Dismisses contacts from an agent’s CCP and returns the agent to an available state, which allows the agent to receive a new routed contact. Contacts can only be dismissed if they are in a <code>MISSED</code>, <code>ERROR</code>, <code>ENDED</code>, or <code>REJECTED</code> state in the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/about-contact-states.html">Agent Event Stream</a>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
      }),
    )
    .output(DismissUserContactResponseSchema),
  getContactAttributesInstanceIdInitialContactId: oc
    .route({
      method: 'GET',
      path: '/contact/attributes/{InstanceId}/{InitialContactId}',
      description: 'Retrieves the contact attributes for the specified contact.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        InitialContactId: z.string().min(1).max(256),
      }),
    )
    .output(GetContactAttributesResponseSchema),
  postMetricsCurrentInstanceId: oc
    .route({
      method: 'POST',
      path: '/metrics/current/{InstanceId}',
      description:
        '<p>Gets the real-time metric data from the specified Amazon Connect instance.</p> <p>For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .object({
            Queues: z
              .intersection(
                QueuesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The queues to use to filter the metrics. You should specify at least one queue, and can specify up to 100 queues per request. The <code>GetCurrentMetricsData</code> API in particular requires a queue when you include a <code>Filter</code> in your request. ',
                  }),
              )
              .exactOptional(),
            Channels: z
              .intersection(
                ChannelsSchema,
                z.any().meta({ description: 'The channel to use to filter the metrics.' }),
              )
              .exactOptional(),
            RoutingProfiles: z
              .intersection(
                RoutingProfilesSchema,
                z.any().meta({ description: 'A list of up to 100 routing profile IDs or ARNs.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains the filter to apply when retrieving metrics.' }),
        Groupings: z
          .array(GroupingSchema)
          .max(2)
          .meta({
            description:
              '<p>The grouping applied to the metrics returned. For example, when grouped by <code>QUEUE</code>, the metrics returned apply to each queue rather than aggregated for all queues. </p> <ul> <li> <p>If you group by <code>CHANNEL</code>, you should include a Channels filter. VOICE, CHAT, and TASK channels are supported.</p> </li> <li> <p>If you group by <code>ROUTING_PROFILE</code>, you must include either a queue or routing profile filter. In addition, a routing profile filter is required for metrics <code>CONTACTS_SCHEDULED</code>, <code>CONTACTS_IN_QUEUE</code>, and <code> OLDEST_CONTACT_AGE</code>.</p> </li> <li> <p>If no <code>Grouping</code> is included in the request, a summary of metrics is returned.</p> </li> </ul>',
          })
          .exactOptional(),
        CurrentMetrics: z
          .array(CurrentMetricSchema)
          .meta({
            description:
              '<p>The metrics to retrieve. Specify the name and unit for each metric. The following metrics are available. For a description of all the metrics, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html">Real-time Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <dl> <dt>AGENTS_AFTER_CONTACT_WORK</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#aftercallwork-real-time">ACW</a> </p> </dd> <dt>AGENTS_AVAILABLE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#available-real-time">Available</a> </p> </dd> <dt>AGENTS_ERROR</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#error-real-time">Error</a> </p> </dd> <dt>AGENTS_NON_PRODUCTIVE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#non-productive-time-real-time">NPT (Non-Productive Time)</a> </p> </dd> <dt>AGENTS_ON_CALL</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#on-call-real-time">On contact</a> </p> </dd> <dt>AGENTS_ON_CONTACT</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#on-call-real-time">On contact</a> </p> </dd> <dt>AGENTS_ONLINE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#online-real-time">Online</a> </p> </dd> <dt>AGENTS_STAFFED</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#staffed-real-time">Staffed</a> </p> </dd> <dt>CONTACTS_IN_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#in-queue-real-time">In queue</a> </p> </dd> <dt>CONTACTS_SCHEDULED</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#scheduled-real-time">Scheduled</a> </p> </dd> <dt>OLDEST_CONTACT_AGE</dt> <dd> <p>Unit: SECONDS</p> <p>When you use groupings, Unit says SECONDS and the Value is returned in SECONDS. </p> <p>When you do not use groupings, Unit says SECONDS but the Value is returned in MILLISECONDS. For example, if you get a response like this:</p> <p> <code>{ "Metric": { "Name": "OLDEST_CONTACT_AGE", "Unit": "SECONDS" }, "Value": 24113.0 </code>}</p> <p>The actual OLDEST_CONTACT_AGE is 24 seconds.</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#oldest-real-time">Oldest</a> </p> </dd> <dt>SLOTS_ACTIVE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#active-real-time">Active</a> </p> </dd> <dt>SLOTS_AVAILABLE</dt> <dd> <p>Unit: COUNT</p> <p>Name in real-time metrics report: <a href="https://docs.aws.amazon.com/connect/latest/adminguide/real-time-metrics-definitions.html#availability-real-time">Availability</a> </p> </dd> </dl>',
          }),
        SortCriteria: z
          .array(CurrentMetricSortCriteriaSchema)
          .min(0)
          .max(1)
          .meta({
            description:
              '<p>The way to sort the resulting response based on metrics. You can enter one sort criteria. By default resources are sorted based on <code>AGENTS_ONLINE</code>, <code>DESCENDING</code>. The metric collection is sorted based on the input metrics.</p> <p>Note the following:</p> <ul> <li> <p>Sorting on <code>SLOTS_ACTIVE</code> and <code>SLOTS_AVAILABLE</code> is not supported.</p> </li> </ul>',
          })
          .exactOptional(),
      }),
    )
    .output(GetCurrentMetricDataResponseSchema),
  postMetricsUserdataInstanceId: oc
    .route({
      method: 'POST',
      path: '/metrics/userdata/{InstanceId}',
      description:
        'Gets the real-time active user data from the specified Amazon Connect instance. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .object({
            Queues: z
              .intersection(
                QueuesSchema,
                z.any().meta({ description: 'A list of up to 100 queues or ARNs.' }),
              )
              .exactOptional(),
            ContactFilter: z
              .intersection(
                ContactFilterSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A filter for the user data based on the contact information that is associated to the user. It contains a list of contact states. ',
                  }),
              )
              .exactOptional(),
            RoutingProfiles: z
              .intersection(
                RoutingProfilesSchema,
                z.any().meta({ description: 'A list of up to 100 routing profile IDs or ARNs.' }),
              )
              .exactOptional(),
            Agents: z
              .intersection(
                AgentsMinOneMaxHundredSchema,
                z.any().meta({ description: 'A list of up to 100 agent IDs or ARNs.' }),
              )
              .exactOptional(),
            UserHierarchyGroups: z
              .intersection(
                UserDataHierarchyGroupsSchema,
                z.any().meta({ description: 'A UserHierarchyGroup ID or ARN.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A filter for the user data.' }),
      }),
    )
    .output(GetCurrentUserDataResponseSchema),
  getUserFederateInstanceId: oc
    .route({
      method: 'GET',
      path: '/user/federate/{InstanceId}',
      description:
        "<p>Retrieves a token for federation.</p> <note> <p>This API doesn't support root users. If you try to invoke GetFederationToken with root credentials, an error message similar to the following one appears: </p> <p> <code>Provided identity: Principal: .... User: .... cannot be used for federation with Amazon Connect</code> </p> </note>",
      successDescription: 'Success',
    })
    .input(z.object({ InstanceId: z.string().min(1).max(100) }))
    .output(GetFederationTokenResponseSchema),
  postMetricsHistoricalInstanceId: oc
    .route({
      method: 'POST',
      path: '/metrics/historical/{InstanceId}',
      description:
        '<p>Gets historical metric data from the specified Amazon Connect instance.</p> <p>For a description of each historical metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StartTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '<p>The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the retrieval of historical metrics data. The time must be specified using a multiple of 5 minutes, such as 10:05, 10:10, 10:15.</p> <p>The start time cannot be earlier than 24 hours before the time of the request. Historical metrics are available only for 24 hours.</p>',
          }),
        EndTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '<p>The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the retrieval of historical metrics data. The time must be specified using an interval of 5 minutes, such as 11:00, 11:05, 11:10, and must be later than the start time timestamp.</p> <p>The time range between the start and end time must be less than 24 hours.</p>',
          }),
        Filters: z
          .object({
            Queues: z
              .intersection(
                QueuesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The queues to use to filter the metrics. You should specify at least one queue, and can specify up to 100 queues per request. The <code>GetCurrentMetricsData</code> API in particular requires a queue when you include a <code>Filter</code> in your request. ',
                  }),
              )
              .exactOptional(),
            Channels: z
              .intersection(
                ChannelsSchema,
                z.any().meta({ description: 'The channel to use to filter the metrics.' }),
              )
              .exactOptional(),
            RoutingProfiles: z
              .intersection(
                RoutingProfilesSchema,
                z.any().meta({ description: 'A list of up to 100 routing profile IDs or ARNs.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains the filter to apply when retrieving metrics.' }),
        Groupings: z
          .array(GroupingSchema)
          .max(2)
          .meta({
            description:
              '<p>The grouping applied to the metrics returned. For example, when results are grouped by queue, the metrics returned are grouped by queue. The values returned apply to the metrics for each queue rather than aggregated for all queues.</p> <p>If no grouping is specified, a summary of metrics for all queues is returned.</p>',
          })
          .exactOptional(),
        HistoricalMetrics: z
          .array(HistoricalMetricSchema)
          .meta({
            description:
              '<p>The metrics to retrieve. Specify the name, unit, and statistic for each metric. The following historical metrics are available. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical Metrics Definitions</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <note> <p>This API does not support a contacts incoming metric (there\'s no CONTACTS_INCOMING metric missing from the documented list). </p> </note> <dl> <dt>ABANDON_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>AFTER_CONTACT_WORK_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>API_CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CALLBACK_CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_ABANDONED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_AGENT_HUNG_UP_FIRST</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_CONSULTED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED_INCOMING</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HANDLED_OUTBOUND</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_HOLD_ABANDONS</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_MISSED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_QUEUED</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_IN</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_IN_FROM_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_FROM_QUEUE</dt> <dd> <p>Unit: COUNT</p> <p>Statistic: SUM</p> </dd> <dt>HANDLE_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>HOLD_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>INTERACTION_AND_HOLD_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>INTERACTION_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>OCCUPANCY</dt> <dd> <p>Unit: PERCENT</p> <p>Statistic: AVG</p> </dd> <dt>QUEUE_ANSWER_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: AVG</p> </dd> <dt>QUEUED_TIME</dt> <dd> <p>Unit: SECONDS</p> <p>Statistic: MAX</p> </dd> <dt>SERVICE_LEVEL</dt> <dd> <p>You can include up to 20 SERVICE_LEVEL metrics in a request.</p> <p>Unit: PERCENT</p> <p>Statistic: AVG</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> </dl>',
          }),
      }),
    )
    .output(GetMetricDataResponseSchema),
  postMetricsData: oc
    .route({
      method: 'POST',
      path: '/metrics/data',
      description:
        '<p>Gets metric data from the specified Amazon Connect instance. </p> <p> <code>GetMetricDataV2</code> offers more features than <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_GetMetricData.html">GetMetricData</a>, the previous version of this API. It has new metrics, offers filtering at a metric level, and offers the ability to filter and group data by channels, queues, routing profiles, agents, and agent hierarchy levels. It can retrieve historical data for the last 14 days, in 24-hour intervals.</p> <p>For a description of the historical metrics that are supported by <code>GetMetricDataV2</code> and <code>GetMetricData</code>, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical metrics definitions</a> in the <i>Amazon Connect Administrator\'s Guide</i>. </p> <p>This API is not available in the Amazon Web Services GovCloud (US) Regions.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the resource. This includes the <code>instanceId</code> an Amazon Connect instance.',
          }),
        StartTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp, in UNIX Epoch time format, at which to start the reporting interval for the retrieval of historical metrics data. The time must be before the end time timestamp. The time range between the start and end time must be less than 24 hours. The start time cannot be earlier than 14 days before the time of the request. Historical metrics are available for 14 days.',
          }),
        EndTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              '<p>The timestamp, in UNIX Epoch time format, at which to end the reporting interval for the retrieval of historical metrics data. The time must be later than the start time timestamp. It cannot be later than the current timestamp.</p> <p>The time range between the start and end time must be less than 24 hours.</p>',
          }),
        Filters: z
          .array(FilterV2Schema)
          .min(1)
          .max(5)
          .meta({
            description:
              '<p>The filters to apply to returned metrics. You can filter on the following resources:</p> <ul> <li> <p>Queues</p> </li> <li> <p>Routing profiles</p> </li> <li> <p>Agents</p> </li> <li> <p>Channels</p> </li> <li> <p>User hierarchy groups</p> </li> </ul> <p>At least one filter must be passed from queues, routing profiles, agents, or user hierarchy groups.</p> <p>To filter by phone number, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-historical-metrics-report.html">Create a historical metrics report</a> in the <i>Amazon Connect Administrator\'s Guide</i>.</p> <p>Note the following limits:</p> <ul> <li> <p> <b>Filter keys</b>: A maximum of 5 filter keys are supported in a single request. Valid filter keys: <code>QUEUE</code> | <code>ROUTING_PROFILE</code> | <code>AGENT</code> | <code>CHANNEL</code> | <code>AGENT_HIERARCHY_LEVEL_ONE</code> | <code>AGENT_HIERARCHY_LEVEL_TWO</code> | <code>AGENT_HIERARCHY_LEVEL_THREE</code> | <code>AGENT_HIERARCHY_LEVEL_FOUR</code> | <code>AGENT_HIERARCHY_LEVEL_FIVE</code> </p> </li> <li> <p> <b>Filter values</b>: A maximum of 100 filter values are supported in a single request. For example, a <code>GetMetricDataV2</code> request can filter by 50 queues, 35 agents, and 15 routing profiles for a total of 100 filter values. <code>VOICE</code>, <code>CHAT</code>, and <code>TASK</code> are valid <code>filterValue</code> for the <code>CHANNEL</code> filter key.</p> </li> </ul>',
          }),
        Groupings: z
          .array(GroupingV2Schema)
          .max(2)
          .meta({
            description:
              '<p>The grouping applied to the metrics that are returned. For example, when results are grouped by queue, the metrics returned are grouped by queue. The values that are returned apply to the metrics for each queue. They are not aggregated for all queues.</p> <p>If no grouping is specified, a summary of all metrics is returned.</p> <p>Valid grouping keys: <code>QUEUE</code> | <code>ROUTING_PROFILE</code> | <code>AGENT</code> | <code>CHANNEL</code> | <code>AGENT_HIERARCHY_LEVEL_ONE</code> | <code>AGENT_HIERARCHY_LEVEL_TWO</code> | <code>AGENT_HIERARCHY_LEVEL_THREE</code> | <code>AGENT_HIERARCHY_LEVEL_FOUR</code> | <code>AGENT_HIERARCHY_LEVEL_FIVE</code> </p>',
          })
          .exactOptional(),
        Metrics: z
          .array(MetricV2Schema)
          .meta({
            description:
              '<p>The metrics to retrieve. Specify the name, groupings, and filters for each metric. The following historical metrics are available. For a description of each metric, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/historical-metrics-definitions.html">Historical metrics definitions</a> in the <i>Amazon Connect Administrator\'s Guide</i>.</p> <dl> <dt>AGENT_ADHERENT_TIME</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_NON_RESPONSE</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_OCCUPANCY</dt> <dd> <p>Unit: Percentage</p> <p>Valid groupings and filters: Routing Profile, Agent, Agent Hierarchy </p> </dd> <dt>AGENT_SCHEDULE_ADHERENCE</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Percent</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AGENT_SCHEDULED_TIME</dt> <dd> <p>This metric is available only in Amazon Web Services Regions where <a href="https://docs.aws.amazon.com/connect/latest/adminguide/regions.html#optimization_region">Forecasting, capacity planning, and scheduling</a> is available.</p> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_ABANDON_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_AFTER_CONTACT_WORK_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_AGENT_CONNECTING_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code>. For now, this metric only supports the following as <code>INITIATION_METHOD</code>: <code>INBOUND</code> | <code>OUTBOUND</code> | <code>CALLBACK</code> | <code>API</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_HANDLE_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_HOLD_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_INTERACTION_AND_HOLD_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>AVG_INTERACTION_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>AVG_QUEUE_ANSWER_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>CONTACTS_ABANDONED</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_CREATED</dt> <dd> <p>Unit: Count</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>CONTACTS_HANDLED</dt> <dd> <p>Unit: Count</p> <p>Valid metric filter key: <code>INITIATION_METHOD</code>, <code>DISCONNECT_REASON</code> </p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_HOLD_ABANDONS</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_QUEUED</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_BY_AGENT</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>CONTACTS_TRANSFERRED_OUT_FROM_QUEUE</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>MAX_QUEUED_TIME</dt> <dd> <p>Unit: Seconds</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile, Agent, Agent Hierarchy</p> </dd> <dt>SERVICE_LEVEL</dt> <dd> <p>You can include up to 20 SERVICE_LEVEL metrics in a request.</p> <p>Unit: Percent</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_ANSWERED_IN_X</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_ABANDONED_IN_X</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> <p>Threshold: For <code>ThresholdValue</code>, enter any whole number from 1 to 604800 (inclusive), in seconds. For <code>Comparison</code>, you must enter <code>LT</code> (for "Less than"). </p> </dd> <dt>SUM_CONTACTS_DISCONNECTED </dt> <dd> <p>Valid metric filter key: <code>DISCONNECT_REASON</code> </p> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> <dt>SUM_RETRY_CALLBACK_ATTEMPTS</dt> <dd> <p>Unit: Count</p> <p>Valid groupings and filters: Queue, Channel, Routing Profile</p> </dd> </dl>',
          }),
      }),
    )
    .output(GetMetricDataV2ResponseSchema),
  getTrafficDistributionId: oc
    .route({
      method: 'GET',
      path: '/traffic-distribution/{Id}',
      description:
        'Retrieves the current traffic distribution for a given traffic distribution group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Id: z
          .string()
          .regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
      }),
    )
    .output(GetTrafficDistributionResponseSchema),
  putTrafficDistributionId: oc
    .route({
      method: 'PUT',
      path: '/traffic-distribution/{Id}',
      description:
        '<p>Updates the traffic distribution for a given traffic distribution group. </p> <p>For more information about updating a traffic distribution group, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/update-telephony-traffic-distribution.html">Update telephony traffic distribution across Amazon Web Services Regions </a> in the <i>Amazon Connect Administrator Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Id: z
          .string()
          .regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
        TelephonyConfig: z
          .object({
            Distributions: z
              .intersection(
                DistributionListSchema,
                z.any().meta({ description: 'Information about traffic distributions.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The distribution of traffic between the instance and its replicas.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateTrafficDistributionResponseSchema),
  getInstanceInstanceIdApprovedOrigins: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/approved-origins',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all approved origins associated with the instance.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListApprovedOriginsResponseSchema),
  getInstanceInstanceIdBotsLexVersion: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/bots#lexVersion',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>For the specified version of Amazon Lex, returns a paginated list of all the Amazon Lex bots currently associated with the instance. Use this API to returns both Amazon Lex V1 and V2 bots.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        lexVersion: z.enum(['V1', 'V2']),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBotsResponseSchema),
  getContactFlowModulesSummaryInstanceId: oc
    .route({
      method: 'GET',
      path: '/contact-flow-modules-summary/{InstanceId}',
      description:
        'Provides information about the flow modules for the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        state: z.enum(['ACTIVE', 'ARCHIVED']).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListContactFlowModulesResponseSchema),
  getContactFlowsSummaryInstanceId: oc
    .route({
      method: 'GET',
      path: '/contact-flows-summary/{InstanceId}',
      description:
        '<p>Provides information about the flows for the specified Amazon Connect instance.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p> <p>For more information about flows, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-contact-flows.html">Flows</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        contactFlowTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ContactFlowTypeSchema).max(10),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListContactFlowsResponseSchema),
  getContactReferencesInstanceIdContactIdReferenceTypes: oc
    .route({
      method: 'GET',
      path: '/contact/references/{InstanceId}/{ContactId}#referenceTypes',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>For the specified <code>referenceTypes</code>, returns a list of references associated with the contact. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactId: z.string().min(1).max(256),
        referenceTypes: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ReferenceTypeSchema).max(6),
        ),
        nextToken: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListContactReferencesResponseSchema),
  postDefaultVocabularySummaryInstanceId: oc
    .route({
      method: 'POST',
      path: '/default-vocabulary-summary/{InstanceId}',
      description: 'Lists the default vocabularies for the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        LanguageCode: z
          .enum([
            'ar-AE',
            'de-CH',
            'de-DE',
            'en-AB',
            'en-AU',
            'en-GB',
            'en-IE',
            'en-IN',
            'en-US',
            'en-WL',
            'es-ES',
            'es-US',
            'fr-CA',
            'fr-FR',
            'hi-IN',
            'it-IT',
            'ja-JP',
            'ko-KR',
            'pt-BR',
            'pt-PT',
            'zh-CN',
            'en-NZ',
            'en-ZA',
          ])
          .meta({
            description:
              'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          })
          .exactOptional(),
      }),
    )
    .output(ListDefaultVocabulariesResponseSchema),
  getHoursOfOperationsSummaryInstanceId: oc
    .route({
      method: 'GET',
      path: '/hours-of-operations-summary/{InstanceId}',
      description:
        '<p>Provides information about the hours of operation for the specified Amazon Connect instance.</p> <p>For more information about hours of operation, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/set-hours-operation.html">Set the Hours of Operation for a Queue</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListHoursOfOperationsResponseSchema),
  getInstanceInstanceIdAttributes: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/attributes',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all attribute types for the given instance.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(7),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInstanceAttributesResponseSchema),
  getInstanceInstanceIdStorageConfigsResourceType: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/storage-configs#resourceType',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of storage configs for the identified instance and resource type.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        resourceType: z.enum([
          'CHAT_TRANSCRIPTS',
          'CALL_RECORDINGS',
          'SCHEDULED_REPORTS',
          'MEDIA_STREAMS',
          'CONTACT_TRACE_RECORDS',
          'AGENT_EVENTS',
          'REAL_TIME_CONTACT_ANALYSIS_SEGMENTS',
          'ATTACHMENTS',
          'CONTACT_EVALUATIONS',
        ]),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInstanceStorageConfigsResponseSchema),
  getInstanceInstanceIdLambdaFunctions: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/lambda-functions',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all Lambda functions that display in the dropdown options in the relevant flow blocks.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListLambdaFunctionsResponseSchema),
  getInstanceInstanceIdLexBots: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/lex-bots',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all the Amazon Lex V1 bots currently associated with the instance. To return both Amazon Lex V1 and V2 bots, use the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ListBots.html">ListBots</a> API. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(25),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListLexBotsResponseSchema),
  getPhoneNumbersSummaryInstanceId: oc
    .route({
      method: 'GET',
      path: '/phone-numbers-summary/{InstanceId}',
      description:
        '<p>Provides information about the phone numbers for the specified Amazon Connect instance. </p> <p>For more information about phone numbers, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-center-phone-number.html">Set Up Phone Numbers for Your Contact Center</a> in the <i>Amazon Connect Administrator Guide</i>.</p> <important> <p>The phone number <code>Arn</code> value that is returned from each of the items in the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ListPhoneNumbers.html#connect-ListPhoneNumbers-response-PhoneNumberSummaryList">PhoneNumberSummaryList</a> cannot be used to tag phone number resources. It will fail with a <code>ResourceNotFoundException</code>. Instead, use the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ListPhoneNumbersV2.html">ListPhoneNumbersV2</a> API. It returns the new phone number ARN that can be used to tag phone number resources.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        phoneNumberTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PhoneNumberTypeSchema).max(2),
          )
          .exactOptional(),
        phoneNumberCountryCodes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PhoneNumberCountryCodeSchema).max(10),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPhoneNumbersResponseSchema),
  postPhoneNumberList: oc
    .route({
      method: 'POST',
      path: '/phone-number/list',
      description:
        '<p>Lists phone numbers claimed to your Amazon Connect instance or traffic distribution group. If the provided <code>TargetArn</code> is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with traffic distribution group.</p> <p>For more information about phone numbers, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/contact-center-phone-number.html">Set Up Phone Numbers for Your Contact Center</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TargetArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to. If <code>TargetArn</code> input is not provided, this API lists numbers claimed to all the Amazon Connect instances belonging to your account in the same Amazon Web Services Region as the request.',
          })
          .exactOptional(),
        PhoneNumberCountryCodes: z
          .array(PhoneNumberCountryCodeSchema)
          .max(10)
          .meta({ description: 'The ISO country code.' })
          .exactOptional(),
        PhoneNumberTypes: z
          .array(PhoneNumberTypeSchema)
          .max(2)
          .meta({ description: 'The type of phone number.' })
          .exactOptional(),
        PhoneNumberPrefix: z
          .string()
          .regex(/\\+?[0-9]{1,11}/)
          .meta({
            description:
              'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
          })
          .exactOptional(),
      }),
    )
    .output(ListPhoneNumbersV2ResponseSchema),
  getPromptsSummaryInstanceId: oc
    .route({
      method: 'GET',
      path: '/prompts-summary/{InstanceId}',
      description:
        'Provides information about the prompts for the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListPromptsResponseSchema),
  getQueuesInstanceIdQueueIdQuickConnects: oc
    .route({
      method: 'GET',
      path: '/queues/{InstanceId}/{QueueId}/quick-connects',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists the quick connects associated with a queue.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListQueueQuickConnectsResponseSchema),
  getQueuesSummaryInstanceId: oc
    .route({
      method: 'GET',
      path: '/queues-summary/{InstanceId}',
      description:
        '<p>Provides information about the queues for the specified Amazon Connect instance.</p> <p>If you do not specify a <code>QueueTypes</code> parameter, both standard and agent queues are returned. This might cause an unexpected truncation of results if you have more than 1000 agents and you limit the number of results of the API call in code.</p> <p>For more information about queues, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-queues-standard-and-agent.html">Queues: Standard and Agent</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        queueTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QueueTypeSchema).max(2),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListQueuesResponseSchema),
  getRoutingProfilesInstanceIdRoutingProfileIdQueues: oc
    .route({
      method: 'GET',
      path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/queues',
      description: 'Lists the queues associated with a routing profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRoutingProfileQueuesResponseSchema),
  postRoutingProfilesInstanceIdRoutingProfileIdQueues: oc
    .route({
      method: 'POST',
      path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/queues',
      description: 'Updates the properties associated with a set of queues for a routing profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        QueueConfigs: z
          .array(RoutingProfileQueueConfigSchema)
          .min(1)
          .max(10)
          .meta({
            description:
              'The queues to be updated for this routing profile. Queues must first be associated to the routing profile. You can do this using AssociateRoutingProfileQueues.',
          }),
      }),
    ),
  getRoutingProfilesSummaryInstanceId: oc
    .route({
      method: 'GET',
      path: '/routing-profiles-summary/{InstanceId}',
      description:
        '<p>Provides summary information about the routing profiles for the specified Amazon Connect instance.</p> <p>For more information about routing profiles, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/concepts-routing.html">Routing Profiles</a> and <a href="https://docs.aws.amazon.com/connect/latest/adminguide/routing-profiles.html">Create a Routing Profile</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListRoutingProfilesResponseSchema),
  getInstanceInstanceIdSecurityKeys: oc
    .route({
      method: 'GET',
      path: '/instance/{InstanceId}/security-keys',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all security keys associated with the instance.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSecurityKeysResponseSchema),
  getSecurityProfilesPermissionsInstanceIdSecurityProfileId: oc
    .route({
      method: 'GET',
      path: '/security-profiles-permissions/{InstanceId}/{SecurityProfileId}',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Lists the permissions granted to a security profile.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        SecurityProfileId: z.string(),
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSecurityProfilePermissionsResponseSchema),
  getSecurityProfilesSummaryInstanceId: oc
    .route({
      method: 'GET',
      path: '/security-profiles-summary/{InstanceId}',
      description:
        '<p>Provides summary information about the security profiles for the specified Amazon Connect instance.</p> <p>For more information about security profiles, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/connect-security-profiles.html">Security Profiles</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSecurityProfilesResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description:
        '<p>Lists the tags for the specified resource.</p> <p>For sample policies that use tags, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security_iam_id-based-policy-examples.html">Amazon Connect Identity-Based Policy Examples</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(z.object({ resourceArn: z.string() }))
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        '<p>Adds the specified tags to the specified resource.</p> <p>Some of the supported resource types are agents, routing profiles, queues, quick connects, contact flows, agent statuses, hours of operation, phone numbers, security profiles, and task templates. For a complete list, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/tagging.html">Tagging resources in Amazon Connect</a>.</p> <p>For sample policies that use tags, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security_iam_id-based-policy-examples.html">Amazon Connect Identity-Based Policy Examples</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          }),
      }),
    ),
  getTrafficDistributionGroups: oc
    .route({
      method: 'GET',
      path: '/traffic-distribution-groups',
      description: 'Lists traffic distribution groups.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10),
          )
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        instanceId: z
          .string()
          .regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          )
          .min(1)
          .max(250)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListTrafficDistributionGroupsResponseSchema),
  getUserHierarchyGroupsSummaryInstanceId: oc
    .route({
      method: 'GET',
      path: '/user-hierarchy-groups-summary/{InstanceId}',
      description:
        '<p>Provides summary information about the hierarchy groups for the specified Amazon Connect instance.</p> <p>For more information about agent hierarchies, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/agent-hierarchy.html">Set Up Agent Hierarchies</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListUserHierarchyGroupsResponseSchema),
  getUsersSummaryInstanceId: oc
    .route({
      method: 'GET',
      path: '/users-summary/{InstanceId}',
      description:
        'Provides summary information about the users for the specified Amazon Connect instance.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListUsersResponseSchema),
  postContactMonitor: oc
    .route({
      method: 'POST',
      path: '/contact/monitor',
      description:
        'Initiates silent monitoring of a contact. The Contact Control Panel (CCP) of the user specified by <i>userId</i> will be set to silent monitoring mode on the contact.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can find the instanceId in the ARN of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
        UserId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the user account.' }),
        AllowedMonitorCapabilities: z
          .array(MonitorCapabilitySchema)
          .max(2)
          .meta({
            description:
              'Specify which monitoring actions the user is allowed to take. For example, whether the user is allowed to escalate from silent monitoring to barge.',
          })
          .exactOptional(),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(MonitorContactResponseSchema),
  putUsersInstanceIdUserIdStatus: oc
    .route({
      method: 'PUT',
      path: '/users/{InstanceId}/{UserId}/status',
      description:
        '<p>Changes the current status of a user or agent in Amazon Connect. If the agent is currently handling a contact, this sets the agent\'s next status.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/metrics-agent-status.html">Agent status</a> and <a href="https://docs.aws.amazon.com/connect/latest/adminguide/set-next-status.html">Set your next status</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        AgentStatusId: z.string().meta({ description: 'The identifier of the agent status.' }),
      }),
    )
    .output(PutUserStatusResponseSchema),
  postInstanceInstanceIdReplicate: oc
    .route({
      method: 'POST',
      path: '/instance/{InstanceId}/replicate',
      description:
        '<p>Replicates an Amazon Connect instance in the specified Amazon Web Services Region.</p> <p>For more information about replicating an Amazon Connect instance, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-replica-connect-instance.html">Create a replica of your existing Amazon Connect instance</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          )
          .min(1)
          .max(250),
        ReplicaRegion: z
          .string()
          .regex(/[a-z]{2}(-[a-z]+){1,2}(-[0-9])?/)
          .min(8)
          .max(31)
          .meta({
            description:
              'The Amazon Web Services Region where to replicate the Amazon Connect instance.',
          }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        ReplicaAlias: z
          .string()
          .regex(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/)
          .min(1)
          .max(45)
          .meta({
            description:
              'The alias for the replicated instance. The <code>ReplicaAlias</code> must be unique.',
          }),
      }),
    )
    .output(ReplicateInstanceResponseSchema),
  postContactResumeRecording: oc
    .route({
      method: 'POST',
      path: '/contact/resume-recording',
      description:
        '<p>When a contact is being recorded, and the recording has been suspended using SuspendContactRecording, this API resumes recording the call.</p> <p>Only voice recordings are supported at this time.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
        InitialContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
          }),
      }),
    )
    .output(ResumeContactRecordingResponseSchema),
  postPhoneNumberSearchAvailable: oc
    .route({
      method: 'POST',
      path: '/phone-number/search-available',
      description:
        'Searches for available phone numbers that you can claim to your Amazon Connect instance or traffic distribution group. If the provided <code>TargetArn</code> is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with the traffic distribution group.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TargetArn: z
          .string()
          .meta({
            description:
              'The Amazon Resource Name (ARN) for Amazon Connect instances or traffic distribution groups that phone numbers are claimed to.',
          }),
        PhoneNumberCountryCode: z
          .enum([
            'AF',
            'AL',
            'DZ',
            'AS',
            'AD',
            'AO',
            'AI',
            'AQ',
            'AG',
            'AR',
            'AM',
            'AW',
            'AU',
            'AT',
            'AZ',
            'BS',
            'BH',
            'BD',
            'BB',
            'BY',
            'BE',
            'BZ',
            'BJ',
            'BM',
            'BT',
            'BO',
            'BA',
            'BW',
            'BR',
            'IO',
            'VG',
            'BN',
            'BG',
            'BF',
            'BI',
            'KH',
            'CM',
            'CA',
            'CV',
            'KY',
            'CF',
            'TD',
            'CL',
            'CN',
            'CX',
            'CC',
            'CO',
            'KM',
            'CK',
            'CR',
            'HR',
            'CU',
            'CW',
            'CY',
            'CZ',
            'CD',
            'DK',
            'DJ',
            'DM',
            'DO',
            'TL',
            'EC',
            'EG',
            'SV',
            'GQ',
            'ER',
            'EE',
            'ET',
            'FK',
            'FO',
            'FJ',
            'FI',
            'FR',
            'PF',
            'GA',
            'GM',
            'GE',
            'DE',
            'GH',
            'GI',
            'GR',
            'GL',
            'GD',
            'GU',
            'GT',
            'GG',
            'GN',
            'GW',
            'GY',
            'HT',
            'HN',
            'HK',
            'HU',
            'IS',
            'IN',
            'ID',
            'IR',
            'IQ',
            'IE',
            'IM',
            'IL',
            'IT',
            'CI',
            'JM',
            'JP',
            'JE',
            'JO',
            'KZ',
            'KE',
            'KI',
            'KW',
            'KG',
            'LA',
            'LV',
            'LB',
            'LS',
            'LR',
            'LY',
            'LI',
            'LT',
            'LU',
            'MO',
            'MK',
            'MG',
            'MW',
            'MY',
            'MV',
            'ML',
            'MT',
            'MH',
            'MR',
            'MU',
            'YT',
            'MX',
            'FM',
            'MD',
            'MC',
            'MN',
            'ME',
            'MS',
            'MA',
            'MZ',
            'MM',
            'NA',
            'NR',
            'NP',
            'NL',
            'AN',
            'NC',
            'NZ',
            'NI',
            'NE',
            'NG',
            'NU',
            'KP',
            'MP',
            'NO',
            'OM',
            'PK',
            'PW',
            'PA',
            'PG',
            'PY',
            'PE',
            'PH',
            'PN',
            'PL',
            'PT',
            'PR',
            'QA',
            'CG',
            'RE',
            'RO',
            'RU',
            'RW',
            'BL',
            'SH',
            'KN',
            'LC',
            'MF',
            'PM',
            'VC',
            'WS',
            'SM',
            'ST',
            'SA',
            'SN',
            'RS',
            'SC',
            'SL',
            'SG',
            'SX',
            'SK',
            'SI',
            'SB',
            'SO',
            'ZA',
            'KR',
            'ES',
            'LK',
            'SD',
            'SR',
            'SJ',
            'SZ',
            'SE',
            'CH',
            'SY',
            'TW',
            'TJ',
            'TZ',
            'TH',
            'TG',
            'TK',
            'TO',
            'TT',
            'TN',
            'TR',
            'TM',
            'TC',
            'TV',
            'VI',
            'UG',
            'UA',
            'AE',
            'GB',
            'US',
            'UY',
            'UZ',
            'VU',
            'VA',
            'VE',
            'VN',
            'WF',
            'EH',
            'YE',
            'ZM',
            'ZW',
          ])
          .meta({ description: 'The ISO country code.' }),
        PhoneNumberType: z
          .enum(['TOLL_FREE', 'DID'])
          .meta({ description: 'The type of phone number.' }),
        PhoneNumberPrefix: z
          .string()
          .regex(/\\+?[0-9]{1,11}/)
          .meta({
            description:
              'The prefix of the phone number. If provided, it must contain <code>+</code> as part of the country code.',
          })
          .exactOptional(),
      }),
    )
    .output(SearchAvailablePhoneNumbersResponseSchema),
  postSearchQueues: oc
    .route({
      method: 'POST',
      path: '/search-queues',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Searches queues in an Amazon Connect instance, with optional filtering.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        SearchFilter: z
          .object({ TagFilter: ControlPlaneTagFilterSchema.exactOptional() })
          .meta({ description: 'Filters to be applied to search results.' })
          .exactOptional(),
        SearchCriteria: z
          .object({
            OrConditions: z
              .intersection(
                QueueSearchConditionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of conditions which would be applied together with an OR condition.',
                  }),
              )
              .exactOptional(),
            AndConditions: z
              .intersection(
                QueueSearchConditionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of conditions which would be applied together with an AND condition.',
                  }),
              )
              .exactOptional(),
            StringCondition: StringConditionSchema.exactOptional(),
            QueueTypeCondition: z
              .intersection(
                SearchableQueueTypeSchema,
                z.any().meta({ description: 'The type of queue.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>The search criteria to be used to return queues.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
          })
          .exactOptional(),
      }),
    )
    .output(SearchQueuesResponseSchema),
  postSearchRoutingProfiles: oc
    .route({
      method: 'POST',
      path: '/search-routing-profiles',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Searches routing profiles in an Amazon Connect instance, with optional filtering.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        SearchFilter: z
          .object({ TagFilter: ControlPlaneTagFilterSchema.exactOptional() })
          .meta({ description: 'Filters to be applied to search results.' })
          .exactOptional(),
        SearchCriteria: z
          .object({
            OrConditions: z
              .intersection(
                RoutingProfileSearchConditionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of conditions which would be applied together with an OR condition.',
                  }),
              )
              .exactOptional(),
            AndConditions: z
              .intersection(
                RoutingProfileSearchConditionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of conditions which would be applied together with an AND condition.',
                  }),
              )
              .exactOptional(),
            StringCondition: StringConditionSchema.exactOptional(),
          })
          .meta({
            description:
              '<p>The search criteria to be used to return routing profiles.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
          })
          .exactOptional(),
      }),
    )
    .output(SearchRoutingProfilesResponseSchema),
  postSearchSecurityProfiles: oc
    .route({
      method: 'POST',
      path: '/search-security-profiles',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Searches security profiles in an Amazon Connect instance, with optional filtering.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        SearchCriteria: z
          .object({
            OrConditions: z
              .intersection(
                SecurityProfileSearchConditionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of conditions which would be applied together with an OR condition.',
                  }),
              )
              .exactOptional(),
            AndConditions: z
              .intersection(
                SecurityProfileSearchConditionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of conditions which would be applied together with an AND condition.',
                  }),
              )
              .exactOptional(),
            StringCondition: StringConditionSchema.exactOptional(),
          })
          .meta({
            description:
              '<p>The search criteria to be used to return security profiles.</p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note>',
          })
          .exactOptional(),
        SearchFilter: z
          .object({ TagFilter: ControlPlaneTagFilterSchema.exactOptional() })
          .meta({ description: 'Filters to be applied to search results.' })
          .exactOptional(),
      }),
    )
    .output(SearchSecurityProfilesResponseSchema),
  postSearchUsers: oc
    .route({
      method: 'POST',
      path: '/search-users',
      description:
        '<p>Searches users in an Amazon Connect instance, with optional filtering.</p> <note> <p> <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          })
          .exactOptional(),
        SearchFilter: z
          .object({ TagFilter: ControlPlaneTagFilterSchema.exactOptional() })
          .meta({ description: 'Filters to be applied to search results.' })
          .exactOptional(),
        SearchCriteria: z
          .object({
            OrConditions: z
              .intersection(
                UserSearchConditionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of conditions which would be applied together with an <code>OR</code> condition.',
                  }),
              )
              .exactOptional(),
            AndConditions: z
              .intersection(
                UserSearchConditionListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A list of conditions which would be applied together with an <code>AND</code> condition. ',
                  }),
              )
              .exactOptional(),
            StringCondition: z
              .intersection(
                StringConditionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A leaf node condition which can be used to specify a string condition.',
                  }),
              )
              .exactOptional(),
            HierarchyGroupCondition: z
              .intersection(
                HierarchyGroupConditionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A leaf node condition which can be used to specify a hierarchy group condition.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
          })
          .exactOptional(),
      }),
    )
    .output(SearchUsersResponseSchema),
  postVocabularySummaryInstanceId: oc
    .route({
      method: 'POST',
      path: '/vocabulary-summary/{InstanceId}',
      description:
        'Searches for vocabularies within a specific Amazon Connect instance using <code>State</code>, <code>NameStartsWith</code>, and <code>LanguageCode</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        State: z
          .enum(['CREATION_IN_PROGRESS', 'ACTIVE', 'CREATION_FAILED', 'DELETE_IN_PROGRESS'])
          .meta({ description: 'The current state of the custom vocabulary.' })
          .exactOptional(),
        NameStartsWith: z
          .string()
          .regex(/^[0-9a-zA-Z._-]+/)
          .min(1)
          .max(140)
          .meta({ description: 'The starting pattern of the name of the vocabulary.' })
          .exactOptional(),
        LanguageCode: z
          .enum([
            'ar-AE',
            'de-CH',
            'de-DE',
            'en-AB',
            'en-AU',
            'en-GB',
            'en-IE',
            'en-IN',
            'en-US',
            'en-WL',
            'es-ES',
            'es-US',
            'fr-CA',
            'fr-FR',
            'hi-IN',
            'it-IT',
            'ja-JP',
            'ko-KR',
            'pt-BR',
            'pt-PT',
            'zh-CN',
            'en-NZ',
            'en-ZA',
          ])
          .meta({
            description:
              'The language code of the vocabulary entries. For a list of languages and their corresponding language codes, see <a href="https://docs.aws.amazon.com/transcribe/latest/dg/transcribe-whatis.html">What is Amazon Transcribe?</a> ',
          })
          .exactOptional(),
      }),
    )
    .output(SearchVocabulariesResponseSchema),
  putContactChat: oc
    .route({
      method: 'PUT',
      path: '/contact/chat',
      description:
        '<p>Initiates a flow to start a new chat for the customer. Response of this API provides a token required to obtain credentials from the <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html">CreateParticipantConnection</a> API in the Amazon Connect Participant Service.</p> <p>When a new chat contact is successfully created, clients must subscribe to the participant’s connection for the created chat within 5 minutes. This is achieved by invoking <a href="https://docs.aws.amazon.com/connect-participant/latest/APIReference/API_CreateParticipantConnection.html">CreateParticipantConnection</a> with WEBSOCKET and CONNECTION_CREDENTIALS. </p> <p>A 429 error occurs in the following situations:</p> <ul> <li> <p>API rate limit is exceeded. API TPS throttling returns a <code>TooManyRequests</code> exception.</p> </li> <li> <p>The <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">quota for concurrent active chats</a> is exceeded. Active chat throttling returns a <code>LimitExceededException</code>.</p> </li> </ul> <p>If you use the <code>ChatDurationInMinutes</code> parameter and receive a 400 error, your account may not support the ability to configure custom chat durations. For more information, contact Amazon Web Services Support. </p> <p>For more information about chat, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat.html">Chat</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactFlowId: z
          .string()
          .max(500)
          .meta({
            description:
              '<p>The identifier of the flow for initiating the chat. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
          }),
        Attributes: z
          .record(z.string(), AttributeValueSchema)
          .meta({
            description:
              '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes. They can be accessed in flows just like any other contact attributes. </p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          })
          .exactOptional(),
        ParticipantDetails: z
          .object({
            DisplayName: z
              .intersection(
                DisplayNameSchema,
                z.any().meta({ description: 'Display name of the participant.' }),
              )
              .exactOptional(),
          })
          .meta({ description: "The customer's details." }),
        InitialMessage: z
          .object({
            ContentType: z
              .intersection(
                ChatContentTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of the content. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>.',
                  }),
              )
              .exactOptional(),
            Content: z
              .intersection(
                ChatContentSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The content of the chat message. </p> <ul> <li> <p>For <code>text/plain</code> and <code>text/markdown</code>, the Length Constraints are Minimum of 1, Maximum of 1024. </p> </li> <li> <p>For <code>application/json</code>, the Length Constraints are Minimum of 1, Maximum of 12000. </p> </li> <li> <p>For <code>application/vnd.amazonaws.connect.message.interactive.response</code>, the Length Constraints are Minimum of 1, Maximum of 12288.</p> </li> </ul>',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'A chat message.' })
          .exactOptional(),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        ChatDurationInMinutes: z
          .int()
          .min(60)
          .max(10080)
          .meta({
            description:
              'The total duration of the newly started chat session. If not specified, the chat session duration defaults to 25 hour. The minimum configurable time is 60 minutes. The maximum configurable time is 10,080 minutes (7 days).',
          })
          .exactOptional(),
        SupportedMessagingContentTypes: z
          .array(SupportedMessagingContentTypeSchema)
          .meta({
            description:
              '<p>The supported chat message content types. Supported types are <code>text/plain</code>, <code>text/markdown</code>, <code>application/json</code>, <code>application/vnd.amazonaws.connect.message.interactive</code>, and <code>application/vnd.amazonaws.connect.message.interactive.response</code>. </p> <p>Content types must always contain <code>text/plain</code>. You can then put any other supported type in the list. For example, all the following lists are valid because they contain <code>text/plain</code>: <code>[text/plain, text/markdown, application/json]</code>, <code>[text/markdown, text/plain]</code>, <code>[text/plain, application/json, application/vnd.amazonaws.connect.message.interactive.response]</code>. </p> <note> <p>The type <code>application/vnd.amazonaws.connect.message.interactive</code> is required to use the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/show-view-block.html">Show view</a> flow block.</p> </note>',
          })
          .exactOptional(),
        PersistentChat: z
          .object({
            RehydrationType: z
              .intersection(
                RehydrationTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The contactId that is used for rehydration depends on the rehydration type. RehydrationType is required for persistent chat. </p> <ul> <li> <p> <code>ENTIRE_PAST_SESSION</code>: Rehydrates a chat from the most recently terminated past chat contact of the specified past ended chat session. To use this type, provide the <code>initialContactId</code> of the past ended chat session in the <code>sourceContactId</code> field. In this type, Amazon Connect determines the most recent chat contact on the specified chat session that has ended, and uses it to start a persistent chat. </p> </li> <li> <p> <code>FROM_SEGMENT</code>: Rehydrates a chat from the past chat contact that is specified in the <code>sourceContactId</code> field. </p> </li> </ul> <p>The actual contactId used for rehydration is provided in the response of this API. </p>',
                  }),
              )
              .exactOptional(),
            SourceContactId: z
              .intersection(
                ContactIdSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The contactId from which a persistent chat session must be started.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Enable persistent chats. For more information about enabling persistent chat, and for example use cases and how to configure for them, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-persistence.html">Enable persistent chat</a>.',
          })
          .exactOptional(),
        RelatedContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              '<p>The unique identifier for an Amazon Connect contact. This identifier is related to the chat starting.</p> <note> <p>You cannot provide data for both RelatedContactId and PersistentChat. </p> </note>',
          })
          .exactOptional(),
      }),
    )
    .output(StartChatContactResponseSchema),
  postContactStartRecording: oc
    .route({
      method: 'POST',
      path: '/contact/start-recording',
      description:
        '<p>Starts recording the contact: </p> <ul> <li> <p>If the API is called <i>before</i> the agent joins the call, recording starts when the agent joins the call.</p> </li> <li> <p>If the API is called <i>after</i> the agent joins the call, recording starts at the time of the API call.</p> </li> </ul> <p>StartContactRecording is a one-time action. For example, if you use StopContactRecording to stop recording an ongoing call, you can\'t use StartContactRecording to restart it. For scenarios where the recording has started and you want to suspend and resume it, such as when collecting sensitive information (for example, a credit card number), use SuspendContactRecording and ResumeContactRecording.</p> <p>You can use this API to override the recording behavior configured in the <a href="https://docs.aws.amazon.com/connect/latest/adminguide/set-recording-behavior.html">Set recording behavior</a> block.</p> <p>Only voice recordings are supported at this time.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
        InitialContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
          }),
        VoiceRecordingConfiguration: z
          .object({
            VoiceRecordingTrack: z
              .intersection(
                VoiceRecordingTrackSchema,
                z.any().meta({ description: 'Identifies which track is being recorded.' }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the recording configuration settings.',
          }),
      }),
    )
    .output(StartContactRecordingResponseSchema),
  postContactStartStreaming: oc
    .route({
      method: 'POST',
      path: '/contact/start-streaming',
      description:
        '<p> Initiates real-time message streaming for a new chat contact.</p> <p> For more information about message streaming, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/chat-message-streaming.html">Enable real-time chat message streaming</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
          }),
        ChatStreamingConfiguration: z
          .object({
            StreamingEndpointArn: z
              .intersection(
                ChatStreamingEndpointARNSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the standard Amazon SNS topic. The Amazon Resource Name (ARN) of the streaming endpoint that is used to publish real-time message streaming for chat conversations.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'The streaming configuration, such as the Amazon SNS streaming endpoint.',
          }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          }),
      }),
    )
    .output(StartContactStreamingResponseSchema),
  putContactOutboundVoice: oc
    .route({
      method: 'PUT',
      path: '/contact/outbound-voice',
      description:
        '<p>Places an outbound call to a contact, and then initiates the flow. It performs the actions in the flow that\'s specified (in <code>ContactFlowId</code>).</p> <p>Agents do not initiate the outbound API, which means that they do not dial the contact. If the flow places an outbound call to a contact, and then puts the contact in queue, the call is then routed to the agent, like any other inbound case.</p> <p>There is a 60-second dialing timeout for this operation. If the call is not connected after 60 seconds, it fails.</p> <note> <p>UK numbers with a 447 prefix are not allowed by default. Before you can dial these UK mobile numbers, you must submit a service quota increase request. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html">Amazon Connect Service Quotas</a> in the <i>Amazon Connect Administrator Guide</i>. </p> </note> <note> <p>Campaign calls are not allowed by default. Before you can make a call with <code>TrafficType</code> = <code>CAMPAIGN</code>, you must submit a service quota increase request to the quota <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html#outbound-communications-quotas">Amazon Connect campaigns</a>. </p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        DestinationPhoneNumber: z
          .string()
          .regex(/\\+[1-9]\\d{1,14}$/)
          .meta({ description: 'The phone number of the customer, in E.164 format.' }),
        ContactFlowId: z
          .string()
          .max(500)
          .meta({
            description:
              '<p>The identifier of the flow for the outbound call. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
          }),
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>. The token is valid for 7 days after creation. If a contact is already started, the contact ID is returned. ',
          })
          .exactOptional(),
        SourcePhoneNumber: z
          .string()
          .regex(/\\+[1-9]\\d{1,14}$/)
          .meta({
            description:
              'The phone number associated with the Amazon Connect instance, in E.164 format. If you do not specify a source phone number, you must specify a queue.',
          })
          .exactOptional(),
        QueueId: z
          .string()
          .meta({
            description:
              'The queue for the call. If you specify a queue, the phone displayed for caller ID is the phone number specified in the queue. If you do not specify a queue, the queue defined in the flow is used. If you do not specify a queue, you must specify a source phone number.',
          })
          .exactOptional(),
        Attributes: z
          .record(z.string(), AttributeValueSchema)
          .meta({
            description:
              '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          })
          .exactOptional(),
        AnswerMachineDetectionConfig: z
          .object({
            EnableAnswerMachineDetection: z
              .intersection(
                BooleanSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The flag to indicate if answer machine detection analysis needs to be performed for a voice call. If set to <code>true</code>, <code>TrafficType</code> must be set as <code>CAMPAIGN</code>. ',
                  }),
              )
              .exactOptional(),
            AwaitAnswerMachinePrompt: z
              .intersection(
                BooleanSchema,
                z.any().meta({ description: 'Wait for the answering machine prompt.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration of the answering machine detection.' })
          .exactOptional(),
        CampaignId: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'The campaign identifier of the outbound communication.' })
          .exactOptional(),
        TrafficType: z
          .enum(['GENERAL', 'CAMPAIGN'])
          .meta({
            description:
              'Denotes the class of traffic. Calls with different traffic types are handled differently by Amazon Connect. The default value is <code>GENERAL</code>. Use <code>CAMPAIGN</code> if <code>EnableAnswerMachineDetection</code> is set to <code>true</code>. For all other cases, use <code>GENERAL</code>. ',
          })
          .exactOptional(),
      }),
    )
    .output(StartOutboundVoiceContactResponseSchema),
  putContactTask: oc
    .route({
      method: 'PUT',
      path: '/contact/task',
      description: 'Initiates a flow to start a new task.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        PreviousContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the previous chat, voice, or task contact. ' })
          .exactOptional(),
        ContactFlowId: z
          .string()
          .max(500)
          .meta({
            description:
              '<p>The identifier of the flow for initiating the tasks. To see the ContactFlowId in the Amazon Connect console user interface, on the navigation menu go to <b>Routing</b>, <b>Contact Flows</b>. Choose the flow. On the flow page, under the name of the flow, choose <b>Show additional flow information</b>. The ContactFlowId is the last part of the ARN, shown here in bold: </p> <p>arn:aws:connect:us-west-2:xxxxxxxxxxxx:instance/xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx/contact-flow/<b>846ec553-a005-41c0-8341-xxxxxxxxxxxx</b> </p>',
          })
          .exactOptional(),
        Attributes: z
          .record(z.string(), AttributeValueSchema)
          .meta({
            description:
              '<p>A custom key-value pair using an attribute map. The attributes are standard Amazon Connect attributes, and can be accessed in flows just like any other contact attributes.</p> <p>There can be up to 32,768 UTF-8 bytes across all key-value pairs per contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          })
          .exactOptional(),
        Name: z
          .string()
          .min(0)
          .max(512)
          .meta({
            description:
              'The name of a task that is shown to an agent in the Contact Control Panel (CCP).',
          }),
        References: z
          .record(z.string(), ReferenceSchema)
          .meta({
            description:
              'A formatted URL that is shown to an agent in the Contact Control Panel (CCP).',
          })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(4096)
          .meta({
            description:
              'A description of the task that is shown to an agent in the Contact Control Panel (CCP).',
          })
          .exactOptional(),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
        ScheduledTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
          })
          .exactOptional(),
        TaskTemplateId: z
          .string()
          .min(1)
          .max(500)
          .meta({ description: 'A unique identifier for the task template.' })
          .exactOptional(),
        QuickConnectId: z
          .string()
          .meta({ description: 'The identifier for the quick connect.' })
          .exactOptional(),
        RelatedContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The contactId that is <a href="https://docs.aws.amazon.com/connect/latest/adminguide/tasks.html#linked-tasks">related</a> to this contact.',
          })
          .exactOptional(),
      }),
    )
    .output(StartTaskContactResponseSchema),
  postContactStop: oc
    .route({
      method: 'POST',
      path: '/contact/stop',
      description:
        '<p>Ends the specified contact. This call does not work for the following initiation methods:</p> <ul> <li> <p>DISCONNECT</p> </li> <li> <p>TRANSFER</p> </li> <li> <p>QUEUE_TRANSFER</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        ContactId: z.string().min(1).max(256).meta({ description: 'The ID of the contact.' }),
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
      }),
    )
    .output(StopContactResponseSchema),
  postContactStopRecording: oc
    .route({
      method: 'POST',
      path: '/contact/stop-recording',
      description:
        "<p>Stops recording a call when a contact is being recorded. StopContactRecording is a one-time action. If you use StopContactRecording to stop recording an ongoing call, you can't use StartContactRecording to restart it. For scenarios where the recording has started and you want to suspend it for sensitive information (for example, to collect a credit card number), and then restart it, use SuspendContactRecording and ResumeContactRecording.</p> <p>Only voice recordings are supported at this time.</p>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
        InitialContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
          }),
      }),
    )
    .output(StopContactRecordingResponseSchema),
  postContactStopStreaming: oc
    .route({
      method: 'POST',
      path: '/contact/stop-streaming',
      description:
        ' Ends message streaming on a specified contact. To restart message streaming on that contact, call the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_StartContactStreaming.html">StartContactStreaming</a> API. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact that is associated with the first interaction with the contact center.',
          }),
        StreamingId: z
          .string()
          .min(1)
          .max(100)
          .meta({ description: 'The identifier of the streaming configuration enabled. ' }),
      }),
    )
    .output(StopContactStreamingResponseSchema),
  postContactSuspendRecording: oc
    .route({
      method: 'POST',
      path: '/contact/suspend-recording',
      description:
        '<p>When a contact is being recorded, this API suspends recording the call. For example, you might suspend the call recording while collecting sensitive information, such as a credit card number. Then use ResumeContactRecording to restart recording. </p> <p>The period of time that the recording is suspended is filled with silence in the final recording. </p> <p>Only voice recordings are supported at this time.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
        InitialContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
          }),
      }),
    )
    .output(SuspendContactRecordingResponseSchema),
  postContactTransfer: oc
    .route({
      method: 'POST',
      path: '/contact/transfer',
      description:
        '<p>Transfers contacts from one agent or queue to another agent or queue at any point after a contact is created. You can transfer a contact to another queue by providing the flow which orchestrates the contact to the destination queue. This gives you more control over contact handling and helps you adhere to the service level agreement (SLA) guaranteed to your customers.</p> <p>Note the following requirements:</p> <ul> <li> <p>Transfer is supported for only <code>TASK</code> contacts.</p> </li> <li> <p>Do not use both <code>QueueId</code> and <code>UserId</code> in the same call.</p> </li> <li> <p>The following flow types are supported: Inbound flow, Transfer to agent flow, and Transfer to queue flow.</p> </li> <li> <p>The <code>TransferContact</code> API can be called only on active contacts.</p> </li> <li> <p>A contact cannot be transferred more than 11 times.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description: 'The identifier of the contact in this instance of Amazon Connect. ',
          }),
        QueueId: z.string().meta({ description: 'The identifier for the queue.' }).exactOptional(),
        UserId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier for the user.' })
          .exactOptional(),
        ContactFlowId: z.string().max(500).meta({ description: 'The identifier of the flow.' }),
        ClientToken: z
          .string()
          .max(500)
          .meta({
            description:
              'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          })
          .exactOptional(),
      }),
    )
    .output(TransferContactResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description: 'Removes the specified tags from the specified resource.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        resourceArn: z.string(),
        tagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema).min(1).max(50),
        ),
      }),
    ),
  postContactAttributes: oc
    .route({
      method: 'POST',
      path: '/contact/attributes',
      description:
        '<p>Creates or updates user-defined contact attributes associated with the specified contact.</p> <p>You can create or update user-defined attributes for both ongoing and completed contacts. For example, while the call is active, you can update the customer\'s name or the reason the customer called. You can add notes about steps that the agent took during the call that display to the next agent that takes the call. You can also update attributes for a contact using data from your CRM application and save the data with the contact in Amazon Connect. You could also flag calls for additional analysis, such as legal review or to identify abusive callers.</p> <p>Contact attributes are available in Amazon Connect for 24 months, and are then deleted. For information about contact record retention and the maximum size of the contact record attributes section, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/amazon-connect-service-limits.html#feature-limits">Feature specifications</a> in the <i>Amazon Connect Administrator Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InitialContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({
            description:
              'The identifier of the contact. This is the identifier of the contact associated with the first interaction with the contact center.',
          }),
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        Attributes: z
          .record(z.string(), AttributeValueSchema)
          .meta({
            description:
              '<p>The Amazon Connect attributes. These attributes can be accessed in flows just like any other contact attributes.</p> <p>You can have up to 32,768 UTF-8 bytes across all attributes for a contact. Attribute keys can include only alphanumeric, dash, and underscore characters.</p>',
          }),
      }),
    )
    .output(UpdateContactAttributesResponseSchema),
  postContactFlowsInstanceIdContactFlowIdContent: oc
    .route({
      method: 'POST',
      path: '/contact-flows/{InstanceId}/{ContactFlowId}/content',
      description:
        '<p>Updates the specified flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowId: z.string().max(500),
        Content: z
          .string()
          .meta({
            description:
              'The JSON string that represents flow\'s content. For an example, see <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language-example.html">Example contact flow in Amazon Connect Flow language</a>. ',
          }),
      }),
    )
    .output(UpdateContactFlowContentResponseSchema),
  postContactFlowsInstanceIdContactFlowIdMetadata: oc
    .route({
      method: 'POST',
      path: '/contact-flows/{InstanceId}/{ContactFlowId}/metadata',
      description: 'Updates metadata about specified flow.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowId: z.string().max(500),
        Name: z.string().min(1).meta({ description: 'The name of the flow.' }).exactOptional(),
        Description: z
          .string()
          .meta({ description: 'The description of the flow.' })
          .exactOptional(),
        ContactFlowState: z
          .enum(['ACTIVE', 'ARCHIVED'])
          .meta({ description: 'The state of flow.' })
          .exactOptional(),
      }),
    )
    .output(UpdateContactFlowMetadataResponseSchema),
  postContactFlowModulesInstanceIdContactFlowModuleIdContent: oc
    .route({
      method: 'POST',
      path: '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/content',
      description: 'Updates specified flow module for the specified Amazon Connect instance. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowModuleId: z.string().min(1).max(256),
        Content: z
          .string()
          .min(1)
          .max(256000)
          .meta({ description: 'The content of the flow module.' }),
      }),
    )
    .output(UpdateContactFlowModuleContentResponseSchema),
  postContactFlowModulesInstanceIdContactFlowModuleIdMetadata: oc
    .route({
      method: 'POST',
      path: '/contact-flow-modules/{InstanceId}/{ContactFlowModuleId}/metadata',
      description: 'Updates metadata about specified flow module.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowModuleId: z.string().min(1).max(256),
        Name: z
          .string()
          .regex(/.*\S.*/)
          .min(1)
          .max(127)
          .meta({ description: 'The name of the flow module.' })
          .exactOptional(),
        Description: z
          .string()
          .regex(/.*\S.*/)
          .min(0)
          .max(500)
          .meta({ description: 'The description of the flow module.' })
          .exactOptional(),
        State: z
          .enum(['ACTIVE', 'ARCHIVED'])
          .meta({ description: 'The state of flow module.' })
          .exactOptional(),
      }),
    )
    .output(UpdateContactFlowModuleMetadataResponseSchema),
  postContactFlowsInstanceIdContactFlowIdName: oc
    .route({
      method: 'POST',
      path: '/contact-flows/{InstanceId}/{ContactFlowId}/name',
      description:
        '<p>The name of the flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactFlowId: z.string().max(500),
        Name: z.string().min(1).meta({ description: 'The name of the flow.' }).exactOptional(),
        Description: z
          .string()
          .meta({ description: 'The description of the flow.' })
          .exactOptional(),
      }),
    )
    .output(UpdateContactFlowNameResponseSchema),
  postContactSchedule: oc
    .route({
      method: 'POST',
      path: '/contact/schedule',
      description: 'Updates the scheduled time of a task contact that is already scheduled.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description:
              'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
          }),
        ContactId: z
          .string()
          .min(1)
          .max(256)
          .meta({ description: 'The identifier of the contact.' }),
        ScheduledTime: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The timestamp, in Unix Epoch seconds format, at which to start running the inbound flow. The scheduled time cannot be in the past. It must be within up to 6 days in future. ',
          }),
      }),
    )
    .output(UpdateContactScheduleResponseSchema),
  putContactParticipantRoleConfigInstanceIdContactId: oc
    .route({
      method: 'PUT',
      path: '/contact/participant-role-config/{InstanceId}/{ContactId}',
      description:
        '<p>Updates timeouts for when human chat participants are to be considered idle, and when agents are automatically disconnected from a chat due to idleness. You can set four timers:</p> <ul> <li> <p>Customer idle timeout</p> </li> <li> <p>Customer auto-disconnect timeout</p> </li> <li> <p>Agent idle timeout</p> </li> <li> <p>Agent auto-disconnect timeout</p> </li> </ul> <p>For more information about how chat timeouts work, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-chat-timeouts.html">Set up chat timeouts for human participants</a>. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        ContactId: z.string().min(1).max(256),
        ChannelConfiguration: z
          .object({
            Chat: z
              .intersection(
                ChatParticipantRoleConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'Configuration information for the chat participant role.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration information for the chat participant role.' }),
      }),
    )
    .output(UpdateParticipantRoleConfigResponseSchema),
  postQueuesInstanceIdQueueIdHoursOfOperation: oc
    .route({
      method: 'POST',
      path: '/queues/{InstanceId}/{QueueId}/hours-of-operation',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the hours of operation for the specified queue.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        HoursOfOperationId: z
          .string()
          .meta({ description: 'The identifier for the hours of operation.' }),
      }),
    ),
  postQueuesInstanceIdQueueIdMaxContacts: oc
    .route({
      method: 'POST',
      path: '/queues/{InstanceId}/{QueueId}/max-contacts',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the maximum number of contacts allowed in a queue before it is considered full.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        MaxContacts: z
          .int()
          .min(0)
          .meta({
            description:
              'The maximum number of contacts that can be in the queue before it is considered full.',
          })
          .exactOptional(),
      }),
    ),
  postQueuesInstanceIdQueueIdName: oc
    .route({
      method: 'POST',
      path: '/queues/{InstanceId}/{QueueId}/name',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the name and description of a queue. At least <code>Name</code> or <code>Description</code> must be provided.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({ description: 'The name of the queue.' })
          .exactOptional(),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the queue.' })
          .exactOptional(),
      }),
    ),
  postQueuesInstanceIdQueueIdOutboundCallerConfig: oc
    .route({
      method: 'POST',
      path: '/queues/{InstanceId}/{QueueId}/outbound-caller-config',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the outbound caller ID name, number, and outbound whisper flow for a specified queue.</p> <important> <p>If the number being used in the input is claimed to a traffic distribution group, and you are calling this API using an instance in the Amazon Web Services Region where the traffic distribution group was created, you can use either a full phone number ARN or UUID value for the <code>OutboundCallerIdNumberId</code> value of the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_OutboundCallerConfig">OutboundCallerConfig</a> request body parameter. However, if the number is claimed to a traffic distribution group and you are calling this API using an instance in the alternate Amazon Web Services Region associated with the traffic distribution group, you must provide a full phone number ARN. If a UUID is provided in this scenario, you will receive a <code>ResourceNotFoundException</code>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        OutboundCallerConfig: z
          .object({
            OutboundCallerIdName: z
              .intersection(
                OutboundCallerIdNameSchema,
                z.any().meta({ description: 'The caller ID name.' }),
              )
              .exactOptional(),
            OutboundCallerIdNumberId: z
              .intersection(
                PhoneNumberIdSchema,
                z.any().meta({ description: 'The caller ID number.' }),
              )
              .exactOptional(),
            OutboundFlowId: z
              .intersection(
                ContactFlowIdSchema,
                z
                  .any()
                  .meta({
                    description: 'The outbound whisper flow to be used during an outbound call.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'The outbound caller ID name, number, and outbound whisper flow.' }),
      }),
    ),
  postQueuesInstanceIdQueueIdStatus: oc
    .route({
      method: 'POST',
      path: '/queues/{InstanceId}/{QueueId}/status',
      description:
        '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the status of the queue.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QueueId: z.string(),
        Status: z.enum(['ENABLED', 'DISABLED']).meta({ description: 'The status of the queue.' }),
      }),
    ),
  postQuickConnectsInstanceIdQuickConnectIdConfig: oc
    .route({
      method: 'POST',
      path: '/quick-connects/{InstanceId}/{QuickConnectId}/config',
      description: 'Updates the configuration settings for the specified quick connect.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QuickConnectId: z.string(),
        QuickConnectConfig: z
          .object({
            QuickConnectType: z
              .intersection(
                QuickConnectTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
                  }),
              )
              .exactOptional(),
            UserConfig: z
              .intersection(
                UserQuickConnectConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The user configuration. This is required only if QuickConnectType is USER.',
                  }),
              )
              .exactOptional(),
            QueueConfig: z
              .intersection(
                QueueQuickConnectConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The queue configuration. This is required only if QuickConnectType is QUEUE.',
                  }),
              )
              .exactOptional(),
            PhoneConfig: z
              .intersection(
                PhoneNumberQuickConnectConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains configuration settings for a quick connect.' }),
      }),
    ),
  postQuickConnectsInstanceIdQuickConnectIdName: oc
    .route({
      method: 'POST',
      path: '/quick-connects/{InstanceId}/{QuickConnectId}/name',
      description:
        'Updates the name and description of a quick connect. The request accepts the following data in JSON format. At least <code>Name</code> or <code>Description</code> must be provided.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        QuickConnectId: z.string(),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({ description: 'The name of the quick connect.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(250)
          .meta({ description: 'The description of the quick connect.' })
          .exactOptional(),
      }),
    ),
  postRoutingProfilesInstanceIdRoutingProfileIdConcurrency: oc
    .route({
      method: 'POST',
      path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/concurrency',
      description:
        'Updates the channels that agents can handle in the Contact Control Panel (CCP) for a routing profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        MediaConcurrencies: z
          .array(MediaConcurrencySchema)
          .meta({
            description: 'The channels that agents can handle in the Contact Control Panel (CCP).',
          }),
      }),
    ),
  postRoutingProfilesInstanceIdRoutingProfileIdDefaultOutboundQueue: oc
    .route({
      method: 'POST',
      path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/default-outbound-queue',
      description: 'Updates the default outbound queue of a routing profile.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        DefaultOutboundQueueId: z
          .string()
          .meta({ description: 'The identifier for the default outbound queue.' }),
      }),
    ),
  postRoutingProfilesInstanceIdRoutingProfileIdName: oc
    .route({
      method: 'POST',
      path: '/routing-profiles/{InstanceId}/{RoutingProfileId}/name',
      description:
        'Updates the name and description of a routing profile. The request accepts the following data in JSON format. At least <code>Name</code> or <code>Description</code> must be provided.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z.string(),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({
            description: 'The name of the routing profile. Must not be more than 127 characters.',
          })
          .exactOptional(),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({
            description:
              'The description of the routing profile. Must not be more than 250 characters.',
          })
          .exactOptional(),
      }),
    ),
  postUsersInstanceIdUserIdHierarchy: oc
    .route({
      method: 'POST',
      path: '/users/{InstanceId}/{UserId}/hierarchy',
      description: 'Assigns the specified hierarchy group to the specified user.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        HierarchyGroupId: z
          .string()
          .meta({ description: 'The identifier of the hierarchy group.' })
          .exactOptional(),
      }),
    ),
  postUserHierarchyGroupsInstanceIdHierarchyGroupIdName: oc
    .route({
      method: 'POST',
      path: '/user-hierarchy-groups/{InstanceId}/{HierarchyGroupId}/name',
      description: 'Updates the name of the user hierarchy group. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        HierarchyGroupId: z.string(),
        InstanceId: z.string().min(1).max(100),
        Name: z
          .string()
          .meta({
            description: 'The name of the hierarchy group. Must not be more than 100 characters.',
          }),
      }),
    ),
  postUsersInstanceIdUserIdIdentityInfo: oc
    .route({
      method: 'POST',
      path: '/users/{InstanceId}/{UserId}/identity-info',
      description:
        '<p>Updates the identity information for the specified user.</p> <important> <p>We strongly recommend limiting who has the ability to invoke <code>UpdateUserIdentityInfo</code>. Someone with that ability can change the login credentials of other users by changing their email address. This poses a security risk to your organization. They can change the email address of a user to the attacker\'s email address, and then reset the password through email. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/security-profile-best-practices.html">Best Practices for Security Profiles</a> in the <i>Amazon Connect Administrator Guide</i>.</p> </important>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        IdentityInfo: z
          .object({
            FirstName: z
              .intersection(
                AgentFirstNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The first name. This is required if you are using Amazon Connect or SAML for identity management.',
                  }),
              )
              .exactOptional(),
            LastName: z
              .intersection(
                AgentLastNameSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The last name. This is required if you are using Amazon Connect or SAML for identity management.',
                  }),
              )
              .exactOptional(),
            Email: z
              .intersection(
                EmailSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The email address. If you are using SAML for identity management and include this parameter, an error is returned.',
                  }),
              )
              .exactOptional(),
            SecondaryEmail: z
              .intersection(
                EmailSchema,
                z
                  .any()
                  .meta({
                    description:
                      "<p>The user's secondary email address. If you provide a secondary email, the user receives email notifications - other than password reset notifications - to this email address instead of to their primary email address.</p> <p>Pattern: <code>(?=^.{0,265}$)[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,63}</code> </p>",
                  }),
              )
              .exactOptional(),
            Mobile: z
              .intersection(
                PhoneNumberSchema,
                z.any().meta({ description: "The user's mobile number." }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains information about the identity of a user.' }),
      }),
    ),
  postUsersInstanceIdUserIdPhoneConfig: oc
    .route({
      method: 'POST',
      path: '/users/{InstanceId}/{UserId}/phone-config',
      description: 'Updates the phone configuration settings for the specified user.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        PhoneConfig: z
          .object({
            PhoneType: z
              .intersection(PhoneTypeSchema, z.any().meta({ description: 'The phone type.' }))
              .exactOptional(),
            AutoAccept: z
              .intersection(
                AutoAcceptSchema,
                z.any().meta({ description: 'The Auto accept setting.' }),
              )
              .exactOptional(),
            AfterContactWorkTimeLimit: z
              .intersection(
                AfterContactWorkTimeLimitSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>The After Call Work (ACW) timeout setting, in seconds.</p> <note> <p>When returned by a <code>SearchUsers</code> call, <code>AfterContactWorkTimeLimit</code> is returned in milliseconds. </p> </note>',
                  }),
              )
              .exactOptional(),
            DeskPhoneNumber: z
              .intersection(
                PhoneNumberSchema,
                z.any().meta({ description: "The phone number for the user's desk phone." }),
              )
              .exactOptional(),
          })
          .meta({
            description: 'Contains information about the phone configuration settings for a user.',
          }),
      }),
    ),
  postUsersInstanceIdUserIdRoutingProfile: oc
    .route({
      method: 'POST',
      path: '/users/{InstanceId}/{UserId}/routing-profile',
      description: 'Assigns the specified routing profile to the specified user.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        RoutingProfileId: z
          .string()
          .meta({ description: 'The identifier of the routing profile for the user.' }),
      }),
    ),
  postUsersInstanceIdUserIdSecurityProfiles: oc
    .route({
      method: 'POST',
      path: '/users/{InstanceId}/{UserId}/security-profiles',
      description: 'Assigns the specified security profiles to the specified user.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        UserId: z.string(),
        InstanceId: z.string().min(1).max(100),
        SecurityProfileIds: z
          .array(SecurityProfileIdSchema)
          .min(1)
          .max(10)
          .meta({ description: 'The identifiers of the security profiles for the user.' }),
      }),
    ),
}
