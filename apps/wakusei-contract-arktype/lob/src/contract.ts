import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(AddressSchema).array().describe('list of addresses') }),
      ),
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
    .input(type({ adr_id: AdrIdSchema }))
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
    .input(type({ adr_id: AdrIdSchema }))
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
    .input(type({ bank_id: BankIdSchema })),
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
    .input(type({ bank_id: BankIdSchema })),
  deleteBankAccountsBankId: oc
    .route({
      method: 'DELETE',
      path: '/bank_accounts/{bank_id}',
      tags: ['Bank Accounts'],
      summary: 'Delete',
      description: 'Permanently deletes a bank account. It cannot be undone.',
      successDescription: 'Deleted',
    })
    .input(type({ bank_id: BankIdSchema }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(BankAccountSchema).array().describe('list of bank_accounts') }),
      ),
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
    .input(type({ bg_id: BgIdSchema })),
  postBillingGroupsBgId: oc
    .route({
      method: 'POST',
      path: '/billing_groups/{bg_id}',
      tags: ['Billing Groups'],
      summary: 'Update',
      description: 'Updates all editable attributes of the billing_group with the given id.',
      successDescription: 'Returns a billing group object',
    })
    .input(type({ bg_id: BgIdSchema, 'description?': BgDescriptionSchema, 'name?': NameSchema })),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'date_modified?': DateFilterSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'date_modified?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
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
    .input(type({ booklet_id: BookletIdSchema })),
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
    .input(type({ booklet_id: BookletIdSchema }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
        'send_date?': SendDateSchema,
        'mail_type?': MailTypeSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
        'campaign_id?': CampaignIdSchema,
        'status?': StatusSchema,
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(BookletSchema).array().describe('list of booklets') }),
      ),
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
      type({
        'idempotency_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    .input(type({ buckslip_id: BuckslipIdSchema })),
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
    .input(type({ buckslip_id: BuckslipIdSchema }))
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
      type({
        buckslip_id: BuckslipIdSchema,
        'description?': BuckslipDescriptionSchema,
        'auto_reorder?': type('boolean').describe('Allows for auto reordering'),
        'reorder_quantity?': type('number >= 5000 & number <= 10000000').describe(
          'The quantity of items to be reordered (only required when auto_reorder is true).',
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
      type({
        buckslip_id: BuckslipIdSchema,
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        buckslip_id: BuckslipIdSchema,
        quantity: type('number.integer >= 5000 & number.integer <= 10000000').describe(
          'The quantity of buckslips in the order (minimum 5,000).',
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
      type({
        'case?': type("'upper' | 'proper'"),
        addresses: type(type(MultipleComponentsSchema).array()).and(type('1 <= unknown[] <= 20')),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(CampaignSchema).array().describe('list of campaigns') }),
      ),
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
    .input(type({ cmp_id: CmpIdSchema })),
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
    .input(type({ cmp_id: CmpIdSchema }))
    .output(
      type({
        'id?': CmpIdSchema,
        'deleted?': type('boolean').describe('True if the resource has been successfully deleted.'),
      }).describe(
        "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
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
      type({
        cmp_id: CmpIdSchema,
        'name?': type('string'),
        'description?': ResourceDescriptionSchema,
        'schedule_type?': CmpScheduleTypeSchema,
        'target_delivery_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
        ),
        'send_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
        ),
        'cancel_window_campaign_minutes?': type('number.integer').describe(
          'A window, in minutes, within which the campaign can be canceled.',
        ),
        'metadata?': MetadataSchema,
        'is_draft?': type('boolean').describe(
          'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
        ),
        'use_type?': CmpUseTypeSchema,
        'auto_cancel_if_ncoa?': type('boolean').describe(
          'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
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
    .input(type({ cmp_id: CmpIdSchema })),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    .input(type({ card_id: CardIdSchema })),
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
      type({
        card_id: CardIdSchema,
        'description?': CardDescriptionSchema,
        'auto_reorder?': type('boolean').describe('Allows for auto reordering'),
        'reorder_quantity?': type('number >= 10000 & number <= 10000000').describe(
          'The quantity of items to be reordered (only required when auto_reorder is true).',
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
    .input(type({ card_id: CardIdSchema }))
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
      type({
        card_id: CardIdSchema,
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
      type({
        card_id: CardIdSchema,
        quantity: type('number.integer >= 10000 & number.integer <= 10000000').describe(
          'The quantity of cards in the order (minimum 10,000).',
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
        'scheduled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'send_date?': SendDateSchema,
        'mail_type?': MailTypeSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
        'status?': StatusSchema,
      }),
    )
    .output(
      type(ListSchema).and(type({ 'data?': type(CheckSchema).array().describe('list of checks') })),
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
      type({
        'idempotency_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
    .input(type({ chk_id: ChkIdSchema })),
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
    .input(type({ chk_id: ChkIdSchema }))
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
    .input(type({ crv_id: CrvIdSchema })),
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
      type({
        crv_id: CrvIdSchema,
        'from?': FromAttributeSchema,
        'description?': ResourceDescriptionSchema,
        'metadata?': MetadataSchema,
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
      type(ListSchema).and(
        type({
          'data?': type(ResponseSchema).array().describe('list of Informed Delivery campaigns'),
        }),
      ),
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
    .input(type({ usps_campaign_id: UspsCampaignIdSchema })),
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
    .input(type({ usps_campaign_id: UspsCampaignIdSchema })),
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
    .input(type({ ltr_id: LtrIdSchema })),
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
    .input(type({ ltr_id: LtrIdSchema }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
        'campaign_id?': CampaignIdSchema,
        'status?': StatusSchema,
        'color?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'scheduled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'send_date?': SendDateSchema,
        'mail_type?': MailTypeSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(LetterSchema).array().describe('list of letters') }),
      ),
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
      type({
        'idempotency_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
    .input(type({ psc_id: PscIdSchema })),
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
    .input(type({ psc_id: PscIdSchema }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
        'campaign_id?': CampaignIdSchema,
        'status?': StatusSchema,
        'size?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PostcardSizeSchema).array(),
        ),
        'scheduled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'send_date?': SendDateSchema,
        'mail_type?': MailTypeSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(PostcardSchema).array().describe('list of postcards') }),
      ),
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
      type({
        'idempotency_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'scanned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'resource_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('unknown[]').and(type('unknown[] <= 100')),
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
    .input(type({ domain_id: type('string') }))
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
    .input(type({ domain_id: type('string') }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'status?': type("'configured' | 'not_configured'"),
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
    .input(type({ link_id: type('string') }))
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
    .input(type({ link_id: type('string') }))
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
      type({
        link_id: type('string'),
        'title?': type('string').describe('The title of the URL.'),
        redirect_link: RedirectLinkSchema,
        'metadata?': MetadataSchema,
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'campaign_id?': CampaignIdSchema,
        'domain_id?': type('string').and(/^(dom)_[a-zA-Z0-9]+$/),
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
    .input(type({ res_prf_id: ResPrfIdSchema })),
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
      type({
        res_prf_id: ResPrfIdSchema,
        'template_id?': type('string | null').describe(
          'The template ID to associate with the resource proof.',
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
    .input(type({ sfm_id: SfmIdSchema })),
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
    .input(type({ sfm_id: SfmIdSchema }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
        'size?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(SelfMailerSizeSchema).array(),
        ),
        'scheduled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'send_date?': SendDateSchema,
        'mail_type?': MailTypeSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
        'campaign_id?': CampaignIdSchema,
        'status?': StatusSchema,
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(SelfMailerSchema).array().describe('list of self_mailers') }),
      ),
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
      type({
        'idempotency_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
    .input(type({ snap_pack_id: SnapPackIdSchema })),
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
    .input(type({ snap_pack_id: SnapPackIdSchema }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
        'send_date?': SendDateSchema,
        'mail_type?': MailTypeSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
        'campaign_id?': CampaignIdSchema,
        'status?': StatusSchema,
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(SnapPackSchema).array().describe('list of snap_packs') }),
      ),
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
      type({
        'idempotency_key?': type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
    .input(type({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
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
      type({
        tmpl_id: TmplIdSchema,
        vrsn_id: VrsnIdSchema,
        'description?': ResourceDescriptionSchema,
        'engine?': EngineSchema,
        'required_vars?': TemplateRequiredVarsSchema,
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
    .input(type({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }))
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
      type({
        tmpl_id: TmplIdSchema,
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
      }),
    )
    .output(
      type(ListSchema).and(
        type({
          'data?': type(TemplateVersionSchema).array().describe('list of template versions'),
        }),
      ),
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
      type({
        tmpl_id: TmplIdSchema,
        'description?': ResourceDescriptionSchema,
        html: TemplateHtmlSchema,
        'engine?': EngineSchema,
        'required_vars?': TemplateRequiredVarsSchema,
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
    .input(type({ tmpl_id: TmplIdSchema })),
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
      type({
        tmpl_id: TmplIdSchema,
        'description?': ResourceDescriptionSchema,
        'published_version?': type(
          type('string').describe(
            "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
          ),
        ).and(VrsnIdSchema),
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
    .input(type({ tmpl_id: TmplIdSchema }))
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'before/after?': type(
          type({
            'before?': type('string').describe(
              'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
            ),
            'after?': type('string').describe(
              'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
            ),
          }),
        ).and('unknown | unknown'),
        'include?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'date_created?': DateFilterSchema,
        'metadata?': MetadataSchema,
      }),
    )
    .output(
      type(ListSchema).and(
        type({ 'data?': type(TemplateSchema).array().describe('list of templates') }),
      ),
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
    .input(type({ 'campaignId?': CmpIdSchema }))
    .output(type(UploadSchema).array()),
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
    .input(type({ upl_id: UplIdSchema })),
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
    .input(type({ upl_id: UplIdSchema })),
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
      type({
        upl_id: UplIdSchema,
        'originalFilename?': type('string').describe(
          'Original filename provided when the upload is created.',
        ),
        'requiredAddressColumnMapping?': RequiredAddressColumnMappingSchema,
        'optionalAddressColumnMapping?': OptionalAddressColumnMappingSchema,
        'metadata?': UploadsMetadataSchema,
        'mergeVariableColumnMapping?': MergeVariableColumnMappingSchema,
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
    .input(type({ upl_id: UplIdSchema }))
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
    .input(type({ upl_id: UplIdSchema, 'type?': type("'all' | 'failures' | 'successes'") }))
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
      type({
        upl_id: UplIdSchema,
        'status?': type("'Validated' | 'Failed' | 'Processing'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        data: type(
          type({
            'rowNumber?': type('number').describe(
              'The row number of the csv file containing this data.',
            ),
            'status?': type("'Validated' | 'Failed' | 'Processing'").describe(
              'The processing status of line item.',
            ),
            'errorMessage?': type('string | null').describe(
              'The error message detailing the reason why processing the line item failed.',
            ),
            'mailpieceId?': type('string | null').describe(
              'The mailpiece id created from the line item when it was validated.',
            ),
            'originalData?': type({}).describe(
              'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
            ),
          }),
        ).array(),
        'next_url?': type('string | null').describe('Url of next page of items in list.'),
        'prev_url?': type('string | null').describe('Url of previous page of items in list.'),
        count: CountSchema,
        total_count: type('number.integer').describe(
          'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
        ),
        offset: 'unknown',
      }),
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
    .input(type({ upl_id: UplIdSchema, ex_id: ExIdSchema }))
    .output(
      type({
        id: ExIdSchema,
        dateCreated: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp in ISO 8601 format of the date the export was created'),
        dateModified: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('A timestamp in ISO 8601 format of the date the export was last modified'),
        deleted: type('boolean').describe(
          'Returns as `true` if the resource has been successfully deleted.',
        ),
        s3Url: type('string').describe('The URL for the generated export file.'),
        state: type("'in_progress' | 'failed' | 'succeeded'").describe(
          'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
        ),
        type: type("'all' | 'failures' | 'successes'").describe(
          'The export file type, which can be `all`, `failures` or `successes`.',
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
      type({
        'case?': type("'upper' | 'proper'"),
        'valid_addresses?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        address_prefix: type('string').describe(
          'Only accepts numbers and street names in an alphanumeric format.\n',
        ),
        'city?': type('string').describe(
          'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
        ),
        'state?': type('string').describe(
          'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
        ),
        'zip_code?': type('string').describe(
          'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
        ),
        'geo_ip_sort?': type('boolean').describe(
          'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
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
      type({
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        latitude: type(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-90)
            .atMost(90),
        )
          .or('null')
          .describe(
            'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
          ),
        longitude: type(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-180)
            .atMost(180),
        )
          .or('null')
          .describe(
            'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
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
    .input(type({ 'case?': type("'upper' | 'proper'") }))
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
