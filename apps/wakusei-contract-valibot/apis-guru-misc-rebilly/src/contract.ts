import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AMLSchema,
  AclSchema,
  AttachmentResourceLinkSchema,
  AttachmentSchema,
  AuthenticationOptionsSchema,
  AuthenticationTokenSchema,
  BankAccountCreatePlainSchema,
  BankAccountCreateTokenSchema,
  BankAccountSchema,
  BlocklistSchema,
  CompositeTokenSchema,
  ContactObjectSchema,
  CoreReadyToPaySchema,
  CouponRedemptionSchema,
  CouponRestrictionSchema,
  CouponSchema,
  CredentialSchema,
  CurrencyCodeSchema,
  CustomFieldSchema,
  CustomerAverageValueSchema,
  CustomerJWTSchema,
  CustomerLifetimeRevenueSchema,
  CustomerLinkSchema,
  CustomerSchema,
  CustomerTimelineCustomEventSchema,
  CustomerTimelineSchema,
  DefaultPaymentInstrumentLinkSchema,
  DigitalWalletValidationSchema,
  DiscountSchema,
  DisputeSchema,
  FileCreateFromInlineSchema,
  FileCreateFromUrlSchema,
  FileDownloadLinkSchema,
  FileEmbedSchema,
  FileLinkSchema,
  FileSchema,
  FlexiblePlanSchema,
  InvoiceItemSchema,
  InvoiceSchema,
  InvoiceTimelineSchema,
  InvoiceTransactionAllocationSchema,
  KycDocument2Schema,
  KycRequestSchema,
  LeadSourceEmbedSchema,
  LeadSourceLinkSchema,
  LeadSourceSchema,
  OrderTimelineSchema,
  PayPalAccountSchema,
  PaymentCardCreatePlainSchema,
  PaymentCardCreateTokenSchema,
  PaymentCardSchema,
  PaymentInstrument2Schema,
  PaymentInstrumentCreateTokenSchema,
  PaymentInstrumentSchema,
  PayoutRequestSchema,
  PermalinkLinkSchema,
  PlanEmbedSchema,
  PlanSchema,
  PriceBasedShippingRateSchema,
  ProductEmbedSchema,
  ProductLinkSchema,
  ProductSchema,
  ReadyToPayMethodsSchema,
  ResetPasswordTokenSchema,
  ResourceCustomFieldsSchema,
  ResourceIdSchema,
  SearchSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ShippingZoneSchema,
  SignedLinkLinkSchema,
  SubscriptionCancellationSchema,
  SubscriptionReactivationSchema,
  SubscriptionSchema,
  TagSchema,
  ThreeDSecureSchema,
  TimelineExtraDataSchema,
  TransactionEmbedSchema,
  TransactionLinkSchema,
  TransactionQuerySchema,
  TransactionSchema,
  TransactionTimelineSchema,
  UpcomingInvoiceItemCollectionSchema,
  WebsiteLinkSchema,
} from './components'

export const contract = {
  get3dsecure: oc
    .route({
      method: 'GET',
      path: '/3dsecure',
      tags: ['3D Secure'],
      summary: 'Retrieve a list of ThreeDSecure entries',
      successDescription: 'A list was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(v.array(ThreeDSecureSchema)),
  post3dsecure: oc
    .route({
      method: 'POST',
      path: '/3dsecure',
      tags: ['3D Secure'],
      summary: 'Create a ThreeDSecure entry',
      description: 'Create a ThreeDSecure entry.\n',
      successStatus: 201,
      successDescription: 'ThreeDSecure entry was created.',
    })
    .input(ThreeDSecureSchema)
    .output(ThreeDSecureSchema),
  get3dsecureId: oc
    .route({
      method: 'GET',
      path: '/3dsecure/{id}',
      tags: ['3D Secure'],
      summary: 'Retrieve a ThreeDSecure entry',
      description: 'Retrieve a ThreeDSecure entry with specified identifier string.\n',
      successDescription: 'ThreeDSecure entry was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(ThreeDSecureSchema),
  getAml: oc
    .route({
      method: 'GET',
      path: '/aml',
      tags: ['AML'],
      summary: 'Search PEP/Sanctions/Adverse Media lists',
      description:
        'Search multiple PEP/Sanctions/Adverse Media lists with first and last name to find any blocklisted identities.\nPerforms a fuzzy search including soundex. Not all fields are guaranteed to be filled.\n',
      successDescription:
        'An array of objects representing hits, or an empty array if none are found.',
    })
    .input(
      v.object({
        firstName: v.string(),
        lastName: v.string(),
        dob: v.optional(v.string()),
        country: v.optional(v.string()),
      }),
    )
    .output(v.array(AMLSchema)),
  getAttachments: oc
    .route({
      method: 'GET',
      path: '/attachments',
      tags: ['Files'],
      summary: 'Retrieve a list of Attachments',
      description:
        'Retrieve a list of attachments.\nYou may sort by the id, name, relatedId, relatedType, fileId, createdTime, and updatedTime.\n',
      successDescription: 'A list of Attachments was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        q: v.optional(v.string()),
        expand: v.optional(v.string()),
        fields: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(AttachmentSchema)),
  postAttachments: oc
    .route({
      method: 'POST',
      path: '/attachments',
      tags: ['Files'],
      summary: 'Create an Attachment',
      description: 'Create an Attachment.\n',
      successStatus: 201,
      successDescription: 'Attachment was created.',
    })
    .input(AttachmentSchema)
    .output(AttachmentSchema),
  getAttachmentsId: oc
    .route({
      method: 'GET',
      path: '/attachments/{id}',
      tags: ['Files'],
      summary: 'Retrieve an Attachment',
      description: 'Retrieve a Attachment with specified identifier string.\n',
      successDescription: 'Attachment was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(AttachmentSchema),
  putAttachmentsId: oc
    .route({
      method: 'PUT',
      path: '/attachments/{id}',
      tags: ['Files'],
      summary: 'Update the Attachment with predefined ID',
      description: 'Update the Attachment with predefined ID.\n',
      successDescription: 'Attachment was updated.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _embedded: v.optional(
          v.pipe(
            v.pipe(v.array(v.union([FileEmbedSchema])), v.minLength(1)),
            v.description(
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        _links: v.optional(
          v.pipe(
            v.pipe(
              v.array(v.union([SelfLinkSchema, FileLinkSchema, AttachmentResourceLinkSchema])),
              v.minLength(3),
            ),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Creation date/time.')),
        ),
        description: v.optional(v.pipe(v.string(), v.description('The Attachment description.'))),
        fileId: v.pipe(v.string(), v.description('Linked File object id.')),
        name: v.optional(v.pipe(v.string(), v.description('The Original Attachment name.'))),
        relatedId: v.pipe(v.string(), v.description('Linked object Id.')),
        relatedType: v.pipe(
          v.picklist([
            'customer',
            'dispute',
            'gateway-timeline-comment',
            'invoice',
            'organization',
            'payment',
            'plan',
            'product',
            'subscription',
            'transaction',
            'customer-timeline-comment',
            'transaction-timeline-comment',
            'order-timeline-comment',
          ]),
          v.description('Linked object type.'),
        ),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Latest update date/time.')),
        ),
      }),
    )
    .output(AttachmentSchema),
  deleteAttachmentsId: oc
    .route({
      method: 'DELETE',
      path: '/attachments/{id}',
      tags: ['Files'],
      summary: 'Delete an Attachment',
      description: 'Delete the Attachment with predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'Attachment was deleted.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  getAuthenticationOptions: oc
    .route({
      method: 'GET',
      path: '/authentication-options',
      tags: ['Customer Authentication'],
      summary: 'Read current authentication options',
      description: 'Read current authentication options.\n',
      successDescription: 'Current authentication options was retrieved successfully.',
    })
    .output(v.array(AuthenticationOptionsSchema)),
  putAuthenticationOptions: oc
    .route({
      method: 'PUT',
      path: '/authentication-options',
      tags: ['Customer Authentication'],
      summary: 'Change authentication options',
      description: 'Change options.\n',
      successDescription: 'Authentication Options were updated.',
    })
    .input(AuthenticationOptionsSchema)
    .output(AuthenticationOptionsSchema),
  getAuthenticationTokens: oc
    .route({
      method: 'GET',
      path: '/authentication-tokens',
      tags: ['Customer Authentication'],
      summary: 'Retrieve a list of auth tokens',
      description: 'Retrieve a list of auth tokens.\n',
      successDescription: 'A list of auth tokens was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(v.array(AuthenticationTokenSchema)),
  postAuthenticationTokens: oc
    .route({
      method: 'POST',
      path: '/authentication-tokens',
      tags: ['Customer Authentication'],
      summary: 'Login',
      description: 'Login a customer.\n',
      successStatus: 201,
      successDescription: 'Login successful.',
    })
    .input(AuthenticationTokenSchema)
    .output(AuthenticationTokenSchema),
  getAuthenticationTokensToken: oc
    .route({
      method: 'GET',
      path: '/authentication-tokens/{token}',
      tags: ['Customer Authentication'],
      summary: 'Verify',
      description: 'Verify an authentication token.\n',
      successDescription: 'Authentication Token was verified.',
    })
    .input(v.object({ token: v.string() }))
    .output(AuthenticationTokenSchema),
  deleteAuthenticationTokensToken: oc
    .route({
      method: 'DELETE',
      path: '/authentication-tokens/{token}',
      tags: ['Customer Authentication'],
      summary: 'Logout a customer',
      description: 'Logout a customer.\n',
      successStatus: 204,
      successDescription: 'Customer was logged out.',
    })
    .input(v.object({ token: v.string() })),
  postAuthenticationTokensTokenExchange: oc
    .route({
      method: 'POST',
      path: '/authentication-tokens/{token}/exchange',
      tags: ['Customer Authentication'],
      summary: 'Exchange',
      description:
        'Exchange Authentication Token for JWT.\n\nIt will also invalidate an Authentication Token by default (so it can only be exchanged once).\n',
      successStatus: 201,
      successDescription: 'Authentication Token exchanged for JWT.',
    })
    .input(
      v.object({
        token: v.string(),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(CustomerLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        acl: v.optional(AclSchema),
        createdTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Session created time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customClaims: v.optional(
          v.pipe(
            v.any(),
            v.metadata({
              examples: [
                {
                  documents: ['identity-proof', 'address-proof'],
                  redirectUrl: 'https://mywebsite.com',
                },
              ],
            }),
          ),
        ),
        customerId: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The customer's ID."),
            v.metadata({ readOnly: true }),
          ),
        ),
        expiredTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Session expired time. Defaults to one hour.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description('The session identifier string.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        invalidate: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Whether to invalidate token after exchange or not.'),
            v.metadata({ examples: [true], writeOnly: true }),
          ),
        ),
        oneTimePassword: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9]{6}$/)),
            v.description('The one time password sent via an email. Should contain digits only.'),
            v.metadata({ examples: ['123456'], writeOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.literal('customer'),
            v.description('Session type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Session updated time.')),
        ),
      }),
    )
    .output(CustomerJWTSchema),
  getBankAccounts: oc
    .route({
      method: 'GET',
      path: '/bank-accounts',
      tags: ['Bank Accounts'],
      summary: 'Retrieve a list of bank accounts',
      description: 'Retrieve a list of Bank Accounts.\n',
      successDescription: 'A list of Bank Accounts was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        q: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(BankAccountSchema)),
  postBankAccounts: oc
    .route({
      method: 'POST',
      path: '/bank-accounts',
      tags: ['Bank Accounts'],
      summary: 'Create a Bank Account',
      description: 'Create a Bank Account.\n',
      successStatus: 201,
      successDescription: 'Bank Account was created.',
    })
    .input(v.union([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]))
    .output(BankAccountSchema),
  getBankAccountsId: oc
    .route({
      method: 'GET',
      path: '/bank-accounts/{id}',
      tags: ['Bank Accounts'],
      summary: 'Retrieve a Bank Account',
      description: 'Retrieve a Bank Account with specified identifier string.\n',
      successDescription: 'Bank Account was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(BankAccountSchema),
  putBankAccountsId: oc
    .route({
      method: 'PUT',
      path: '/bank-accounts/{id}',
      tags: ['Bank Accounts'],
      summary: 'Create a Bank Account with predefined ID',
      description: 'Create or update a BankAccount with predefined identifier string.\n',
      successDescription: 'BankAccount was updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(BankAccountSchema),
  patchBankAccountsId: oc
    .route({
      method: 'PATCH',
      path: '/bank-accounts/{id}',
      tags: ['Bank Accounts'],
      summary: "Update a bank account's values",
      description:
        "Update bank account's values except for the account number and routing. number.\n",
      successDescription: 'Bank Account was updated.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        accountType: v.optional(
          v.pipe(
            v.picklist(['checking', 'savings', 'other']),
            v.description("Bank's account type."),
          ),
        ),
        bankName: v.optional(v.pipe(v.string(), v.description("Bank's name."))),
        billingAddress: v.optional(
          v.pipe(ContactObjectSchema, v.description('The billing address.')),
        ),
        customFields: v.optional(ResourceCustomFieldsSchema),
      }),
    )
    .output(BankAccountSchema),
  postBankAccountsIdDeactivation: oc
    .route({
      method: 'POST',
      path: '/bank-accounts/{id}/deactivation',
      tags: ['Bank Accounts'],
      summary: 'Deactivate a Bank Account',
      description: 'Deactivate a Bank Account.\n',
      successStatus: 201,
      successDescription: 'Bank Account was deactivated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(BankAccountSchema),
  getBlocklists: oc
    .route({
      method: 'GET',
      path: '/blocklists',
      tags: ['Blocklists'],
      summary: 'Retrieve a list of blocklists',
      description: 'Retrieve a list of blocklists.\n',
      successDescription: 'A list of Blocklists was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.string()),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(BlocklistSchema)),
  postBlocklists: oc
    .route({
      method: 'POST',
      path: '/blocklists',
      tags: ['Blocklists'],
      summary: 'Create a blocklist',
      description: 'Create a blocklist.\n',
      successStatus: 201,
      successDescription: 'Blocklist was created.',
    })
    .input(BlocklistSchema)
    .output(BlocklistSchema),
  getBlocklistsId: oc
    .route({
      method: 'GET',
      path: '/blocklists/{id}',
      tags: ['Blocklists'],
      summary: 'Retrieve a blocklist',
      description: 'Retrieve a blocklist with specified identifier string.\n',
      successDescription: 'Blocklist was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(BlocklistSchema),
  putBlocklistsId: oc
    .route({
      method: 'PUT',
      path: '/blocklists/{id}',
      tags: ['Blocklists'],
      summary: 'Create a blocklist with predefined ID',
      description: 'Create a blocklist with predefined identifier string.\n',
      successStatus: 201,
      successDescription: 'Blocklist was created.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The blocklist created time.')),
        ),
        expirationTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The blocklist expiration time.'),
          ),
        ),
        type: v.pipe(
          v.picklist([
            'payment-card',
            'bank-account',
            'customer-id',
            'email',
            'email-domain',
            'ip-address',
            'country',
            'fingerprint',
            'bin',
            'address',
          ]),
          v.description('The blocklist type.'),
        ),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The blocklist updated time.')),
        ),
        value: v.pipe(v.string(), v.description('The blocklist value.')),
      }),
    )
    .output(BlocklistSchema),
  deleteBlocklistsId: oc
    .route({
      method: 'DELETE',
      path: '/blocklists/{id}',
      tags: ['Blocklists'],
      summary: 'Delete a blocklist',
      description: 'Delete a blocklist with predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'Blocklist was deleted.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  getCoupons: oc
    .route({
      method: 'GET',
      path: '/coupons',
      tags: ['Coupons'],
      summary: 'Retrieve a list of coupons',
      description: 'Retrieve a list of coupons.\n',
      successDescription: 'A list of coupons was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        q: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(CouponSchema)),
  postCoupons: oc
    .route({
      method: 'POST',
      path: '/coupons',
      tags: ['Coupons'],
      summary: 'Create a coupon',
      description: 'Create a coupon.\n',
      successStatus: 201,
      successDescription: 'Coupon was created.',
    })
    .input(CouponSchema)
    .output(CouponSchema),
  getCouponsRedemptions: oc
    .route({
      method: 'GET',
      path: '/coupons-redemptions',
      tags: ['Coupons'],
      summary: 'Retrieve a list of coupon redemptions',
      successDescription: 'Coupons redemptions were retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        q: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(CouponRedemptionSchema)),
  postCouponsRedemptions: oc
    .route({
      method: 'POST',
      path: '/coupons-redemptions',
      tags: ['Coupons'],
      summary: 'Redeem a coupon',
      description: 'Redeem a coupon.\n',
      successStatus: 201,
      successDescription: 'Coupon was redeemed.',
    })
    .input(CouponRedemptionSchema)
    .output(CouponRedemptionSchema),
  getCouponsRedemptionsId: oc
    .route({
      method: 'GET',
      path: '/coupons-redemptions/{id}',
      tags: ['Coupons'],
      summary: 'Retrieve a coupon redemption with specified identifier string',
      successDescription: 'Retrieve a coupon redemption with specified identifier string.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(CouponRedemptionSchema),
  postCouponsRedemptionsIdCancel: oc
    .route({
      method: 'POST',
      path: '/coupons-redemptions/{id}/cancel',
      tags: ['Coupons'],
      summary: 'Cancel a coupon redemption',
      successStatus: 201,
      successDescription: 'Cancel a coupon redemption.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  getCouponsId: oc
    .route({
      method: 'GET',
      path: '/coupons/{id}',
      tags: ['Coupons'],
      summary: 'Retrieve a coupon',
      description: 'Retrieve a coupon with specified coupon ID string.\n',
      successDescription: 'Coupon was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(CouponSchema),
  putCouponsId: oc
    .route({
      method: 'PUT',
      path: '/coupons/{id}',
      tags: ['Coupons'],
      summary: 'Create or update a coupon with predefined coupon ID',
      description: 'Create or update a coupon with predefined coupon ID.\n',
      successDescription: 'Coupon was updated.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Coupon created time.')),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Your coupon description. When it is not empty this is used for invoice discount item description, otherwise the item's description uses coupon's ID like 'Coupon \"COUPON-ID\"'.\n",
            ),
          ),
        ),
        discount: DiscountSchema,
        expiredTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("Coupon's expire time (end time)."),
          ),
        ),
        issuedTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description("Coupon's issued time (start time)."),
        ),
        redemptionsCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description("Coupon's redemptions count."),
            v.metadata({ readOnly: true }),
          ),
        ),
        restrictions: v.optional(
          v.pipe(v.array(CouponRestrictionSchema), v.description('Coupon restrictions.')),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['draft', 'issued', 'expired']),
            v.description('If coupon enabled.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Coupon updated time.')),
        ),
      }),
    )
    .output(CouponSchema),
  postCouponsIdExpiration: oc
    .route({
      method: 'POST',
      path: '/coupons/{id}/expiration',
      tags: ['Coupons'],
      summary: "Set a coupon's expiration time",
      description:
        "Set a coupon's expiry time with the specified coupon ID.\nThe expiredTime of a coupon must be greater than its issuedTime.\nThis cannot be performed on expired coupons.\n",
      successStatus: 201,
      successDescription: 'Coupon expiration was successfully set.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expiredTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            "The coupon's expiry time, must be greater than the issued time. Null or empty string will immediately expire the coupon.",
          ),
        ),
      }),
    )
    .output(CouponSchema),
  getCredentials: oc
    .route({
      method: 'GET',
      path: '/credentials',
      tags: ['Customer Authentication'],
      summary: 'Retrieve a list of credentials',
      description: 'Retrieve a list of credentials.\n',
      successDescription: 'A list of Credentials was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(v.array(CredentialSchema)),
  postCredentials: oc
    .route({
      method: 'POST',
      path: '/credentials',
      tags: ['Customer Authentication'],
      summary: 'Create a credential',
      description: 'Create a credential.\n',
      successStatus: 201,
      successDescription: 'Credential was created.',
    })
    .input(CredentialSchema)
    .output(CredentialSchema),
  getCredentialsId: oc
    .route({
      method: 'GET',
      path: '/credentials/{id}',
      tags: ['Customer Authentication'],
      summary: 'Retrieve a credential',
      description: 'Retrieve a credential with specified identifier string.\n',
      successDescription: 'Credential was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(CredentialSchema),
  putCredentialsId: oc
    .route({
      method: 'PUT',
      path: '/credentials/{id}',
      tags: ['Customer Authentication'],
      summary: 'Create or update a credential with predefined ID',
      description: 'Create or update a credential with predefined identifier string.\n',
      successDescription: 'Credential was updated.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(v.union([SelfLinkSchema, CustomerLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customerId: v.pipe(v.string(), v.description("The credential's customer ID.")),
        expiredTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description("The credential's expired time."),
          ),
        ),
        password: v.pipe(
          v.string(),
          v.description("The credential's password."),
          v.metadata({ writeOnly: true }),
        ),
        username: v.pipe(v.string(), v.description("Credential's username.")),
      }),
    )
    .output(CredentialSchema),
  deleteCredentialsId: oc
    .route({
      method: 'DELETE',
      path: '/credentials/{id}',
      tags: ['Customer Authentication'],
      summary: 'Delete a credential',
      description: 'Delete a credential with predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'Credential was deleted.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  getCustomFieldsResource: oc
    .route({
      method: 'GET',
      path: '/custom-fields/{resource}',
      tags: ['Custom Fields'],
      summary: 'Retrieve Custom Fields',
      description: 'Retrieve a schema of Custom Fields for the given resource type.\n',
      successDescription: 'A schema of Custom Fields was retrieved successfully.',
    })
    .input(
      v.object({
        resource: v.picklist([
          'customers',
          'payment-instruments',
          'subscriptions',
          'transactions',
          'websites',
          'products',
          'plans',
          'bump-offers',
        ]),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(v.pipe(v.array(CustomFieldSchema), v.description('The list of custom fields.'))),
  getCustomFieldsResourceName: oc
    .route({
      method: 'GET',
      path: '/custom-fields/{resource}/{name}',
      tags: ['Custom Fields'],
      summary: 'Retrieve a Custom Field',
      description: 'Retrieve a schema of the given Custom Field for the given resource type.\n',
      successDescription: 'A schema of the Custom Field was retrieved successfully.',
    })
    .input(
      v.object({
        resource: v.picklist([
          'customers',
          'payment-instruments',
          'subscriptions',
          'transactions',
          'websites',
          'products',
          'plans',
          'bump-offers',
        ]),
        name: v.pipe(v.string(), v.regex(/^[\w-]+$/), v.maxCodePoints(60)),
      }),
    )
    .output(CustomFieldSchema),
  putCustomFieldsResourceName: oc
    .route({
      method: 'PUT',
      path: '/custom-fields/{resource}/{name}',
      tags: ['Custom Fields'],
      summary: 'Create or alter a Custom Field',
      description:
        'Create or alter a schema of the given Custom Field for the given resource. type.\n',
      successDescription: 'The Custom Field was updated.',
    })
    .input(
      v.object({
        resource: v.picklist([
          'customers',
          'payment-instruments',
          'subscriptions',
          'transactions',
          'websites',
          'products',
          'plans',
          'bump-offers',
        ]),
        name: v.pipe(v.string(), v.regex(/^[\w-]+$/), v.maxCodePoints(60)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        additionalSchema: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Additional parameters which can be added according to type:\nParameter Name | Types         | Description\n-------------- | ------------- | -------------\nallowedValues  | string, array | List of allowed values maxLength      | string        | Maximum allowed length for the string, 255 by default, up to 4000\nThe additional schema adds additional constrains for values.\n',
            ),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('The custom field description.'))),
        type: v.pipe(
          v.picklist(['array', 'boolean', 'datetime', 'integer', 'number', 'string', 'monetary']),
          v.description(
            'Type value    | Description\n------------- | -------------\narray         | An array of strings up to 255 characters, maximum size is 1000 elements boolean       | true or false date          | String of format "full-date" (YYYY-MM-DD) from RFC-3339 (full-date) datetime      | String of format "date-time" (YYYY-MM-DDTHH:MM:SSZ) from RFC-3339 (date-time) integer       | Cardinal value of -2^31..2^31-1 number        | Float value. It can take cardinal values also which are interpreted as float string        | Regular string up to 255 characters monetary      | A map of 3-letters currency code and amount, e.g. {"currency": "EUR", "amount": 25.30}\nThe type cannot be changed.\n',
          ),
        ),
      }),
    )
    .output(CustomFieldSchema),
  getCustomerTimelineCustomEvents: oc
    .route({
      method: 'GET',
      path: '/customer-timeline-custom-events',
      tags: ['Customers Timeline'],
      summary: 'Retrieve a list of customer timeline custom event types',
      description: 'Retrieve a list of customer timeline custom event types.\n',
      successDescription:
        'A list of customer timeline custom event types was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
      }),
    )
    .output(v.array(CustomerTimelineCustomEventSchema)),
  postCustomerTimelineCustomEvents: oc
    .route({
      method: 'POST',
      path: '/customer-timeline-custom-events',
      tags: ['Customers'],
      summary: 'Create Customer Timeline custom event type',
      description: 'Create Customer Timeline custom event type.\n',
      successStatus: 201,
      successDescription: 'Customer Timeline Custom Event Type was created.',
    })
    .input(CustomerTimelineCustomEventSchema)
    .output(CustomerTimelineCustomEventSchema),
  getCustomerTimelineCustomEventsId: oc
    .route({
      method: 'GET',
      path: '/customer-timeline-custom-events/{id}',
      tags: ['Customers Timeline'],
      summary: 'Retrieve customer timeline custom event type with specified identifier string',
      description: 'Retrieve customer timeline custom event type.\n',
      successDescription: 'Customer Timeline custom event type was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(CustomerTimelineCustomEventSchema),
  getCustomerTimelineEvents: oc
    .route({
      method: 'GET',
      path: '/customer-timeline-events',
      tags: ['Customers Timeline'],
      summary: 'Retrieve a list of customer timeline messages for all customers',
      description: 'Retrieve a list of customer timeline messages for all customers.\n',
      successDescription: 'A list of customer timeline messages was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
      }),
    )
    .output(v.array(CustomerTimelineSchema)),
  getCustomers: oc
    .route({
      method: 'GET',
      path: '/customers',
      tags: ['Customers'],
      summary: 'Retrieve a list of customers',
      description: 'Retrieve a list of customers.\n',
      successDescription: 'A list of Customers was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        q: v.optional(v.string()),
        expand: v.optional(v.string()),
        fields: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(CustomerSchema)),
  postCustomers: oc
    .route({
      method: 'POST',
      path: '/customers',
      tags: ['Customers'],
      summary: 'Create a customer (without an ID)',
      description:
        "Create a customer without a predefined ID.\nThe customer's primary address\nwill be used as the default address for payment\ninstruments, subscriptions and invoices if none\nare provided.\n\nIf you wish to create the customer with a predefined\nID (which we recommend to prevent duplication), you\nmay use our `PUT` request described below.\n\nRead our guide to [preventing duplicates](https://api-guides.rebilly.com/core-concepts/preventing-duplicates)\nto understand more.\n",
      successStatus: 201,
      successDescription: 'Customer.',
    })
    .input(CustomerSchema)
    .output(CustomerSchema),
  getCustomersId: oc
    .route({
      method: 'GET',
      path: '/customers/{id}',
      tags: ['Customers'],
      summary: 'Retrieve a customer',
      description: 'Retrieve a customer with specified identifier string.\n',
      successDescription: 'Customer was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
        fields: v.optional(v.string()),
      }),
    )
    .output(CustomerSchema),
  putCustomersId: oc
    .route({
      method: 'PUT',
      path: '/customers/{id}',
      tags: ['Customers'],
      summary: 'Upsert a customer with predefined ID',
      description:
        'Create or update (upsert) a customer with predefined identifier string.\nRead our guide to [preventing duplicates](https://api-guides.rebilly.com/core-concepts/preventing-duplicates)\nto understand more.\n',
      successDescription: 'Customer.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _embedded: v.optional(
          v.pipe(
            v.pipe(v.array(v.union([LeadSourceEmbedSchema])), v.minLength(1)),
            v.description(
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        _links: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.union([
                  SelfLinkSchema,
                  DefaultPaymentInstrumentLinkSchema,
                  LeadSourceLinkSchema,
                  WebsiteLinkSchema,
                ]),
              ),
              v.minLength(3),
            ),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        averageValue: v.optional(CustomerAverageValueSchema),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The customer created time.')),
        ),
        customFields: v.optional(ResourceCustomFieldsSchema),
        defaultPaymentInstrument: v.optional(PaymentInstrumentSchema),
        email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description("The customer's email."),
            v.metadata({ readOnly: true }),
          ),
        ),
        firstName: v.optional(
          v.pipe(
            v.string(),
            v.description("The customer's first name."),
            v.metadata({ readOnly: true }),
          ),
        ),
        invoiceCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.string(),
            v.description("The customer's last name."),
            v.metadata({ readOnly: true }),
          ),
        ),
        lastPaymentTime: v.optional(
          v.pipe(
            ServerTimestampSchema,
            v.description('The most recent time of an approved payment for the customer.'),
          ),
        ),
        lifetimeRevenue: v.optional(CustomerLifetimeRevenueSchema),
        paymentCount: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of approved payments for the customer.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        paymentToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
            ),
            v.metadata({ writeOnly: true }),
          ),
        ),
        primaryAddress: v.optional(ContactObjectSchema),
        revision: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description("A list of customer's tags."),
            v.metadata({ readOnly: true }),
          ),
        ),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The customer updated time.')),
        ),
        websiteId: v.optional(v.pipe(ResourceIdSchema, v.description("The website's ID."))),
      }),
    )
    .output(CustomerSchema),
  deleteCustomersId: oc
    .route({
      method: 'DELETE',
      path: '/customers/{id}',
      tags: ['Customers'],
      summary: 'Merge and delete a customer',
      description:
        'Merge one duplicate customer to another target customer and delete the. former.',
      successStatus: 204,
      successDescription: 'Customer has been merged and removed.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        targetCustomerId: v.string(),
      }),
    ),
  getCustomersIdLeadSource: oc
    .route({
      method: 'GET',
      path: '/customers/{id}/lead-source',
      tags: ['Customers'],
      summary: "Retrieve a customer's Lead Source",
      description: 'Retrieve a Lead Source of given customer.\n',
      successDescription: 'Lead Source was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(LeadSourceSchema),
  putCustomersIdLeadSource: oc
    .route({
      method: 'PUT',
      path: '/customers/{id}/lead-source',
      tags: ['Customers'],
      summary: 'Create a Lead Source for a customer',
      description: 'Create a Lead Source for a customer.\n',
      successStatus: 201,
      successDescription: 'Lead Source was created.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(LeadSourceSchema),
  deleteCustomersIdLeadSource: oc
    .route({
      method: 'DELETE',
      path: '/customers/{id}/lead-source',
      tags: ['Customers'],
      summary: 'Delete a Lead Source for a customer',
      description: 'Delete a Lead Source that belongs to a certain customer.\n',
      successStatus: 204,
      successDescription: 'Lead Source was deleted.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  getCustomersIdTimeline: oc
    .route({
      method: 'GET',
      path: '/customers/{id}/timeline',
      tags: ['Customers Timeline'],
      summary: 'Retrieve a list of customer timeline messages',
      description: 'Retrieve a list of customer timeline messages.\n',
      successDescription: 'A list of customer timeline messages was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(CustomerTimelineSchema)),
  postCustomersIdTimeline: oc
    .route({
      method: 'POST',
      path: '/customers/{id}/timeline',
      tags: ['Customers Timeline'],
      summary: 'Create a customer Timeline comment or custom defined event',
      description: 'Create a customer Timeline comment or custom defined event.\n',
      successStatus: 201,
      successDescription: 'Customer Timeline comment or custom defined event was created.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        customData: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
            ),
            v.metadata({
              examples: [{ customAttribute: 'customValue', otherAttribute: 'otherValue' }],
              writeOnly: true,
            }),
          ),
        ),
        customEventType: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
            v.description(
              'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
            ),
          ),
        ),
        extraData: v.optional(TimelineExtraDataSchema),
        message: v.optional(
          v.pipe(v.string(), v.description('The message that describes the message details.')),
        ),
        occurredTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Timeline message time.')),
        ),
        triggeredBy: v.optional(
          v.pipe(
            v.picklist(['rebilly', 'app', 'direct-api']),
            v.description('Shows who or what triggered the Timeline message.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'customer-comment-created',
              'customer-created',
              'primary-address-changed',
              'default-payment-instrument-changed',
              'lead-source-changed',
              'custom-fields-changed',
              'coupon-applied',
              'coupon-redeemed',
              'coupon-redemption-canceled',
              'kyc-document-created',
              'kyc-document-accepted',
              'kyc-document-manually-accepted',
              'kyc-document-rejected',
              'kyc-document-manually-rejected',
              'kyc-document-modified',
              'payment-card-expired',
              'payment-instrument-created',
              'payment-instrument-deactivated',
              'customer-bank-account-blocked',
              'customer-blocked',
              'customer-payment-card-blocked',
              'invoice-created',
              'invoice-issued',
              'invoice-abandoned',
              'invoice-voided',
              'invoice-past-due',
              'invoice-paid',
              'invoice-partially-paid',
              'invoice-disputed',
              'invoice-refunded',
              'invoice-partially-refunded',
              'order-created',
              'order-renewed',
              'order-activated',
              'order-completed',
              'order-reactivated',
              'order-canceled',
              'order-upgraded',
              'order-downgraded',
              'order-churned',
              'order-paid-early',
              'transaction-approved',
              'transaction-canceled',
              'transaction-declined',
              'transaction-abandoned',
              'transaction-refunded',
              'transaction-voided',
              'transaction-discrepancy-found',
              'transaction-amount-discrepancy-found',
              'email-message-sent',
              'custom-event-processed',
              'custom-event',
              'transaction-waiting-gateway',
              'aml-list-was-possibly-matched',
              'experian-check-performed',
            ]),
            v.description('Timeline message type.'),
          ),
        ),
      }),
    )
    .output(CustomerTimelineSchema),
  getCustomersIdTimelineMessageId: oc
    .route({
      method: 'GET',
      path: '/customers/{id}/timeline/{messageId}',
      tags: ['Customers Timeline'],
      summary: 'Retrieve a customer Timeline message',
      description: 'Retrieve a customer message with specified identifier string.\n',
      successDescription: 'Customer message was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    )
    .output(CustomerTimelineSchema),
  deleteCustomersIdTimelineMessageId: oc
    .route({
      method: 'DELETE',
      path: '/customers/{id}/timeline/{messageId}',
      tags: ['Customers Timeline'],
      summary: 'Delete a Customer Timeline message',
      description: 'Delete a Customer Timeline message with predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'Customer Timeline message was deleted.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    ),
  getCustomersIdUpcomingInvoices: oc
    .route({
      method: 'GET',
      path: '/customers/{id}/upcoming-invoices',
      tags: ['Invoices'],
      summary: "Retrieve customer's upcoming invoices",
      description:
        'Retrieve a list of upcoming invoices from the subscriptions which belong to. the given customer.\nThe endpoint is temporary before upcoming invoices get a complete integration.\n',
      successDescription: 'Upcoming invoices are retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(InvoiceSchema)),
  postDigitalWalletsValidation: oc
    .route({
      method: 'POST',
      path: '/digital-wallets/validation',
      tags: ['Payment Tokens'],
      summary: 'Validate a digital wallet session',
      description:
        '[FramePay](https://docs.rebilly.com/docs/developer-docs/framepay/)\nis the recommended way to use when validating a digital wallet session.\n',
      successStatus: 201,
      successDescription: 'Digital wallet validation was made.',
    })
    .input(DigitalWalletValidationSchema)
    .output(DigitalWalletValidationSchema),
  getDisputes: oc
    .route({
      method: 'GET',
      path: '/disputes',
      tags: ['Disputes'],
      summary: 'Retrieve a list of disputes',
      description: 'Retrieve a list of disputes.\n',
      successDescription: 'A list of disputes was retrieved successfully.',
    })
    .input(
      v.object({
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        q: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(DisputeSchema)),
  postDisputes: oc
    .route({
      method: 'POST',
      path: '/disputes',
      tags: ['Disputes'],
      summary: 'Create a dispute',
      description: 'Create a dispute.\n',
      successStatus: 201,
      successDescription: 'Dispute was created.',
    })
    .input(DisputeSchema)
    .output(DisputeSchema),
  getDisputesId: oc
    .route({
      method: 'GET',
      path: '/disputes/{id}',
      tags: ['Disputes'],
      summary: 'Retrieve a dispute',
      description: 'Retrieve a dispute with specified identifier string.\n',
      successDescription: 'Dispute was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(DisputeSchema),
  putDisputesId: oc
    .route({
      method: 'PUT',
      path: '/disputes/{id}',
      tags: ['Disputes'],
      summary: 'Create or update a Dispute with predefined ID',
      description: 'Create or update a Dispute with predefined identifier string.\n',
      successDescription: 'Dispute was updated.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _embedded: v.optional(
          v.pipe(
            v.pipe(v.array(v.union([TransactionEmbedSchema])), v.minLength(1)),
            v.description(
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(v.union([SelfLinkSchema, TransactionLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        acquirerReferenceNumber: v.optional(
          v.pipe(v.string(), v.description("The dispute's acquirer reference number.")),
        ),
        amount: v.pipe(v.number(), v.description('The dispute amount.')),
        caseId: v.optional(v.pipe(v.string(), v.description('The case ID for the dispute.'))),
        category: v.optional(
          v.pipe(
            v.picklist([
              'fraud',
              'unrecognized',
              'product-not-received',
              'product-unacceptable',
              'product-not-refunded',
              'duplicate',
              'subscription-canceled',
              'uncategorized',
            ]),
            v.description("The dispute's category."),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Dispute created time.')),
        ),
        currency: CurrencyCodeSchema,
        customerId: v.optional(
          v.pipe(
            v.string(),
            v.description("The dispute's customer ID."),
            v.metadata({ readOnly: true }),
          ),
        ),
        deadlineTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Dispute deadline time.'),
          ),
        ),
        postedTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Dispute posted time.'),
        ),
        rawResponse: v.optional(
          v.pipe(
            v.string(),
            v.description('Dispute raw response from gateway.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        reasonCode: v.pipe(
          v.picklist([
            '1000',
            '10.1',
            '10.2',
            '10.3',
            '10.4',
            '10.5',
            '11.1',
            '11.2',
            '11.3',
            '12',
            '12.1',
            '12.2',
            '12.3',
            '12.4',
            '12.5',
            '12.6',
            '12.7',
            '13.1',
            '13.2',
            '13.3',
            '13.4',
            '13.5',
            '13.6',
            '13.7',
            '13.8',
            '13.9',
            '2',
            '30',
            '31',
            '35',
            '37',
            '40',
            '41',
            '42',
            '46',
            '47',
            '49',
            '50',
            '53',
            '54',
            '55',
            '57',
            '59',
            '60',
            '62',
            '7',
            '70',
            '71',
            '72',
            '73',
            '74',
            '75',
            '76',
            '77',
            '79',
            '8',
            '80',
            '81',
            '82',
            '83',
            '85',
            '86',
            '93',
            '00',
            '63',
            'A01',
            'A02',
            'A08',
            'F10',
            'F14',
            'F22',
            'F24',
            'F29',
            'C02',
            'C04',
            'C05',
            'C08',
            'C14',
            'C18',
            'C28',
            'C31',
            'C32',
            'M10',
            'M49',
            'P01',
            'P03',
            'P04',
            'P05',
            'P07',
            'P08',
            'P22',
            'P23',
            'R03',
            'R13',
            'M01',
            'FR1',
            'FR4',
            'FR6',
            'AL',
            'AP',
            'AW',
            'CA',
            'CD',
            'CR',
            'DA',
            'DP',
            'DP1',
            'EX',
            'IC',
            'IN',
            'IS',
            'LP',
            'N',
            'NA',
            'NC',
            'P',
            'RG',
            'RM',
            'RN1',
            'RN2',
            'SV',
            'TF',
            'TNM',
            'UA01',
            'UA02',
            'UA32',
            'UA99',
            'UA03',
            'UA10',
            'UA11',
            'UA12',
            'UA18',
            'UA20',
            'UA21',
            'UA22',
            'UA23',
            'UA28',
            'UA30',
            'UA31',
            'UA38',
            'duplicate',
            'fraudulent',
            'subscription_canceled',
            'product_unacceptable',
            'product_not_received',
            'unrecognized',
            'credit_not_processed',
            'customer_initiated',
            'incorrect_account_details',
            'insufficient_funds',
            'bank_cannot_process',
            'debit_not_authorized',
            'general',
            'pre-chargeback-alert',
            '0',
            '1',
            '2',
            '3',
            '4',
            '5',
            '6',
            '7',
            '9',
            '51',
            'A',
            'B',
          ]),
          v.description("The dispute's reason code."),
        ),
        resolvedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Dispute resolved time.')),
        ),
        status: v.pipe(
          v.picklist(['response-needed', 'under-review', 'forfeited', 'won', 'lost', 'unknown']),
          v.description("The dispute's status."),
        ),
        transactionId: v.pipe(v.string(), v.description("The dispute's transaction ID.")),
        type: v.pipe(
          v.picklist([
            'information-request',
            'first-chargeback',
            'second-chargeback',
            'arbitration',
            'fraud',
            'ethoca-alert',
            'verifi-alert',
          ]),
          v.description("The dispute's type."),
        ),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Dispute updated time.')),
        ),
      }),
    )
    .output(DisputeSchema),
  getFiles: oc
    .route({
      method: 'GET',
      path: '/files',
      tags: ['Files'],
      summary: 'Retrieve a list of files',
      description: 'Retrieve a list of files.\n',
      successDescription: 'A list of Files was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        q: v.optional(v.string()),
        expand: v.optional(v.string()),
        fields: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(FileSchema)),
  postFiles: oc
    .route({
      method: 'POST',
      path: '/files',
      tags: ['Files'],
      summary: 'Create a file',
      description:
        'Additionally, a file can be sent with:.\n - multipart/form-data POST request: in this case all property names are the same as the JSON ones (`file` is an uploaded file)\n - file body request: the file body is sent as the request body, with the appropriate `Content-Type`. No additional\n properties can be set along the request data\n\nThe following file types only are allowed:\n - jpg\n - png\n - gif\n - pdf\n - mp3\n\n\nIf using a Publishable Api Key, only private files can be created. The files can later on be modified or used using\n a secret API key.\n',
      successStatus: 201,
      successDescription: 'File was created.',
    })
    .input(v.union([FileCreateFromInlineSchema, FileCreateFromUrlSchema]))
    .output(FileSchema),
  getFilesId: oc
    .route({
      method: 'GET',
      path: '/files/{id}',
      tags: ['Files'],
      summary: 'Retrieve a File Record',
      description: 'Retrieve a File with specified identifier string.\n',
      successDescription: 'File was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(FileSchema),
  putFilesId: oc
    .route({
      method: 'PUT',
      path: '/files/{id}',
      tags: ['Files'],
      summary: 'Update the File with predefined ID',
      description:
        'Update the File with predefined ID. Note that file can be uploaded with POST. only.\n',
      successDescription: 'File was updated.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(
              v.array(
                v.union([
                  SelfLinkSchema,
                  FileDownloadLinkSchema,
                  SignedLinkLinkSchema,
                  PermalinkLinkSchema,
                ]),
              ),
              v.minLength(3),
            ),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The upload date/time.')),
        ),
        description: v.optional(v.pipe(v.string(), v.description('The File description.'))),
        extension: v.optional(v.pipe(v.string(), v.description('The File extension.'))),
        height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Image height, applicable to images only.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isPublic: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
            ),
          ),
        ),
        mime: v.optional(
          v.pipe(
            v.picklist(['image/png', 'image/jpeg', 'image/gif', 'application/pdf', 'audio/mpeg']),
            v.description('The mime type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Original File name.'))),
        sha1: v.optional(
          v.pipe(
            v.string(),
            v.description('Hash sum of the file.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The File size in bytes.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        tags: v.optional(v.pipe(v.array(v.string()), v.description('The tags list.'))),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The latest update date/time.')),
        ),
        width: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Image width, applicable to images only.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(FileSchema),
  deleteFilesId: oc
    .route({
      method: 'DELETE',
      path: '/files/{id}',
      tags: ['Files'],
      summary: 'Delete a File',
      description: 'Delete the File with predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'File was deleted.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  getFilesIdDownload: oc
    .route({
      method: 'GET',
      path: '/files/{id}/download',
      tags: ['Files'],
      summary: 'Download a file',
      description: 'Download a file.\n',
      successDescription: 'The file was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        imageSize: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/)),
            v.metadata({ examples: ['700x700'] }),
          ),
        ),
      }),
    )
    .output(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  getFilesIdDownloadExtension: oc
    .route({
      method: 'GET',
      path: '/files/{id}/download{extension}',
      tags: ['Files'],
      summary: 'Download image in specific format',
      description: 'Download image in specific format. Images are converted server-side.\n',
      successDescription: 'The file was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        extension: v.picklist(['.png', '.jpg', '.gif']),
      }),
    )
    .output(v.pipe(v.string(), v.metadata({ readOnly: true }))),
  getInvoices: oc
    .route({
      method: 'GET',
      path: '/invoices',
      tags: ['Invoices'],
      summary: 'Retrieve a list of invoices',
      description: 'Retrieve a list of invoices.\n',
      successDescription: 'A list of invoices was retrieved successfully.',
    })
    .input(
      v.object({
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        q: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(InvoiceSchema)),
  postInvoices: oc
    .route({
      method: 'POST',
      path: '/invoices',
      tags: ['Invoices'],
      summary: 'Create an invoice',
      description: 'Create an invoice.\n',
      successStatus: 201,
      successDescription: 'Invoice was created.',
    })
    .input(InvoiceSchema)
    .output(InvoiceSchema),
  getInvoicesId: oc
    .route({
      method: 'GET',
      path: '/invoices/{id}',
      tags: ['Invoices'],
      summary: 'Retrieve an invoice',
      description: 'Retrieve an invoice with specified identifier string.\n',
      successDescription: 'Invoice was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
      }),
    )
    .output(InvoiceSchema),
  putInvoicesId: oc
    .route({
      method: 'PUT',
      path: '/invoices/{id}',
      tags: ['Invoices'],
      summary: 'Create or update an invoice with predefined ID',
      description: 'Create or update an invoice with predefined identifier string.\n',
      successDescription: 'Invoice was updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(InvoiceSchema),
  postInvoicesIdAbandon: oc
    .route({
      method: 'POST',
      path: '/invoices/{id}/abandon',
      tags: ['Invoices'],
      summary: 'Abandon an invoice',
      description: 'Abandon an invoice with specified identifier string.\n',
      successStatus: 201,
      successDescription: 'Invoice was abandoned successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(InvoiceSchema),
  postInvoicesIdIssue: oc
    .route({
      method: 'POST',
      path: '/invoices/{id}/issue',
      tags: ['Invoices'],
      summary: 'Issue an invoice',
      description:
        'Issue an invoice with specified identifier string. It must be in `draft` status.\n',
      successStatus: 201,
      successDescription: 'Invoice was issued successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        dueTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Invoice due time. Will be set same as `issuedTime` if `null` or omitted.',
            ),
          ),
        ),
        issuedTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Invoice issued time. Will be issued immediately if `null` or omitted.'),
          ),
        ),
      }),
    )
    .output(InvoiceSchema),
  getInvoicesIdItems: oc
    .route({
      method: 'GET',
      path: '/invoices/{id}/items',
      tags: ['Invoices'],
      summary: 'Retrieve invoice items',
      description: 'Retrieve an invoice items with specified invoice identifier string.\n',
      successDescription: 'Invoice items were retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(InvoiceItemSchema)),
  postInvoicesIdItems: oc
    .route({
      method: 'POST',
      path: '/invoices/{id}/items',
      tags: ['Invoices'],
      summary: 'Create an invoice item',
      description: 'Create an invoice item.\n',
      successStatus: 201,
      successDescription: 'InvoiceItem was created.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _embedded: v.optional(
          v.pipe(
            v.pipe(v.array(v.union([ProductEmbedSchema, PlanEmbedSchema])), v.minLength(1)),
            v.description(
              'Any embedded objects available that are requested by the `expand` querystring parameter.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(v.union([SelfLinkSchema, ProductLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Invoice item created time.')),
        ),
        description: v.optional(v.pipe(v.string(), v.description("Invoice item's description."))),
        discountAmount: v.optional(
          v.pipe(
            v.number(),
            v.description('Invoice item discount amount.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        periodEndTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('End time.'),
          ),
        ),
        periodNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Invoice item subscription order period number.'),
          ),
        ),
        periodStartTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Start time.'),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.number(),
            v.description("Invoice item's total price."),
            v.metadata({ readOnly: true }),
          ),
        ),
        productId: v.optional(v.pipe(ResourceIdSchema, v.description("The product's ID."))),
        quantity: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description("Invoice item's quantity.")),
        ),
        type: v.pipe(v.picklist(['debit', 'credit']), v.description("Invoice item's type.")),
        unitPrice: v.pipe(v.number(), v.description("Invoice item's price.")),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('Invoice item updated time.')),
        ),
      }),
    )
    .output(InvoiceItemSchema),
  postInvoicesIdRecalculate: oc
    .route({
      method: 'POST',
      path: '/invoices/{id}/recalculate',
      tags: ['Invoices'],
      summary: 'Recalculate an invoice',
      description:
        'Recalculate an invoice with specified identifier string.\nIt will recalculate shipping rates, taxes, discounts. It is useful when coupon was revoked or customer redeemed coupon after invoice was issued and you want to apply it to this invoice.\n',
      successStatus: 201,
      successDescription: 'Invoice was recalculated successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(InvoiceSchema),
  postInvoicesIdReissue: oc
    .route({
      method: 'POST',
      path: '/invoices/{id}/reissue',
      tags: ['Invoices'],
      summary: 'Reissue an invoice',
      description:
        'Reissue an invoice with specified identifier string. It must be issued. (status must be `unpaid` or `past-due`).\n',
      successStatus: 201,
      successDescription: 'Invoice was reissued successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        dueTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Invoice due time. Will be set as current date-time if `null` or omitted.',
            ),
          ),
        ),
      }),
    )
    .output(InvoiceSchema),
  getInvoicesIdTimeline: oc
    .route({
      method: 'GET',
      path: '/invoices/{id}/timeline',
      tags: ['Invoices'],
      summary: 'Retrieve a list of invoice timeline messages',
      description: 'Retrieve a list of invoice timeline messages.\n',
      successDescription: 'A list of invoice timeline messages was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(InvoiceTimelineSchema)),
  postInvoicesIdTimeline: oc
    .route({
      method: 'POST',
      path: '/invoices/{id}/timeline',
      tags: ['Invoices'],
      summary: 'Create an invoice Timeline comment',
      description: 'Create an invoice Timeline comment.\n',
      successStatus: 201,
      successDescription: 'Invoice Timeline comment was created.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        extraData: v.optional(TimelineExtraDataSchema),
        message: v.optional(
          v.pipe(v.string(), v.description('The message that describes the message details.')),
        ),
        occurredTime: v.optional(
          v.pipe(
            ServerTimestampSchema,
            v.description('Timeline message time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        triggeredBy: v.optional(
          v.pipe(
            v.picklist(['rebilly', 'app', 'direct-api']),
            v.description('Shows who or what triggered the Timeline event.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'timeline-comment-created',
              'invoice-created',
              'invoice-issued',
              'invoice-abandoned',
              'invoice-voided',
              'invoice-past-due',
              'invoice-paid',
              'invoice-partially-paid',
              'invoice-disputed',
              'invoice-refunded',
              'invoice-partially-refunded',
              'invoice-renewal-payment-declined',
              'email-message-sent',
              'coupon-applied',
              'transaction-approved',
              'transaction-abandoned',
              'transaction-canceled',
              'transaction-declined',
              'transaction-initiated',
              'transaction-refunded',
              'transaction-voided',
            ]),
            v.description('Timeline message type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(InvoiceTimelineSchema),
  getInvoicesIdTimelineMessageId: oc
    .route({
      method: 'GET',
      path: '/invoices/{id}/timeline/{messageId}',
      tags: ['Invoices'],
      summary: 'Retrieve an Invoice Timeline message',
      description: 'Retrieve a invoice message with specified identifier string.\n',
      successDescription: 'Invoice message was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    )
    .output(InvoiceTimelineSchema),
  deleteInvoicesIdTimelineMessageId: oc
    .route({
      method: 'DELETE',
      path: '/invoices/{id}/timeline/{messageId}',
      tags: ['Invoices'],
      summary: 'Delete an Invoice Timeline message',
      description: 'Delete an Invoice Timeline message with predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'Invoice Timeline message was deleted.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    ),
  postInvoicesIdTransaction: oc
    .route({
      method: 'POST',
      path: '/invoices/{id}/transaction',
      tags: ['Invoices'],
      summary: 'Apply a transaction to an invoice',
      description:
        'Apply a transaction to an invoice. The invoice must be unpaid. The transaction must have a non-zero unused amount (not fully applied to other invoices).\n',
      successDescription: 'Transaction was applied to invoice successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
            ),
          ),
        ),
        transactionId: v.pipe(
          v.string(),
          v.description('Transaction to be applied to the invoice.'),
        ),
      }),
    )
    .output(InvoiceSchema),
  getInvoicesIdTransactionAllocations: oc
    .route({
      method: 'GET',
      path: '/invoices/{id}/transaction-allocations',
      tags: ['Invoices'],
      summary: 'Get transaction amounts allocated to an invoice',
      description: 'Get the precise amounts from a transaction allocated as invoice payments.',
      successDescription: 'List of allocations was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(v.array(InvoiceTransactionAllocationSchema)),
  postInvoicesIdVoid: oc
    .route({
      method: 'POST',
      path: '/invoices/{id}/void',
      tags: ['Invoices'],
      summary: 'Void an invoice',
      description: 'Void an invoice with specified identifier string.\n',
      successStatus: 201,
      successDescription: 'Invoice was voided successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(InvoiceSchema),
  getKycDocuments: oc
    .route({
      method: 'GET',
      path: '/kyc-documents',
      tags: ['KYC Documents'],
      summary: 'Retrieve a list of KYC documents',
      description: 'Retrieve a list of KYC documents.\n',
      successDescription: 'A list of KYC documents was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(KycDocument2Schema)),
  postKycDocuments: oc
    .route({
      method: 'POST',
      path: '/kyc-documents',
      tags: ['KYC Documents'],
      summary: 'Create a KYC Document',
      description: 'Create a KYC Document.\n',
      successStatus: 201,
      successDescription: 'Kyc document was created.',
    })
    .input(KycDocument2Schema)
    .output(KycDocument2Schema),
  getKycDocumentsId: oc
    .route({
      method: 'GET',
      path: '/kyc-documents/{id}',
      tags: ['KYC Documents'],
      summary: 'Retrieve a KYC Document',
      description: 'Retrieve a KYC document with specified identifier string.',
      successDescription: 'KYC document was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(KycDocument2Schema),
  putKycDocumentsId: oc
    .route({
      method: 'PUT',
      path: '/kyc-documents/{id}',
      tags: ['KYC Documents'],
      summary: 'Create or update a KYC document with predefined ID',
      description: 'Create or update a KYC document with predefined identifier string.',
      successDescription: 'KYC document was updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(KycDocument2Schema),
  postKycDocumentsIdAcceptance: oc
    .route({
      method: 'POST',
      path: '/kyc-documents/{id}/acceptance',
      tags: ['KYC Documents'],
      summary: 'Accept a KYC document',
      description:
        'Marks that status of the document as `accepted`. Updates the review time and reviewer information. Intended to be used for manual overrides.\n',
      successStatus: 201,
      successDescription: 'KYC document acceptance was created.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(KycDocument2Schema),
  postKycDocumentsIdMatches: oc
    .route({
      method: 'POST',
      path: '/kyc-documents/{id}/matches',
      tags: ['KYC Documents'],
      summary: "Update a KYC document's documentMatches",
      description:
        "Updates a KYC document's documentMatches. Intended to be used for manual overrides.\n",
      successStatus: 204,
      successDescription: "KYC document's documentMatches were updated.",
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  postKycDocumentsIdRejection: oc
    .route({
      method: 'POST',
      path: '/kyc-documents/{id}/rejection',
      tags: ['KYC Documents'],
      summary: 'Reject a KYC document',
      description:
        'Marks that status of the document as `rejected`. Updates the review time and reviewer information. Intended to be used for manual overrides.\n',
      successStatus: 201,
      successDescription: 'KYC document rejection was created.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('The rejection message.'),
            v.metadata({ examples: ['Provided document is unreadable'] }),
          ),
        ),
        type: v.optional(
          v.picklist([
            'document-unreadable',
            'document-expired',
            'document-not-matching',
            'underage-person',
            'other',
          ]),
        ),
      }),
    )
    .output(KycDocument2Schema),
  postKycDocumentsIdReview: oc
    .route({
      method: 'POST',
      path: '/kyc-documents/{id}/review',
      tags: ['KYC Documents'],
      summary: 'Review a KYC document',
      description:
        'Mark the KYC document as reviewed. Updates the review time and reviewer. information.',
      successStatus: 201,
      successDescription: 'KYC document was reviewed.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(KycDocument2Schema),
  getKycRequests: oc
    .route({
      method: 'GET',
      path: '/kyc-requests',
      tags: ['KYC Documents'],
      summary: 'Retrieve a list of KYC requests',
      description: 'Retrieve a list of KYC requests.\n',
      successDescription: 'A list of KYC requests was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(KycRequestSchema)),
  postKycRequests: oc
    .route({
      method: 'POST',
      path: '/kyc-requests',
      tags: ['KYC Documents'],
      summary: 'Create a KYC Request',
      description: 'Create a KYC Request.\n',
      successStatus: 201,
      successDescription: 'Kyc request was created.',
    })
    .input(KycRequestSchema)
    .output(KycRequestSchema),
  getKycRequestsId: oc
    .route({
      method: 'GET',
      path: '/kyc-requests/{id}',
      tags: ['KYC Documents'],
      summary: 'Retrieve a KYC request',
      description: 'Retrieve a KYC request with specified identifier string.',
      successDescription: 'KYC request was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(KycRequestSchema),
  deleteKycRequestsId: oc
    .route({
      method: 'DELETE',
      path: '/kyc-requests/{id}',
      tags: ['KYC Documents'],
      summary: 'Delete the KYC request',
      description: 'Delete the KYC request with the predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'The KYC request was deleted.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  patchKycRequestsId: oc
    .route({
      method: 'PATCH',
      path: '/kyc-requests/{id}',
      tags: ['KYC Documents'],
      summary: 'Update a KYC request',
      description: 'Update a KYC request.',
      successDescription: 'KYC request was updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(KycRequestSchema),
  getPasswordTokens: oc
    .route({
      method: 'GET',
      path: '/password-tokens',
      tags: ['Customer Authentication'],
      summary: 'Retrieve a list of tokens',
      description: 'Retrieve a list of tokens.\n',
      successDescription: 'A list of Reset Password Tokens was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(v.array(ResetPasswordTokenSchema)),
  postPasswordTokens: oc
    .route({
      method: 'POST',
      path: '/password-tokens',
      tags: ['Customer Authentication'],
      summary: 'Create a Reset Password Token',
      description: 'Create a Reset Password Token.\n',
      successStatus: 201,
      successDescription: 'Reset Password Token was created.',
    })
    .input(ResetPasswordTokenSchema)
    .output(ResetPasswordTokenSchema),
  getPasswordTokensId: oc
    .route({
      method: 'GET',
      path: '/password-tokens/{id}',
      tags: ['Customer Authentication'],
      summary: 'Retrieve a Reset Password Token',
      description: 'Retrieve a Reset Password Token with specified identifier string.\n',
      successDescription: 'ResetPasswordToken was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(ResetPasswordTokenSchema),
  deletePasswordTokensId: oc
    .route({
      method: 'DELETE',
      path: '/password-tokens/{id}',
      tags: ['Customer Authentication'],
      summary: 'Delete a Reset Password Token',
      description: 'Delete a Reset Password Token with predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'ResetPasswordToken was deleted.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  getPaymentCards: oc
    .route({
      method: 'GET',
      path: '/payment-cards',
      tags: ['Payment Cards'],
      summary: 'Retrieve a list of Payment Cards',
      description: 'Retrieve a list of Payments Cards.\n',
      successDescription: 'A list of Payment Card was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        q: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(PaymentCardSchema)),
  postPaymentCards: oc
    .route({
      method: 'POST',
      path: '/payment-cards',
      tags: ['Payment Cards'],
      summary: 'Create a Payment Card',
      description: 'Create a Payment Card.\n',
      successDescription: 'Payment Card was updated.',
    })
    .input(v.union([PaymentCardCreateTokenSchema, PaymentCardCreatePlainSchema]))
    .output(PaymentCardSchema),
  getPaymentCardsId: oc
    .route({
      method: 'GET',
      path: '/payment-cards/{id}',
      tags: ['Payment Cards'],
      summary: 'Retrieve a Payment Card',
      description: 'Retrieve a Payment Card with specified identifier string.\n',
      successDescription: 'Payment card was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PaymentCardSchema),
  putPaymentCardsId: oc
    .route({
      method: 'PUT',
      path: '/payment-cards/{id}',
      tags: ['Payment Cards'],
      summary: 'Create a payment card with predefined ID',
      successDescription: 'Payment card was updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PaymentCardSchema),
  patchPaymentCardsId: oc
    .route({
      method: 'PATCH',
      path: '/payment-cards/{id}',
      tags: ['Payment Cards'],
      summary: "Update a payment card's values",
      description: "Update any of the payment card's values except for the pan.\n",
      successDescription: 'Payment card was updated.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        billingAddress: v.optional(
          v.pipe(ContactObjectSchema, v.description('The billing address.')),
        ),
        customFields: v.optional(ResourceCustomFieldsSchema),
        cvv: v.optional(v.pipe(v.string(), v.description("Card's cvv (card verification value)."))),
        expMonth: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description("Card's expiration month.")),
        ),
        expYear: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description("Card's expiration year.")),
        ),
        stickyGatewayAccountId: v.optional(
          v.pipe(ResourceIdSchema, v.description('Sticky gateway account ID.')),
        ),
      }),
    )
    .output(PaymentCardSchema),
  postPaymentCardsIdDeactivation: oc
    .route({
      method: 'POST',
      path: '/payment-cards/{id}/deactivation',
      tags: ['Payment Cards'],
      summary: 'Deactivate a Payment Card',
      description: 'Deactivate a Payment Card.\n',
      successStatus: 201,
      successDescription: 'Payment Card was deactivated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PaymentCardSchema),
  getPaymentInstruments: oc
    .route({
      method: 'GET',
      path: '/payment-instruments',
      tags: ['Payment Instruments'],
      summary: 'Retrieve a list of payment instruments',
      description: 'Retrieve a list of payment instruments.\n',
      successDescription: 'A list of payment instruments was retrieved successfully.',
    })
    .input(
      v.object({
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        q: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(PaymentInstrument2Schema)),
  postPaymentInstruments: oc
    .route({
      method: 'POST',
      path: '/payment-instruments',
      tags: ['Payment Instruments'],
      summary: 'Create a Payment Instrument',
      description:
        'Create a payment instrument.\nIf such payment card or bank account payment instrument already exists then updates it instead.\n',
      successStatus: 201,
      successDescription: 'Payment instrument was created.',
    })
    .input(
      v.union([
        PaymentInstrumentCreateTokenSchema,
        PaymentCardCreatePlainSchema,
        BankAccountCreatePlainSchema,
        PayPalAccountSchema,
      ]),
    )
    .output(PaymentInstrument2Schema),
  getPaymentInstrumentsId: oc
    .route({
      method: 'GET',
      path: '/payment-instruments/{id}',
      tags: ['Payment Instruments'],
      summary: 'Retrieve a Payment Instrument',
      description: 'Retrieve a payment instrument by ID.\n',
      successDescription: 'Payment Instrument was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PaymentInstrument2Schema),
  patchPaymentInstrumentsId: oc
    .route({
      method: 'PATCH',
      path: '/payment-instruments/{id}',
      tags: ['Payment Instruments'],
      summary: "Update a Payment Instrument's values",
      description: "Update allowed payment instrument's values.",
      successDescription: 'Payment instrument was updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PaymentInstrument2Schema),
  postPaymentInstrumentsIdDeactivation: oc
    .route({
      method: 'POST',
      path: '/payment-instruments/{id}/deactivation',
      tags: ['Payment Instruments'],
      summary: 'Deactivate a payment instrument',
      description: 'Deactivate a payment instrument.\n',
      successStatus: 201,
      successDescription: 'Payment instrument was deactivated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PaymentInstrument2Schema),
  postPayouts: oc
    .route({
      method: 'POST',
      path: '/payouts',
      tags: ['Transactions'],
      summary: 'Create a credit transaction',
      description: 'Create a transaction of type `credit`.\n',
      successStatus: 201,
      successDescription: 'Transaction was created.',
    })
    .input(PayoutRequestSchema)
    .output(TransactionSchema),
  getPaypalAccounts: oc
    .route({
      method: 'GET',
      path: '/paypal-accounts',
      tags: ['PayPal Accounts'],
      summary: 'Retrieve a list of PayPal accounts',
      description: 'Retrieve a list of PayPal Accounts.\n',
      successDescription: 'A list of PayPal Accounts was retrieved successfully.',
    })
    .input(
      v.object({
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        q: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(PayPalAccountSchema)),
  postPaypalAccounts: oc
    .route({
      method: 'POST',
      path: '/paypal-accounts',
      tags: ['PayPal Accounts'],
      summary: 'Create a PayPal Account',
      description: 'Create a PayPal Account.\n',
      successStatus: 201,
      successDescription: 'PayPal Account was created.',
    })
    .input(PayPalAccountSchema)
    .output(PayPalAccountSchema),
  getPaypalAccountsId: oc
    .route({
      method: 'GET',
      path: '/paypal-accounts/{id}',
      tags: ['PayPal Accounts'],
      summary: 'Retrieve a PayPal Account',
      description: 'Retrieve a PayPal Account with specified identifier string.\n',
      successDescription: 'PayPal Account was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PayPalAccountSchema),
  putPaypalAccountsId: oc
    .route({
      method: 'PUT',
      path: '/paypal-accounts/{id}',
      tags: ['PayPal Accounts'],
      summary: 'Create a PayPal account with predefined ID',
      successStatus: 201,
      successDescription: 'PayPal Account was created.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PayPalAccountSchema),
  postPaypalAccountsIdDeactivation: oc
    .route({
      method: 'POST',
      path: '/paypal-accounts/{id}/deactivation',
      tags: ['PayPal Accounts'],
      summary: 'Deactivate a PayPal Account',
      description: 'Deactivate a PayPal Account.\n',
      successStatus: 201,
      successDescription: 'PayPal Account was deactivated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PayPalAccountSchema),
  getPlans: oc
    .route({
      method: 'GET',
      path: '/plans',
      tags: ['Plans'],
      summary: 'Retrieve a list of plans',
      description: 'Retrieve a list of plans.\n',
      successDescription: 'A list of Plans was retrieved successfully.',
    })
    .input(
      v.object({
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(PlanSchema)),
  postPlans: oc
    .route({
      method: 'POST',
      path: '/plans',
      tags: ['Plans'],
      summary: 'Create a plan',
      description: 'Create a plan.\n',
      successStatus: 201,
      successDescription: 'Plan was created.',
    })
    .input(PlanSchema)
    .output(PlanSchema),
  getPlansId: oc
    .route({
      method: 'GET',
      path: '/plans/{id}',
      tags: ['Plans'],
      summary: 'Retrieve a plan',
      description: 'Retrieve a plan with specified identifier string.\n',
      successDescription: 'Plan was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PlanSchema),
  putPlansId: oc
    .route({
      method: 'PUT',
      path: '/plans/{id}',
      tags: ['Plans'],
      summary: 'Create or update a Plan with predefined ID',
      description: 'Create or update a Plan with predefined identifier string.\n',
      successDescription: 'Plan was updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(PlanSchema),
  deletePlansId: oc
    .route({
      method: 'DELETE',
      path: '/plans/{id}',
      tags: ['Plans'],
      summary: 'Delete a Plan',
      description: 'Delete a Plan with predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'Plan was deleted.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  getProducts: oc
    .route({
      method: 'GET',
      path: '/products',
      tags: ['Products'],
      summary: 'Retrieve a list of products',
      description: 'Retrieve a list of products.\n',
      successDescription: 'A list of products was retrieved successfully.',
    })
    .input(
      v.object({
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(ProductSchema)),
  postProducts: oc
    .route({
      method: 'POST',
      path: '/products',
      tags: ['Products'],
      summary: 'Create a Product',
      description: 'Create a Product.\n',
      successStatus: 201,
      successDescription: 'Product was created.',
    })
    .input(ProductSchema)
    .output(ProductSchema),
  getProductsId: oc
    .route({
      method: 'GET',
      path: '/products/{id}',
      tags: ['Products'],
      summary: 'Retrieve a product',
      description: 'Retrieve a product with specified identifier string.\n',
      successDescription: 'Product was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(ProductSchema),
  putProductsId: oc
    .route({
      method: 'PUT',
      path: '/products/{id}',
      tags: ['Products'],
      summary: 'Create a product with predefined ID',
      description: 'Create a product with predefined identifier string.\n',
      successDescription: 'Product was updated.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(ProductSchema),
  deleteProductsId: oc
    .route({
      method: 'DELETE',
      path: '/products/{id}',
      tags: ['Products'],
      summary: 'Delete a product',
      description: 'Delete a product with predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'Product was deleted.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  postReadyToPay: oc
    .route({
      method: 'POST',
      path: '/ready-to-pay',
      tags: ['Transactions'],
      summary: 'Ready to Pay',
      description:
        'Get available payment methods for a specific transaction or a purchase.\n\nThe payment methods order shown to a customer **SHOULD** be the same as the order in the response.\n\nThe list of available methods is generated from available [Gateway Accounts](https://user-api-docs.rebilly.com/tag/Gateway-Accounts)\nintersected with the last matched [Rules Engine](https://user-api-docs.rebilly.com/tag/Rules#operation/PutEventRule)\n`adjust-ready-to-pay` action on `ready-to-pay-requested` event.\n\nIf there were no actions matched for the specific request – all methods supported by the Gateway Accounts are sent.\n\nTo invert this behavior – place an all-matching rule at the very end of the `ready-to-pay-requested` event in\nRules Engine with an empty `paymentMethods` property of the `adjust-ready-to-pay` action.\n',
      successDescription: 'Payment methods retrieved.',
    })
    .input(CoreReadyToPaySchema)
    .output(ReadyToPayMethodsSchema),
  getSearch: oc
    .route({
      method: 'GET',
      path: '/search',
      tags: ['Search'],
      summary: 'Search merchant data',
      description:
        "Search merchant's data to return resources such as customers, invoices, orders, transactions.\n",
      successDescription: 'Results keyed by resource.',
    })
    .input(
      v.object({
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(SearchSchema)),
  getShippingZones: oc
    .route({
      method: 'GET',
      path: '/shipping-zones',
      tags: ['Shipping Zones'],
      summary: 'Retrieve a list of shipping zones',
      description: 'Retrieve a list of shipping zones.\n',
      successDescription: 'A list of shipping zones was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(ShippingZoneSchema)),
  postShippingZones: oc
    .route({
      method: 'POST',
      path: '/shipping-zones',
      tags: ['Shipping Zones'],
      summary: 'Create a Shipping Zone',
      description: 'Create a Shipping Zone.\n',
      successStatus: 201,
      successDescription: 'Shipping Zone was created.',
    })
    .input(ShippingZoneSchema)
    .output(ShippingZoneSchema),
  getShippingZonesId: oc
    .route({
      method: 'GET',
      path: '/shipping-zones/{id}',
      tags: ['Shipping Zones'],
      summary: 'Retrieve a shipping zone',
      description: 'Retrieve a shipping zone with specified identifier string.\n',
      successDescription: 'Shipping zone was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(ShippingZoneSchema),
  putShippingZonesId: oc
    .route({
      method: 'PUT',
      path: '/shipping-zones/{id}',
      tags: ['Shipping Zones'],
      summary: 'Create a shipping zone with predefined ID',
      description: 'Create a shipping zone with predefined identifier string.\n',
      successDescription: 'Shipping zone was updated.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        countries: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
                v.description('Country ISO Alpha-2 code.'),
              ),
            ),
            v.description(
              'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
            ),
          ),
        ),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The shipping zone created time.')),
        ),
        isDefault: v.optional(
          v.pipe(
            v.any(),
            v.description('Is this Shipping Zone default.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('The shipping zone name.'),
        ),
        rates: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                PriceBasedShippingRateSchema,
                v.description('Price based shipping rate instruction.'),
              ),
            ),
            v.description('Price-based shipping rate instructions.'),
          ),
        ),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description('The shipping zone updated time.')),
        ),
      }),
    )
    .output(ShippingZoneSchema),
  deleteShippingZonesId: oc
    .route({
      method: 'DELETE',
      path: '/shipping-zones/{id}',
      tags: ['Shipping Zones'],
      summary: 'Delete a shipping zone',
      description: 'Delete a shipping zone with predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'Shipping zone was deleted.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  getSubscriptionCancellations: oc
    .route({
      method: 'GET',
      path: '/subscription-cancellations',
      tags: ['Orders'],
      summary: 'Retrieve a list of cancellations',
      description: 'Retrieve a list of cancellations for all subscriptions.',
      successDescription: 'A list of cancellations was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(SubscriptionCancellationSchema)),
  postSubscriptionCancellations: oc
    .route({
      method: 'POST',
      path: '/subscription-cancellations',
      tags: ['Orders'],
      summary: 'Cancel an order',
      description: 'Cancel an order or preview the cancellation parameters before that.',
      successStatus: 201,
      successDescription: 'Cancellation was created, the order is or will be deactivated.',
    })
    .input(SubscriptionCancellationSchema)
    .output(SubscriptionCancellationSchema),
  getSubscriptionCancellationsId: oc
    .route({
      method: 'GET',
      path: '/subscription-cancellations/{id}',
      tags: ['Orders'],
      summary: 'Retrieve an order сancellation',
      description: 'Retrieve an order сancellation with specified identifier string.',
      successDescription: 'Cancellation was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(SubscriptionCancellationSchema),
  putSubscriptionCancellationsId: oc
    .route({
      method: 'PUT',
      path: '/subscription-cancellations/{id}',
      tags: ['Orders'],
      summary: 'Cancel an order',
      description: 'Cancel a subscription.',
      successDescription: 'Cancellation was updated, the order is or will be deactivated.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        appliedInvoiceId: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description(
              'The identifier of the invoice where the cancellation fees or credits are applied.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        canceledBy: v.optional(
          v.pipe(
            v.optional(v.picklist(['merchant', 'customer']), 'customer'),
            v.description('Who did the cancellation.'),
          ),
        ),
        canceledTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The cancellation time (when the status is confirmed which is by default unless specified "draft").',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        churnTime: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The time when the subscription will be deactivated.'),
        ),
        createdTime: v.optional(
          v.pipe(
            ServerTimestampSchema,
            v.description('The time of resource creation (when it is posted).'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('Cancel reason description in free form.'),
          ),
        ),
        lineItemSubtotal: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "Subtotal of the line items which will be added after the subscription's cancellation.",
            ),
            v.metadata({ examples: [49.95], readOnly: true }),
          ),
        ),
        lineItems: v.optional(
          v.pipe(
            UpcomingInvoiceItemCollectionSchema,
            v.description(
              'Items to be added to the new invoice. Proration item is generated and added automatically.',
            ),
          ),
        ),
        prorated: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Defines if the customer gets a pro-rata credit for the time remaining between `churnTime` and\nsubscription's next renewal time.\n",
            ),
          ),
        ),
        proratedInvoiceId: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description(
              'Identifier of the invoice on which the cancellation proration is calculated.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.optional(
              v.picklist([
                'did-not-use',
                'did-not-want',
                'missing-features',
                'bugs-or-problems',
                'do-not-remember',
                'risk-warning',
                'contract-expired',
                'too-expensive',
                'other',
                'billing-failure',
              ]),
              'other',
            ),
            v.description('Cancellation reason.'),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.optional(v.picklist(['draft', 'confirmed', 'completed', 'revoked']), 'confirmed'),
            v.description(
              '"draft" defines that the cancellation isn\'t applied on an invoice and subscription but\ncan be inspected to see the charge.\n"confirmed" will set a subscription to be canceled when the `churnTime` is reached.\n"completed" is a read-only status which is set by the system when the churnTime is reached.\nThe cancellation may not be changed or deleted when the status is "completed".\n',
            ),
          ),
        ),
        subscriptionId: v.pipe(
          ResourceIdSchema,
          v.description('Identifier of the canceled subscription order.'),
        ),
      }),
    )
    .output(SubscriptionCancellationSchema),
  deleteSubscriptionCancellationsId: oc
    .route({
      method: 'DELETE',
      path: '/subscription-cancellations/{id}',
      tags: ['Orders'],
      summary: 'Delete a cancellation',
      description: "Delete an order's cancellation. Only draft can be deleted.",
      successStatus: 204,
      successDescription: 'Cancellaton was deleted.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) })),
  getSubscriptionReactivations: oc
    .route({
      method: 'GET',
      path: '/subscription-reactivations',
      tags: ['Orders'],
      summary: 'Retrieve a list of reactivations',
      description: 'Retrieve a list of reactivations for all subscriptions.',
      successDescription: 'A list of reactivations was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(SubscriptionReactivationSchema)),
  postSubscriptionReactivations: oc
    .route({
      method: 'POST',
      path: '/subscription-reactivations',
      tags: ['Orders'],
      summary: 'Reactivate an order',
      description: 'Reactivate a subscription.',
      successStatus: 201,
      successDescription:
        'Reactivation was created, the order is active and won\'t be. deactivated.\nIf there was a cancellation with status "confirmed", it is revoked.\n',
    })
    .input(SubscriptionReactivationSchema)
    .output(SubscriptionReactivationSchema),
  getSubscriptionReactivationsId: oc
    .route({
      method: 'GET',
      path: '/subscription-reactivations/{id}',
      tags: ['Orders'],
      summary: 'Retrieve an order reactivation',
      description: 'Retrieve an order reactivation with specified identifier string.',
      successDescription: 'Reactivation was retrieved successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(SubscriptionReactivationSchema),
  getSubscriptions: oc
    .route({
      method: 'GET',
      path: '/subscriptions',
      tags: ['Orders'],
      summary: 'Retrieve a list of orders',
      description: 'Retrieve a list of orders.\n',
      successDescription: 'A list of subscriptions was retrieved successfully.',
    })
    .input(
      v.object({
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        q: v.optional(v.string()),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(SubscriptionSchema)),
  postSubscriptions: oc
    .route({
      method: 'POST',
      path: '/subscriptions',
      tags: ['Orders'],
      summary: 'Create an order',
      description:
        'Create an order. Consider using the upsert.\noperation to accomplish this task.\n',
      successStatus: 201,
      successDescription: 'Order was created.',
    })
    .input(
      v.object({
        expand: v.optional(v.string()),
        orderType: v.optional(
          v.pipe(
            v.picklist(['subscription-order', 'one-time-order']),
            v.description('Specifies the type of order, a subscription or a one-time purchase.\n'),
          ),
        ),
      }),
    )
    .output(SubscriptionSchema),
  getSubscriptionsId: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{id}',
      tags: ['Orders'],
      summary: 'Retrieve an order',
      description: 'Retrieve an order with specified identifier string.\n',
      successDescription: 'Order was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
      }),
    )
    .output(SubscriptionSchema),
  putSubscriptionsId: oc
    .route({
      method: 'PUT',
      path: '/subscriptions/{id}',
      tags: ['Orders'],
      summary: 'Upsert an order with predefined ID',
      description: 'Create or update an order with predefined identifier string.\n',
      successDescription: 'Order was updated.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
        orderType: v.optional(
          v.pipe(
            v.picklist(['subscription-order', 'one-time-order']),
            v.description('Specifies the type of order, a subscription or a one-time purchase.\n'),
          ),
        ),
      }),
    )
    .output(SubscriptionSchema),
  postSubscriptionsIdChangeItems: oc
    .route({
      method: 'POST',
      path: '/subscriptions/{id}/change-items',
      tags: ['Orders'],
      summary: "Change an order's items",
      description:
        "Change an order's items or quantities and designate when and if there should be pro-rata credits given.\n",
      successStatus: 201,
      successDescription: 'Order was changed.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        effectiveTime: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date from which the renewal time (for `reset` operations) and proration calculations are made.  If omitted, it will default to the current time.',
            ),
          ),
        ),
        items: v.pipe(
          v.array(
            v.pipe(
              v.object({
                plan: FlexiblePlanSchema,
                quantity: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of units of the product on the given plan.'),
                ),
              }),
              v.description(
                'A new set of items for the subscription. To remove an item, you include the items array without the items you wish to remove.',
              ),
            ),
          ),
          v.minLength(1),
        ),
        keepTrial: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
            ),
          ),
        ),
        preview: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
            ),
          ),
        ),
        prorated: v.pipe(
          v.boolean(),
          v.description(
            'Whether or not to give a pro rata credit for the amount of time remaining between the `effectiveTime` and the end of the current period.\nIn addition, if the `renewalTime` is retained (by setting the `renewalPolicy` to `retain`), then a pro rata debit will occur as well,\nfor the amount between the `effectiveTime` and the `renewalTime` as a percentage of the normal period size.\n',
          ),
        ),
        renewalPolicy: v.pipe(
          v.picklist(['reset', 'retain']),
          v.description(
            'The value determines whether the subscription retains its current `renewalTime` or resets it to a newly calculated `renewalTime`.',
          ),
        ),
      }),
    )
    .output(SubscriptionSchema),
  postSubscriptionsIdInterimInvoice: oc
    .route({
      method: 'POST',
      path: '/subscriptions/{id}/interim-invoice',
      tags: ['Orders'],
      summary: 'Issue an interim invoice for a subscription order',
      description:
        "Issue an interim invoice for a subscription, typically used in conjunction. with plan changes and pro rata adjustments.\nThis process creates an invoice, adds the subscription's line items to the invoice, and issues the invoice, and applies\npayment to it if a transaction id is supplied.\n",
      successStatus: 201,
      successDescription: 'Invoice was created.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        transactionId: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description(
              'If present, applies a payment to the invoice created.  If the payment is for the invoice total, it would be marked as paid.',
            ),
          ),
        ),
      }),
    )
    .output(InvoiceSchema),
  getSubscriptionsIdTimeline: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{id}/timeline',
      tags: ['Orders'],
      summary: 'Retrieve a list of order timeline messages',
      description: 'Retrieve a list of order timeline messages.\n',
      successDescription: 'A list of order timeline messages was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        q: v.optional(v.string()),
      }),
    )
    .output(v.array(OrderTimelineSchema)),
  postSubscriptionsIdTimeline: oc
    .route({
      method: 'POST',
      path: '/subscriptions/{id}/timeline',
      tags: ['Orders'],
      summary: 'Create an order Timeline comment',
      description: 'Create an order Timeline comment.\n',
      successStatus: 201,
      successDescription: 'Order Timeline comment was created.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        extraData: v.optional(TimelineExtraDataSchema),
        message: v.optional(
          v.pipe(v.string(), v.description('The message that describes the message details.')),
        ),
        occurredTime: v.optional(
          v.pipe(
            ServerTimestampSchema,
            v.description('Timeline message time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        triggeredBy: v.optional(
          v.pipe(
            v.picklist(['rebilly', 'app', 'direct-api']),
            v.description('Shows who or what triggered the Timeline message.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'timeline-comment-created',
              'order-renewed',
              'order-activated',
              'order-completed',
              'order-reactivated',
              'order-canceled',
              'order-upgraded',
              'order-downgraded',
              'order-billing-address-changed',
              'order-delivery-address-changed',
              'order-renewal-time-changed',
              'order-churned',
              'order-custom-fields-changed',
              'order-items-changed',
              'order-billing-anchor-changed',
              'order-recurring-interval-changed',
              'order-risk-metadata-changed',
              'order-paid-early',
              'order-quantity-changed',
              'email-message-sent',
              'coupon-applied',
              'invoice-created',
              'invoice-issued',
              'invoice-abandoned',
              'invoice-voided',
              'invoice-past-due',
              'invoice-paid',
              'invoice-partially-paid',
              'invoice-disputed',
              'invoice-refunded',
              'invoice-partially-refunded',
              'invoice-renewal-payment-declined',
            ]),
            v.description('Timeline message type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(OrderTimelineSchema),
  getSubscriptionsIdTimelineMessageId: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{id}/timeline/{messageId}',
      tags: ['Orders'],
      summary: 'Retrieve an Order Timeline message',
      description: 'Retrieve a order message with specified identifier string.\n',
      successDescription: 'Order message was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    )
    .output(OrderTimelineSchema),
  deleteSubscriptionsIdTimelineMessageId: oc
    .route({
      method: 'DELETE',
      path: '/subscriptions/{id}/timeline/{messageId}',
      tags: ['Orders'],
      summary: 'Delete an Order Timeline message',
      description: 'Delete an Order Timeline message with predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'Order Timeline message was deleted.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    ),
  getSubscriptionsIdUpcomingInvoices: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{id}/upcoming-invoices',
      tags: ['Orders'],
      summary: "Retrieve subscription order's upcoming invoice",
      description:
        'Retrieve an upcoming invoice from the specified subscription order.\nThe endpoint is temporary before upcoming invoices get a complete integration.\n',
      successDescription: 'Upcoming invoices are retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(InvoiceSchema)),
  postSubscriptionsIdUpcomingInvoicesInvoiceIdIssue: oc
    .route({
      method: 'POST',
      path: '/subscriptions/{id}/upcoming-invoices/{invoiceId}/issue',
      tags: ['Orders'],
      summary: 'Issue an upcoming invoice for early pay',
      description: 'Issue an upcoming invoice with specified identifier string for early pay.\n',
      successStatus: 201,
      successDescription: 'Upcoming Invoice was issued successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        invoiceId: v.string(),
        dueTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'Invoice due time. Will be set same as `issuedTime` if `null` or omitted.',
            ),
          ),
        ),
        issuedTime: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Invoice issued time. Will be issued immediately if `null` or omitted.'),
          ),
        ),
      }),
    )
    .output(InvoiceSchema),
  getTags: oc
    .route({
      method: 'GET',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Retrieve a list of tags',
      description: 'Retrieve a list of tags.\n',
      successDescription: 'A list of tags was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        q: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.array(TagSchema)),
  postTags: oc
    .route({
      method: 'POST',
      path: '/tags',
      tags: ['Tags'],
      summary: 'Create a tag',
      description: 'Create a tag.\n',
      successStatus: 201,
      successDescription: 'Tag was created.',
    })
    .input(TagSchema)
    .output(TagSchema),
  getTagsTag: oc
    .route({
      method: 'GET',
      path: '/tags/{tag}',
      tags: ['Tags'],
      summary: 'Retrieve a tag',
      description: 'Retrieve a tag.\n',
      successDescription: 'Tag with specified name was retrieved successfully.',
    })
    .input(v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) }))
    .output(TagSchema),
  deleteTagsTag: oc
    .route({
      method: 'DELETE',
      path: '/tags/{tag}',
      tags: ['Tags'],
      summary: 'Delete a tag',
      description: "Delete a tag.\nIt's an asynchronous operation.\n",
      successStatus: 204,
      successDescription: 'Tag was deleted.',
    })
    .input(v.object({ tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)) })),
  patchTagsTag: oc
    .route({
      method: 'PATCH',
      path: '/tags/{tag}',
      tags: ['Tags'],
      summary: 'Update a tag',
      description: 'Update a tag.\n',
      successDescription: 'Tag was updated.',
    })
    .input(
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(v.union([SelfLinkSchema])), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        createdTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description("The tag's created time.")),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The tag's identifier string."),
            v.metadata({ readOnly: true }),
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/), v.maxCodePoints(255)),
          v.description('The tag is unique name, which is case-insensitive.'),
          v.metadata({ examples: ['New'] }),
        ),
        updatedTime: v.optional(
          v.pipe(ServerTimestampSchema, v.description("The tag's updated time.")),
        ),
      }),
    )
    .output(TagSchema),
  postTagsTagCustomers: oc
    .route({
      method: 'POST',
      path: '/tags/{tag}/customers',
      tags: ['Tags'],
      summary: 'Tag a list of customers',
      description:
        "Tag a list of customers.\nIf the customer from the list is already tagged it will be ignored.\nIt's an asynchronous operation.\n",
      successStatus: 204,
      successDescription: 'Customers was tagged.',
    })
    .input(
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        customerIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
          v.description('The list of customer IDs.'),
        ),
      }),
    ),
  deleteTagsTagCustomers: oc
    .route({
      method: 'DELETE',
      path: '/tags/{tag}/customers',
      tags: ['Tags'],
      summary: 'Untag a list of customers',
      description:
        "Untag a list of customers.\nIf the customer from the list is already untagged it will be ignored.\nIt's an asynchronous operation.\n",
      successStatus: 204,
      successDescription: 'Customers was untagged.',
    })
    .input(
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        customerIds: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(1000)),
          v.description('The list of customer IDs.'),
        ),
      }),
    ),
  postTagsTagCustomersCustomerId: oc
    .route({
      method: 'POST',
      path: '/tags/{tag}/customers/{customerId}',
      tags: ['Tags'],
      summary: 'Tag a customer',
      description: 'Tag a customer.\n',
      successStatus: 204,
      successDescription: 'Customer was tagged.',
    })
    .input(
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        customerId: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      }),
    ),
  deleteTagsTagCustomersCustomerId: oc
    .route({
      method: 'DELETE',
      path: '/tags/{tag}/customers/{customerId}',
      tags: ['Tags'],
      summary: 'Untag a customer',
      description: 'Untag a customer.\n',
      successStatus: 204,
      successDescription: 'Customer was untagged.',
    })
    .input(
      v.object({
        tag: v.pipe(v.string(), v.regex(/^[@~\-\.\w\s]+$/)),
        customerId: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      }),
    ),
  getTokens: oc
    .route({
      method: 'GET',
      path: '/tokens',
      tags: ['Payment Tokens'],
      summary: 'Retrieve a list of tokens',
      description: 'Retrieve a list of tokens.\n',
      successDescription: 'A list of tokens was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(v.array(CompositeTokenSchema)),
  postTokens: oc
    .route({
      method: 'POST',
      path: '/tokens',
      tags: ['Payment Tokens'],
      summary: 'Create a payment token',
      description:
        '[FramePay](https://docs.rebilly.com/docs/developer-docs/framepay/)\nis the recommended way to\ncreate a payment token because it minimizes\nPCI DSS compliance.  Once a payment token\nis created, it can only be used once.\n\nA payment token expires upon first use\nor within 30 minutes of the token creation\n(whichever comes first).\n',
      successStatus: 201,
      successDescription: 'Token was created.',
    })
    .input(CompositeTokenSchema)
    .output(CompositeTokenSchema),
  getTokensToken: oc
    .route({
      method: 'GET',
      path: '/tokens/{token}',
      tags: ['Payment Tokens'],
      summary: 'Retrieve a token',
      description: 'Retrieve a token with specified identifier string.\n',
      successDescription: 'Token was retrieved successfully.',
    })
    .input(v.object({ token: v.string() }))
    .output(CompositeTokenSchema),
  getTransactions: oc
    .route({
      method: 'GET',
      path: '/transactions',
      tags: ['Transactions'],
      summary: 'Retrieve a list of transactions',
      description: 'Retrieve a list of transactions.\n',
      successDescription: 'A list of transactions was retrieved successfully.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
        q: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        expand: v.optional(v.string()),
      }),
    )
    .output(v.array(TransactionSchema)),
  postTransactions: oc
    .route({
      method: 'POST',
      path: '/transactions',
      tags: ['Transactions'],
      summary: 'Create a transaction',
      description:
        'Create a transaction of type `sale` or `authorize`.\nThis endpoint supports two main styles of transactions:\n  1. A real-time decision and response.\n  2. User approval/interaction is required.\n\nA real-time decision is very familiar.  You send a request, and\ninspect the `result` of the response for `approved` or `declined`.\n\nHowever, many transactions, especially those for alternative\nmethods, require the user to interact with a 3rd party.  You\nmay be able to envision PayPal, for example, the user must\ngive permission to complete the payment (or accept the\nbilling agreement).\n\nEven payment cards may require user approval in the case of\n3D secure authentication.  In the event that approval is\nrequired, you will receive a response back and notice\nthat the `result` is `unknown`.  You will find that the\n`status` is `waiting-approval`. And you will find in the\n`_links` section of the response a link for the `approvalUrl`.\n\nIn this case you would either open the `approvalUrl` in an\niframe or in a pop (better workflow for mobile).\n',
      successStatus: 201,
      successDescription: 'Transaction was created.',
    })
    .input(v.object({ expand: v.optional(v.string()) }))
    .output(TransactionSchema),
  getTransactionsId: oc
    .route({
      method: 'GET',
      path: '/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Retrieve a Transaction',
      description: 'Retrieve a Transaction with specified identifier string.\n',
      successDescription: 'Transaction was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        expand: v.optional(v.string()),
      }),
    )
    .output(TransactionSchema),
  patchTransactionsId: oc
    .route({
      method: 'PATCH',
      path: '/transactions/{id}',
      tags: ['Transactions'],
      summary: 'Update a transaction',
      description: "Update a transaction's custom fields.\n",
      successDescription: 'Transaction was updated successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        customFields: v.optional(ResourceCustomFieldsSchema),
      }),
    )
    .output(TransactionSchema),
  postTransactionsIdQuery: oc
    .route({
      method: 'POST',
      path: '/transactions/{id}/query',
      tags: ['Transactions'],
      summary: 'Query a Transaction',
      description:
        'Query a Transaction with a specified identifier string.\nThe query will contact the gateway account to find the result and amount/currency.\nThe response should be analyzed.  If deemed appropriate, the transaction could be updated using the Transaction Update API.\n',
      successStatus: 201,
      successDescription: 'Transaction was queried successfully.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
    .output(TransactionQuerySchema),
  postTransactionsIdRefund: oc
    .route({
      method: 'POST',
      path: '/transactions/{id}/refund',
      tags: ['Transactions'],
      summary: 'Refund a Transaction',
      description:
        'Refund a Transaction with specified identifier string.\nNote that the refund will be in the same currency as the original transaction.\n',
      successStatus: 201,
      successDescription: 'Transaction was refunded successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        amount: v.pipe(v.number(), v.description('Refund amount.')),
      }),
    )
    .output(TransactionSchema),
  getTransactionsIdTimeline: oc
    .route({
      method: 'GET',
      path: '/transactions/{id}/timeline',
      tags: ['Transactions'],
      summary: 'Retrieve a list of transaction timeline messages',
      description: 'Retrieve a list of transaction timeline messages.\n',
      successDescription: 'A list of transaction timeline messages was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(1000),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        filter: v.optional(v.string()),
      }),
    )
    .output(v.array(TransactionTimelineSchema)),
  postTransactionsIdTimeline: oc
    .route({
      method: 'POST',
      path: '/transactions/{id}/timeline',
      tags: ['Transactions'],
      summary: 'Create a transaction Timeline comment',
      description: 'Create a transaction Timeline comment.\n',
      successStatus: 201,
      successDescription: 'Transaction Timeline comment was created.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        _links: v.optional(
          v.pipe(
            v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
            v.description('The links related to resource.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        extraData: v.optional(TimelineExtraDataSchema),
        message: v.optional(
          v.pipe(v.string(), v.description('The message that describes the message details.')),
        ),
        occurredTime: v.optional(
          v.pipe(
            ServerTimestampSchema,
            v.description('Timeline message time.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        triggeredBy: v.optional(
          v.pipe(
            v.picklist(['rebilly', 'app', 'direct-api']),
            v.description('Shows who or what triggered the Timeline message.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'amount-adjusted',
              'blocklist-matched',
              'bump-offer-accepted',
              'bump-offer-presented',
              'bump-offer-rejected',
              'customer-redirected-offsite',
              'customer-returned',
              'dcc-offer-accepted',
              'dcc-offer-forced',
              'dcc-offer-presented',
              'dcc-offer-rejected',
              'dispute-changed',
              'dispute-created',
              'dispute-forfeited',
              'dispute-lost',
              'dispute-responded',
              'dispute-won',
              'gateway-connection-failed',
              'gateway-connection-timed-out',
              'gateway-response-received',
              'risk-score-changed',
              'timeline-comment-created',
              'transaction-abandoned',
              'transaction-amount-discrepancy-found',
              'transaction-approved',
              'transaction-canceled',
              'transaction-capture-delayed',
              'transaction-captured',
              'transaction-declined',
              'transaction-discrepancy-found',
              'transaction-initiated',
              'transaction-reconciled',
              'transaction-refunded',
              'transaction-retried',
              'transaction-rules-processed',
              'transaction-scheduled-time-changed',
              'transaction-timeout-resolved',
              'transaction-voided',
              'transaction-waiting-gateway',
              'transaction-queried',
              'transaction-updated',
            ]),
            v.description('Timeline message type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    )
    .output(TransactionTimelineSchema),
  getTransactionsIdTimelineMessageId: oc
    .route({
      method: 'GET',
      path: '/transactions/{id}/timeline/{messageId}',
      tags: ['Transactions'],
      summary: 'Retrieve a transaction Timeline message',
      description: 'Retrieve a timeline message with specified identifier string.\n',
      successDescription: 'Timeline message was retrieved successfully.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    )
    .output(TransactionTimelineSchema),
  deleteTransactionsIdTimelineMessageId: oc
    .route({
      method: 'DELETE',
      path: '/transactions/{id}/timeline/{messageId}',
      tags: ['Transactions'],
      summary: 'Delete a Transaction Timeline message',
      description: 'Delete a Transaction Timeline message with predefined identifier string.\n',
      successStatus: 204,
      successDescription: 'Transaction Timeline message was deleted.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        messageId: v.string(),
      }),
    ),
  postTransactionsIdUpdate: oc
    .route({
      method: 'POST',
      path: '/transactions/{id}/update',
      tags: ['Transactions'],
      summary: 'Update a Transaction status',
      description:
        'Update a Transaction manually to completed status with given result with optional currency and amount.',
      successDescription: 'Transaction was updated.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
        amount: v.optional(v.pipe(v.number(), v.description('The transaction amount.'))),
        currency: v.optional(
          v.pipe(CurrencyCodeSchema, v.description('The transaction currency.')),
        ),
        result: v.pipe(
          v.picklist(['abandoned', 'approved', 'canceled', 'declined']),
          v.description('Transaction result.'),
        ),
      }),
    )
    .output(TransactionSchema),
}
