import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
  GetProfileObjectTypeTemplateResponseSchema,
  GetWorkflowResponseSchema,
  GetWorkflowStepsResponseSchema,
  JobScheduleSchema,
  KmsArnSchema,
  ListAccountIntegrationsResponseSchema,
  ListDomainsResponseSchema,
  ListIdentityResolutionJobsResponseSchema,
  ListIntegrationsResponseSchema,
  ListProfileObjectTypeTemplatesResponseSchema,
  ListProfileObjectTypesResponseSchema,
  ListProfileObjectsResponseSchema,
  ListTagsForResourceResponseSchema,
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
  TagKeySchema,
  TagResourceResponseSchema,
  TagValueSchema,
  TasksSchema,
  TriggerConfigSchema,
  TypeNameSchema,
  UntagResourceResponseSchema,
  UpdateDomainResponseSchema,
  UpdateProfileResponseSchema,
  UuidSchema,
} from './components'

export const contract = {
  postDomainsDomainNameProfilesKeys: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/profiles/keys',
      description:
        '<p>Associates a new key value with a specific profile, such as a Contact Record ContactId.</p> <p>A profile object can have a single unique key and any number of additional keys that can be used to identify the profile that it belongs to.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The unique identifier of a customer profile.'),
        ),
        KeyName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'A searchable identifier of a customer profile. The predefined keys you can use include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
          ),
        ),
        Values: v.pipe(v.array(String1To255Schema), v.description('A list of key values.')),
      }),
    )
    .output(AddProfileKeyResponseSchema),
  getDomainsDomainName: oc
    .route({
      method: 'GET',
      path: '/domains/{DomainName}',
      description: 'Returns information about a specific domain.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(GetDomainResponseSchema),
  postDomainsDomainName: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}',
      description:
        '<p>Creates a domain, which is a container for all customer data, such as customer profile attributes, object types, profile keys, and encryption keys. You can create multiple domains, and each domain can have multiple third-party integrations.</p> <p>Each Amazon Connect instance can be associated with only one domain. Multiple Amazon Connect instances can be associated with one domain.</p> <p>Use this API or <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_UpdateDomain.html">UpdateDomain</a> to enable <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">identity resolution</a>: set <code>Matching</code> to true. </p> <p>To prevent cross-service impersonation when you call this API, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/cross-service-confused-deputy-prevention.html">Cross-service confused deputy prevention</a> for sample policies that you should apply. </p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        DefaultExpirationDays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1098)),
          v.description('The default number of days until the data within the domain expires.'),
        ),
        DefaultEncryptionKey: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage.',
            ),
          ),
        ),
        DeadLetterQueueUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
            ),
          ),
        ),
        Matching: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  OptionalBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The flag that enables the matching process of duplicate profiles.',
                    ),
                  ),
                ]),
                JobSchedule: v.intersect([
                  JobScheduleSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The day and time when do you want to start the Identity Resolution Job every week.',
                    ),
                  ),
                ]),
                AutoMerging: v.intersect([
                  AutoMergingSchema,
                  v.pipe(
                    v.any(),
                    v.description('Configuration information about the auto-merging process.'),
                  ),
                ]),
                ExportingConfig: v.intersect([
                  ExportingConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The flag that enables the matching process of duplicate profiles.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags used to organize, track, or control access for this resource.'),
          ),
        ),
      }),
    )
    .output(CreateDomainResponseSchema),
  putDomainsDomainName: oc
    .route({
      method: 'PUT',
      path: '/domains/{DomainName}',
      description:
        '<p>Updates the properties of a domain, including creating or selecting a dead letter queue or an encryption key.</p> <p>After a domain is created, the name can’t be changed.</p> <p>Use this API or <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_CreateDomain.html">CreateDomain</a> to enable <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">identity resolution</a>: set <code>Matching</code> to true. </p> <p>To prevent cross-service impersonation when you call this API, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/cross-service-confused-deputy-prevention.html">Cross-service confused deputy prevention</a> for sample policies that you should apply. </p> <p>To add or remove tags on an existing Domain, see <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_TagResource.html">TagResource</a>/<a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        DefaultExpirationDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1098)),
            v.description('The default number of days until the data within the domain expires.'),
          ),
        ),
        DefaultEncryptionKey: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The default encryption key, which is an AWS managed key, is used when no specific type of encryption key is specified. It is used to encrypt all data before it is placed in permanent or semi-permanent storage. If specified as an empty string, it will clear any existing value.',
            ),
          ),
        ),
        DeadLetterQueueUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The URL of the SQS dead letter queue, which is used for reporting errors associated with ingesting data from third party applications. If specified as an empty string, it will clear any existing value. You must set up a policy on the DeadLetterQueue for the SendMessage operation to enable Amazon Connect Customer Profiles to send messages to the DeadLetterQueue.',
            ),
          ),
        ),
        Matching: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Enabled: v.intersect([
                  OptionalBooleanSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The flag that enables the matching process of duplicate profiles.',
                    ),
                  ),
                ]),
                JobSchedule: v.intersect([
                  JobScheduleSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The day and time when do you want to start the Identity Resolution Job every week.',
                    ),
                  ),
                ]),
                AutoMerging: v.intersect([
                  AutoMergingSchema,
                  v.pipe(
                    v.any(),
                    v.description('Configuration information about the auto-merging process.'),
                  ),
                ]),
                ExportingConfig: v.intersect([
                  ExportingConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('The flag that enables the matching process of duplicate profiles.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags used to organize, track, or control access for this resource.'),
          ),
        ),
      }),
    )
    .output(UpdateDomainResponseSchema),
  deleteDomainsDomainName: oc
    .route({
      method: 'DELETE',
      path: '/domains/{DomainName}',
      description:
        'Deletes a specific domain and all of its customer data, such as customer profile attributes and their related objects.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(DeleteDomainResponseSchema),
  postDomainsDomainNameWorkflowsIntegrations: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/workflows/integrations',
      description:
        ' Creates an integration workflow. An integration workflow is an async process which ingests historic data and sets up an integration for ongoing updates. The supported Amazon AppFlow sources are Salesforce, ServiceNow, and Marketo. ',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        WorkflowType: v.pipe(
          v.literal('APPFLOW_INTEGRATION'),
          v.description('The type of workflow. The only supported value is APPFLOW_INTEGRATION.'),
        ),
        IntegrationConfig: v.pipe(
          v.partial(
            v.object({
              AppflowIntegration: v.intersect([
                AppflowIntegrationSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Configuration data for <code>APPFLOW_INTEGRATION</code> workflow type.',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Configuration data for integration workflow.'),
        ),
        ObjectTypeName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the profile object type.'),
        ),
        RoleArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:aws:iam:.*:[0-9]+:.*/), v.maxCodePoints(512)),
          v.description(
            'The Amazon Resource Name (ARN) of the IAM role. Customer Profiles assumes this role to create resources on your behalf as part of workflow execution.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags used to organize, track, or control access for this resource.'),
          ),
        ),
      }),
    )
    .output(CreateIntegrationWorkflowResponseSchema),
  postDomainsDomainNameProfiles: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/profiles',
      description:
        '<p>Creates a standard profile.</p> <p>A standard profile represents the following attributes for a customer profile in a domain.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        AccountNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('A unique account number that you have given to the customer.'),
          ),
        ),
        AdditionalInformation: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
            v.description('Any additional information relevant to the customer’s profile.'),
          ),
        ),
        PartyType: v.optional(
          v.pipe(
            v.picklist(['INDIVIDUAL', 'BUSINESS', 'OTHER']),
            v.description('The type of profile used to describe the customer.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        BusinessName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The name of the customer’s business.'),
          ),
        ),
        FirstName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s first name.'),
          ),
        ),
        MiddleName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s middle name.'),
          ),
        ),
        LastName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s last name.'),
          ),
        ),
        BirthDate: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s birth date. '),
          ),
        ),
        Gender: v.optional(
          v.pipe(
            v.picklist(['MALE', 'FEMALE', 'UNSPECIFIED']),
            v.description('The gender with which the customer identifies. '),
            v.metadata({ deprecated: true }),
          ),
        ),
        PhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
            ),
          ),
        ),
        MobilePhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s mobile phone number.'),
          ),
        ),
        HomePhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s home phone number.'),
          ),
        ),
        BusinessPhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s business phone number.'),
          ),
        ),
        EmailAddress: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The customer’s email address, which has not been specified as a personal or business address. ',
            ),
          ),
        ),
        PersonalEmailAddress: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s personal email address.'),
          ),
        ),
        BusinessEmailAddress: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The customer’s business email address.'),
          ),
        ),
        Address: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description(
              'A generic address associated with the customer that is not mailing, shipping, or billing.',
            ),
          ),
        ),
        ShippingAddress: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description(
              'A generic address associated with the customer that is not mailing, shipping, or billing.',
            ),
          ),
        ),
        MailingAddress: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description(
              'A generic address associated with the customer that is not mailing, shipping, or billing.',
            ),
          ),
        ),
        BillingAddress: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String1To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description(
              'A generic address associated with the customer that is not mailing, shipping, or billing.',
            ),
          ),
        ),
        Attributes: v.optional(
          v.pipe(
            v.record(v.string(), String1To255Schema),
            v.description('A key value pair of attributes of a customer profile.'),
          ),
        ),
        PartyTypeString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'An alternative to <code>PartyType</code> which accepts any string as input.',
            ),
          ),
        ),
        GenderString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'An alternative to <code>Gender</code> which accepts any string as input.',
            ),
          ),
        ),
      }),
    )
    .output(CreateProfileResponseSchema),
  putDomainsDomainNameProfiles: oc
    .route({
      method: 'PUT',
      path: '/domains/{DomainName}/profiles',
      description:
        '<p>Updates the properties of a profile. The ProfileId is required for updating a customer profile.</p> <p>When calling the UpdateProfile API, specifying an empty string value means that any existing value will be removed. Not specifying a string value means that any value already there will be kept.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The unique identifier of a customer profile.'),
        ),
        AdditionalInformation: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
            v.description('Any additional information relevant to the customer’s profile.'),
          ),
        ),
        AccountNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('A unique account number that you have given to the customer.'),
          ),
        ),
        PartyType: v.optional(
          v.pipe(
            v.picklist(['INDIVIDUAL', 'BUSINESS', 'OTHER']),
            v.description('The type of profile used to describe the customer.'),
            v.metadata({ deprecated: true }),
          ),
        ),
        BusinessName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The name of the customer’s business.'),
          ),
        ),
        FirstName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s first name.'),
          ),
        ),
        MiddleName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s middle name.'),
          ),
        ),
        LastName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s last name.'),
          ),
        ),
        BirthDate: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s birth date. '),
          ),
        ),
        Gender: v.optional(
          v.pipe(
            v.picklist(['MALE', 'FEMALE', 'UNSPECIFIED']),
            v.description('The gender with which the customer identifies. '),
            v.metadata({ deprecated: true }),
          ),
        ),
        PhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The customer’s phone number, which has not been specified as a mobile, home, or business number. ',
            ),
          ),
        ),
        MobilePhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s mobile phone number.'),
          ),
        ),
        HomePhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s home phone number.'),
          ),
        ),
        BusinessPhoneNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s business phone number.'),
          ),
        ),
        EmailAddress: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The customer’s email address, which has not been specified as a personal or business address. ',
            ),
          ),
        ),
        PersonalEmailAddress: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s personal email address.'),
          ),
        ),
        BusinessEmailAddress: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description('The customer’s business email address.'),
          ),
        ),
        Address: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description('Updates associated with the address properties of a customer profile.'),
          ),
        ),
        ShippingAddress: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description('Updates associated with the address properties of a customer profile.'),
          ),
        ),
        MailingAddress: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description('Updates associated with the address properties of a customer profile.'),
          ),
        ),
        BillingAddress: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Address1: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The first line of a customer address.')),
                ]),
                Address2: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The second line of a customer address.')),
                ]),
                Address3: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The third line of a customer address.')),
                ]),
                Address4: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The fourth line of a customer address.')),
                ]),
                City: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The city in which a customer lives.')),
                ]),
                County: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The county in which a customer lives.')),
                ]),
                State: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The state in which a customer lives.')),
                ]),
                Province: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The province in which a customer lives.')),
                ]),
                Country: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The country in which a customer lives.')),
                ]),
                PostalCode: v.intersect([
                  String0To255Schema,
                  v.pipe(v.any(), v.description('The postal code of a customer address.')),
                ]),
              }),
            ),
            v.description('Updates associated with the address properties of a customer profile.'),
          ),
        ),
        Attributes: v.optional(
          v.pipe(
            v.record(v.string(), String0To255Schema),
            v.description('A key value pair of attributes of a customer profile.'),
          ),
        ),
        PartyTypeString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'An alternative to <code>PartyType</code> which accepts any string as input.',
            ),
          ),
        ),
        GenderString: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'An alternative to <code>Gender</code> which accepts any string as input.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateProfileResponseSchema),
  postDomainsDomainNameIntegrationsDelete: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/integrations/delete',
      description: 'Removes an integration from a specific domain.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        Uri: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The URI of the S3 bucket or any other type of data source.'),
        ),
      }),
    )
    .output(DeleteIntegrationResponseSchema),
  postDomainsDomainNameProfilesDelete: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/profiles/delete',
      description: 'Deletes the standard customer profile and all data pertaining to the profile.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The unique identifier of a customer profile.'),
        ),
      }),
    )
    .output(DeleteProfileResponseSchema),
  postDomainsDomainNameProfilesKeysDelete: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/profiles/keys/delete',
      description: 'Removes a searchable key from a customer profile.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The unique identifier of a customer profile.'),
        ),
        KeyName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('A searchable identifier of a customer profile.'),
        ),
        Values: v.pipe(v.array(String1To255Schema), v.description('A list of key values.')),
      }),
    )
    .output(DeleteProfileKeyResponseSchema),
  postDomainsDomainNameProfilesObjectsDelete: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/profiles/objects/delete',
      description: 'Removes an object associated with a profile of a given ProfileObjectType.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The unique identifier of a customer profile.'),
        ),
        ProfileObjectUniqueKey: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The unique identifier of the profile object generated by the service.'),
        ),
        ObjectTypeName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the profile object type.'),
        ),
      }),
    )
    .output(DeleteProfileObjectResponseSchema),
  getDomainsDomainNameObjectTypesObjectTypeName: oc
    .route({
      method: 'GET',
      path: '/domains/{DomainName}/object-types/{ObjectTypeName}',
      description: 'Returns the object types for a specific domain.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ObjectTypeName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(GetProfileObjectTypeResponseSchema),
  putDomainsDomainNameObjectTypesObjectTypeName: oc
    .route({
      method: 'PUT',
      path: '/domains/{DomainName}/object-types/{ObjectTypeName}',
      description:
        '<p>Defines a ProfileObjectType.</p> <p>To add or remove tags on an existing ObjectType, see <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_TagResource.html"> TagResource</a>/<a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_UntagResource.html">UntagResource</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ObjectTypeName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
        Description: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1000)),
          v.description('Description of the profile object type.'),
        ),
        TemplateId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9_-]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'A unique identifier for the object template. For some attributes in the request, the service will use the default value from the object template when TemplateId is present. If these attributes are present in the request, the service may return a <code>BadRequestException</code>. These attributes include: AllowProfileCreation, SourceLastUpdatedTimestampFormat, Fields, and Keys. For example, if AllowProfileCreation is set to true when TemplateId is set, the service may return a <code>BadRequestException</code>.',
            ),
          ),
        ),
        ExpirationDays: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1098)),
            v.description('The number of days until the data in the object expires.'),
          ),
        ),
        EncryptionKey: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255)),
            v.description(
              'The customer-provided key to encrypt the profile object that will be created in this profile object type.',
            ),
          ),
        ),
        AllowProfileCreation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Indicates whether a profile should be created when data is received if one doesn’t exist for an object of this type. The default is <code>FALSE</code>. If the AllowProfileCreation flag is set to <code>FALSE</code>, then the service tries to fetch a standard profile and associate this object with the profile. If it is set to <code>TRUE</code>, and if no match is found, then the service creates a new standard profile.',
            ),
          ),
        ),
        SourceLastUpdatedTimestampFormat: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(
              'The format of your <code>sourceLastUpdatedTimestamp</code> that was previously set up. ',
            ),
          ),
        ),
        Fields: v.optional(
          v.pipe(
            v.record(v.string(), ObjectTypeFieldSchema),
            v.description('A map of the name and ObjectType field.'),
          ),
        ),
        Keys: v.optional(
          v.pipe(
            v.record(v.string(), ObjectTypeKeyListSchema),
            v.description('A list of unique keys that can be used to map data to the profile.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags used to organize, track, or control access for this resource.'),
          ),
        ),
      }),
    )
    .output(PutProfileObjectTypeResponseSchema),
  deleteDomainsDomainNameObjectTypesObjectTypeName: oc
    .route({
      method: 'DELETE',
      path: '/domains/{DomainName}/object-types/{ObjectTypeName}',
      description:
        'Removes a ProfileObjectType from a specific domain as well as removes all the ProfileObjects of that type. It also disables integrations from this specific ProfileObjectType. In addition, it scrubs all of the fields of the standard profile that were populated from this ProfileObjectType.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ObjectTypeName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    )
    .output(DeleteProfileObjectTypeResponseSchema),
  getDomainsDomainNameWorkflowsWorkflowId: oc
    .route({
      method: 'GET',
      path: '/domains/{DomainName}/workflows/{WorkflowId}',
      description: 'Get details of specified workflow.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        WorkflowId: v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
      }),
    )
    .output(GetWorkflowResponseSchema),
  deleteDomainsDomainNameWorkflowsWorkflowId: oc
    .route({
      method: 'DELETE',
      path: '/domains/{DomainName}/workflows/{WorkflowId}',
      description:
        'Deletes the specified workflow and all its corresponding resources. This is an async process.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        WorkflowId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      }),
    )
    .output(DeleteWorkflowResponseSchema),
  postDomainsDomainNameIdentityResolutionJobsAutoMergingPreview: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/identity-resolution-jobs/auto-merging-preview',
      description:
        "<p>Tests the auto-merging settings of your Identity Resolution Job without merging your data. It randomly selects a sample of matching groups from the existing matching results, and applies the automerging settings that you provided. You can then view the number of profiles in the sample, the number of matches, and the number of profiles identified to be merged. This enables you to evaluate the accuracy of the attributes in your matching list. </p> <p>You can't view which profiles are matched and would be merged.</p> <important> <p>We strongly recommend you use this API to do a dry run of the automerging process before running the Identity Resolution Job. Include <b>at least</b> two matching attributes. If your matching list includes too few attributes (such as only <code>FirstName</code> or only <code>LastName</code>), there may be a large number of matches. This increases the chances of erroneous merges.</p> </important>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        Consolidation: v.pipe(
          v.partial(
            v.object({
              MatchingAttributesList: v.intersect([
                MatchingAttributesListSchema,
                v.pipe(v.any(), v.description('A list of matching criteria.')),
              ]),
            }),
          ),
          v.description('The matching criteria to be used during the auto-merging process. '),
        ),
        ConflictResolution: v.pipe(
          v.partial(
            v.object({
              ConflictResolvingModel: v.intersect([
                ConflictResolvingModelSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>How the auto-merging process should resolve conflicts between different profiles.</p> <ul> <li> <p> <code>RECENCY</code>: Uses the data that was most recently updated.</p> </li> <li> <p> <code>SOURCE</code>: Uses the data from a specific source. For example, if a company has been aquired or two departments have merged, data from the specified source is used. If two duplicate profiles are from the same source, then <code>RECENCY</code> is used again.</p> </li> </ul>',
                  ),
                ),
              ]),
              SourceName: v.intersect([
                String1To255Schema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The <code>ObjectType</code> name that is used to resolve profile merging conflicts when choosing <code>SOURCE</code> as the <code>ConflictResolvingModel</code>.',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            'How the auto-merging process should resolve conflicts between different profiles.',
          ),
        ),
        MinAllowedConfidenceScoreForMerging: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
            v.description(
              'Minimum confidence score required for profiles within a matching group to be merged during the auto-merge process.',
            ),
          ),
        ),
      }),
    )
    .output(GetAutoMergingPreviewResponseSchema),
  getDomainsDomainNameIdentityResolutionJobsJobId: oc
    .route({
      method: 'GET',
      path: '/domains/{DomainName}/identity-resolution-jobs/{JobId}',
      description:
        '<p>Returns information about an Identity Resolution Job in a specific domain. </p> <p>Identity Resolution Jobs are set up using the Amazon Connect admin console. For more information, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/use-identity-resolution.html">Use Identity Resolution to consolidate similar profiles</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        JobId: v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
      }),
    )
    .output(GetIdentityResolutionJobResponseSchema),
  getDomainsDomainNameIntegrations: oc
    .route({
      method: 'GET',
      path: '/domains/{DomainName}/integrations',
      description: 'Lists all of the integrations in your domain.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        'max-results': v.optional(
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
        'include-hidden': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(ListIntegrationsResponseSchema),
  postDomainsDomainNameIntegrations: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/integrations',
      description: 'Returns an integration for a domain.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        Uri: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The URI of the S3 bucket or any other type of data source.'),
        ),
      }),
    )
    .output(GetIntegrationResponseSchema),
  putDomainsDomainNameIntegrations: oc
    .route({
      method: 'PUT',
      path: '/domains/{DomainName}/integrations',
      description:
        '<p>Adds an integration between the service and a third-party service, which includes Amazon AppFlow and Amazon Connect.</p> <p>An integration can belong to only one domain.</p> <p>To add or remove tags on an existing Integration, see <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_TagResource.html"> TagResource </a>/<a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_UntagResource.html"> UntagResource</a>.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        Uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The URI of the S3 bucket or any other type of data source.'),
          ),
        ),
        ObjectTypeName: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The name of the profile object type.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The tags used to organize, track, or control access for this resource.'),
          ),
        ),
        FlowDefinition: v.optional(
          v.pipe(
            v.partial(
              v.object({
                Description: v.intersect([
                  FlowDescriptionSchema,
                  v.pipe(v.any(), v.description('A description of the flow you want to create.')),
                ]),
                FlowName: v.intersect([
                  FlowNameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The specified name of the flow. Use underscores (_) or hyphens (-) only. Spaces are not allowed.',
                    ),
                  ),
                ]),
                KmsArn: v.intersect([
                  KmsArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name of the AWS Key Management Service (KMS) key you provide for encryption.',
                    ),
                  ),
                ]),
                SourceFlowConfig: v.intersect([
                  SourceFlowConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The configuration that controls how Customer Profiles retrieves data from the source.',
                    ),
                  ),
                ]),
                Tasks: v.intersect([
                  TasksSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A list of tasks that Customer Profiles performs while transferring the data in the flow run.',
                    ),
                  ),
                ]),
                TriggerConfig: v.intersect([
                  TriggerConfigSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The trigger settings that determine how and when the flow runs.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'The configurations that control how Customer Profiles retrieves data from the source, Amazon AppFlow. Customer Profiles uses this information to create an AppFlow flow on behalf of customers.',
            ),
          ),
        ),
        ObjectTypeNames: v.optional(
          v.pipe(
            v.record(v.string(), TypeNameSchema),
            v.description(
              'A map in which each key is an event type from an external application such as Segment or Shopify, and each value is an <code>ObjectTypeName</code> (template) used to ingest the event. It supports the following event types: <code>SegmentIdentify</code>, <code>ShopifyCreateCustomers</code>, <code>ShopifyUpdateCustomers</code>, <code>ShopifyCreateDraftOrders</code>, <code>ShopifyUpdateDraftOrders</code>, <code>ShopifyCreateOrders</code>, and <code>ShopifyUpdatedOrders</code>.',
            ),
          ),
        ),
      }),
    )
    .output(PutIntegrationResponseSchema),
  getDomainsDomainNameMatches: oc
    .route({
      method: 'GET',
      path: '/domains/{DomainName}/matches',
      description:
        '<p>Before calling this API, use <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_CreateDomain.html">CreateDomain</a> or <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_UpdateDomain.html">UpdateDomain</a> to enable identity resolution: set <code>Matching</code> to true.</p> <p>GetMatches returns potentially matching profiles, based on the results of the latest run of a machine learning process. </p> <important> <p>The process of matching duplicate profiles. If <code>Matching</code> = <code>true</code>, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. </p> <p>After the Identity Resolution Job completes, use the <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a> API to return and review the results. Or, if you have configured <code>ExportingConfig</code> in the <code>MatchingRequest</code>, you can download the results from S3.</p> </important> <p>Amazon Connect uses the following profile attributes to identify matches:</p> <ul> <li> <p>PhoneNumber</p> </li> <li> <p>HomePhoneNumber</p> </li> <li> <p>BusinessPhoneNumber</p> </li> <li> <p>MobilePhoneNumber</p> </li> <li> <p>EmailAddress</p> </li> <li> <p>PersonalEmailAddress</p> </li> <li> <p>BusinessEmailAddress</p> </li> <li> <p>FullName</p> </li> </ul> <p>For example, two or more profiles—with spelling mistakes such as <b>John Doe</b> and <b>Jhn Doe</b>, or different casing email addresses such as <b>JOHN_DOE@ANYCOMPANY.COM</b> and <b>johndoe@anycompany.com</b>, or different phone number formats such as <b>555-010-0000</b> and <b>+1-555-010-0000</b>—can be detected as belonging to the same customer <b>John Doe</b> and merged into a unified profile.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        'max-results': v.optional(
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
      }),
    )
    .output(GetMatchesResponseSchema),
  getTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/templates/{TemplateId}',
      description:
        '<p>Returns the template information for a specific object type.</p> <p>A template is a predefined ProfileObjectType, such as “Salesforce-Account” or “Salesforce-Contact.” When a user sends a ProfileObject, using the PutProfileObject API, with an ObjectTypeName that matches one of the TemplateIds, it uses the mappings from the template.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        TemplateId: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .output(GetProfileObjectTypeTemplateResponseSchema),
  getDomainsDomainNameWorkflowsWorkflowIdSteps: oc
    .route({
      method: 'GET',
      path: '/domains/{DomainName}/workflows/{WorkflowId}/steps',
      description: 'Get granular list of steps in workflow.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        WorkflowId: v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
        'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        'max-results': v.optional(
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
      }),
    )
    .output(GetWorkflowStepsResponseSchema),
  postIntegrations: oc
    .route({
      method: 'POST',
      path: '/integrations',
      description: 'Lists all of the integrations associated to a specific URI in the AWS account.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        'max-results': v.optional(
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
        'include-hidden': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Uri: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The URI of the S3 bucket or any other type of data source.'),
        ),
      }),
    )
    .output(ListAccountIntegrationsResponseSchema),
  getDomains: oc
    .route({
      method: 'GET',
      path: '/domains',
      description: 'Returns a list of all the domains for an AWS account that have been created.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        'max-results': v.optional(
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
      }),
    )
    .output(ListDomainsResponseSchema),
  getDomainsDomainNameIdentityResolutionJobs: oc
    .route({
      method: 'GET',
      path: '/domains/{DomainName}/identity-resolution-jobs',
      description:
        'Lists all of the Identity Resolution Jobs in your domain. The response sorts the list by <code>JobStartTime</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        'max-results': v.optional(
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
      }),
    )
    .output(ListIdentityResolutionJobsResponseSchema),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      description: 'Lists all of the template information for object types.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        'max-results': v.optional(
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
      }),
    )
    .output(ListProfileObjectTypeTemplatesResponseSchema),
  getDomainsDomainNameObjectTypes: oc
    .route({
      method: 'GET',
      path: '/domains/{DomainName}/object-types',
      description: 'Lists all of the templates available within the service.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        'max-results': v.optional(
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
      }),
    )
    .output(ListProfileObjectTypesResponseSchema),
  postDomainsDomainNameProfilesObjects: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/profiles/objects',
      description:
        'Returns a list of objects associated with a profile of a given ProfileObjectType.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        'max-results': v.optional(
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
        ObjectTypeName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the profile object type.'),
        ),
        ProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The unique identifier of a customer profile.'),
        ),
        ObjectFilter: v.optional(
          v.pipe(
            v.partial(
              v.object({
                KeyName: v.intersect([
                  NameSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A searchable identifier of a standard profile object. The predefined keys you can use to search for _asset include: _assetId, _assetName, _serialNumber. The predefined keys you can use to search for _case include: _caseId. The predefined keys you can use to search for _order include: _orderId.',
                    ),
                  ),
                ]),
                Values: v.intersect([
                  RequestValueListSchema,
                  v.pipe(v.any(), v.description('A list of key values.')),
                ]),
              }),
            ),
            v.description(
              'The filter applied to ListProfileObjects response to include profile objects with the specified index values. This filter is only supported for ObjectTypeName _asset, _case and _order.',
            ),
          ),
        ),
      }),
    )
    .output(ListProfileObjectsResponseSchema),
  putDomainsDomainNameProfilesObjects: oc
    .route({
      method: 'PUT',
      path: '/domains/{DomainName}/profiles/objects',
      description:
        '<p>Adds additional objects to customer profiles of a given ObjectType.</p> <p>When adding a specific profile object, like a Contact Record, an inferred profile can get created if it is not mapped to an existing profile. The resulting profile will only have a phone number populated in the standard ProfileObject. Any additional Contact Records with the same phone number will be mapped to the same inferred profile.</p> <p>When a ProfileObject is created and if a ProfileObjectType already exists for the ProfileObject, it will provide data to a standard profile depending on the ProfileObjectType definition.</p> <p>PutProfileObject needs an ObjectType, which can be created using PutProfileObjectType.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        ObjectTypeName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z_][a-zA-Z_0-9-]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(255),
          ),
          v.description('The name of the profile object type.'),
        ),
        Object: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256000)),
          v.description('A string that is serialized from a JSON object.'),
        ),
      }),
    )
    .output(PutProfileObjectResponseSchema),
  getTagsResourceArn: oc
    .route({
      method: 'GET',
      path: '/tags/{resourceArn}',
      description:
        'Displays the tags associated with an Amazon Connect Customer Profiles resource. In Connect Customer Profiles, domains, profile object types, and integrations can be tagged.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:[a-z0-9]{1,10}:profile/),
          v.maxCodePoints(256),
        ),
      }),
    )
    .output(ListTagsForResourceResponseSchema),
  postTagsResourceArn: oc
    .route({
      method: 'POST',
      path: '/tags/{resourceArn}',
      description:
        "<p>Assigns one or more tags (key-value pairs) to the specified Amazon Connect Customer Profiles resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In Connect Customer Profiles, domains, profile object types, and integrations can be tagged.</p> <p>Tags don't have any semantic meaning to AWS and are interpreted strictly as strings of characters.</p> <p>You can use the TagResource action with a resource that already has tags. If you specify a new tag key, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag.</p> <p>You can associate as many as 50 tags with a resource.</p>",
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:[a-z0-9]{1,10}:profile/),
          v.maxCodePoints(256),
        ),
        tags: v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description('The tags used to organize, track, or control access for this resource.'),
        ),
      }),
    )
    .output(TagResourceResponseSchema),
  postDomainsDomainNameWorkflows: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/workflows',
      description: 'Query to list all workflows.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        'max-results': v.optional(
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
        WorkflowType: v.optional(
          v.pipe(
            v.literal('APPFLOW_INTEGRATION'),
            v.description('The type of workflow. The only supported value is APPFLOW_INTEGRATION.'),
          ),
        ),
        Status: v.optional(
          v.pipe(
            v.picklist([
              'NOT_STARTED',
              'IN_PROGRESS',
              'COMPLETE',
              'FAILED',
              'SPLIT',
              'RETRY',
              'CANCELLED',
            ]),
            v.description('Status of workflow execution.'),
          ),
        ),
        QueryStartDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Retrieve workflows started after timestamp.'),
          ),
        ),
        QueryEndDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Retrieve workflows ended after timestamp.'),
          ),
        ),
      }),
    )
    .output(ListWorkflowsResponseSchema),
  postDomainsDomainNameProfilesObjectsMerge: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/profiles/objects/merge',
      description:
        '<p>Runs an AWS Lambda job that does the following:</p> <ol> <li> <p>All the profileKeys in the <code>ProfileToBeMerged</code> will be moved to the main profile.</p> </li> <li> <p>All the objects in the <code>ProfileToBeMerged</code> will be moved to the main profile.</p> </li> <li> <p>All the <code>ProfileToBeMerged</code> will be deleted at the end.</p> </li> <li> <p>All the profileKeys in the <code>ProfileIdsToBeMerged</code> will be moved to the main profile.</p> </li> <li> <p>Standard fields are merged as follows:</p> <ol> <li> <p>Fields are always "union"-ed if there are no conflicts in standard fields or attributeKeys.</p> </li> <li> <p>When there are conflicting fields:</p> <ol> <li> <p>If no <code>SourceProfileIds</code> entry is specified, the main Profile value is always taken. </p> </li> <li> <p>If a <code>SourceProfileIds</code> entry is specified, the specified profileId is always taken, even if it is a NULL value.</p> </li> </ol> </li> </ol> </li> </ol> <p>You can use MergeProfiles together with <a href="https://docs.aws.amazon.com/customerprofiles/latest/APIReference/API_GetMatches.html">GetMatches</a>, which returns potentially matching profiles, or use it with the results of another matching system. After profiles have been merged, they cannot be separated (unmerged).</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        MainProfileId: v.pipe(
          v.pipe(v.string(), v.regex(/[a-f0-9]{32}/)),
          v.description('The identifier of the profile to be taken.'),
        ),
        ProfileIdsToBeMerged: v.pipe(
          v.pipe(v.array(UuidSchema), v.minLength(1), v.maxLength(20)),
          v.description('The identifier of the profile to be merged into MainProfileId.'),
        ),
        FieldSourceProfileIds: v.optional(
          v.pipe(
            v.partial(
              v.object({
                AccountNumber: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the account number field to be merged. ',
                    ),
                  ),
                ]),
                AdditionalInformation: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the additional information field to be merged.',
                    ),
                  ),
                ]),
                PartyType: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the party type field to be merged.'),
                  ),
                ]),
                BusinessName: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the business name field to be merged.'),
                  ),
                ]),
                FirstName: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the first name field to be merged.'),
                  ),
                ]),
                MiddleName: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the middle name field to be merged.'),
                  ),
                ]),
                LastName: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the last name field to be merged.'),
                  ),
                ]),
                BirthDate: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the birthdate field to be merged.'),
                  ),
                ]),
                Gender: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the gender field to be merged.'),
                  ),
                ]),
                PhoneNumber: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the phone number field to be merged.'),
                  ),
                ]),
                MobilePhoneNumber: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the mobile phone number field to be merged.',
                    ),
                  ),
                ]),
                HomePhoneNumber: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the home phone number field to be merged.',
                    ),
                  ),
                ]),
                BusinessPhoneNumber: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the business phone number field to be merged.',
                    ),
                  ),
                ]),
                EmailAddress: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the email address field to be merged.'),
                  ),
                ]),
                PersonalEmailAddress: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the personal email address field to be merged.',
                    ),
                  ),
                ]),
                BusinessEmailAddress: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the party type field to be merged.'),
                  ),
                ]),
                Address: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the party type field to be merged.'),
                  ),
                ]),
                ShippingAddress: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the shipping address field to be merged.',
                    ),
                  ),
                ]),
                MailingAddress: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A unique identifier for the mailing address field to be merged.',
                    ),
                  ),
                ]),
                BillingAddress: v.intersect([
                  UuidSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the billing type field to be merged.'),
                  ),
                ]),
                Attributes: v.intersect([
                  AttributeSourceIdMapSchema,
                  v.pipe(
                    v.any(),
                    v.description('A unique identifier for the attributes field to be merged.'),
                  ),
                ]),
              }),
            ),
            v.description(
              'A duplicate customer profile that is to be merged into a main profile. ',
            ),
          ),
        ),
      }),
    )
    .output(MergeProfilesResponseSchema),
  postDomainsDomainNameProfilesSearch: oc
    .route({
      method: 'POST',
      path: '/domains/{DomainName}/profiles/search',
      description:
        '<p>Searches for profiles within a specific domain using one or more predefined search keys (e.g., _fullName, _phone, _email, _account, etc.) and/or custom-defined search keys. A search key is a data type pair that consists of a <code>KeyName</code> and <code>Values</code> list.</p> <p>This operation supports searching for profiles with a minimum of 1 key-value(s) pair and up to 5 key-value(s) pairs using either <code>AND</code> or <code>OR</code> logic.</p>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        DomainName: v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9_-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
        'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
        'max-results': v.optional(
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
        KeyName: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description(
            'A searchable identifier of a customer profile. The predefined keys you can use to search include: _account, _profileId, _assetId, _caseId, _orderId, _fullName, _phone, _email, _ctrContactId, _marketoLeadId, _salesforceAccountId, _salesforceContactId, _salesforceAssetId, _zendeskUserId, _zendeskExternalId, _zendeskTicketId, _serviceNowSystemId, _serviceNowIncidentId, _segmentUserId, _shopifyCustomerId, _shopifyOrderId.',
          ),
        ),
        Values: v.pipe(v.array(String1To255Schema), v.description('A list of key values.')),
        AdditionalSearchKeys: v.optional(
          v.pipe(
            v.pipe(v.array(AdditionalSearchKeySchema), v.minLength(1), v.maxLength(4)),
            v.description(
              'A list of <code>AdditionalSearchKey</code> objects that are each searchable identifiers of a profile. Each <code>AdditionalSearchKey</code> object contains a <code>KeyName</code> and a list of <code>Values</code> associated with that specific key (i.e., a key-value(s) pair). These additional search keys will be used in conjunction with the <code>LogicalOperator</code> and the required <code>KeyName</code> and <code>Values</code> parameters to search for profiles that satisfy the search criteria. ',
            ),
          ),
        ),
        LogicalOperator: v.optional(
          v.pipe(
            v.picklist(['AND', 'OR']),
            v.description(
              '<p>Relationship between all specified search keys that will be used to search for profiles. This includes the required <code>KeyName</code> and <code>Values</code> parameters as well as any key-value(s) pairs specified in the <code>AdditionalSearchKeys</code> list.</p> <p>This parameter influences which profiles will be returned in the response in the following manner:</p> <ul> <li> <p> <code>AND</code> - The response only includes profiles that match all of the search keys.</p> </li> <li> <p> <code>OR</code> - The response includes profiles that match at least one of the search keys.</p> </li> </ul> <p>The <code>OR</code> relationship is the default behavior if this parameter is not included in the request.</p>',
            ),
          ),
        ),
      }),
    )
    .output(SearchProfilesResponseSchema),
  deleteTagsResourceArnTagKeys: oc
    .route({
      method: 'DELETE',
      path: '/tags/{resourceArn}#tagKeys',
      description:
        'Removes one or more tags from the specified Amazon Connect Customer Profiles resource. In Connect Customer Profiles, domains, profile object types, and integrations can be tagged.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        resourceArn: v.pipe(
          v.string(),
          v.regex(/^arn:[a-z0-9]{1,10}:profile/),
          v.maxCodePoints(256),
        ),
        tagKeys: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TagKeySchema),
          v.minLength(1),
          v.maxLength(50),
        ),
      }),
    )
    .output(UntagResourceResponseSchema),
}
