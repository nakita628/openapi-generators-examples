import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AliasArnSchema,
  AssociateInstanceStorageConfigResponseSchema,
  AssociateSecurityKeyResponseSchema,
  AssociationIdSchema,
  BotNameSchema,
  CreateInstanceResponseSchema,
  CreateIntegrationAssociationResponseSchema,
  CreateTaskTemplateResponseSchema,
  CreateUseCaseResponseSchema,
  DeleteTaskTemplateResponseSchema,
  DescribeInstanceAttributeResponseSchema,
  DescribeInstanceResponseSchema,
  DescribeInstanceStorageConfigResponseSchema,
  GetTaskTemplateResponseSchema,
  InvisibleTaskTemplateFieldsSchema,
  KinesisFirehoseConfigSchema,
  KinesisStreamConfigSchema,
  KinesisVideoStreamConfigSchema,
  LexRegionSchema,
  ListApprovedOriginsResponseSchema,
  ListBotsResponseSchema,
  ListInstanceAttributesResponseSchema,
  ListInstanceStorageConfigsResponseSchema,
  ListInstancesResponseSchema,
  ListIntegrationAssociationsResponseSchema,
  ListLambdaFunctionsResponseSchema,
  ListLexBotsResponseSchema,
  ListSecurityKeysResponseSchema,
  ListTaskTemplatesResponseSchema,
  ListUseCasesResponseSchema,
  ReadOnlyTaskTemplateFieldsSchema,
  ReplicateInstanceResponseSchema,
  RequiredTaskTemplateFieldsSchema,
  S3ConfigSchema,
  StorageTypeSchema,
  TagValueSchema,
  TaskTemplateDefaultFieldValueListSchema,
  TaskTemplateFieldSchema,
  UpdateTaskTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const instanceRouter = t.router({
  putInstanceInstanceIdApprovedOrigin: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Origin: z.string().max(267).meta({ description: 'The domain to add to your allow list.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdBot: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdBot: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdStorageConfig: t.procedure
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
    .output(AssociateInstanceStorageConfigResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdLambdaFunction: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdLexBot: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdSecurityKey: t.procedure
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
    .output(AssociateSecurityKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstance: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(10).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInstancesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstance: t.procedure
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
    .output(CreateInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdIntegrationAssociations: t.procedure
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
        maxResults: z.int().min(1).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListIntegrationAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdIntegrationAssociations: t.procedure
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
    .output(CreateIntegrationAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdTaskTemplate: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        status: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
        name: z.string().min(1).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListTaskTemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdTaskTemplate: t.procedure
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
    .output(CreateTaskTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        IntegrationAssociationId: z.string().min(1).max(200),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListUseCasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases: t.procedure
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
    .output(CreateUseCaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100) }))
    .output(DescribeInstanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        IntegrationAssociationId: z.string().min(1).max(200),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdTaskTemplateTaskTemplateId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        TaskTemplateId: z.string().min(1).max(500),
        snapshotVersion: z.string().exactOptional(),
      }),
    )
    .output(GetTaskTemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdTaskTemplateTaskTemplateId: t.procedure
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
    .output(UpdateTaskTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdTaskTemplateTaskTemplateId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        TaskTemplateId: z.string().min(1).max(500),
      }),
    )
    .output(DeleteTaskTemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseId:
    t.procedure
      .input(
        z.object({
          InstanceId: z.string().min(1).max(100),
          IntegrationAssociationId: z.string().min(1).max(200),
          UseCaseId: z.string().min(1).max(200),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getInstanceInstanceIdAttributeAttributeType: t.procedure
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
    .output(DescribeInstanceAttributeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdAttributeAttributeType: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdStorageConfigAssociationIdResourceType: t.procedure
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
    .output(DescribeInstanceStorageConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdStorageConfigAssociationIdResourceType: t.procedure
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdStorageConfigAssociationIdResourceType: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdApprovedOriginOrigin: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100), origin: z.string().max(267) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdLambdaFunctionFunctionArn: t.procedure
    .input(
      z.object({ InstanceId: z.string().min(1).max(100), functionArn: z.string().min(1).max(140) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdLexBotBotNameLexRegion: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        botName: z.string().max(50),
        lexRegion: z.string().max(60),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceInstanceIdSecurityKeyAssociationId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        AssociationId: z.string().min(1).max(100),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdApprovedOrigins: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(25).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListApprovedOriginsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdBotsLexVersion: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(25).exactOptional(),
        lexVersion: z.enum(['V1', 'V2']),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListBotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdAttributes: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(7).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInstanceAttributesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdStorageConfigsResourceType: t.procedure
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
        maxResults: z.int().min(1).max(10).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListInstanceStorageConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdLambdaFunctions: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(25).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListLambdaFunctionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdLexBots: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(25).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListLexBotsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceInstanceIdSecurityKeys: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(2).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSecurityKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdReplicate: t.procedure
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
    .output(ReplicateInstanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
