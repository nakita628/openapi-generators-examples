import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddressDeletionSchema,
  AddressEditableSchema,
  AddressSchema,
  AdrIdSchema,
  BankAccountBaseSchema,
  BankAccountSchema,
  BankDeletionSchema,
  BankIdSchema,
  BgDescriptionSchema,
  BgIdSchema,
  BillingGroupEditableSchema,
  BookletDeletionSchema,
  BookletIdSchema,
  BookletSchema,
  BuckslipDeletionSchema,
  BuckslipDescriptionSchema,
  BuckslipEditableSchema,
  BuckslipIdSchema,
  CampaignIdSchema,
  CampaignSchema,
  CampaignWritableSchema,
  CardDeletionSchema,
  CardDescriptionSchema,
  CardEditableSchema,
  CardIdSchema,
  CheckDeletionSchema,
  CheckSchema,
  ChkIdSchema,
  CmpIdSchema,
  CmpScheduleTypeSchema,
  CmpUseTypeSchema,
  CountSchema,
  CreativeWritableSchema,
  CrvIdSchema,
  DateFilterSchema,
  DomainDeleteSchema,
  DomainResponseSchema,
  DomainsResponseSchema,
  DomainsSchema,
  EngineSchema,
  ExIdSchema,
  FromAttributeSchema,
  IdentityValidationSchema,
  IdentityValidationWritableSchema,
  IntlVerificationSchema,
  IntlVerificationWritableSchema,
  IntlVerificationsPayloadSchema,
  IntlVerificationsSchema,
  LetterDeletionSchema,
  LetterSchema,
  LinkDeleteResponseSchema,
  LinkResponseSchema,
  LinkSingleSchema,
  LinksResponseSchema,
  ListSchema,
  LtrIdSchema,
  MailTypeSchema,
  MergeVariableColumnMappingSchema,
  MetadataSchema,
  MultipleComponentsSchema,
  NameSchema,
  OptionalAddressColumnMappingSchema,
  PostcardDeletionSchema,
  PostcardSchema,
  PostcardSizeSchema,
  PscIdSchema,
  RedirectLinkSchema,
  RequiredAddressColumnMappingSchema,
  ResPrfIdSchema,
  ResourceDescriptionSchema,
  ResourceProofEditableSchema,
  ResponseSchema,
  ReverseGeocodeSchema,
  SelfMailerDeletionSchema,
  SelfMailerSchema,
  SelfMailerSizeSchema,
  SendDateSchema,
  SfmIdSchema,
  SnapPackDeletionSchema,
  SnapPackIdSchema,
  SnapPackSchema,
  StatusSchema,
  TemplateDeletionSchema,
  TemplateHtmlSchema,
  TemplateRequiredVarsSchema,
  TemplateSchema,
  TemplateVersionDeletionSchema,
  TemplateVersionSchema,
  TemplateWritableSchema,
  TmplIdSchema,
  UplIdSchema,
  UploadCreateExportSchema,
  UploadFileSchema,
  UploadSchema,
  UploadWritableSchema,
  UploadsMetadataSchema,
  UsAutocompletionsSchema,
  UsVerificationSchema,
  UsVerificationsSchema,
  UspsCampaignIdSchema,
  VrsnIdSchema,
  Zip5Schema,
  ZipSchema,
} from './components'

export const contract = {
  getAccounts: oc.route({
    method: 'GET',
    path: '/accounts',
    tags: ['Accounts', 'Lob Credits'],
    summary: 'Get Lob Credits Balance',
    description: "Returns the account's current balance of Lob Credits.",
    successDescription: 'Returns a lob_credits_balance object.',
  }),
  getAddresses: oc
    .route({
      method: 'GET',
      path: '/addresses',
      tags: ['Addresses'],
      summary: 'List',
      description:
        'Returns a list of your addresses. The addresses are returned sorted by creation date, with the most recently created addresses appearing first.',
      successDescription:
        'A dictionary with a data property that contains an array of up to `limit` addresses. Each entry in the array is a separate address object. The previous and next page of address entries can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more addresses are available beyond the current set of returned results, the `next_url` field will be empty.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(AddressSchema), v.description('list of addresses')) }),
        ),
      ]),
    ),
  postAddresses: oc
    .route({
      method: 'POST',
      path: '/addresses',
      tags: ['Addresses'],
      summary: 'Create',
      description: 'Creates a new address given information',
      successDescription: 'Echos the writable fields of a newly created address object.',
    })
    .input(AddressEditableSchema)
    .output(AddressSchema),
  getAddressesAdrId: oc
    .route({
      method: 'GET',
      path: '/addresses/{adr_id}',
      tags: ['Addresses'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing address. You need only supply the unique identifier that was returned upon address creation.',
      successDescription: 'Returns an address object if a valid identifier was provided.',
    })
    .input(v.object({ adr_id: AdrIdSchema }))
    .output(AddressSchema),
  deleteAddressesAdrId: oc
    .route({
      method: 'DELETE',
      path: '/addresses/{adr_id}',
      tags: ['Addresses'],
      summary: 'Delete',
      description:
        'Deletes the details of an existing address. You need only supply the unique identifier that was returned upon address creation.',
      successDescription: 'Deleted',
    })
    .input(v.object({ adr_id: AdrIdSchema }))
    .output(AddressDeletionSchema),
  postBankAccountsBankIdVerify: oc
    .route({
      method: 'POST',
      path: '/bank_accounts/{bank_id}/verify',
      tags: ['Bank Accounts'],
      summary: 'Verify',
      description:
        "Verify a bank account in order to create a check.\n\nCheck the `microdeposit_type` field returned by `GET /v1/bank_accounts/:id` to determine which parameter to submit:\n- `amounts` — provide the two microdeposit amounts (in cents) that appeared\n  in the bank account statement.\n\n- `descriptor_code` — provide the 6-character code (beginning with `SM`)\n  from the bank statement descriptor of the single $0.01 microdeposit.\n\n\nSubmitting the wrong parameter type for the account's `microdeposit_type` will return an error.",
      successDescription: 'Returns a bank_account object',
    })
    .input(v.object({ bank_id: BankIdSchema })),
  getBankAccountsBankId: oc
    .route({
      method: 'GET',
      path: '/bank_accounts/{bank_id}',
      tags: ['Bank Accounts'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing bank account. You need only supply the unique bank account identifier that was returned upon bank account creation.',
      successDescription: 'Returns a bank account object',
    })
    .input(v.object({ bank_id: BankIdSchema })),
  deleteBankAccountsBankId: oc
    .route({
      method: 'DELETE',
      path: '/bank_accounts/{bank_id}',
      tags: ['Bank Accounts'],
      summary: 'Delete',
      description: 'Permanently deletes a bank account. It cannot be undone.',
      successDescription: 'Deleted',
    })
    .input(v.object({ bank_id: BankIdSchema }))
    .output(BankDeletionSchema),
  getBankAccounts: oc
    .route({
      method: 'GET',
      path: '/bank_accounts',
      tags: ['Bank Accounts'],
      summary: 'List',
      description:
        'Returns a list of your bank accounts. The bank accounts are returned sorted by creation date, with the most recently created bank accounts appearing first.',
      successDescription:
        'A dictionary with a data property that contains an array of up to `limit` bank_accounts. Each entry in the array is a separate bank_account. The previous and next page of bank_accounts can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more bank_accounts are available beyond the current set of returned results, the `next_url` field will be empty.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({
            data: v.pipe(v.array(BankAccountSchema), v.description('list of bank_accounts')),
          }),
        ),
      ]),
    ),
  postBankAccounts: oc
    .route({
      method: 'POST',
      path: '/bank_accounts',
      tags: ['Bank Accounts'],
      summary: 'Create',
      description:
        'Creates a new bank account with the provided properties. Bank accounts created in live mode will need to be verified via micro deposits before being able to send live checks. The deposits will appear in the bank account in 2-3 business days and have the description "VERIFICATION".',
      successDescription: 'Returns a bank_account object',
    })
    .input(BankAccountBaseSchema),
  getBillingGroupsBgId: oc
    .route({
      method: 'GET',
      path: '/billing_groups/{bg_id}',
      tags: ['Billing Groups'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing billing_group. You need only supply the unique billing_group identifier that was returned upon billing_group creation.',
      successDescription: 'Returns a billing_group object.',
    })
    .input(v.object({ bg_id: BgIdSchema })),
  postBillingGroupsBgId: oc
    .route({
      method: 'POST',
      path: '/billing_groups/{bg_id}',
      tags: ['Billing Groups'],
      summary: 'Update',
      description: 'Updates all editable attributes of the billing_group with the given id.',
      successDescription: 'Returns a billing group object',
    })
    .input(
      v.object({
        bg_id: BgIdSchema,
        description: v.optional(BgDescriptionSchema),
        name: v.optional(NameSchema),
      }),
    ),
  getBillingGroups: oc
    .route({
      method: 'GET',
      path: '/billing_groups',
      tags: ['Billing Groups'],
      summary: 'List',
      description:
        'Returns a list of your billing_groups. The billing_groups are returned sorted by creation date, with the most recently created billing_groups appearing first.',
      successDescription: 'Returns a list of billing_groups.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        date_modified: v.optional(DateFilterSchema),
        sort_by: v.optional(
          v.intersect([
            v.partial(
              v.object({
                date_created: v.picklist(['asc', 'desc']),
                date_modified: v.picklist(['asc', 'desc']),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
      }),
    ),
  postBillingGroups: oc
    .route({
      method: 'POST',
      path: '/billing_groups',
      tags: ['Billing Groups'],
      summary: 'Create',
      description: 'Creates a new billing_group with the provided properties.',
      successDescription: 'Returns a billing group object',
    })
    .input(BillingGroupEditableSchema),
  getBookletsBookletId: oc
    .route({
      method: 'GET',
      path: '/booklets/{booklet_id}',
      tags: ['Booklets'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing booklet. You need to only supply the unique booklet identifier that was returned upon booklet creation.',
      successDescription: 'Returns a booklet object',
    })
    .input(v.object({ booklet_id: BookletIdSchema })),
  deleteBookletsBookletId: oc
    .route({
      method: 'DELETE',
      path: '/booklets/{booklet_id}',
      tags: ['Booklets'],
      summary: 'Delete',
      description:
        "Completely removes a booklet from production. This can only be done if the booklet's `send_date` has not yet passed. If the booklet is successfully canceled, you will not be charged for it.",
      successDescription: 'Deleted',
    })
    .input(v.object({ booklet_id: BookletIdSchema }))
    .output(BookletDeletionSchema),
  getBooklets: oc
    .route({
      method: 'GET',
      path: '/booklets',
      tags: ['Booklets'],
      summary: 'List',
      description:
        'Returns a list of your booklets. The booklets are returned sorted by creation date, with the most recently created booklets appearing first.',
      successDescription:
        'A dictionary with a data property that contains an array of up to `limit` booklets. Each entry in the array is a separate booklet. The previous and next page of booklets can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more booklets are available beyond the current set of returned results, the `next_url` field will be empty.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
        send_date: v.optional(SendDateSchema),
        mail_type: v.optional(MailTypeSchema),
        sort_by: v.optional(
          v.intersect([
            v.partial(
              v.object({
                date_created: v.picklist(['asc', 'desc']),
                send_date: v.picklist(['asc', 'desc']),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        campaign_id: v.optional(CampaignIdSchema),
        status: v.optional(StatusSchema),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(BookletSchema), v.description('list of booklets')) }),
        ),
      ]),
    ),
  postBooklets: oc
    .route({
      method: 'POST',
      path: '/booklets',
      tags: ['Booklets'],
      summary: 'Create',
      description: 'Creates a new booklet.',
      successDescription: 'Returns a booklet object',
    })
    .input(
      v.object({
        idempotency_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        ),
      }),
    ),
  getBuckslips: oc
    .route({
      method: 'GET',
      path: '/buckslips',
      tags: ['Buckslips'],
      summary: 'List',
      description:
        'Returns a list of your buckslips. The buckslips are returned sorted by creation date, with the most recently created buckslips appearing first.',
      successDescription: 'Returns a list of buckslip objects',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
  postBuckslips: oc
    .route({
      method: 'POST',
      path: '/buckslips',
      tags: ['Buckslips'],
      summary: 'Create',
      description: 'Creates a new buckslip given information',
      successDescription: 'Buckslip created successfully',
    })
    .input(BuckslipEditableSchema),
  getBuckslipsBuckslipId: oc
    .route({
      method: 'GET',
      path: '/buckslips/{buckslip_id}',
      tags: ['Buckslips'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing buckslip. You need only supply the unique customer identifier that was returned upon buckslip creation.',
      successDescription: 'Returns a buckslip object',
    })
    .input(v.object({ buckslip_id: BuckslipIdSchema })),
  deleteBuckslipsBuckslipId: oc
    .route({
      method: 'DELETE',
      path: '/buckslips/{buckslip_id}',
      tags: ['Buckslips'],
      summary: 'Delete',
      description:
        'Delete an existing buckslip. You need only supply the unique identifier that was returned upon buckslip creation.',
      successDescription: 'Deleted the buckslip',
    })
    .input(v.object({ buckslip_id: BuckslipIdSchema }))
    .output(BuckslipDeletionSchema),
  patchBuckslipsBuckslipId: oc
    .route({
      method: 'PATCH',
      path: '/buckslips/{buckslip_id}',
      tags: ['Buckslips'],
      summary: 'Update',
      description:
        'Update the details of an existing buckslip. You need only supply the unique identifier that was returned upon buckslip creation.',
      successDescription: 'Returns a buckslip object',
    })
    .input(
      v.object({
        buckslip_id: BuckslipIdSchema,
        description: v.optional(BuckslipDescriptionSchema),
        auto_reorder: v.optional(v.pipe(v.boolean(), v.description('Allows for auto reordering'))),
        reorder_quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(5000), v.maxValue(10000000)),
            v.description(
              'The quantity of items to be reordered (only required when auto_reorder is true).',
            ),
          ),
        ),
      }),
    ),
  getBuckslipsBuckslipIdOrders: oc
    .route({
      method: 'GET',
      path: '/buckslips/{buckslip_id}/orders',
      tags: ['Buckslip Orders'],
      summary: 'Retrieve',
      description: 'Retrieves the buckslip orders associated with the given buckslip id.',
      successDescription: 'Returns the buckslip orders associated with the given buckslip id',
    })
    .input(
      v.object({
        buckslip_id: BuckslipIdSchema,
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    ),
  postBuckslipsBuckslipIdOrders: oc
    .route({
      method: 'POST',
      path: '/buckslips/{buckslip_id}/orders',
      tags: ['Buckslip Orders'],
      summary: 'Create',
      description: 'Creates a new buckslip order given information',
      successDescription: 'Buckslip order created successfully',
    })
    .input(
      v.object({
        buckslip_id: BuckslipIdSchema,
        quantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(5000), v.maxValue(10000000)),
          v.description('The quantity of buckslips in the order (minimum 5,000).'),
        ),
      }),
    ),
  postBulkUsVerifications: oc
    .route({
      method: 'POST',
      path: '/bulk/us_verifications',
      tags: ['US Verifications'],
      summary: 'Bulk Verify',
      description:
        'Verify a list of US or US territory addresses _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
      successDescription: 'Returns a list of US verification objects.',
    })
    .input(
      v.object({
        case: v.optional(v.optional(v.picklist(['upper', 'proper']), 'upper')),
        addresses: v.pipe(v.array(MultipleComponentsSchema), v.minLength(1), v.maxLength(20)),
      }),
    )
    .output(UsVerificationsSchema),
  postBulkIntlVerifications: oc
    .route({
      method: 'POST',
      path: '/bulk/intl_verifications',
      tags: ['Intl Verifications'],
      summary: 'Bulk Verify',
      description:
        'Verify a list of international (except US or US territories) address _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
      successDescription: 'Returns an array of international verification objects.',
    })
    .input(IntlVerificationsPayloadSchema)
    .output(IntlVerificationsSchema),
  getCampaigns: oc
    .route({
      method: 'GET',
      path: '/campaigns',
      tags: ['Campaigns'],
      summary: 'List',
      description:
        'Returns a list of your campaigns. The campaigns are returned sorted by creation date, with the most recently created campaigns appearing first.',
      successDescription:
        'A dictionary with a data property that contains an array of up to `limit` campaigns. Each entry in the array is a separate campaign. The previous and next page of campaigns can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more campaigns are available beyond the current set of returned results, the `next_url` field will be empty.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(CampaignSchema), v.description('list of campaigns')) }),
        ),
      ]),
    ),
  postCampaigns: oc
    .route({
      method: 'POST',
      path: '/campaigns',
      tags: ['Campaigns'],
      summary: 'Create',
      description:
        'Creates a new campaign with the provided properties. See how to launch your first campaign [here](https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/launch-your-first-campaign).',
      successDescription: 'Campaign created successfully',
    })
    .input(CampaignWritableSchema),
  getCampaignsCmpId: oc
    .route({
      method: 'GET',
      path: '/campaigns/{cmp_id}',
      tags: ['Campaigns'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing campaign. You need only supply the unique campaign identifier that was returned upon campaign creation.',
      successDescription: 'Returns a campaign object',
    })
    .input(v.object({ cmp_id: CmpIdSchema })),
  deleteCampaignsCmpId: oc
    .route({
      method: 'DELETE',
      path: '/campaigns/{cmp_id}',
      tags: ['Campaigns'],
      summary: 'Delete',
      description:
        "Delete an existing campaign. You need only supply the unique identifier that was returned upon campaign creation. Deleting a campaign also deletes any associated mail pieces that have been created but not sent. A campaign's `send_date` matches its associated mail pieces' `send_date`s.",
      successDescription: 'Deleted the campaign.',
    })
    .input(v.object({ cmp_id: CmpIdSchema }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            id: CmpIdSchema,
            deleted: v.pipe(
              v.boolean(),
              v.description('True if the resource has been successfully deleted.'),
            ),
          }),
        ),
        v.description(
          "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
        ),
      ),
    ),
  patchCampaignsCmpId: oc
    .route({
      method: 'PATCH',
      path: '/campaigns/{cmp_id}',
      tags: ['Campaigns'],
      summary: 'Update',
      description:
        'Update the details of an existing campaign. You need only supply the unique identifier that was returned upon campaign creation.',
      successDescription: 'Returns a campaign object',
    })
    .input(
      v.object({
        cmp_id: CmpIdSchema,
        name: v.optional(v.string()),
        description: v.optional(ResourceDescriptionSchema),
        schedule_type: v.optional(CmpScheduleTypeSchema),
        target_delivery_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
            ),
          ),
        ),
        send_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
            ),
          ),
        ),
        cancel_window_campaign_minutes: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('A window, in minutes, within which the campaign can be canceled.'),
          ),
        ),
        metadata: v.optional(MetadataSchema),
        is_draft: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
            ),
          ),
        ),
        use_type: v.optional(CmpUseTypeSchema),
        auto_cancel_if_ncoa: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
            ),
          ),
        ),
      }),
    ),
  postCampaignsCmpIdSend: oc
    .route({
      method: 'POST',
      path: '/campaigns/{cmp_id}/send',
      tags: ['Campaigns'],
      summary: 'Send Campaign',
      description:
        'Sends a campaign. You need only supply the unique campaign identifier that was returned upon campaign creation.',
      successDescription: 'Returns a campaign object',
    })
    .input(v.object({ cmp_id: CmpIdSchema })),
  getCards: oc
    .route({
      method: 'GET',
      path: '/cards',
      tags: ['Cards'],
      summary: 'List',
      description:
        'Returns a list of your cards. The cards are returned sorted by creation date, with the most recently created addresses appearing first.',
      successDescription: 'Returns a list of card objects',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
  postCards: oc
    .route({
      method: 'POST',
      path: '/cards',
      tags: ['Cards'],
      summary: 'Create',
      description: 'Creates a new card given information',
      successDescription: 'Card created successfully',
    })
    .input(CardEditableSchema),
  getCardsCardId: oc
    .route({
      method: 'GET',
      path: '/cards/{card_id}',
      tags: ['Cards'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing card. You need only supply the unique customer identifier that was returned upon card creation.',
      successDescription: 'Returns a card object',
    })
    .input(v.object({ card_id: CardIdSchema })),
  postCardsCardId: oc
    .route({
      method: 'POST',
      path: '/cards/{card_id}',
      tags: ['Cards'],
      summary: 'Update',
      description:
        'Update the details of an existing card. You need only supply the unique identifier that was returned upon card creation.',
      successDescription: 'Returns a card object',
    })
    .input(
      v.object({
        card_id: CardIdSchema,
        description: v.optional(CardDescriptionSchema),
        auto_reorder: v.optional(v.pipe(v.boolean(), v.description('Allows for auto reordering'))),
        reorder_quantity: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(10000), v.maxValue(10000000)),
            v.description(
              'The quantity of items to be reordered (only required when auto_reorder is true).',
            ),
          ),
        ),
      }),
    ),
  deleteCardsCardId: oc
    .route({
      method: 'DELETE',
      path: '/cards/{card_id}',
      tags: ['Cards'],
      summary: 'Delete',
      description:
        'Delete an existing card. You need only supply the unique identifier that was returned upon card creation.',
      successDescription: 'Deleted the card',
    })
    .input(v.object({ card_id: CardIdSchema }))
    .output(CardDeletionSchema),
  getCardsCardIdOrders: oc
    .route({
      method: 'GET',
      path: '/cards/{card_id}/orders',
      tags: ['Card Orders'],
      summary: 'Retrieve',
      description: 'Retrieves the card orders associated with the given card id.',
      successDescription: 'Returns the card orders associated with the given card id',
    })
    .input(
      v.object({
        card_id: CardIdSchema,
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    ),
  postCardsCardIdOrders: oc
    .route({
      method: 'POST',
      path: '/cards/{card_id}/orders',
      tags: ['Card Orders'],
      summary: 'Create',
      description: 'Creates a new card order given information',
      successDescription: 'Card order created successfully',
    })
    .input(
      v.object({
        card_id: CardIdSchema,
        quantity: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(10000), v.maxValue(10000000)),
          v.description('The quantity of cards in the order (minimum 10,000).'),
        ),
      }),
    ),
  getChecks: oc
    .route({
      method: 'GET',
      path: '/checks',
      tags: ['Checks'],
      summary: 'List',
      description:
        'Returns a list of your checks. The checks are returned sorted by creation date, with the most recently created checks appearing first.',
      successDescription:
        'A dictionary with a data property that contains an array of up to `limit` checks. Each entry in the array is a separate check. The previous and next page of checks can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more checks are available beyond the current set of returned results, the `next_url` field will be empty.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
        scheduled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        send_date: v.optional(SendDateSchema),
        mail_type: v.optional(MailTypeSchema),
        sort_by: v.optional(
          v.intersect([
            v.partial(
              v.object({
                date_created: v.picklist(['asc', 'desc']),
                send_date: v.picklist(['asc', 'desc']),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        status: v.optional(StatusSchema),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(CheckSchema), v.description('list of checks')) }),
        ),
      ]),
    ),
  postChecks: oc
    .route({
      method: 'POST',
      path: '/checks',
      tags: ['Checks'],
      summary: 'Create',
      description: 'Creates a new check with the provided properties.',
      successDescription: 'Returns a check object',
    })
    .input(
      v.object({
        idempotency_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        ),
      }),
    ),
  getChecksChkId: oc
    .route({
      method: 'GET',
      path: '/checks/{chk_id}',
      tags: ['Checks'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing check. You need only supply the unique check identifier that was returned upon check creation.',
      successDescription: 'Returns a check object',
    })
    .input(v.object({ chk_id: ChkIdSchema })),
  deleteChecksChkId: oc
    .route({
      method: 'DELETE',
      path: '/checks/{chk_id}',
      tags: ['Checks'],
      summary: 'Cancel',
      description:
        'Completely removes a check from production. This can only be done if the check has a `send_date` and the `send_date` has not yet passed. If the check is successfully canceled, you will not be charged for it. Read more on [cancellation windows](#section/Cancellation-Windows) and [scheduling](#section/Scheduled-Mailings). Scheduling and cancellation is a premium feature. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
      successDescription: 'Deleted',
    })
    .input(v.object({ chk_id: ChkIdSchema }))
    .output(CheckDeletionSchema),
  postCreatives: oc
    .route({
      method: 'POST',
      path: '/creatives',
      tags: ['Creatives'],
      summary: 'Create',
      description: 'Creates a new creative with the provided properties',
      successDescription: 'Creative created successfully',
    })
    .input(CreativeWritableSchema),
  getCreativesCrvId: oc
    .route({
      method: 'GET',
      path: '/creatives/{crv_id}',
      tags: ['Creatives'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing creative. You need only supply the unique creative identifier that was returned upon creative creation.',
      successDescription: 'Returns a creative object',
    })
    .input(v.object({ crv_id: CrvIdSchema })),
  patchCreativesCrvId: oc
    .route({
      method: 'PATCH',
      path: '/creatives/{crv_id}',
      tags: ['Creatives'],
      summary: 'Update',
      description:
        'Update the details of an existing creative. You need only supply the unique identifier that was returned upon creative creation.',
      successDescription: 'Returns a creative object',
    })
    .input(
      v.object({
        crv_id: CrvIdSchema,
        from: v.optional(FromAttributeSchema),
        description: v.optional(ResourceDescriptionSchema),
        metadata: v.optional(MetadataSchema),
      }),
    ),
  postIdentityValidation: oc
    .route({
      method: 'POST',
      path: '/identity_validation',
      tags: ['Identity Validation'],
      summary: 'Identity Validation',
      description: 'Validates whether a given name is associated with an address.',
      successDescription: 'Returns the likelihood a given name is associated with an address.',
    })
    .input(IdentityValidationWritableSchema)
    .output(IdentityValidationSchema),
  getInformedDeliveryCampaigns: oc
    .route({
      method: 'GET',
      path: '/informed_delivery_campaigns',
      tags: ['Informed Delivery Campaign'],
      summary: 'List',
      description: 'List Informed Delivery campaigns',
      successDescription:
        'A dictionary with a data property that contains an array of up to `limit` Informed Delivery campaigns. Each entry in the array is a separate campaign. The previous and next page of campaigns can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more campaigns are available beyond the current set of returned results, the `next_url` field will be empty.',
    })
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(ResponseSchema),
              v.description('list of Informed Delivery campaigns'),
            ),
          }),
        ),
      ]),
    ),
  postInformedDeliveryCampaigns: oc.route({
    method: 'POST',
    path: '/informed_delivery_campaigns',
    tags: ['Informed Delivery Campaign'],
    summary: 'Create',
    description: 'Creates a new Informed Delivery campaign',
    successDescription: 'Creative created successfully',
  }),
  getInformedDeliveryCampaignsUspsCampaignId: oc
    .route({
      method: 'GET',
      path: '/informed_delivery_campaigns/{usps_campaign_id}',
      tags: ['Informed Delivery Campaign'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing Informed Delivery campaign. You need only supply the `usps_campaign_id` returned in the campaign creation request.',
      successDescription: 'Returns a informed delivery campaign object',
    })
    .input(v.object({ usps_campaign_id: UspsCampaignIdSchema })),
  patchInformedDeliveryCampaignsUspsCampaignId: oc
    .route({
      method: 'PATCH',
      path: '/informed_delivery_campaigns/{usps_campaign_id}',
      tags: ['Informed Delivery Campaign'],
      summary: 'Update',
      description:
        'Update the details of an existing Informed Delivery campaign.<br> **NOTE:** you can only update a campaign in the `pending_approval` status.',
      successDescription: 'Returns an Informed Delivery campaign object',
    })
    .input(v.object({ usps_campaign_id: UspsCampaignIdSchema })),
  postIntlVerifications: oc
    .route({
      method: 'POST',
      path: '/intl_verifications',
      tags: ['Intl Verifications'],
      summary: 'Single Verify',
      description:
        'Verify an international (except US or US territories) address _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
      successDescription: 'Returns an international verification object.',
    })
    .input(IntlVerificationWritableSchema)
    .output(IntlVerificationSchema),
  getLettersLtrId: oc
    .route({
      method: 'GET',
      path: '/letters/{ltr_id}',
      tags: ['Letters'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing letter. You need only supply the unique letter identifier that was returned upon letter creation.',
      successDescription: 'Returns a letter object',
    })
    .input(v.object({ ltr_id: LtrIdSchema })),
  deleteLettersLtrId: oc
    .route({
      method: 'DELETE',
      path: '/letters/{ltr_id}',
      tags: ['Letters'],
      summary: 'Cancel',
      description:
        'Completely removes a letter from production. This can only be done if the letter has a `send_date` and the `send_date` has not yet passed. If the letter is successfully canceled, you will not be charged for it. Read more on [cancellation windows](#section/Cancellation-Windows) and [scheduling](#section/Scheduled-Mailings). Scheduling and cancellation is a premium feature. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
      successDescription: 'Deleted',
    })
    .input(v.object({ ltr_id: LtrIdSchema }))
    .output(LetterDeletionSchema),
  getLetters: oc
    .route({
      method: 'GET',
      path: '/letters',
      tags: ['Letters'],
      summary: 'List',
      description:
        'Returns a list of your letters. The letters are returned sorted by creation date, with the most recently created letters appearing first.',
      successDescription:
        'A dictionary with a data property that contains an array of up to `limit` letters. Each entry in the array is a separate letter. The previous and next page of letters can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more letters are available beyond the current set of returned results, the `next_url` field will be empty.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
        campaign_id: v.optional(CampaignIdSchema),
        status: v.optional(StatusSchema),
        color: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        scheduled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        send_date: v.optional(SendDateSchema),
        mail_type: v.optional(MailTypeSchema),
        sort_by: v.optional(
          v.intersect([
            v.partial(
              v.object({
                date_created: v.picklist(['asc', 'desc']),
                send_date: v.picklist(['asc', 'desc']),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(LetterSchema), v.description('list of letters')) }),
        ),
      ]),
    ),
  postLetters: oc
    .route({
      method: 'POST',
      path: '/letters',
      tags: ['Letters'],
      summary: 'Create',
      description: 'Creates a new letter given information',
      successDescription: 'Returns a letter object',
    })
    .input(
      v.object({
        idempotency_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        ),
      }),
    ),
  getPostcardsPscId: oc
    .route({
      method: 'GET',
      path: '/postcards/{psc_id}',
      tags: ['Postcards'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing postcard. You need only supply the unique customer identifier that was returned upon postcard creation.',
      successDescription: 'Returns a postcard object',
    })
    .input(v.object({ psc_id: PscIdSchema })),
  deletePostcardsPscId: oc
    .route({
      method: 'DELETE',
      path: '/postcards/{psc_id}',
      tags: ['Postcards'],
      summary: 'Cancel',
      description:
        'Completely removes a postcard from production. This can only be done if the postcard has a `send_date` and the `send_date` has not yet passed. If the postcard is successfully canceled, you will not be charged for it. Read more on [cancellation windows](#section/Cancellation-Windows) and [scheduling](#section/Scheduled-Mailings). Scheduling and cancellation is a premium feature. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
      successDescription: 'Deleted',
    })
    .input(v.object({ psc_id: PscIdSchema }))
    .output(PostcardDeletionSchema),
  getPostcards: oc
    .route({
      method: 'GET',
      path: '/postcards',
      tags: ['Postcards'],
      summary: 'List',
      description:
        'Returns a list of your postcards. The addresses are returned sorted by creation date, with the most recently created addresses appearing first.',
      successDescription:
        'A dictionary with a data property that contains an array of up to `limit` postcards. Each entry in the array is a separate postcard. The previous and next page of postcards can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more postcards are available beyond the current set of returned results, the `next_url` field will be empty.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
        campaign_id: v.optional(CampaignIdSchema),
        status: v.optional(StatusSchema),
        size: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PostcardSizeSchema),
          ),
        ),
        scheduled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        send_date: v.optional(SendDateSchema),
        mail_type: v.optional(MailTypeSchema),
        sort_by: v.optional(
          v.intersect([
            v.partial(
              v.object({
                date_created: v.picklist(['asc', 'desc']),
                send_date: v.picklist(['asc', 'desc']),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(PostcardSchema), v.description('list of postcards')) }),
        ),
      ]),
    ),
  postPostcards: oc
    .route({
      method: 'POST',
      path: '/postcards',
      tags: ['Postcards'],
      summary: 'Create',
      description: 'Creates a new postcard given information',
      successDescription: 'Returns a postcard object',
    })
    .input(
      v.object({
        idempotency_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        ),
      }),
    ),
  getQrCodeAnalytics: oc
    .route({
      method: 'GET',
      path: '/qr_code_analytics',
      tags: ['QR Codes'],
      summary: 'List',
      description:
        'Returns a list of your QR codes. The QR codes are returned sorted by scan date, with the most recently scanned QR codes appearing first.',
      successDescription: 'Returns a list of QR Codes and their analytics.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        scanned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        resource_ids: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.any()),
              v.maxLength(100),
            ),
            [],
          ),
        ),
      }),
    ),
  getDomainsDomainId: oc
    .route({
      method: 'GET',
      path: '/domains/{domain_id}',
      tags: ['URL Shortener'],
      summary: 'Retrieve a domain',
      description: 'Retrieve details for a single domain.',
      successDescription: 'Returns domain related details.',
    })
    .input(v.object({ domain_id: v.string() }))
    .output(DomainResponseSchema),
  deleteDomainsDomainId: oc
    .route({
      method: 'DELETE',
      path: '/domains/{domain_id}',
      tags: ['URL Shortener'],
      summary: 'Delete a Domain',
      description:
        'Delete a registered domain. This operation can only be performed if all associated links with the domain are deleted.',
      successDescription: 'Returns the deleted link object.',
    })
    .input(v.object({ domain_id: v.string() }))
    .output(DomainDeleteSchema),
  getDomains: oc
    .route({
      method: 'GET',
      path: '/domains',
      tags: ['URL Shortener'],
      summary: 'List all domains',
      description: 'Retrieve a list of all created domains.',
      successDescription: 'Returns a list of all domains.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        status: v.optional(v.picklist(['configured', 'not_configured'])),
      }),
    )
    .output(DomainsResponseSchema),
  postDomains: oc
    .route({
      method: 'POST',
      path: '/domains',
      tags: ['URL Shortener'],
      summary: 'Create Domain',
      description: 'Add a new custom domain that can be used to create custom links.',
      successDescription: 'Returns a domain object with details.',
    })
    .input(DomainsSchema)
    .output(DomainResponseSchema),
  getLinksLinkId: oc
    .route({
      method: 'GET',
      path: '/links/{link_id}',
      tags: ['URL Shortener'],
      summary: 'Retrieve a link',
      description: 'Retrieves a single shortened link.',
      successDescription: 'Returns a single link.',
    })
    .input(v.object({ link_id: v.string() }))
    .output(LinkResponseSchema),
  deleteLinksLinkId: oc
    .route({
      method: 'DELETE',
      path: '/links/{link_id}',
      tags: ['URL Shortener'],
      summary: 'Delete Link',
      description: 'Delete the shortened link.',
      successDescription: 'Returns the deleted short link object',
    })
    .input(v.object({ link_id: v.string() }))
    .output(LinkDeleteResponseSchema),
  patchLinksLinkId: oc
    .route({
      method: 'PATCH',
      path: '/links/{link_id}',
      tags: ['URL Shortener'],
      summary: 'Update a Link',
      description: 'Update any of the properties of a shortened link.',
      successDescription: 'Returns the updated link.',
    })
    .input(
      v.object({
        link_id: v.string(),
        title: v.optional(v.pipe(v.string(), v.description('The title of the URL.'))),
        redirect_link: RedirectLinkSchema,
        metadata: v.optional(MetadataSchema),
      }),
    )
    .output(LinkResponseSchema),
  getLinks: oc
    .route({
      method: 'GET',
      path: '/links',
      tags: ['URL Shortener'],
      summary: 'List all links',
      description:
        'Retrieves a list of shortened links. The list is sorted by  creation date, with the most recently created appearing first.',
      successDescription: 'Returns the deleted link object.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        campaign_id: v.optional(CampaignIdSchema),
        domain_id: v.optional(v.pipe(v.string(), v.regex(/^(dom)_[a-zA-Z0-9]+$/))),
      }),
    )
    .output(LinksResponseSchema),
  postLinks: oc
    .route({
      method: 'POST',
      path: '/links',
      tags: ['URL Shortener'],
      summary: 'Create Link',
      description:
        "Given a long URL, shorten your URL either by using a custom domain or Lob's own short domain.",
      successDescription: 'Returns a successfully created link.',
    })
    .input(LinkSingleSchema)
    .output(LinkResponseSchema),
  getResourceProofsResPrfId: oc
    .route({
      method: 'GET',
      path: '/resource_proofs/{res_prf_id}',
      tags: ['Resource Proofs'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing resource proof. You need only supply the unique resource proof identifier.',
      successDescription: 'Returns a resource proof object',
    })
    .input(v.object({ res_prf_id: ResPrfIdSchema })),
  patchResourceProofsResPrfId: oc
    .route({
      method: 'PATCH',
      path: '/resource_proofs/{res_prf_id}',
      tags: ['Resource Proofs'],
      summary: 'Update',
      description: 'Updates the specified resource proof.',
      successDescription: 'Returns an updated resource proof object',
    })
    .input(
      v.object({
        res_prf_id: ResPrfIdSchema,
        template_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The template ID to associate with the resource proof.'),
          ),
        ),
      }),
    ),
  postResourceProofs: oc
    .route({
      method: 'POST',
      path: '/resource_proofs',
      tags: ['Resource Proofs'],
      summary: 'Create',
      description: 'Creates a new resource proof with the provided properties.',
      successStatus: 201,
      successDescription: 'Returns a resource proof object',
    })
    .input(ResourceProofEditableSchema),
  getSelfMailersSfmId: oc
    .route({
      method: 'GET',
      path: '/self_mailers/{sfm_id}',
      tags: ['Self Mailers'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing self_mailer. You need only supply the unique self_mailer identifier that was returned upon self_mailer creation.',
      successDescription: 'Returns a self_mailer object',
    })
    .input(v.object({ sfm_id: SfmIdSchema })),
  deleteSelfMailersSfmId: oc
    .route({
      method: 'DELETE',
      path: '/self_mailers/{sfm_id}',
      tags: ['Self Mailers'],
      summary: 'Delete',
      description:
        'Completely removes a self mailer from production. This can only be done if the self mailer\'s `send_date` has not yet passed. If the self mailer is successfully canceled, you will not be charged for it. This feature is exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
      successDescription: 'Deleted',
    })
    .input(v.object({ sfm_id: SfmIdSchema }))
    .output(SelfMailerDeletionSchema),
  getSelfMailers: oc
    .route({
      method: 'GET',
      path: '/self_mailers',
      tags: ['Self Mailers'],
      summary: 'List',
      description:
        'Returns a list of your self_mailers. The self_mailers are returned sorted by creation date, with the most recently created self_mailers appearing first.',
      successDescription:
        'A dictionary with a data property that contains an array of up to `limit` self_mailers. Each entry in the array is a separate self_mailer. The previous and next page of self_mailers can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more self_mailers are available beyond the current set of returned results, the `next_url` field will be empty.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
        size: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SelfMailerSizeSchema),
          ),
        ),
        scheduled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        send_date: v.optional(SendDateSchema),
        mail_type: v.optional(MailTypeSchema),
        sort_by: v.optional(
          v.intersect([
            v.partial(
              v.object({
                date_created: v.picklist(['asc', 'desc']),
                send_date: v.picklist(['asc', 'desc']),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        campaign_id: v.optional(CampaignIdSchema),
        status: v.optional(StatusSchema),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({
            data: v.pipe(v.array(SelfMailerSchema), v.description('list of self_mailers')),
          }),
        ),
      ]),
    ),
  postSelfMailers: oc
    .route({
      method: 'POST',
      path: '/self_mailers',
      tags: ['Self Mailers'],
      summary: 'Create',
      description: 'Creates a new self_mailer given information',
      successDescription: 'Returns a self_mailer object',
    })
    .input(
      v.object({
        idempotency_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        ),
      }),
    ),
  getSnapPacksSnapPackId: oc
    .route({
      method: 'GET',
      path: '/snap_packs/{snap_pack_id}',
      tags: ['Snap Packs'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing snap_pack. You need to only supply the unique snap_pack identifier that was returned upon snap_pack creation.',
      successDescription: 'Returns a snap_pack object',
    })
    .input(v.object({ snap_pack_id: SnapPackIdSchema })),
  deleteSnapPacksSnapPackId: oc
    .route({
      method: 'DELETE',
      path: '/snap_packs/{snap_pack_id}',
      tags: ['Snap Packs'],
      summary: 'Delete',
      description:
        "Completely removes a snap pack from production. This can only be done if the snap pack's `send_date` has not yet passed. If the snap pack is successfully canceled, you will not be charged for it.",
      successDescription: 'Deleted',
    })
    .input(v.object({ snap_pack_id: SnapPackIdSchema }))
    .output(SnapPackDeletionSchema),
  getSnapPacks: oc
    .route({
      method: 'GET',
      path: '/snap_packs',
      tags: ['Snap Packs'],
      summary: 'List',
      description:
        'Returns a list of your snap_packs. The snap_packs are returned sorted by creation date, with the most recently created snap_packs appearing first.',
      successDescription:
        'A dictionary with a data property that contains an array of up to `limit` snap_packs. Each entry in the array is a separate self_mailer. The previous and next page of snap_packs can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more snap_packs are available beyond the current set of returned results, the `next_url` field will be empty.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
        send_date: v.optional(SendDateSchema),
        mail_type: v.optional(MailTypeSchema),
        sort_by: v.optional(
          v.intersect([
            v.partial(
              v.object({
                date_created: v.picklist(['asc', 'desc']),
                send_date: v.picklist(['asc', 'desc']),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        campaign_id: v.optional(CampaignIdSchema),
        status: v.optional(StatusSchema),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(SnapPackSchema), v.description('list of snap_packs')) }),
        ),
      ]),
    ),
  postSnapPacks: oc
    .route({
      method: 'POST',
      path: '/snap_packs',
      tags: ['Snap Packs'],
      summary: 'Create',
      description: 'Creates a new snap_pack given information',
      successDescription: 'Returns a snap_pack object',
    })
    .input(
      v.object({
        idempotency_key: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(256)),
            v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
        ),
      }),
    ),
  getTemplatesTmplIdVersionsVrsnId: oc
    .route({
      method: 'GET',
      path: '/templates/{tmpl_id}/versions/{vrsn_id}',
      tags: ['Template Versions'],
      summary: 'Retrieve',
      description: 'Retrieves the template version with the given template and version ids.',
      successDescription: 'Returns the template version with the given template and version ids.',
    })
    .input(v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
  postTemplatesTmplIdVersionsVrsnId: oc
    .route({
      method: 'POST',
      path: '/templates/{tmpl_id}/versions/{vrsn_id}',
      tags: ['Template Versions'],
      summary: 'Update',
      description: 'Updates the template version with the given template and version ids.',
      successDescription: 'Returns the template version with the given template and version ids.',
    })
    .input(
      v.object({
        tmpl_id: TmplIdSchema,
        vrsn_id: VrsnIdSchema,
        description: v.optional(ResourceDescriptionSchema),
        engine: v.optional(EngineSchema),
        required_vars: v.optional(TemplateRequiredVarsSchema),
      }),
    ),
  deleteTemplatesTmplIdVersionsVrsnId: oc
    .route({
      method: 'DELETE',
      path: '/templates/{tmpl_id}/versions/{vrsn_id}',
      tags: ['Template Versions'],
      summary: 'Delete',
      description:
        "Permanently deletes a template version. A template's `published_version` can not be deleted.",
      successDescription: 'Deleted',
    })
    .input(v.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }))
    .output(TemplateVersionDeletionSchema),
  getTemplatesTmplIdVersions: oc
    .route({
      method: 'GET',
      path: '/templates/{tmpl_id}/versions',
      tags: ['Template Versions'],
      summary: 'List',
      description:
        'Returns a list of template versions for the given template ID. The template versions are sorted by creation date, with the most recently created appearing first.\n',
      successDescription:
        'A dictionary with a data property that contains an array of up to `limit` template versions. Each entry in the array is a separate template version object. The previous and next page of template versions can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more template versions are available beyond the current set of returned results, the `next_url` field will be empty.',
    })
    .input(
      v.object({
        tmpl_id: TmplIdSchema,
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({
            data: v.pipe(
              v.array(TemplateVersionSchema),
              v.description('list of template versions'),
            ),
          }),
        ),
      ]),
    ),
  postTemplatesTmplIdVersions: oc
    .route({
      method: 'POST',
      path: '/templates/{tmpl_id}/versions',
      tags: ['Template Versions'],
      summary: 'Create',
      description: 'Creates a new template version attached to the specified template.',
      successDescription: 'Returns the template version with the given template and version ids.',
    })
    .input(
      v.object({
        tmpl_id: TmplIdSchema,
        description: v.optional(ResourceDescriptionSchema),
        html: TemplateHtmlSchema,
        engine: v.optional(EngineSchema),
        required_vars: v.optional(TemplateRequiredVarsSchema),
      }),
    ),
  getTemplatesTmplId: oc
    .route({
      method: 'GET',
      path: '/templates/{tmpl_id}',
      tags: ['Templates'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing template. You need only supply the unique template identifier that was returned upon template creation.',
      successDescription: 'Returns a template object',
    })
    .input(v.object({ tmpl_id: TmplIdSchema })),
  postTemplatesTmplId: oc
    .route({
      method: 'POST',
      path: '/templates/{tmpl_id}',
      tags: ['Templates'],
      summary: 'Update',
      description:
        "Updates the description and/or published version of the template with the given id. To update the template's html, create a new version of the template.",
      successDescription: 'Returns the updated template object',
    })
    .input(
      v.object({
        tmpl_id: TmplIdSchema,
        description: v.optional(ResourceDescriptionSchema),
        published_version: v.optional(
          v.intersect([
            v.pipe(
              v.string(),
              v.description(
                "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
              ),
            ),
            VrsnIdSchema,
          ]),
        ),
      }),
    ),
  deleteTemplatesTmplId: oc
    .route({
      method: 'DELETE',
      path: '/templates/{tmpl_id}',
      tags: ['Templates'],
      summary: 'Delete',
      description:
        'Permanently deletes a template. Deleting a template also deletes its associated versions. Deleted templates can not be used to create postcard, letter, or check resources.',
      successDescription: 'Deleted',
    })
    .input(v.object({ tmpl_id: TmplIdSchema }))
    .output(TemplateDeletionSchema),
  getTemplates: oc
    .route({
      method: 'GET',
      path: '/templates',
      tags: ['Templates'],
      summary: 'List',
      description:
        'Returns a list of your templates. The templates are returned sorted by creation date, with the most recently created templates appearing first.',
      successDescription:
        'A dictionary with a data property that contains an array of up to `limit` templates. Each entry in the array is a separate template. The previous and next page of templates can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more templates are available beyond the current set of returned results, the `next_url` field will be empty.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '10',
            ),
            v.metadata({ examples: [10], default: 10 }),
          ),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
      }),
    )
    .output(
      v.intersect([
        ListSchema,
        v.partial(
          v.object({ data: v.pipe(v.array(TemplateSchema), v.description('list of templates')) }),
        ),
      ]),
    ),
  postTemplates: oc
    .route({
      method: 'POST',
      path: '/templates',
      tags: ['Templates'],
      summary: 'Create',
      description:
        'Creates a new template for use with the Print & Mail API. In Live mode, you can only have as many non-deleted templates as allotted in your current <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a>. If you attempt to create a template past your limit, you will receive a `403` error. There is no limit in Test mode.',
      successDescription: 'Returns a template object',
    })
    .input(TemplateWritableSchema),
  getUploads: oc
    .route({
      method: 'GET',
      path: '/uploads',
      tags: ['Uploads'],
      summary: 'List',
      description: 'Returns a list of your uploads. Optionally, filter uploads by campaign.',
      successDescription:
        'An array of matching uploads. Each entry in the array is a separate upload.',
    })
    .input(v.object({ campaignId: v.optional(CmpIdSchema) }))
    .output(v.array(UploadSchema)),
  postUploads: oc
    .route({
      method: 'POST',
      path: '/uploads',
      tags: ['Uploads'],
      summary: 'Create',
      description: 'Creates a new upload with the provided properties.',
      successStatus: 201,
      successDescription: 'Upload created successfully',
    })
    .input(UploadWritableSchema),
  getUploadsUplId: oc
    .route({
      method: 'GET',
      path: '/uploads/{upl_id}',
      tags: ['Uploads'],
      summary: 'Retrieve',
      description:
        'Retrieves the details of an existing upload. You need only supply the unique upload identifier that was returned upon upload creation.',
      successDescription: 'Returns an upload object',
    })
    .input(v.object({ upl_id: UplIdSchema })),
  deleteUploadsUplId: oc
    .route({
      method: 'DELETE',
      path: '/uploads/{upl_id}',
      tags: ['Uploads'],
      summary: 'Delete',
      description:
        'Delete an existing upload. You need only supply the unique identifier that was returned upon upload creation.',
      successStatus: 204,
      successDescription: 'Successful Response',
    })
    .input(v.object({ upl_id: UplIdSchema })),
  patchUploadsUplId: oc
    .route({
      method: 'PATCH',
      path: '/uploads/{upl_id}',
      tags: ['Uploads'],
      summary: 'Update',
      description:
        'Update the details of an existing upload. You need only supply the unique identifier that was returned upon upload creation.',
      successDescription: 'Returns an upload object',
    })
    .input(
      v.object({
        upl_id: UplIdSchema,
        originalFilename: v.optional(
          v.pipe(
            v.string(),
            v.description('Original filename provided when the upload is created.'),
          ),
        ),
        requiredAddressColumnMapping: v.optional(RequiredAddressColumnMappingSchema),
        optionalAddressColumnMapping: v.optional(OptionalAddressColumnMappingSchema),
        metadata: v.optional(UploadsMetadataSchema),
        mergeVariableColumnMapping: v.optional(MergeVariableColumnMappingSchema),
      }),
    ),
  postUploadsUplIdFile: oc
    .route({
      method: 'POST',
      path: '/uploads/{upl_id}/file',
      tags: ['Uploads'],
      summary: 'Upload file',
      description:
        'Upload an [audience file](https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/campaign-audience-guide) and associate it with an upload.',
      successStatus: 202,
      successDescription: 'Successful Response',
    })
    .input(v.object({ upl_id: UplIdSchema }))
    .output(UploadFileSchema),
  postUploadsUplIdExports: oc
    .route({
      method: 'POST',
      path: '/uploads/{upl_id}/exports',
      tags: ['Uploads'],
      summary: 'Create Export',
      description:
        'Campaign Exports can help you understand exactly which records in a campaign could not be created. By initiating and retrieving an export, you will get row-by-row errors for your campaign. For a step-by-step walkthrough of creating a campaign and exporting failures, see our [Campaigns Guide](https://help.lob.com/print-and-mail/building-a-mail-strategy/campaign-or-triggered-sends/launch-your-first-campaign).\n\nCreate an export file associated with an upload.',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({
        upl_id: UplIdSchema,
        type: v.optional(v.picklist(['all', 'failures', 'successes'])),
      }),
    )
    .output(UploadCreateExportSchema),
  getUploadsUplIdReport: oc
    .route({
      method: 'GET',
      path: '/uploads/{upl_id}/report',
      tags: ['Uploads'],
      summary: 'Retrieve Line Item Report',
      description:
        "Retrieves the line item data for each row from the csv file associated with the upload id record. NOTE: This endpoint is currently feature flagged. Please reach out to Lob's support team if you  would like access to this API endpoint.",
      successDescription: 'Returns an report object',
    })
    .input(
      v.object({
        upl_id: UplIdSchema,
        status: v.optional(v.picklist(['Validated', 'Failed', 'Processing'])),
        limit: v.optional(
          v.pipe(
            v.optional(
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
              '100',
            ),
            v.metadata({ examples: [10], default: 100 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({
          data: v.array(
            v.partial(
              v.object({
                rowNumber: v.pipe(
                  v.number(),
                  v.description('The row number of the csv file containing this data.'),
                ),
                status: v.pipe(
                  v.picklist(['Validated', 'Failed', 'Processing']),
                  v.description('The processing status of line item.'),
                ),
                errorMessage: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The error message detailing the reason why processing the line item failed.',
                  ),
                ),
                mailpieceId: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The mailpiece id created from the line item when it was validated.',
                  ),
                ),
                originalData: v.pipe(
                  v.object({}),
                  v.description(
                    'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
                  ),
                ),
              }),
            ),
          ),
          next_url: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Url of next page of items in list.')),
          ),
          prev_url: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Url of previous page of items in list.')),
          ),
          count: CountSchema,
          total_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
            ),
          ),
        }),
        v.check((input) => ['offset'].every((key) => key in input)),
      ),
    ),
  getUploadsUplIdExportsExId: oc
    .route({
      method: 'GET',
      path: '/uploads/{upl_id}/exports/{ex_id}',
      tags: ['Uploads'],
      summary: 'Retrieve Export',
      description:
        "Retrieves the details of an existing export. You need only supply the unique export identifier that was returned upon export creation. If you try retrieving an export immediately after creating one (i.e., before we're done processing the export), you will get back an export object with `state = in_progress`.",
      successDescription: 'Returns an export object',
    })
    .input(v.object({ upl_id: UplIdSchema, ex_id: ExIdSchema }))
    .output(
      v.object({
        id: ExIdSchema,
        dateCreated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('A timestamp in ISO 8601 format of the date the export was created'),
        ),
        dateModified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('A timestamp in ISO 8601 format of the date the export was last modified'),
        ),
        deleted: v.pipe(
          v.boolean(),
          v.description('Returns as `true` if the resource has been successfully deleted.'),
        ),
        s3Url: v.pipe(v.string(), v.description('The URL for the generated export file.')),
        state: v.pipe(
          v.picklist(['in_progress', 'failed', 'succeeded']),
          v.description(
            'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
          ),
        ),
        type: v.pipe(
          v.picklist(['all', 'failures', 'successes']),
          v.description('The export file type, which can be `all`, `failures` or `successes`.'),
        ),
        uploadId: UplIdSchema,
      }),
    ),
  postUsAutocompletions: oc
    .route({
      method: 'POST',
      path: '/us_autocompletions',
      tags: ['US Autocompletions'],
      summary: 'Autocomplete',
      description:
        "Given an address prefix consisting of a partial primary line, as well as optional input of city, state, and zip code, this functionality returns up to 10 full US address suggestions. Not all of them will turn out to be valid addresses; they'll need to be [verified](#operation/verification_us).",
      successDescription: 'Returns a US autocompletion object.',
    })
    .input(
      v.object({
        case: v.optional(v.optional(v.picklist(['upper', 'proper']), 'upper')),
        valid_addresses: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              v.union([v.literal(true), v.literal(false)]),
            ),
            'false',
          ),
        ),
        address_prefix: v.pipe(
          v.string(),
          v.description('Only accepts numbers and street names in an alphanumeric format.\n'),
        ),
        city: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
            ),
          ),
        ),
        zip_code: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
            ),
          ),
        ),
        geo_ip_sort: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
            ),
          ),
        ),
      }),
    )
    .output(UsAutocompletionsSchema),
  postUsReverseGeocodeLookups: oc
    .route({
      method: 'POST',
      path: '/us_reverse_geocode_lookups',
      tags: ['Reverse Geocode Lookups'],
      summary: 'Reverse Geocode Lookup',
      description: 'Reverse geocode a valid US location with a live API key.',
      successDescription: 'Returns a zip lookup object if a valid zip was provided.',
    })
    .input(
      v.object({
        size: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(50),
              ),
              '5',
            ),
            v.metadata({ examples: [5], default: 5 }),
          ),
        ),
        latitude: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(-90),
              v.maxValue(90),
            ),
          ),
          v.description(
            'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
          ),
        ),
        longitude: v.pipe(
          v.nullable(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
              v.minValue(-180),
              v.maxValue(180),
            ),
          ),
          v.description(
            'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
          ),
        ),
      }),
    )
    .output(ReverseGeocodeSchema),
  postUsVerifications: oc
    .route({
      method: 'POST',
      path: '/us_verifications',
      tags: ['US Verifications'],
      summary: 'Single Verify',
      description:
        'Verify a US or US territory address _with a live API key_. The address can be in components (e.g. `primary_line` is "210 King Street", `zip_code` is "94107") or as a single string (e.g. "210 King Street 94107"), but not as both. Requests using a test API key validate required fields but return empty values unless specific `primary_line` values are provided. See the [US Verifications Test Environment](#section/US-Verifications-Test-Env) for details.',
      successDescription: 'Returns a US verification object.',
    })
    .input(v.object({ case: v.optional(v.optional(v.picklist(['upper', 'proper']), 'upper')) }))
    .output(UsVerificationSchema),
  postUsZipLookups: oc
    .route({
      method: 'POST',
      path: '/us_zip_lookups',
      tags: ['Zip Lookups'],
      summary: 'Lookups',
      description: 'Returns information about a ZIP code',
      successDescription: 'Returns a zip lookup object if a valid zip was provided.',
    })
    .input(Zip5Schema)
    .output(ZipSchema),
}
