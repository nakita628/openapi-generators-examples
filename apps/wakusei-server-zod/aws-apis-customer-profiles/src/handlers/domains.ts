import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddProfileKeyResponseSchema,
  AdditionalSearchKeySchema,
  AppflowIntegrationSchema,
  AttributeSourceIdMapSchema,
  AutoMergingSchema,
  ConflictResolvingModelSchema,
  CreateDomainResponseSchema,
  CreateIntegrationWorkflowResponseSchema,
  CreateProfileResponseSchema,
  DeleteDomainResponseSchema,
  DeleteIntegrationResponseSchema,
  DeleteProfileKeyResponseSchema,
  DeleteProfileObjectResponseSchema,
  DeleteProfileObjectTypeResponseSchema,
  DeleteProfileResponseSchema,
  DeleteWorkflowResponseSchema,
  ExportingConfigSchema,
  FlowDescriptionSchema,
  FlowNameSchema,
  GetAutoMergingPreviewResponseSchema,
  GetDomainResponseSchema,
  GetIdentityResolutionJobResponseSchema,
  GetIntegrationResponseSchema,
  GetMatchesResponseSchema,
  GetProfileObjectTypeResponseSchema,
  GetWorkflowResponseSchema,
  GetWorkflowStepsResponseSchema,
  JobScheduleSchema,
  KmsArnSchema,
  ListDomainsResponseSchema,
  ListIdentityResolutionJobsResponseSchema,
  ListIntegrationsResponseSchema,
  ListProfileObjectTypesResponseSchema,
  ListProfileObjectsResponseSchema,
  ListWorkflowsResponseSchema,
  MatchingAttributesListSchema,
  MergeProfilesResponseSchema,
  NameSchema,
  ObjectTypeFieldSchema,
  ObjectTypeKeyListSchema,
  OptionalBooleanSchema,
  PutIntegrationResponseSchema,
  PutProfileObjectResponseSchema,
  PutProfileObjectTypeResponseSchema,
  RequestValueListSchema,
  SearchProfilesResponseSchema,
  SourceFlowConfigSchema,
  String0To255Schema,
  String1To255Schema,
  TagValueSchema,
  TasksSchema,
  TriggerConfigSchema,
  TypeNameSchema,
  UpdateDomainResponseSchema,
  UpdateProfileResponseSchema,
  UuidSchema,
} from '../components'

export const postDomainsDomainNameProfilesKeys = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/profiles/keys',
    description:
      '<p>Associates a new key value with a specific profile, such as a Contact Record ContactId.</p> <p>A profile object can have a single unique key and any number of additional keys that can be used to identify the profile that it belongs to.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      ProfileId: z
        .string()
        .regex(/[a-f0-9]{32}/)
        .meta({ description: 'The unique identifier of a customer profile.' }),
      KeyName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'A searchable identifier of a customer profile. The predefined keys you can use include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
        }),
      Values: z.array(String1To255Schema).meta({ description: 'A list of key values.' }),
    }),
  )
  .output(AddProfileKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainName = os
  .route({
    method: 'GET',
    path: '/domains/{DomainName}',
    description: 'Returns information about a specific domain.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
    }),
  )
  .output(GetDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainName = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}',
    description:
      '<p>Creates a domain, which is a container for all customer data, such as customer profile attributes, object types, profile keys, and encryption keys. You can create multiple domains, and each domain can have multiple third-party integrations.</p> <p>Each Amazon Connect instance can be associated with only one domain. Multiple Amazon Connect instances can be associated with one domain.</p> <p>Use this API or <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_UpdateDomain.html">UpdateDomain</a> to enable <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">identity resolution</a>: set <code>Matching</code> to true. </p> <p>To prevent cross-service impersonation when you call this API, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/cross-service-confused-deputy-prevention.html">Cross-service confused deputy prevention</a> for sample policies that you should apply. </p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      DefaultExpirationDays: z
        .int()
        .min(1)
        .max(1098)
        .meta({
          description: 'The default number of days until the data within the domain expires.',
        }),
      DefaultEncryptionKey: z
        .string()
        .min(0)
        .max(255)
        .meta({
          description:
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
        })
        .exactOptional(),
      DeadLetterQueueUrl: z
        .string()
        .min(0)
        .max(255)
        .meta({
          description:
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
        })
        .exactOptional(),
      Matching: z
        .object({
          Enabled: z
            .intersection(
              OptionalBooleanSchema,
              z
                .any()
                .meta({
                  description: 'The flag that enables the matching process of duplicate profiles.',
                }),
            )
            .exactOptional(),
          JobSchedule: z
            .intersection(
              JobScheduleSchema,
              z
                .any()
                .meta({
                  description:
                    'The day and time when do you want to start the Identity Resolution Job every week.',
                }),
            )
            .exactOptional(),
          AutoMerging: z
            .intersection(
              AutoMergingSchema,
              z
                .any()
                .meta({ description: 'Configuration information about the auto-merging process.' }),
            )
            .exactOptional(),
          ExportingConfig: z
            .intersection(
              ExportingConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The flag that enables the matching process of duplicate profiles.' })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDomainsDomainName = os
  .route({
    method: 'PUT',
    path: '/domains/{DomainName}',
    description:
      '<p>Updates the properties of a domain, including creating or selecting a dead letter queue or an encryption key.</p> <p>After a domain is created, the name can’t be changed.</p> <p>Use this API or <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_CreateDomain.html">CreateDomain</a> to enable <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">identity resolution</a>: set <code>Matching</code> to true. </p> <p>To prevent cross-service impersonation when you call this API, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/cross-service-confused-deputy-prevention.html">Cross-service confused deputy prevention</a> for sample policies that you should apply. </p> <p>To add or remove tags on an existing Domain, see <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_TagResource.html">TagResource</a>/<a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      DefaultExpirationDays: z
        .int()
        .min(1)
        .max(1098)
        .meta({
          description: 'The default number of days until the data within the domain expires.',
        })
        .exactOptional(),
      DefaultEncryptionKey: z
        .string()
        .min(0)
        .max(255)
        .meta({
          description:
            'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage. If specified as an empty string, it will clear any existing value.',
        })
        .exactOptional(),
      DeadLetterQueueUrl: z
        .string()
        .min(0)
        .max(255)
        .meta({
          description:
            'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. If specified as an empty string, it will clear any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
        })
        .exactOptional(),
      Matching: z
        .object({
          Enabled: z
            .intersection(
              OptionalBooleanSchema,
              z
                .any()
                .meta({
                  description: 'The flag that enables the matching process of duplicate profiles.',
                }),
            )
            .exactOptional(),
          JobSchedule: z
            .intersection(
              JobScheduleSchema,
              z
                .any()
                .meta({
                  description:
                    'The day and time when do you want to start the Identity Resolution Job every week.',
                }),
            )
            .exactOptional(),
          AutoMerging: z
            .intersection(
              AutoMergingSchema,
              z
                .any()
                .meta({ description: 'Configuration information about the auto-merging process.' }),
            )
            .exactOptional(),
          ExportingConfig: z
            .intersection(
              ExportingConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The flag that enables the matching process of duplicate profiles.' })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainsDomainName = os
  .route({
    method: 'DELETE',
    path: '/domains/{DomainName}',
    description:
      'Deletes a specific domain and all of its customer data, such as customer profile attributes and their related objects.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
    }),
  )
  .output(DeleteDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainNameWorkflowsIntegrations = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/workflows/integrations',
    description:
      ' Creates an integration workflow. An integration workflow is an async process which ingests historic data and sets up an integration for ongoing updates. The supported Amazon AppFlow sources are Salesforce, ServiceNow, and Marketo. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      WorkflowType: z
        .literal('APPFLOW_INTEGRATION')
        .meta({
          description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
        }),
      IntegrationConfig: z
        .object({
          AppflowIntegration: z
            .intersection(
              AppflowIntegrationSchema,
              z
                .any()
                .meta({
                  description:
                    'Configuration data for <code>APPFLOW_INTEGRATION</code> workflow type.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Configuration data for integration workflow.' }),
      ObjectTypeName: z
        .string()
        .regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the profile object type.' }),
      RoleArn: z
        .string()
        .regex(/arn:aws:iam:.*:[0-9]+:.*/)
        .max(512)
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
        }),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateIntegrationWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainNameProfiles = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/profiles',
    description:
      '<p>Creates a standard profile.</p> <p>A standard profile represents the following attributes for a customer profile in a domain.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      AccountNumber: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'A unique account number that you have given to the customer.' })
        .exactOptional(),
      AdditionalInformation: z
        .string()
        .min(1)
        .max(1000)
        .meta({ description: 'Any additional information relevant to the customer’s profile.' })
        .exactOptional(),
      PartyType: z
        .enum(['INDIVIDUAL', 'BUSINESS', 'OTHER'])
        .meta({
          description: 'The type of profile used to describe the customer.',
          deprecated: true,
        })
        .exactOptional(),
      BusinessName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The name of the customer’s business.' })
        .exactOptional(),
      FirstName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The customer’s first name.' })
        .exactOptional(),
      MiddleName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The customer’s middle name.' })
        .exactOptional(),
      LastName: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The customer’s last name.' })
        .exactOptional(),
      BirthDate: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The customer’s birth date. ' })
        .exactOptional(),
      Gender: z
        .enum(['MALE', 'FEMALE', 'UNSPECIFIED'])
        .meta({ description: 'The gender with which the customer identifies. ', deprecated: true })
        .exactOptional(),
      PhoneNumber: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
        })
        .exactOptional(),
      MobilePhoneNumber: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The customer’s mobile phone number.' })
        .exactOptional(),
      HomePhoneNumber: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The customer’s home phone number.' })
        .exactOptional(),
      BusinessPhoneNumber: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The customer’s business phone number.' })
        .exactOptional(),
      EmailAddress: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The customer’s email address, which has not been specified as a personal or business address. ',
        })
        .exactOptional(),
      PersonalEmailAddress: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The customer’s personal email address.' })
        .exactOptional(),
      BusinessEmailAddress: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The customer’s business email address.' })
        .exactOptional(),
      Address: z
        .object({
          Address1: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The first line of a customer address.' }),
            )
            .exactOptional(),
          Address2: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The second line of a customer address.' }),
            )
            .exactOptional(),
          Address3: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The third line of a customer address.' }),
            )
            .exactOptional(),
          Address4: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The fourth line of a customer address.' }),
            )
            .exactOptional(),
          City: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The city in which a customer lives.' }),
            )
            .exactOptional(),
          County: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The county in which a customer lives.' }),
            )
            .exactOptional(),
          State: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The state in which a customer lives.' }),
            )
            .exactOptional(),
          Province: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The province in which a customer lives.' }),
            )
            .exactOptional(),
          Country: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The country in which a customer lives.' }),
            )
            .exactOptional(),
          PostalCode: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The postal code of a customer address.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        })
        .exactOptional(),
      ShippingAddress: z
        .object({
          Address1: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The first line of a customer address.' }),
            )
            .exactOptional(),
          Address2: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The second line of a customer address.' }),
            )
            .exactOptional(),
          Address3: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The third line of a customer address.' }),
            )
            .exactOptional(),
          Address4: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The fourth line of a customer address.' }),
            )
            .exactOptional(),
          City: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The city in which a customer lives.' }),
            )
            .exactOptional(),
          County: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The county in which a customer lives.' }),
            )
            .exactOptional(),
          State: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The state in which a customer lives.' }),
            )
            .exactOptional(),
          Province: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The province in which a customer lives.' }),
            )
            .exactOptional(),
          Country: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The country in which a customer lives.' }),
            )
            .exactOptional(),
          PostalCode: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The postal code of a customer address.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        })
        .exactOptional(),
      MailingAddress: z
        .object({
          Address1: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The first line of a customer address.' }),
            )
            .exactOptional(),
          Address2: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The second line of a customer address.' }),
            )
            .exactOptional(),
          Address3: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The third line of a customer address.' }),
            )
            .exactOptional(),
          Address4: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The fourth line of a customer address.' }),
            )
            .exactOptional(),
          City: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The city in which a customer lives.' }),
            )
            .exactOptional(),
          County: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The county in which a customer lives.' }),
            )
            .exactOptional(),
          State: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The state in which a customer lives.' }),
            )
            .exactOptional(),
          Province: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The province in which a customer lives.' }),
            )
            .exactOptional(),
          Country: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The country in which a customer lives.' }),
            )
            .exactOptional(),
          PostalCode: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The postal code of a customer address.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        })
        .exactOptional(),
      BillingAddress: z
        .object({
          Address1: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The first line of a customer address.' }),
            )
            .exactOptional(),
          Address2: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The second line of a customer address.' }),
            )
            .exactOptional(),
          Address3: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The third line of a customer address.' }),
            )
            .exactOptional(),
          Address4: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The fourth line of a customer address.' }),
            )
            .exactOptional(),
          City: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The city in which a customer lives.' }),
            )
            .exactOptional(),
          County: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The county in which a customer lives.' }),
            )
            .exactOptional(),
          State: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The state in which a customer lives.' }),
            )
            .exactOptional(),
          Province: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The province in which a customer lives.' }),
            )
            .exactOptional(),
          Country: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The country in which a customer lives.' }),
            )
            .exactOptional(),
          PostalCode: z
            .intersection(
              String1To255Schema,
              z.any().meta({ description: 'The postal code of a customer address.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'A generic address associated with the customer that is not mailing, shipping, or billing.',
        })
        .exactOptional(),
      Attributes: z
        .record(z.string(), String1To255Schema)
        .meta({ description: 'A key value pair of attributes of a customer profile.' })
        .exactOptional(),
      PartyTypeString: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'An alternative to <code>PartyType</code> which accepts any string as input.',
        })
        .exactOptional(),
      GenderString: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description: 'An alternative to <code>Gender</code> which accepts any string as input.',
        })
        .exactOptional(),
    }),
  )
  .output(CreateProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDomainsDomainNameProfiles = os
  .route({
    method: 'PUT',
    path: '/domains/{DomainName}/profiles',
    description:
      '<p>Updates the properties of a profile. The ProfileId is required for updating a customer profile.</p> <p>When calling the UpdateProfile API, specifying an empty string value means that any existing value will be removed. Not specifying a string value means that any value already there will be kept.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      ProfileId: z
        .string()
        .regex(/[a-f0-9]{32}/)
        .meta({ description: 'The unique identifier of a customer profile.' }),
      AdditionalInformation: z
        .string()
        .min(0)
        .max(1000)
        .meta({ description: 'Any additional information relevant to the customer’s profile.' })
        .exactOptional(),
      AccountNumber: z
        .string()
        .min(0)
        .max(255)
        .meta({ description: 'A unique account number that you have given to the customer.' })
        .exactOptional(),
      PartyType: z
        .enum(['INDIVIDUAL', 'BUSINESS', 'OTHER'])
        .meta({
          description: 'The type of profile used to describe the customer.',
          deprecated: true,
        })
        .exactOptional(),
      BusinessName: z
        .string()
        .min(0)
        .max(255)
        .meta({ description: 'The name of the customer’s business.' })
        .exactOptional(),
      FirstName: z
        .string()
        .min(0)
        .max(255)
        .meta({ description: 'The customer’s first name.' })
        .exactOptional(),
      MiddleName: z
        .string()
        .min(0)
        .max(255)
        .meta({ description: 'The customer’s middle name.' })
        .exactOptional(),
      LastName: z
        .string()
        .min(0)
        .max(255)
        .meta({ description: 'The customer’s last name.' })
        .exactOptional(),
      BirthDate: z
        .string()
        .min(0)
        .max(255)
        .meta({ description: 'The customer’s birth date. ' })
        .exactOptional(),
      Gender: z
        .enum(['MALE', 'FEMALE', 'UNSPECIFIED'])
        .meta({ description: 'The gender with which the customer identifies. ', deprecated: true })
        .exactOptional(),
      PhoneNumber: z
        .string()
        .min(0)
        .max(255)
        .meta({
          description:
            'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
        })
        .exactOptional(),
      MobilePhoneNumber: z
        .string()
        .min(0)
        .max(255)
        .meta({ description: 'The customer’s mobile phone number.' })
        .exactOptional(),
      HomePhoneNumber: z
        .string()
        .min(0)
        .max(255)
        .meta({ description: 'The customer’s home phone number.' })
        .exactOptional(),
      BusinessPhoneNumber: z
        .string()
        .min(0)
        .max(255)
        .meta({ description: 'The customer’s business phone number.' })
        .exactOptional(),
      EmailAddress: z
        .string()
        .min(0)
        .max(255)
        .meta({
          description:
            'The customer’s email address, which has not been specified as a personal or business address. ',
        })
        .exactOptional(),
      PersonalEmailAddress: z
        .string()
        .min(0)
        .max(255)
        .meta({ description: 'The customer’s personal email address.' })
        .exactOptional(),
      BusinessEmailAddress: z
        .string()
        .min(0)
        .max(255)
        .meta({ description: 'The customer’s business email address.' })
        .exactOptional(),
      Address: z
        .object({
          Address1: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The first line of a customer address.' }),
            )
            .exactOptional(),
          Address2: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The second line of a customer address.' }),
            )
            .exactOptional(),
          Address3: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The third line of a customer address.' }),
            )
            .exactOptional(),
          Address4: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The fourth line of a customer address.' }),
            )
            .exactOptional(),
          City: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The city in which a customer lives.' }),
            )
            .exactOptional(),
          County: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The county in which a customer lives.' }),
            )
            .exactOptional(),
          State: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The state in which a customer lives.' }),
            )
            .exactOptional(),
          Province: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The province in which a customer lives.' }),
            )
            .exactOptional(),
          Country: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The country in which a customer lives.' }),
            )
            .exactOptional(),
          PostalCode: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The postal code of a customer address.' }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Updates associated with the address properties of a customer profile.',
        })
        .exactOptional(),
      ShippingAddress: z
        .object({
          Address1: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The first line of a customer address.' }),
            )
            .exactOptional(),
          Address2: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The second line of a customer address.' }),
            )
            .exactOptional(),
          Address3: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The third line of a customer address.' }),
            )
            .exactOptional(),
          Address4: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The fourth line of a customer address.' }),
            )
            .exactOptional(),
          City: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The city in which a customer lives.' }),
            )
            .exactOptional(),
          County: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The county in which a customer lives.' }),
            )
            .exactOptional(),
          State: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The state in which a customer lives.' }),
            )
            .exactOptional(),
          Province: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The province in which a customer lives.' }),
            )
            .exactOptional(),
          Country: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The country in which a customer lives.' }),
            )
            .exactOptional(),
          PostalCode: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The postal code of a customer address.' }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Updates associated with the address properties of a customer profile.',
        })
        .exactOptional(),
      MailingAddress: z
        .object({
          Address1: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The first line of a customer address.' }),
            )
            .exactOptional(),
          Address2: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The second line of a customer address.' }),
            )
            .exactOptional(),
          Address3: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The third line of a customer address.' }),
            )
            .exactOptional(),
          Address4: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The fourth line of a customer address.' }),
            )
            .exactOptional(),
          City: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The city in which a customer lives.' }),
            )
            .exactOptional(),
          County: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The county in which a customer lives.' }),
            )
            .exactOptional(),
          State: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The state in which a customer lives.' }),
            )
            .exactOptional(),
          Province: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The province in which a customer lives.' }),
            )
            .exactOptional(),
          Country: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The country in which a customer lives.' }),
            )
            .exactOptional(),
          PostalCode: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The postal code of a customer address.' }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Updates associated with the address properties of a customer profile.',
        })
        .exactOptional(),
      BillingAddress: z
        .object({
          Address1: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The first line of a customer address.' }),
            )
            .exactOptional(),
          Address2: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The second line of a customer address.' }),
            )
            .exactOptional(),
          Address3: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The third line of a customer address.' }),
            )
            .exactOptional(),
          Address4: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The fourth line of a customer address.' }),
            )
            .exactOptional(),
          City: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The city in which a customer lives.' }),
            )
            .exactOptional(),
          County: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The county in which a customer lives.' }),
            )
            .exactOptional(),
          State: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The state in which a customer lives.' }),
            )
            .exactOptional(),
          Province: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The province in which a customer lives.' }),
            )
            .exactOptional(),
          Country: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The country in which a customer lives.' }),
            )
            .exactOptional(),
          PostalCode: z
            .intersection(
              String0To255Schema,
              z.any().meta({ description: 'The postal code of a customer address.' }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'Updates associated with the address properties of a customer profile.',
        })
        .exactOptional(),
      Attributes: z
        .record(z.string(), String0To255Schema)
        .meta({ description: 'A key value pair of attributes of a customer profile.' })
        .exactOptional(),
      PartyTypeString: z
        .string()
        .min(0)
        .max(255)
        .meta({
          description:
            'An alternative to <code>PartyType</code> which accepts any string as input.',
        })
        .exactOptional(),
      GenderString: z
        .string()
        .min(0)
        .max(255)
        .meta({
          description: 'An alternative to <code>Gender</code> which accepts any string as input.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainNameIntegrationsDelete = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/integrations/delete',
    description: 'Removes an integration from a specific domain.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      Uri: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The URI of the S3 bucket or any other type of data source.' }),
    }),
  )
  .output(DeleteIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainNameProfilesDelete = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/profiles/delete',
    description: 'Deletes the standard customer profile and all data pertaining to the profile.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      ProfileId: z
        .string()
        .regex(/[a-f0-9]{32}/)
        .meta({ description: 'The unique identifier of a customer profile.' }),
    }),
  )
  .output(DeleteProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainNameProfilesKeysDelete = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/profiles/keys/delete',
    description: 'Removes a searchable key from a customer profile.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      ProfileId: z
        .string()
        .regex(/[a-f0-9]{32}/)
        .meta({ description: 'The unique identifier of a customer profile.' }),
      KeyName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64)
        .meta({ description: 'A searchable identifier of a customer profile.' }),
      Values: z.array(String1To255Schema).meta({ description: 'A list of key values.' }),
    }),
  )
  .output(DeleteProfileKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainNameProfilesObjectsDelete = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/profiles/objects/delete',
    description: 'Removes an object associated with a profile of a given ProfileObjectType.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      ProfileId: z
        .string()
        .regex(/[a-f0-9]{32}/)
        .meta({ description: 'The unique identifier of a customer profile.' }),
      ProfileObjectUniqueKey: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description: 'The unique identifier of the profile object generated by the service.',
        }),
      ObjectTypeName: z
        .string()
        .regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the profile object type.' }),
    }),
  )
  .output(DeleteProfileObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainNameObjectTypesObjectTypeName = os
  .route({
    method: 'GET',
    path: '/domains/{DomainName}/object-types/{ObjectTypeName}',
    description: 'Returns the object types for a specific domain.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      ObjectTypeName: z
        .string()
        .regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .min(1)
        .max(255),
    }),
  )
  .output(GetProfileObjectTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDomainsDomainNameObjectTypesObjectTypeName = os
  .route({
    method: 'PUT',
    path: '/domains/{DomainName}/object-types/{ObjectTypeName}',
    description:
      '<p>Defines a ProfileObjectType.</p> <p>To add or remove tags on an existing ObjectType, see <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_TagResource.html"> TagResource</a>/<a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      ObjectTypeName: z
        .string()
        .regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .min(1)
        .max(255),
      Description: z
        .string()
        .min(1)
        .max(1000)
        .meta({ description: 'Description of the profile object type.' }),
      TemplateId: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'A unique identifier for the object template. For some attributes in the request, the service will use the default value from the object template when TemplateId is present. If these attributes are present in the request, the service may return a <code>BadRequestException</code>. These attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is set to true when TemplateId is set, the service may return a <code>BadRequestException</code>.',
        })
        .exactOptional(),
      ExpirationDays: z
        .int()
        .min(1)
        .max(1098)
        .meta({ description: 'The number of days until the data in the object expires.' })
        .exactOptional(),
      EncryptionKey: z
        .string()
        .min(0)
        .max(255)
        .meta({
          description:
            'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
        })
        .exactOptional(),
      AllowProfileCreation: z
        .boolean()
        .meta({
          description:
            'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
        })
        .exactOptional(),
      SourceLastUpdatedTimestampFormat: z
        .string()
        .min(1)
        .max(255)
        .meta({
          description:
            'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up. ',
        })
        .exactOptional(),
      Fields: z
        .record(z.string(), ObjectTypeFieldSchema)
        .meta({ description: 'A map of the name and ObjectType field.' })
        .exactOptional(),
      Keys: z
        .record(z.string(), ObjectTypeKeyListSchema)
        .meta({ description: 'A list of unique keys that can be used to map data to the profile.' })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        })
        .exactOptional(),
    }),
  )
  .output(PutProfileObjectTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainsDomainNameObjectTypesObjectTypeName = os
  .route({
    method: 'DELETE',
    path: '/domains/{DomainName}/object-types/{ObjectTypeName}',
    description:
      'Removes a ProfileObjectType from a specific domain as well as removes all the ProfileObjects of that type. It also disables integrations from this specific ProfileObjectType. In addition, it scrubs all of the fields of the standard profile that were populated from this ProfileObjectType.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      ObjectTypeName: z
        .string()
        .regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .min(1)
        .max(255),
    }),
  )
  .output(DeleteProfileObjectTypeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainNameWorkflowsWorkflowId = os
  .route({
    method: 'GET',
    path: '/domains/{DomainName}/workflows/{WorkflowId}',
    description: 'Get details of specified workflow.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      WorkflowId: z.string().regex(/[a-f0-9]{32}/),
    }),
  )
  .output(GetWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomainsDomainNameWorkflowsWorkflowId = os
  .route({
    method: 'DELETE',
    path: '/domains/{DomainName}/workflows/{WorkflowId}',
    description:
      'Deletes the specified workflow and all its corresponding resources. This is an async process.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      WorkflowId: z.string().min(1).max(255),
    }),
  )
  .output(DeleteWorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainNameIdentityResolutionJobsAutoMergingPreview = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/identity-resolution-jobs/auto-merging-preview',
    description:
      "<p>Tests the auto-merging settings of your Identity Resolution Job without merging your data. It randomly selects a sample of matching groups from the existing matching results, and applies the automerging settings that you provided. You can then view the number of profiles in the sample, the number of matches, and the number of profiles identified to be merged. This enables you to evaluate the accuracy of the attributes in your matching list. </p> <p>You can't view which profiles are matched and would be merged.</p> <important> <p>We strongly recommend you use this API to do a dry run of the automerging process before running the Identity Resolution Job. Include <b>at least</b> two matching attributes. If your matching list includes too few attributes (such as only <code>FirstName</code> or only <code>LastName</code>), there may be a large number of matches. This increases the chances of erroneous merges.</p> </important>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      Consolidation: z
        .object({
          MatchingAttributesList: z
            .intersection(
              MatchingAttributesListSchema,
              z.any().meta({ description: 'A list of matching criteria.' }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'The matching criteria to be used during the auto-merging process. ',
        }),
      ConflictResolution: z
        .object({
          ConflictResolvingModel: z
            .intersection(
              ConflictResolvingModelSchema,
              z
                .any()
                .meta({
                  description:
                    '<p>How the auto-merging process should resolve conflicts between different profiles.</p> <ul> <li> <p> <code>RECENCY</code>: Uses the data that was most recently updated.</p> </li> <li> <p> <code>SOURCE</code>: Uses the data from a specific source. For example, if a company has been aquired or two departments have merged, data from the specified source is used. If two duplicate profiles are from the same source, then <code>RECENCY</code> is used again.</p> </li> </ul>',
                }),
            )
            .exactOptional(),
          SourceName: z
            .intersection(
              String1To255Schema,
              z
                .any()
                .meta({
                  description:
                    'The <code>ObjectType</code> name that is used to resolve profile merging conflicts when choosing <code>SOURCE</code> as the <code>ConflictResolvingModel</code>.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'How the auto-merging process should resolve conflicts between different profiles.',
        }),
      MinAllowedConfidenceScoreForMerging: z
        .number()
        .min(0)
        .max(1)
        .meta({
          description:
            'Minimum confidence score required for profiles within a matching group to be merged during the auto-merge process.',
        })
        .exactOptional(),
    }),
  )
  .output(GetAutoMergingPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainNameIdentityResolutionJobsJobId = os
  .route({
    method: 'GET',
    path: '/domains/{DomainName}/identity-resolution-jobs/{JobId}',
    description:
      '<p>Returns information about an Identity Resolution Job in a specific domain. </p> <p>Identity Resolution Jobs are set up using the Amazon Connect admin console. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/use-identity-resolution.html">Use Identity Resolution to consolidate similar profiles</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      JobId: z.string().regex(/[a-f0-9]{32}/),
    }),
  )
  .output(GetIdentityResolutionJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainNameIntegrations = os
  .route({
    method: 'GET',
    path: '/domains/{DomainName}/integrations',
    description: 'Lists all of the integrations in your domain.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      'next-token': z.string().min(1).max(1024).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      'include-hidden': z.stringbool().exactOptional(),
    }),
  )
  .output(ListIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainNameIntegrations = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/integrations',
    description: 'Returns an integration for a domain.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      Uri: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The URI of the S3 bucket or any other type of data source.' }),
    }),
  )
  .output(GetIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDomainsDomainNameIntegrations = os
  .route({
    method: 'PUT',
    path: '/domains/{DomainName}/integrations',
    description:
      '<p>Adds an integration between the service and a third-party service, which includes Amazon AppFlow and Amazon Connect.</p> <p>An integration can belong to only one domain.</p> <p>To add or remove tags on an existing Integration, see <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_TagResource.html"> TagResource </a>/<a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_UntagResource.html"> UntagResource</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      Uri: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The URI of the S3 bucket or any other type of data source.' })
        .exactOptional(),
      ObjectTypeName: z
        .string()
        .regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the profile object type.' })
        .exactOptional(),
      Tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description: 'The tags used to organize, track, or control access for this resource.',
        })
        .exactOptional(),
      FlowDefinition: z
        .object({
          Description: z
            .intersection(
              FlowDescriptionSchema,
              z.any().meta({ description: 'A description of the flow you want to create.' }),
            )
            .exactOptional(),
          FlowName: z
            .intersection(
              FlowNameSchema,
              z
                .any()
                .meta({
                  description:
                    'The specified name of the flow. Use underscores (_) or hyphens (-) only. Spaces are not allowed.',
                }),
            )
            .exactOptional(),
          KmsArn: z
            .intersection(
              KmsArnSchema,
              z
                .any()
                .meta({
                  description:
                    'The Amazon Resource Name of the AWS Key Management Service (KMS) key you provide for encryption.',
                }),
            )
            .exactOptional(),
          SourceFlowConfig: z
            .intersection(
              SourceFlowConfigSchema,
              z
                .any()
                .meta({
                  description:
                    'The configuration that controls how Customer Profiles retrieves data from the source.',
                }),
            )
            .exactOptional(),
          Tasks: z
            .intersection(
              TasksSchema,
              z
                .any()
                .meta({
                  description:
                    'A list of tasks that Customer Profiles performs while transferring the data in the flow run.',
                }),
            )
            .exactOptional(),
          TriggerConfig: z
            .intersection(
              TriggerConfigSchema,
              z
                .any()
                .meta({
                  description: 'The trigger settings that determine how and when the flow runs.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
        })
        .exactOptional(),
      ObjectTypeNames: z
        .record(z.string(), TypeNameSchema)
        .meta({
          description:
            'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
        })
        .exactOptional(),
    }),
  )
  .output(PutIntegrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainNameMatches = os
  .route({
    method: 'GET',
    path: '/domains/{DomainName}/matches',
    description:
      '<p>Before calling this API, use <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_CreateDomain.html">CreateDomain</a> or <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_UpdateDomain.html">UpdateDomain</a> to enable identity resolution: set <code>Matching</code> to true.</p> <p>GetMatches returns potentially matching profiles, based on the results of the latest run of a machine learning process. </p> <important> <p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p> </important> <p>Amazon Connect uses the following profile attributes to identify matches:</p> <ul> <li> <p>PhoneNumber</p> </li> <li> <p>HomePhoneNumber</p> </li> <li> <p>BusinessPhoneNumber</p> </li> <li> <p>MobilePhoneNumber</p> </li> <li> <p>EmailAddress</p> </li> <li> <p>PersonalEmailAddress</p> </li> <li> <p>BusinessEmailAddress</p> </li> <li> <p>FullName</p> </li> </ul> <p>For example, two or more profiles—with spelling mistakes such as <b>John Doe</b> and <b>Jhn Doe</b>, or different casing email addresses such as <b>JOHN_DOE@ANYCOMPANY.COM</b> and <b>johndoe@anycompany.com</b>, or different phone number formats such as <b>555-010-0000</b> and <b>+1-555-010-0000</b>—can be detected as belonging to the same customer <b>John Doe</b> and merged into a unified profile.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      'next-token': z.string().min(1).max(1024).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(GetMatchesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainNameWorkflowsWorkflowIdSteps = os
  .route({
    method: 'GET',
    path: '/domains/{DomainName}/workflows/{WorkflowId}/steps',
    description: 'Get granular list of steps in workflow.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      WorkflowId: z.string().regex(/[a-f0-9]{32}/),
      'next-token': z.string().min(1).max(1024).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(GetWorkflowStepsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomains = os
  .route({
    method: 'GET',
    path: '/domains',
    description: 'Returns a list of all the domains for an AWS account that have been created.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      'next-token': z.string().min(1).max(1024).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(ListDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainNameIdentityResolutionJobs = os
  .route({
    method: 'GET',
    path: '/domains/{DomainName}/identity-resolution-jobs',
    description:
      'Lists all of the Identity Resolution Jobs in your domain. The response sorts the list by <code>JobStartTime</code>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      'next-token': z.string().min(1).max(1024).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(ListIdentityResolutionJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsDomainNameObjectTypes = os
  .route({
    method: 'GET',
    path: '/domains/{DomainName}/object-types',
    description: 'Lists all of the templates available within the service.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      'next-token': z.string().min(1).max(1024).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
    }),
  )
  .output(ListProfileObjectTypesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainNameProfilesObjects = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/profiles/objects',
    description:
      'Returns a list of objects associated with a profile of a given ProfileObjectType.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      'next-token': z.string().min(1).max(1024).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      ObjectTypeName: z
        .string()
        .regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the profile object type.' }),
      ProfileId: z
        .string()
        .regex(/[a-f0-9]{32}/)
        .meta({ description: 'The unique identifier of a customer profile.' }),
      ObjectFilter: z
        .object({
          KeyName: z
            .intersection(
              NameSchema,
              z
                .any()
                .meta({
                  description:
                    'A searchable identifier of a standard profile object. The predefined keys you can use to search for _asset include: _assetId, _assetName, _serialNumber. The predefined keys you can use to search for _case include: _caseId. The predefined keys you can use to search for _order include: _orderId.',
                }),
            )
            .exactOptional(),
          Values: z
            .intersection(
              RequestValueListSchema,
              z.any().meta({ description: 'A list of key values.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
        })
        .exactOptional(),
    }),
  )
  .output(ListProfileObjectsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDomainsDomainNameProfilesObjects = os
  .route({
    method: 'PUT',
    path: '/domains/{DomainName}/profiles/objects',
    description:
      '<p>Adds additional objects to customer profiles of a given ObjectType.</p> <p>When adding a specific profile object, like a Contact Record, an inferred profile can get created if it is not mapped to an existing profile. The resulting profile will only have a phone number populated in the standard ProfileObject. Any additional Contact Records with the same phone number will be mapped to the same inferred profile.</p> <p>When a ProfileObject is created and if a ProfileObjectType already exists for the ProfileObject, it will provide data to a standard profile depending on the ProfileObjectType definition.</p> <p>PutProfileObject needs an ObjectType, which can be created using PutProfileObjectType.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      ObjectTypeName: z
        .string()
        .regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/)
        .min(1)
        .max(255)
        .meta({ description: 'The name of the profile object type.' }),
      Object: z
        .string()
        .min(1)
        .max(256000)
        .meta({ description: 'A string that is serialized from a JSON object.' }),
    }),
  )
  .output(PutProfileObjectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainNameWorkflows = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/workflows',
    description: 'Query to list all workflows.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      'next-token': z.string().min(1).max(1024).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      WorkflowType: z
        .literal('APPFLOW_INTEGRATION')
        .meta({
          description: 'The type of workflow. The only supported value is APPFLOW_INTEGRATION.',
        })
        .exactOptional(),
      Status: z
        .enum(['NOT_STARTED', 'IN_PROGRESS', 'COMPLETE', 'FAILED', 'SPLIT', 'RETRY', 'CANCELLED'])
        .meta({ description: 'Status of workflow execution.' })
        .exactOptional(),
      QueryStartDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Retrieve workflows started after timestamp.' })
        .exactOptional(),
      QueryEndDate: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Retrieve workflows ended after timestamp.' })
        .exactOptional(),
    }),
  )
  .output(ListWorkflowsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainNameProfilesObjectsMerge = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/profiles/objects/merge',
    description:
      '<p>Runs an AWS Lambda job that does the following:</p> <ol> <li> <p>All the profileKeys in the <code>ProfileToBeMerged</code> will be moved to the main profile.</p> </li> <li> <p>All the objects in the <code>ProfileToBeMerged</code> will be moved to the main profile.</p> </li> <li> <p>All the <code>ProfileToBeMerged</code> will be deleted at the end.</p> </li> <li> <p>All the profileKeys in the <code>ProfileIdsToBeMerged</code> will be moved to the main profile.</p> </li> <li> <p>Standard fields are merged as follows:</p> <ol> <li> <p>Fields are always "union"-ed if there are no conflicts in standard fields or attributeKeys.</p> </li> <li> <p>When there are conflicting fields:</p> <ol> <li> <p>If no <code>SourceProfileIds</code> entry is specified, the main Profile value is always taken. </p> </li> <li> <p>If a <code>SourceProfileIds</code> entry is specified, the specified profileId is always taken, even if it is a NULL value.</p> </li> </ol> </li> </ol> </li> </ol> <p>You can use MergeProfiles together with <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a>, which returns potentially matching profiles, or use it with the results of another matching system. After profiles have been merged, they cannot be separated (unmerged).</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      MainProfileId: z
        .string()
        .regex(/[a-f0-9]{32}/)
        .meta({ description: 'The identifier of the profile to be taken.' }),
      ProfileIdsToBeMerged: z
        .array(UuidSchema)
        .min(1)
        .max(20)
        .meta({ description: 'The identifier of the profile to be merged into MainProfileId.' }),
      FieldSourceProfileIds: z
        .object({
          AccountNumber: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the account number field to be merged. ',
                }),
            )
            .exactOptional(),
          AdditionalInformation: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description:
                    'A unique identifier for the additional information field to be merged.',
                }),
            )
            .exactOptional(),
          PartyType: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the party type field to be merged.',
                }),
            )
            .exactOptional(),
          BusinessName: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the business name field to be merged.',
                }),
            )
            .exactOptional(),
          FirstName: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the first name field to be merged.',
                }),
            )
            .exactOptional(),
          MiddleName: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the middle name field to be merged.',
                }),
            )
            .exactOptional(),
          LastName: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({ description: 'A unique identifier for the last name field to be merged.' }),
            )
            .exactOptional(),
          BirthDate: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({ description: 'A unique identifier for the birthdate field to be merged.' }),
            )
            .exactOptional(),
          Gender: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({ description: 'A unique identifier for the gender field to be merged.' }),
            )
            .exactOptional(),
          PhoneNumber: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the phone number field to be merged.',
                }),
            )
            .exactOptional(),
          MobilePhoneNumber: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description:
                    'A unique identifier for the mobile phone number field to be merged.',
                }),
            )
            .exactOptional(),
          HomePhoneNumber: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the home phone number field to be merged.',
                }),
            )
            .exactOptional(),
          BusinessPhoneNumber: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description:
                    'A unique identifier for the business phone number field to be merged.',
                }),
            )
            .exactOptional(),
          EmailAddress: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the email address field to be merged.',
                }),
            )
            .exactOptional(),
          PersonalEmailAddress: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description:
                    'A unique identifier for the personal email address field to be merged.',
                }),
            )
            .exactOptional(),
          BusinessEmailAddress: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the party type field to be merged.',
                }),
            )
            .exactOptional(),
          Address: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the party type field to be merged.',
                }),
            )
            .exactOptional(),
          ShippingAddress: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the shipping address field to be merged.',
                }),
            )
            .exactOptional(),
          MailingAddress: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the mailing address field to be merged.',
                }),
            )
            .exactOptional(),
          BillingAddress: z
            .intersection(
              UuidSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the billing type field to be merged.',
                }),
            )
            .exactOptional(),
          Attributes: z
            .intersection(
              AttributeSourceIdMapSchema,
              z
                .any()
                .meta({
                  description: 'A unique identifier for the attributes field to be merged.',
                }),
            )
            .exactOptional(),
        })
        .meta({
          description: 'A duplicate customer profile that is to be merged into a main profile. ',
        })
        .exactOptional(),
    }),
  )
  .output(MergeProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomainsDomainNameProfilesSearch = os
  .route({
    method: 'POST',
    path: '/domains/{DomainName}/profiles/search',
    description:
      '<p>Searches for profiles within a specific domain using one or more predefined search keys (e.g., _fullName, _phone, _email, _account, etc.) and/or custom-defined search keys. A search key is a data type pair that consists of a <code>KeyName</code> and <code>Values</code> list.</p> <p>This operation supports searching for profiles with a minimum of 1 key-value(s) pair and up to 5 key-value(s) pairs using either <code>AND</code> or <code>OR</code> logic.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DomainName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64),
      'next-token': z.string().min(1).max(1024).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      KeyName: z
        .string()
        .regex(/^[a-zA-Z0-9_-]+$/)
        .min(1)
        .max(64)
        .meta({
          description:
            'A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
        }),
      Values: z.array(String1To255Schema).meta({ description: 'A list of key values.' }),
      AdditionalSearchKeys: z
        .array(AdditionalSearchKeySchema)
        .min(1)
        .max(4)
        .meta({
          description:
            'A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code> and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s) pair). These additional search keys will be used in conjunction with the <code>LogicalOperator</code> and the required <code>KeyName</code> and <code>Values</code> parameters to search for profiles that satisfy the search criteria. ',
        })
        .exactOptional(),
      LogicalOperator: z
        .enum(['AND', 'OR'])
        .meta({
          description:
            '<p>Relationship between all specified search keys that will be used to search for profiles. This includes the required <code>KeyName</code> and <code>Values</code> parameters as well as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p> <p>This parameter influences which profiles will be returned in the response in the following manner:</p> <ul> <li> <p> <code>AND</code> - The response only includes profiles that match all of the search keys.</p> </li> <li> <p> <code>OR</code> - The response includes profiles that match at least one of the search keys.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if this parameter is not included in the request.</p>',
        })
        .exactOptional(),
    }),
  )
  .output(SearchProfilesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
