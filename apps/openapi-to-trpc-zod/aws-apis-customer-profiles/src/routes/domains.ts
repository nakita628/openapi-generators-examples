import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const domainsRouter = t.router({
  postDomainsDomainNameProfilesKeys: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainName: t.procedure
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
                    description:
                      'The flag that enables the matching process of duplicate profiles.',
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
                  .meta({
                    description: 'Configuration information about the auto-merging process.',
                  }),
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
          .meta({
            description: 'The flag that enables the matching process of duplicate profiles.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainName: t.procedure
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
                    description:
                      'The flag that enables the matching process of duplicate profiles.',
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
                  .meta({
                    description: 'Configuration information about the auto-merging process.',
                  }),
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
          .meta({
            description: 'The flag that enables the matching process of duplicate profiles.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameWorkflowsIntegrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameProfiles: t.procedure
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
          .meta({
            description: 'The gender with which the customer identifies. ',
            deprecated: true,
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfiles: t.procedure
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
          .meta({
            description: 'The gender with which the customer identifies. ',
            deprecated: true,
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameIntegrationsDelete: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfilesDelete: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfilesKeysDelete: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfilesObjectsDelete: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameObjectTypesObjectTypeName: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameObjectTypesObjectTypeName: t.procedure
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
          .meta({
            description: 'A list of unique keys that can be used to map data to the profile.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainNameObjectTypesObjectTypeName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameWorkflowsWorkflowId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainNameWorkflowsWorkflowId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameIdentityResolutionJobsAutoMergingPreview: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameIdentityResolutionJobsJobId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameIntegrations: t.procedure
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(64),
        'next-token': z.string().min(1).max(1024).exactOptional(),
        'max-results': z.int().min(1).max(100).exactOptional(),
        'include-hidden': z.boolean().exactOptional(),
      }),
    )
    .output(ListIntegrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameIntegrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameIntegrations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameMatches: t.procedure
    .input(
      z.object({
        'next-token': z.string().min(1).max(1024).exactOptional(),
        'max-results': z.int().min(1).max(100).exactOptional(),
        DomainName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(64),
      }),
    )
    .output(GetMatchesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameWorkflowsWorkflowIdSteps: t.procedure
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(64),
        WorkflowId: z.string().regex(/[a-f0-9]{32}/),
        'next-token': z.string().min(1).max(1024).exactOptional(),
        'max-results': z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(GetWorkflowStepsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomains: t.procedure
    .input(
      z.object({
        'next-token': z.string().min(1).max(1024).exactOptional(),
        'max-results': z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListDomainsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameIdentityResolutionJobs: t.procedure
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(64),
        'next-token': z.string().min(1).max(1024).exactOptional(),
        'max-results': z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListIdentityResolutionJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomainsDomainNameObjectTypes: t.procedure
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(64),
        'next-token': z.string().min(1).max(1024).exactOptional(),
        'max-results': z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListProfileObjectTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomainsDomainNameProfilesObjects: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfilesObjects: t.procedure
    .input(
      z.object({
        'next-token': z.string().min(1).max(1024).exactOptional(),
        'max-results': z.int().min(1).max(100).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameWorkflows: t.procedure
    .input(
      z.object({
        DomainName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(64),
        'next-token': z.string().min(1).max(1024).exactOptional(),
        'max-results': z.int().min(1).max(100).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfilesObjectsMerge: t.procedure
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
                  .meta({
                    description: 'A unique identifier for the last name field to be merged.',
                  }),
              )
              .exactOptional(),
            BirthDate: z
              .intersection(
                UuidSchema,
                z
                  .any()
                  .meta({
                    description: 'A unique identifier for the birthdate field to be merged.',
                  }),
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
                    description:
                      'A unique identifier for the home phone number field to be merged.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomainsDomainNameProfilesSearch: t.procedure
    .input(
      z.object({
        'next-token': z.string().min(1).max(1024).exactOptional(),
        'max-results': z.int().min(1).max(100).exactOptional(),
        DomainName: z
          .string()
          .regex(/^[a-zA-Z0-9_-]+$/)
          .min(1)
          .max(64),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
