import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const putInstanceInstanceIdApprovedOrigin = os
  .route({
    method: 'PUT',
    path: '/instance/{InstanceId}/approved-origin',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates an approved origin to an Amazon Connect instance.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Origin: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(267)),
        v.description('The domain to add to your allow list.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstanceInstanceIdBot = os
  .route({
    method: 'POST',
    path: '/instance/{InstanceId}/bot',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Revokes authorization from the specified instance to access the specified Amazon Lex or Amazon Lex V2 bot. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      LexBot: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Name: v.intersect([
                BotNameSchema,
                v.pipe(v.any(), v.description('The name of the Amazon Lex bot.')),
              ]),
              LexRegion: v.intersect([
                LexRegionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Web Services Region where the Amazon Lex bot was created.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Configuration information of an Amazon Lex bot.'),
        ),
      ),
      LexV2Bot: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AliasArn: v.intersect([
                AliasArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.'),
                ),
              ]),
            }),
          ),
          v.description('Configuration information of an Amazon Lex V2 bot.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceInstanceIdBot = os
  .route({
    method: 'PUT',
    path: '/instance/{InstanceId}/bot',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Allows the specified Amazon Connect instance to access the specified Amazon Lex or Amazon Lex V2 bot.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      LexBot: v.optional(
        v.pipe(
          v.partial(
            v.object({
              Name: v.intersect([
                BotNameSchema,
                v.pipe(v.any(), v.description('The name of the Amazon Lex bot.')),
              ]),
              LexRegion: v.intersect([
                LexRegionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The Amazon Web Services Region where the Amazon Lex bot was created.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Configuration information of an Amazon Lex bot.'),
        ),
      ),
      LexV2Bot: v.optional(
        v.pipe(
          v.partial(
            v.object({
              AliasArn: v.intersect([
                AliasArnSchema,
                v.pipe(
                  v.any(),
                  v.description('The Amazon Resource Name (ARN) of the Amazon Lex V2 bot.'),
                ),
              ]),
            }),
          ),
          v.description('Configuration information of an Amazon Lex V2 bot.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceInstanceIdStorageConfig = os
  .route({
    method: 'PUT',
    path: '/instance/{InstanceId}/storage-config',
    description:
      "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates a storage resource type for the first time. You can only associate one type of storage configuration in a single call. This means, for example, that you can't define an instance with multiple S3 buckets for storing chat transcripts.</p> <p>This API does not create a resource that doesn't exist. It only associates it to the instance. Ensure that the resource being specified in the storage configuration, like an S3 bucket, exists when being used for association.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ResourceType: v.pipe(
        v.picklist([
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
        v.description('A valid resource type.'),
      ),
      StorageConfig: v.pipe(
        v.partial(
          v.object({
            AssociationId: v.intersect([
              AssociationIdSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
                ),
              ),
            ]),
            StorageType: v.intersect([
              StorageTypeSchema,
              v.pipe(v.any(), v.description('A valid storage type.')),
            ]),
            S3Config: v.intersect([
              S3ConfigSchema,
              v.pipe(v.any(), v.description('The S3 bucket configuration.')),
            ]),
            KinesisVideoStreamConfig: v.intersect([
              KinesisVideoStreamConfigSchema,
              v.pipe(v.any(), v.description('The configuration of the Kinesis video stream.')),
            ]),
            KinesisStreamConfig: v.intersect([
              KinesisStreamConfigSchema,
              v.pipe(v.any(), v.description('The configuration of the Kinesis data stream.')),
            ]),
            KinesisFirehoseConfig: v.intersect([
              KinesisFirehoseConfigSchema,
              v.pipe(
                v.any(),
                v.description('The configuration of the Kinesis Firehose delivery stream.'),
              ),
            ]),
          }),
        ),
        v.description('The storage configuration for the instance.'),
      ),
    }),
  )
  .output(AssociateInstanceStorageConfigResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceInstanceIdLambdaFunction = os
  .route({
    method: 'PUT',
    path: '/instance/{InstanceId}/lambda-function',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Allows the specified Amazon Connect instance to access the specified Lambda function.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      FunctionArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
        v.description(
          'The Amazon Resource Name (ARN) for the Lambda function being associated. Maximum number of characters allowed is 140.',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceInstanceIdLexBot = os
  .route({
    method: 'PUT',
    path: '/instance/{InstanceId}/lex-bot',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Allows the specified Amazon Connect instance to access the specified Amazon Lex V1 bot. This API only supports the association of Amazon Lex V1 bots.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      LexBot: v.pipe(
        v.partial(
          v.object({
            Name: v.intersect([
              BotNameSchema,
              v.pipe(v.any(), v.description('The name of the Amazon Lex bot.')),
            ]),
            LexRegion: v.intersect([
              LexRegionSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The Amazon Web Services Region where the Amazon Lex bot was created.',
                ),
              ),
            ]),
          }),
        ),
        v.description('Configuration information of an Amazon Lex bot.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceInstanceIdSecurityKey = os
  .route({
    method: 'PUT',
    path: '/instance/{InstanceId}/security-key',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Associates a security key to the instance.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Key: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
        v.description('A valid security key in PEM format.'),
      ),
    }),
  )
  .output(AssociateSecurityKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstance = os
  .route({
    method: 'GET',
    path: '/instance',
    description:
      "<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Return a list of instances which are in active state, creation-in-progress state, and failed state. Instances that aren't successfully created (they are in a failed state) are returned only for 24 hours after the CreateInstance API was invoked.</p>",
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListInstancesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstance = os
  .route({
    method: 'PUT',
    path: '/instance',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Initiates an Amazon Connect instance with all the supported channels enabled. It does not attach any storage, such as Amazon Simple Storage Service (Amazon S3) or Amazon Kinesis. It also does not allow for any configurations on features, such as Contact Lens for Amazon Connect. </p> <p>Amazon Connect enforces a limit on the total number of instances that you can create or delete in 30 days. If you exceed this limit, you will get an error message indicating there has been an excessive number of attempts at creating or deleting instances. You must wait 30 days before you can restart creating and deleting instances in your account.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClientToken: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(500)), v.description('The idempotency token.')),
      ),
      IdentityManagementType: v.pipe(
        v.picklist(['SAML', 'CONNECT_MANAGED', 'EXISTING_DIRECTORY']),
        v.description('The type of identity management for your Amazon Connect users.'),
      ),
      InstanceAlias: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/),
            v.minCodePoints(1),
            v.maxCodePoints(45),
          ),
          v.description('The name for your instance.'),
        ),
      ),
      DirectoryId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^d-[0-9a-f]{10}$/), v.codePoints(12)),
          v.description('The identifier for the directory.'),
        ),
      ),
      InboundCallsEnabled: v.pipe(
        v.boolean(),
        v.description('Your contact center handles incoming contacts.'),
      ),
      OutboundCallsEnabled: v.pipe(
        v.boolean(),
        v.description('Your contact center allows outbound calls.'),
      ),
    }),
  )
  .output(CreateInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdIntegrationAssociations = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/integration-associations',
    description:
      'Provides summary information about the Amazon Web Services resource associations for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      integrationType: v.optional(
        v.picklist([
          'EVENT',
          'VOICE_ID',
          'PINPOINT_APP',
          'WISDOM_ASSISTANT',
          'WISDOM_KNOWLEDGE_BASE',
          'CASES_DOMAIN',
        ]),
      ),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListIntegrationAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceInstanceIdIntegrationAssociations = os
  .route({
    method: 'PUT',
    path: '/instance/{InstanceId}/integration-associations',
    description:
      'Creates an Amazon Web Services resource association with an Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      IntegrationType: v.pipe(
        v.picklist([
          'EVENT',
          'VOICE_ID',
          'PINPOINT_APP',
          'WISDOM_ASSISTANT',
          'WISDOM_KNOWLEDGE_BASE',
          'CASES_DOMAIN',
        ]),
        v.description('The type of information to be ingested.'),
      ),
      IntegrationArn: v.pipe(
        v.string(),
        v.description(
          '<p>The Amazon Resource Name (ARN) of the integration.</p> <note> <p>When integrating with Amazon Pinpoint, the Amazon Connect and Amazon Pinpoint instances must be in the same account.</p> </note>',
        ),
      ),
      SourceApplicationUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
          v.description(
            'The URL for the external application. This field is only required for the EVENT integration type.',
          ),
        ),
      ),
      SourceApplicationName: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9_ -]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(100),
          ),
          v.description(
            'The name of the external application. This field is only required for the EVENT integration type.',
          ),
        ),
      ),
      SourceType: v.optional(
        v.pipe(
          v.picklist(['SALESFORCE', 'ZENDESK']),
          v.description(
            'The type of the data source. This field is only required for the EVENT integration type.',
          ),
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ),
    }),
  )
  .output(CreateIntegrationAssociationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdTaskTemplate = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/task/template',
    description: 'Lists task templates for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      status: v.optional(v.picklist(['ACTIVE', 'INACTIVE'])),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListTaskTemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceInstanceIdTaskTemplate = os
  .route({
    method: 'PUT',
    path: '/instance/{InstanceId}/task/template',
    description: 'Creates a new task template in the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('The name of the task template.'),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The description of the task template.'),
        ),
      ),
      ContactFlowId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description(
            'The identifier of the flow that runs by default when a task is created by referencing this template.',
          ),
        ),
      ),
      Constraints: v.optional(
        v.pipe(
          v.partial(
            v.object({
              RequiredFields: v.intersect([
                RequiredTaskTemplateFieldsSchema,
                v.pipe(
                  v.any(),
                  v.description('Lists the fields that are required to be filled by agents.'),
                ),
              ]),
              ReadOnlyFields: v.intersect([
                ReadOnlyTaskTemplateFieldsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Lists the fields that are read-only to agents, and cannot be edited.',
                  ),
                ),
              ]),
              InvisibleFields: v.intersect([
                InvisibleTaskTemplateFieldsSchema,
                v.pipe(v.any(), v.description('Lists the fields that are invisible to agents.')),
              ]),
            }),
          ),
          v.description('Describes constraints that apply to the template fields.'),
        ),
      ),
      Defaults: v.optional(
        v.pipe(
          v.partial(
            v.object({
              DefaultFieldValues: v.intersect([
                TaskTemplateDefaultFieldValueListSchema,
                v.pipe(v.any(), v.description('Default value for the field.')),
              ]),
            }),
          ),
          v.description('Describes default values for fields on a template.'),
        ),
      ),
      Status: v.optional(
        v.pipe(
          v.picklist(['ACTIVE', 'INACTIVE']),
          v.description(
            'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created. ',
          ),
        ),
      ),
      Fields: v.pipe(
        v.array(TaskTemplateFieldSchema),
        v.description('Fields that are part of the template.'),
      ),
      ClientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ),
    }),
  )
  .output(CreateTaskTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases',
    description: 'Lists the use cases for the integration association. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      IntegrationAssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListUseCasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCases = os
  .route({
    method: 'PUT',
    path: '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases',
    description: 'Creates a use case for an integration association.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      IntegrationAssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      UseCaseType: v.pipe(
        v.picklist(['RULES_EVALUATION', 'CONNECT_CAMPAIGNS']),
        v.description(
          'The type of use case to associate to the integration association. Each integration association can have only one of each use case type.',
        ),
      ),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ),
    }),
  )
  .output(CreateUseCaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceId = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns the current state of the specified instance identifier. It tracks the instance while it is being created and returns an error status, if applicable. </p> <p>If an instance is not created successfully, the instance status reason field returns details relevant to the reason. The instance in a failed state is returned only for 24 hours after the CreateInstance API was invoked.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }))
  .output(DescribeInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstanceInstanceId = os
  .route({
    method: 'DELETE',
    path: '/instance/{InstanceId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes the Amazon Connect instance.</p> <p>Amazon Connect enforces a limit on the total number of instances that you can create or delete in 30 days. If you exceed this limit, you will get an error message indicating there has been an excessive number of attempts at creating or deleting instances. You must wait 30 days before you can restart creating and deleting instances in your account.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationId = os
  .route({
    method: 'DELETE',
    path: '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}',
    description:
      'Deletes an Amazon Web Services resource association from an Amazon Connect instance. The association must not have any use cases associated with it.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      IntegrationAssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdTaskTemplateTaskTemplateId = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/task/template/{TaskTemplateId}',
    description:
      'Gets details about a specific task template in the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      TaskTemplateId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      snapshotVersion: v.optional(v.string()),
    }),
  )
  .output(GetTaskTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstanceInstanceIdTaskTemplateTaskTemplateId = os
  .route({
    method: 'POST',
    path: '/instance/{InstanceId}/task/template/{TaskTemplateId}',
    description:
      'Updates details about a specific task template in the specified Amazon Connect instance. This operation does not support partial updates. Instead it does a full update of template content.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TaskTemplateId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('The name of the task template.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The description of the task template.'),
        ),
      ),
      ContactFlowId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description(
            'The identifier of the flow that runs by default when a task is created by referencing this template.',
          ),
        ),
      ),
      Constraints: v.optional(
        v.pipe(
          v.partial(
            v.object({
              RequiredFields: v.intersect([
                RequiredTaskTemplateFieldsSchema,
                v.pipe(
                  v.any(),
                  v.description('Lists the fields that are required to be filled by agents.'),
                ),
              ]),
              ReadOnlyFields: v.intersect([
                ReadOnlyTaskTemplateFieldsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Lists the fields that are read-only to agents, and cannot be edited.',
                  ),
                ),
              ]),
              InvisibleFields: v.intersect([
                InvisibleTaskTemplateFieldsSchema,
                v.pipe(v.any(), v.description('Lists the fields that are invisible to agents.')),
              ]),
            }),
          ),
          v.description('Describes constraints that apply to the template fields.'),
        ),
      ),
      Defaults: v.optional(
        v.pipe(
          v.partial(
            v.object({
              DefaultFieldValues: v.intersect([
                TaskTemplateDefaultFieldValueListSchema,
                v.pipe(v.any(), v.description('Default value for the field.')),
              ]),
            }),
          ),
          v.description('Describes default values for fields on a template.'),
        ),
      ),
      Status: v.optional(
        v.pipe(
          v.picklist(['ACTIVE', 'INACTIVE']),
          v.description(
            'Marks a template as <code>ACTIVE</code> or <code>INACTIVE</code> for a task to refer to it. Tasks can only be created from <code>ACTIVE</code> templates. If a template is marked as <code>INACTIVE</code>, then a task that refers to this template cannot be created.',
          ),
        ),
      ),
      Fields: v.optional(
        v.pipe(
          v.array(TaskTemplateFieldSchema),
          v.description('Fields that are part of the template.'),
        ),
      ),
    }),
  )
  .output(UpdateTaskTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstanceInstanceIdTaskTemplateTaskTemplateId = os
  .route({
    method: 'DELETE',
    path: '/instance/{InstanceId}/task/template/{TaskTemplateId}',
    description: 'Deletes the task template.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      TaskTemplateId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    }),
  )
  .output(DeleteTaskTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstanceInstanceIdIntegrationAssociationsIntegrationAssociationIdUseCasesUseCaseId =
  os
    .route({
      method: 'DELETE',
      path: '/instance/{InstanceId}/integration-associations/{IntegrationAssociationId}/use-cases/{UseCaseId}',
      description: 'Deletes a use case from an integration association.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        IntegrationAssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
        UseCaseId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdAttributeAttributeType = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/attribute/{AttributeType}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified instance attribute.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      AttributeType: v.picklist([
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstanceInstanceIdAttributeAttributeType = os
  .route({
    method: 'POST',
    path: '/instance/{InstanceId}/attribute/{AttributeType}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates the value for the specified attribute type.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      AttributeType: v.picklist([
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
      Value: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('The value for the attribute. Maximum character limit is 100. '),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdStorageConfigAssociationIdResourceType = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/storage-config/{AssociationId}#resourceType',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Retrieves the current storage configurations for the specified resource type, association ID, and instance ID.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      AssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      resourceType: v.picklist([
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstanceInstanceIdStorageConfigAssociationIdResourceType = os
  .route({
    method: 'POST',
    path: '/instance/{InstanceId}/storage-config/{AssociationId}#resourceType',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Updates an existing configuration for a resource type. This API is idempotent.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      AssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      resourceType: v.picklist([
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
      StorageConfig: v.pipe(
        v.partial(
          v.object({
            AssociationId: v.intersect([
              AssociationIdSchema,
              v.pipe(
                v.any(),
                v.description(
                  'The existing association identifier that uniquely identifies the resource type and storage config for the given instance ID.',
                ),
              ),
            ]),
            StorageType: v.intersect([
              StorageTypeSchema,
              v.pipe(v.any(), v.description('A valid storage type.')),
            ]),
            S3Config: v.intersect([
              S3ConfigSchema,
              v.pipe(v.any(), v.description('The S3 bucket configuration.')),
            ]),
            KinesisVideoStreamConfig: v.intersect([
              KinesisVideoStreamConfigSchema,
              v.pipe(v.any(), v.description('The configuration of the Kinesis video stream.')),
            ]),
            KinesisStreamConfig: v.intersect([
              KinesisStreamConfigSchema,
              v.pipe(v.any(), v.description('The configuration of the Kinesis data stream.')),
            ]),
            KinesisFirehoseConfig: v.intersect([
              KinesisFirehoseConfigSchema,
              v.pipe(
                v.any(),
                v.description('The configuration of the Kinesis Firehose delivery stream.'),
              ),
            ]),
          }),
        ),
        v.description('The storage configuration for the instance.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstanceInstanceIdStorageConfigAssociationIdResourceType = os
  .route({
    method: 'DELETE',
    path: '/instance/{InstanceId}/storage-config/{AssociationId}#resourceType',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Removes the storage type configurations for the specified resource type and association ID.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      AssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      resourceType: v.picklist([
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstanceInstanceIdApprovedOriginOrigin = os
  .route({
    method: 'DELETE',
    path: '/instance/{InstanceId}/approved-origin#origin',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Revokes access to integrated applications from Amazon Connect.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      origin: v.pipe(v.string(), v.maxCodePoints(267)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstanceInstanceIdLambdaFunctionFunctionArn = os
  .route({
    method: 'DELETE',
    path: '/instance/{InstanceId}/lambda-function#functionArn',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Remove the Lambda function from the dropdown options available in the relevant flow blocks.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      functionArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstanceInstanceIdLexBotBotNameLexRegion = os
  .route({
    method: 'DELETE',
    path: '/instance/{InstanceId}/lex-bot#botName&lexRegion',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Revokes authorization from the specified instance to access the specified Amazon Lex bot.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      botName: v.pipe(v.string(), v.maxCodePoints(50)),
      lexRegion: v.pipe(v.string(), v.maxCodePoints(60)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstanceInstanceIdSecurityKeyAssociationId = os
  .route({
    method: 'DELETE',
    path: '/instance/{InstanceId}/security-key/{AssociationId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Deletes the specified security key.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      AssociationId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdApprovedOrigins = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/approved-origins',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all approved origins associated with the instance.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListApprovedOriginsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdBotsLexVersion = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/bots#lexVersion',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>For the specified version of Amazon Lex, returns a paginated list of all the Amazon Lex bots currently associated with the instance. Use this API to returns both Amazon Lex V1 and V2 bots.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      lexVersion: v.picklist(['V1', 'V2']),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListBotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdAttributes = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/attributes',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all attribute types for the given instance.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 7 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(7),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListInstanceAttributesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdStorageConfigsResourceType = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/storage-configs#resourceType',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of storage configs for the identified instance and resource type.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      resourceType: v.picklist([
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
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListInstanceStorageConfigsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdLambdaFunctions = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/lambda-functions',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all Lambda functions that display in the dropdown options in the relevant flow blocks.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListLambdaFunctionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdLexBots = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/lex-bots',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all the Amazon Lex V1 bots currently associated with the instance. To return both Amazon Lex V1 and V2 bots, use the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/API_ListBots.html">ListBots</a> API. </p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListLexBotsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceInstanceIdSecurityKeys = os
  .route({
    method: 'GET',
    path: '/instance/{InstanceId}/security-keys',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Returns a paginated list of all security keys associated with the instance.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      nextToken: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 2 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(2),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListSecurityKeysResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstanceInstanceIdReplicate = os
  .route({
    method: 'POST',
    path: '/instance/{InstanceId}/replicate',
    description:
      '<p>Replicates an Amazon Connect instance in the specified Amazon Web Services Region.</p> <p>For more information about replicating an Amazon Connect instance, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-replica-connect-instance.html">Create a replica of your existing Amazon Connect instance</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(
        v.string(),
        v.regex(
          /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(250),
      ),
      ReplicaRegion: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/[a-z]{2}(-[a-z]+){1,2}(-[0-9])?/),
          v.minCodePoints(8),
          v.maxCodePoints(31),
        ),
        v.description(
          'The Amazon Web Services Region where to replicate the Amazon Connect instance.',
        ),
      ),
      ClientToken: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description(
            'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
          ),
        ),
      ),
      ReplicaAlias: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?!d-)([\da-zA-Z]+)([-]*[\da-zA-Z])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(45),
        ),
        v.description(
          'The alias for the replicated instance. The <code>ReplicaAlias</code> must be unique.',
        ),
      ),
    }),
  )
  .output(ReplicateInstanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
