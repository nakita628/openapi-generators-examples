import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(ThreeDSecureSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        firstName: type('string'),
        lastName: type('string'),
        'dob?': type('string'),
        'country?': type('string'),
      }),
    )
    .output(type(AMLSchema).array()),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'q?': type('string'),
        'expand?': type('string'),
        'fields?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(AttachmentSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_embedded?': type(type(FileEmbedSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          ),
        '_links?': type(
          type(
            type(type(SelfLinkSchema).or(FileLinkSchema)).or(AttachmentResourceLinkSchema),
          ).array(),
        )
          .and(type('unknown[] >= 3'))
          .describe('The links related to resource.'),
        'createdTime?': ServerTimestampSchema.describe('Creation date/time.'),
        'description?': type('string').describe('The Attachment description.'),
        fileId: type('string').describe('Linked File object id.'),
        'name?': type('string').describe('The Original Attachment name.'),
        relatedId: type('string').describe('Linked object Id.'),
        relatedType: type(
          "'customer' | 'dispute' | 'gateway-timeline-comment' | 'invoice' | 'organization' | 'payment' | 'plan' | 'product' | 'subscription' | 'transaction' | 'customer-timeline-comment' | 'transaction-timeline-comment' | 'order-timeline-comment'",
        ).describe('Linked object type.'),
        'updatedTime?': ServerTimestampSchema.describe('Latest update date/time.'),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
  getAuthenticationOptions: oc
    .route({
      method: 'GET',
      path: '/authentication-options',
      tags: ['Customer Authentication'],
      summary: 'Read current authentication options',
      description: 'Read current authentication options.\n',
      successDescription: 'Current authentication options was retrieved successfully.',
    })
    .output(type(AuthenticationOptionsSchema).array()),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(AuthenticationTokenSchema).array()),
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
    .input(type({ token: type('string') }))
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
    .input(type({ token: type('string') })),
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
      type({
        token: type('string'),
        '_links?': type(type(CustomerLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'acl?': AclSchema,
        'createdTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Session created time.'),
        'customClaims?': type('unknown'),
        'customerId?': ResourceIdSchema.describe("The customer's ID."),
        'expiredTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Session expired time. Defaults to one hour.'),
        'id?': ResourceIdSchema.describe('The session identifier string.'),
        'invalidate?': type('boolean').describe(
          'Whether to invalidate token after exchange or not.',
        ),
        'oneTimePassword?': type('string')
          .and(/^[0-9]{6}$/)
          .describe('The one time password sent via an email. Should contain digits only.'),
        'type?': type("'customer'").describe('Session type.'),
        'updatedTime?': ServerTimestampSchema.describe('Session updated time.'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'q?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type('string'),
        'expand?': type('string'),
      }),
    )
    .output(type(BankAccountSchema).array()),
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
    .input(type(BankAccountCreateTokenSchema).or(BankAccountCreatePlainSchema))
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'accountType?': type("'checking' | 'savings' | 'other'").describe("Bank's account type."),
        'bankName?': type('string').describe("Bank's name."),
        'billingAddress?': ContactObjectSchema.describe('The billing address.'),
        'customFields?': ResourceCustomFieldsSchema,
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type('string'),
        'q?': type('string'),
      }),
    )
    .output(type(BlocklistSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'createdTime?': ServerTimestampSchema.describe('The blocklist created time.'),
        'expirationTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The blocklist expiration time.'),
        type: type(
          "'payment-card' | 'bank-account' | 'customer-id' | 'email' | 'email-domain' | 'ip-address' | 'country' | 'fingerprint' | 'bin' | 'address'",
        ).describe('The blocklist type.'),
        'updatedTime?': ServerTimestampSchema.describe('The blocklist updated time.'),
        value: type('string').describe('The blocklist value.'),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'q?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(CouponSchema).array()),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'q?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(CouponRedemptionSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
  getCouponsId: oc
    .route({
      method: 'GET',
      path: '/coupons/{id}',
      tags: ['Coupons'],
      summary: 'Retrieve a coupon',
      description: 'Retrieve a coupon with specified coupon ID string.\n',
      successDescription: 'Coupon was retrieved successfully.',
    })
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'createdTime?': ServerTimestampSchema.describe('Coupon created time.'),
        'description?': type('string').describe(
          "Your coupon description. When it is not empty this is used for invoice discount item description, otherwise the item's description uses coupon's ID like 'Coupon \"COUPON-ID\"'.\n",
        ),
        discount: DiscountSchema,
        'expiredTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("Coupon's expire time (end time)."),
        issuedTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("Coupon's issued time (start time)."),
        'redemptionsCount?': type('number.integer >= 0').describe("Coupon's redemptions count."),
        'restrictions?': type(CouponRestrictionSchema).array().describe('Coupon restrictions.'),
        'status?': type("'draft' | 'issued' | 'expired'").describe('If coupon enabled.'),
        'updatedTime?': ServerTimestampSchema.describe('Coupon updated time.'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        expiredTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "The coupon's expiry time, must be greater than the issued time. Null or empty string will immediately expire the coupon.",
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(CredentialSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(type(type(SelfLinkSchema).or(CustomerLinkSchema)).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        customerId: type('string').describe("The credential's customer ID."),
        'expiredTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe("The credential's expired time."),
        password: type('string').describe("The credential's password."),
        username: type('string').describe("Credential's username."),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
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
      type({
        resource: type(
          "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(CustomFieldSchema).array().describe('The list of custom fields.')),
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
      type({
        resource: type(
          "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
        ),
        name: type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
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
      type({
        resource: type(
          "'customers' | 'payment-instruments' | 'subscriptions' | 'transactions' | 'websites' | 'products' | 'plans' | 'bump-offers'",
        ),
        name: type('string')
          .and(/^[\w-]+$/)
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters')),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'additionalSchema?': type('unknown').describe(
          'Additional parameters which can be added according to type:\nParameter Name | Types         | Description\n-------------- | ------------- | -------------\nallowedValues  | string, array | List of allowed values maxLength      | string        | Maximum allowed length for the string, 255 by default, up to 4000\nThe additional schema adds additional constrains for values.\n',
        ),
        'description?': type('string').describe('The custom field description.'),
        type: type(
          "'array' | 'boolean' | 'datetime' | 'integer' | 'number' | 'string' | 'monetary'",
        ).describe(
          'Type value    | Description\n------------- | -------------\narray         | An array of strings up to 255 characters, maximum size is 1000 elements boolean       | true or false date          | String of format "full-date" (YYYY-MM-DD) from RFC-3339 (full-date) datetime      | String of format "date-time" (YYYY-MM-DDTHH:MM:SSZ) from RFC-3339 (date-time) integer       | Cardinal value of -2^31..2^31-1 number        | Float value. It can take cardinal values also which are interpreted as float string        | Regular string up to 255 characters monetary      | A map of 3-letters currency code and amount, e.g. {"currency": "EUR", "amount": 25.30}\nThe type cannot be changed.\n',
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
      }),
    )
    .output(type(CustomerTimelineCustomEventSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
      }),
    )
    .output(type(CustomerTimelineSchema).array()),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'q?': type('string'),
        'expand?': type('string'),
        'fields?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(CustomerSchema).array()),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'expand?': type('string'),
        'fields?': type('string'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_embedded?': type(type(LeadSourceEmbedSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          ),
        '_links?': type(
          type(
            type(
              type(type(SelfLinkSchema).or(DefaultPaymentInstrumentLinkSchema)).or(
                LeadSourceLinkSchema,
              ),
            ).or(WebsiteLinkSchema),
          ).array(),
        )
          .and(type('unknown[] >= 3'))
          .describe('The links related to resource.'),
        'averageValue?': CustomerAverageValueSchema,
        'createdTime?': ServerTimestampSchema.describe('The customer created time.'),
        'customFields?': ResourceCustomFieldsSchema,
        'defaultPaymentInstrument?': PaymentInstrumentSchema,
        'email?': type('string.email').describe("The customer's email."),
        'firstName?': type('string').describe("The customer's first name."),
        'invoiceCount?': type('number.integer').describe(
          'An auto-incrementing number based on the sequence of invoices. If set to 0, then this record is a Lead, otherwise is a Customer.',
        ),
        'lastName?': type('string').describe("The customer's last name."),
        'lastPaymentTime?': ServerTimestampSchema.describe(
          'The most recent time of an approved payment for the customer.',
        ),
        'lifetimeRevenue?': CustomerLifetimeRevenueSchema,
        'paymentCount?': type('number.integer').describe(
          'The number of approved payments for the customer.',
        ),
        'paymentToken?': type('string').describe(
          'A write-only payment token; if supplied, it will be converted into a\npayment instrument and be set as the `defaultPaymentInstrument`. The\nvalue of this property will override the `defaultPaymentInstrument`\nin the case that both are supplied. The token may only be used once\nbefore it is expired.\n',
        ),
        'primaryAddress?': ContactObjectSchema,
        'revision?': type('number.integer').describe(
          'The number of times the customer data has been modified.\nThe revision is useful when analyzing webhook data to determine if the change takes precedence over the current representation.\n',
        ),
        'tags?': type(TagSchema).array().describe("A list of customer's tags."),
        'updatedTime?': ServerTimestampSchema.describe('The customer updated time.'),
        'websiteId?': ResourceIdSchema.describe("The website's ID."),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        targetCustomerId: type('string'),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'q?': type('string'),
      }),
    )
    .output(type(CustomerTimelineSchema).array()),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'customData?': type({}).describe(
          'Timeline custom event data. Used with `custom-event` type. Will be transformed to `extraData` two-column table in response.',
        ),
        'customEventType?': type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        )
          .or('null')
          .describe(
            'Timeline custom event type. Used with `custom-event` type. Must be defined using [Customer Timeline custom event API](#operation/PostCustomerTimelineCustomEventType).',
          ),
        'extraData?': TimelineExtraDataSchema,
        'message?': type('string').describe('The message that describes the message details.'),
        'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
        'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
          'Shows who or what triggered the Timeline message.',
        ),
        'type?': type
          .enumerated(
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
          )
          .describe('Timeline message type.'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: type('string'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: type('string'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'expand?': type('string'),
      }),
    )
    .output(type(InvoiceSchema).array()),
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
      type({
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'q?': type('string'),
        'expand?': type('string'),
      }),
    )
    .output(type(DisputeSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_embedded?': type(type(TransactionEmbedSchema).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          ),
        '_links?': type(type(type(SelfLinkSchema).or(TransactionLinkSchema)).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'acquirerReferenceNumber?': type('string').describe(
          "The dispute's acquirer reference number.",
        ),
        amount: type('number').describe('The dispute amount.'),
        'caseId?': type('string').describe('The case ID for the dispute.'),
        'category?': type(
          "'fraud' | 'unrecognized' | 'product-not-received' | 'product-unacceptable' | 'product-not-refunded' | 'duplicate' | 'subscription-canceled' | 'uncategorized'",
        ).describe("The dispute's category."),
        'createdTime?': ServerTimestampSchema.describe('Dispute created time.'),
        currency: CurrencyCodeSchema,
        'customerId?': type('string').describe("The dispute's customer ID."),
        'deadlineTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Dispute deadline time.'),
        postedTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Dispute posted time.'),
        'rawResponse?': type('string').describe('Dispute raw response from gateway.'),
        reasonCode: type
          .enumerated(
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
          )
          .describe("The dispute's reason code."),
        'resolvedTime?': ServerTimestampSchema.describe('Dispute resolved time.'),
        status: type(
          "'response-needed' | 'under-review' | 'forfeited' | 'won' | 'lost' | 'unknown'",
        ).describe("The dispute's status."),
        transactionId: type('string').describe("The dispute's transaction ID."),
        type: type(
          "'information-request' | 'first-chargeback' | 'second-chargeback' | 'arbitration' | 'fraud' | 'ethoca-alert' | 'verifi-alert'",
        ).describe("The dispute's type."),
        'updatedTime?': ServerTimestampSchema.describe('Dispute updated time.'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'q?': type('string'),
        'expand?': type('string'),
        'fields?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(FileSchema).array()),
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
    .input(type(FileCreateFromInlineSchema).or(FileCreateFromUrlSchema))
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(
          type(
            type(type(type(SelfLinkSchema).or(FileDownloadLinkSchema)).or(SignedLinkLinkSchema)).or(
              PermalinkLinkSchema,
            ),
          ).array(),
        )
          .and(type('unknown[] >= 3'))
          .describe('The links related to resource.'),
        'createdTime?': ServerTimestampSchema.describe('The upload date/time.'),
        'description?': type('string').describe('The File description.'),
        'extension?': type('string').describe('The File extension.'),
        'height?': type('number.integer').describe('Image height, applicable to images only.'),
        'isPublic?': type('boolean').describe(
          'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
        ),
        'mime?': type(
          "'image/png' | 'image/jpeg' | 'image/gif' | 'application/pdf' | 'audio/mpeg'",
        ).describe('The mime type.'),
        'name?': type('string').describe('Original File name.'),
        'sha1?': type('string').describe('Hash sum of the file.'),
        'size?': type('number.integer').describe('The File size in bytes.'),
        'tags?': type('string[]').describe('The tags list.'),
        'updatedTime?': ServerTimestampSchema.describe('The latest update date/time.'),
        'width?': type('number.integer').describe('Image width, applicable to images only.'),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'imageSize?': type('string').and(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/),
      }),
    )
    .output(type('string')),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        extension: type("'.png' | '.jpg' | '.gif'"),
      }),
    )
    .output(type('string')),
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
      type({
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'q?': type('string'),
        'expand?': type('string'),
      }),
    )
    .output(type(InvoiceSchema).array()),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'expand?': type('string'),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'dueTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Invoice due time. Will be set same as `issuedTime` if `null` or omitted.'),
        'issuedTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Invoice issued time. Will be issued immediately if `null` or omitted.'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'expand?': type('string'),
      }),
    )
    .output(type(InvoiceItemSchema).array()),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_embedded?': type(type(type(ProductEmbedSchema).or(PlanEmbedSchema)).array())
          .and(type('unknown[] >= 1'))
          .describe(
            'Any embedded objects available that are requested by the `expand` querystring parameter.',
          ),
        '_links?': type(type(type(SelfLinkSchema).or(ProductLinkSchema)).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'createdTime?': ServerTimestampSchema.describe('Invoice item created time.'),
        'description?': type('string').describe("Invoice item's description."),
        'discountAmount?': type('number').describe('Invoice item discount amount.'),
        'periodEndTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('End time.'),
        'periodNumber?': type('number.integer').describe(
          'Invoice item subscription order period number.',
        ),
        'periodStartTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Start time.'),
        'price?': type('number').describe("Invoice item's total price."),
        'productId?': ResourceIdSchema.describe("The product's ID."),
        'quantity?': type('number.integer').describe("Invoice item's quantity."),
        type: type("'debit' | 'credit'").describe("Invoice item's type."),
        unitPrice: type('number').describe("Invoice item's price."),
        'updatedTime?': ServerTimestampSchema.describe('Invoice item updated time.'),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'dueTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Invoice due time. Will be set as current date-time if `null` or omitted.'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'q?': type('string'),
      }),
    )
    .output(type(InvoiceTimelineSchema).array()),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'extraData?': TimelineExtraDataSchema,
        'message?': type('string').describe('The message that describes the message details.'),
        'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
        'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
          'Shows who or what triggered the Timeline event.',
        ),
        'type?': type
          .enumerated(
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
          )
          .describe('Timeline message type.'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: type('string'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: type('string'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'amount?': type('number').describe(
          "Amount which needs to be applied to the invoice. Can't be more than the transaction's amount. If omitted, the lesser of the transaction's unused amount or the invoice's amount due will be used.\n",
        ),
        transactionId: type('string').describe('Transaction to be applied to the invoice.'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(InvoiceTransactionAllocationSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(KycDocument2Schema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'message?': type('string').describe('The rejection message.'),
        'type?': type(
          "'document-unreadable' | 'document-expired' | 'document-not-matching' | 'underage-person' | 'other'",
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(KycRequestSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
  patchKycRequestsId: oc
    .route({
      method: 'PATCH',
      path: '/kyc-requests/{id}',
      tags: ['KYC Documents'],
      summary: 'Update a KYC request',
      description: 'Update a KYC request.',
      successDescription: 'KYC request was updated.',
    })
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(ResetPasswordTokenSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'q?': type('string'),
        'expand?': type('string'),
      }),
    )
    .output(type(PaymentCardSchema).array()),
  postPaymentCards: oc
    .route({
      method: 'POST',
      path: '/payment-cards',
      tags: ['Payment Cards'],
      summary: 'Create a Payment Card',
      description: 'Create a Payment Card.\n',
      successDescription: 'Payment Card was updated.',
    })
    .input(type(PaymentCardCreateTokenSchema).or(PaymentCardCreatePlainSchema))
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(PaymentCardSchema),
  putPaymentCardsId: oc
    .route({
      method: 'PUT',
      path: '/payment-cards/{id}',
      tags: ['Payment Cards'],
      summary: 'Create a payment card with predefined ID',
      successDescription: 'Payment card was updated.',
    })
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'billingAddress?': ContactObjectSchema.describe('The billing address.'),
        'customFields?': ResourceCustomFieldsSchema,
        'cvv?': type('string').describe("Card's cvv (card verification value)."),
        'expMonth?': type('number.integer').describe("Card's expiration month."),
        'expYear?': type('number.integer').describe("Card's expiration year."),
        'stickyGatewayAccountId?': ResourceIdSchema.describe('Sticky gateway account ID.'),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'q?': type('string'),
        'expand?': type('string'),
      }),
    )
    .output(type(PaymentInstrument2Schema).array()),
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
      type(
        type(type(PaymentInstrumentCreateTokenSchema).or(PaymentCardCreatePlainSchema)).or(
          BankAccountCreatePlainSchema,
        ),
      ).or(PayPalAccountSchema),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'q?': type('string'),
        'expand?': type('string'),
      }),
    )
    .output(type(PayPalAccountSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'q?': type('string'),
      }),
    )
    .output(type(PlanSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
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
      type({
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'q?': type('string'),
      }),
    )
    .output(type(ProductSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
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
      type({
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'q?': type('string'),
      }),
    )
    .output(type(SearchSchema).array()),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'q?': type('string'),
      }),
    )
    .output(type(ShippingZoneSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'countries?': type(
          type('string')
            .and(/^[A-Z]{2}$/)
            .describe('Country ISO Alpha-2 code.'),
        )
          .array()
          .describe(
            'Countries covered by the shipping zone. A country can only belong to one shipping zone (no overlapping).\nThis property can be empty or null to create a default shipping zone for countries that were not specified in other zones.\n',
          ),
        'createdTime?': ServerTimestampSchema.describe('The shipping zone created time.'),
        'isDefault?': type('unknown').describe('Is this Shipping Zone default.'),
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The shipping zone name.'),
        'rates?': type(
          PriceBasedShippingRateSchema.describe('Price based shipping rate instruction.'),
        )
          .array()
          .describe('Price-based shipping rate instructions.'),
        'updatedTime?': ServerTimestampSchema.describe('The shipping zone updated time.'),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(SubscriptionCancellationSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'appliedInvoiceId?': ResourceIdSchema.describe(
          'The identifier of the invoice where the cancellation fees or credits are applied.',
        ),
        'canceledBy?': type("'merchant' | 'customer'").describe('Who did the cancellation.'),
        'canceledTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The cancellation time (when the status is confirmed which is by default unless specified "draft").',
        ),
        churnTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The time when the subscription will be deactivated.'),
        'createdTime?': ServerTimestampSchema.describe(
          'The time of resource creation (when it is posted).',
        ),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Cancel reason description in free form.'),
        'lineItemSubtotal?': type('number').describe(
          "Subtotal of the line items which will be added after the subscription's cancellation.",
        ),
        'lineItems?': UpcomingInvoiceItemCollectionSchema.describe(
          'Items to be added to the new invoice. Proration item is generated and added automatically.',
        ),
        'prorated?': type('boolean').describe(
          "Defines if the customer gets a pro-rata credit for the time remaining between `churnTime` and\nsubscription's next renewal time.\n",
        ),
        'proratedInvoiceId?': ResourceIdSchema.describe(
          'Identifier of the invoice on which the cancellation proration is calculated.',
        ),
        'reason?': type(
          "'did-not-use' | 'did-not-want' | 'missing-features' | 'bugs-or-problems' | 'do-not-remember' | 'risk-warning' | 'contract-expired' | 'too-expensive' | 'other' | 'billing-failure'",
        ).describe('Cancellation reason.'),
        'status?': type("'draft' | 'confirmed' | 'completed' | 'revoked'").describe(
          '"draft" defines that the cancellation isn\'t applied on an invoice and subscription but\ncan be inspected to see the charge.\n"confirmed" will set a subscription to be canceled when the `churnTime` is reached.\n"completed" is a read-only status which is set by the system when the churnTime is reached.\nThe cancellation may not be changed or deleted when the status is "completed".\n',
        ),
        subscriptionId: ResourceIdSchema.describe('Identifier of the canceled subscription order.'),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(SubscriptionReactivationSchema).array()),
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'q?': type('string'),
        'expand?': type('string'),
      }),
    )
    .output(type(SubscriptionSchema).array()),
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
      type({
        'expand?': type('string'),
        'orderType?': type("'subscription-order' | 'one-time-order'").describe(
          'Specifies the type of order, a subscription or a one-time purchase.\n',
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'expand?': type('string'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'expand?': type('string'),
        'orderType?': type("'subscription-order' | 'one-time-order'").describe(
          'Specifies the type of order, a subscription or a one-time purchase.\n',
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'effectiveTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date from which the renewal time (for `reset` operations) and proration calculations are made.  If omitted, it will default to the current time.',
        ),
        items: type(
          type(
            type({
              plan: FlexiblePlanSchema,
              quantity: type('number.integer').describe(
                'Number of units of the product on the given plan.',
              ),
            }).describe(
              'A new set of items for the subscription. To remove an item, you include the items array without the items you wish to remove.',
            ),
          ).array(),
        ).and(type('unknown[] >= 1')),
        'keepTrial?': type('boolean').describe(
          "If set to true and the subscription order has an active trial, it will use that trial further. Works with 'retain' renewalPolicy only.",
        ),
        'preview?': type('boolean').describe(
          'If set to true, it will not change the subscription.  It allows for a way to preview the changes that would be made to a subscription.',
        ),
        prorated: type('boolean').describe(
          'Whether or not to give a pro rata credit for the amount of time remaining between the `effectiveTime` and the end of the current period.\nIn addition, if the `renewalTime` is retained (by setting the `renewalPolicy` to `retain`), then a pro rata debit will occur as well,\nfor the amount between the `effectiveTime` and the `renewalTime` as a percentage of the normal period size.\n',
        ),
        renewalPolicy: type("'reset' | 'retain'").describe(
          'The value determines whether the subscription retains its current `renewalTime` or resets it to a newly calculated `renewalTime`.',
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'transactionId?': ResourceIdSchema.describe(
          'If present, applies a payment to the invoice created.  If the payment is for the invoice total, it would be marked as paid.',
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'q?': type('string'),
      }),
    )
    .output(type(OrderTimelineSchema).array()),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'extraData?': TimelineExtraDataSchema,
        'message?': type('string').describe('The message that describes the message details.'),
        'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
        'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
          'Shows who or what triggered the Timeline message.',
        ),
        'type?': type
          .enumerated(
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
          )
          .describe('Timeline message type.'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: type('string'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: type('string'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'expand?': type('string'),
      }),
    )
    .output(type(InvoiceSchema).array()),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        invoiceId: type('string'),
        'dueTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Invoice due time. Will be set same as `issuedTime` if `null` or omitted.'),
        'issuedTime?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Invoice issued time. Will be issued immediately if `null` or omitted.'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'q?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type(TagSchema).array()),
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
    .input(type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) }))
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
    .input(type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) })),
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
      type({
        tag: type('string').and(/^[@~\-\.\w\s]+$/),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'createdTime?': ServerTimestampSchema.describe("The tag's created time."),
        'id?': ResourceIdSchema.describe("The tag's identifier string."),
        name: type('string')
          .and(/^[@~\-\.\w\s]+$/)
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The tag is unique name, which is case-insensitive.'),
        'updatedTime?': ServerTimestampSchema.describe("The tag's updated time."),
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
      type({
        tag: type('string').and(/^[@~\-\.\w\s]+$/),
        customerIds: type('string[]')
          .and(type('1 <= unknown[] <= 1000'))
          .describe('The list of customer IDs.'),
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
      type({
        tag: type('string').and(/^[@~\-\.\w\s]+$/),
        customerIds: type('string[]')
          .and(type('1 <= unknown[] <= 1000'))
          .describe('The list of customer IDs.'),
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
      type({
        tag: type('string').and(/^[@~\-\.\w\s]+$/),
        customerId: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      type({
        tag: type('string').and(/^[@~\-\.\w\s]+$/),
        customerId: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(CompositeTokenSchema).array()),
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
    .input(type({ token: type('string') }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
        'q?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'expand?': type('string'),
      }),
    )
    .output(type(TransactionSchema).array()),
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
    .input(type({ 'expand?': type('string') }))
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'expand?': type('string'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'customFields?': ResourceCustomFieldsSchema,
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
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        amount: type('number').describe('Refund amount.'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': type('string'),
      }),
    )
    .output(type(TransactionTimelineSchema).array()),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(type(SelfLinkSchema).array())
          .and(type('unknown[] >= 1'))
          .describe('The links related to resource.'),
        'extraData?': TimelineExtraDataSchema,
        'message?': type('string').describe('The message that describes the message details.'),
        'occurredTime?': ServerTimestampSchema.describe('Timeline message time.'),
        'triggeredBy?': type("'rebilly' | 'app' | 'direct-api'").describe(
          'Shows who or what triggered the Timeline message.',
        ),
        'type?': type
          .enumerated(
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
          )
          .describe('Timeline message type.'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: type('string'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        messageId: type('string'),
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
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'amount?': type('number').describe('The transaction amount.'),
        'currency?': CurrencyCodeSchema.describe('The transaction currency.'),
        result: type("'abandoned' | 'approved' | 'canceled' | 'declined'").describe(
          'Transaction result.',
        ),
      }),
    )
    .output(TransactionSchema),
}
