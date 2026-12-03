import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z.array(AddressSchema).meta({ description: 'list of addresses' }).exactOptional(),
        }),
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
    .input(z.object({ adr_id: AdrIdSchema }))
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
    .input(z.object({ adr_id: AdrIdSchema }))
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
    .input(z.object({ bank_id: BankIdSchema })),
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
    .input(z.object({ bank_id: BankIdSchema })),
  deleteBankAccountsBankId: oc
    .route({
      method: 'DELETE',
      path: '/bank_accounts/{bank_id}',
      tags: ['Bank Accounts'],
      summary: 'Delete',
      description: 'Permanently deletes a bank account. It cannot be undone.',
      successDescription: 'Deleted',
    })
    .input(z.object({ bank_id: BankIdSchema }))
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z
            .array(BankAccountSchema)
            .meta({ description: 'list of bank_accounts' })
            .exactOptional(),
        }),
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
    .input(z.object({ bg_id: BgIdSchema })),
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
      z.object({
        bg_id: BgIdSchema,
        description: BgDescriptionSchema.exactOptional(),
        name: NameSchema.exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        date_modified: DateFilterSchema.exactOptional(),
        sort_by: z
          .intersection(
            z.object({
              date_created: z.enum(['asc', 'desc']).exactOptional(),
              date_modified: z.enum(['asc', 'desc']).exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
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
    .input(z.object({ booklet_id: BookletIdSchema })),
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
    .input(z.object({ booklet_id: BookletIdSchema }))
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        send_date: SendDateSchema.exactOptional(),
        mail_type: MailTypeSchema.exactOptional(),
        sort_by: z
          .intersection(
            z.object({
              date_created: z.enum(['asc', 'desc']).exactOptional(),
              send_date: z.enum(['asc', 'desc']).exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        campaign_id: CampaignIdSchema.exactOptional(),
        status: StatusSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z.array(BookletSchema).meta({ description: 'list of booklets' }).exactOptional(),
        }),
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
      z.object({
        idempotency_key: z
          .string()
          .max(256)
          .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
          .exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    .input(z.object({ buckslip_id: BuckslipIdSchema })),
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
    .input(z.object({ buckslip_id: BuckslipIdSchema }))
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
      z.object({
        buckslip_id: BuckslipIdSchema,
        description: BuckslipDescriptionSchema.exactOptional(),
        auto_reorder: z
          .boolean()
          .meta({ description: 'Allows for auto reordering' })
          .exactOptional(),
        reorder_quantity: z
          .number()
          .min(5000)
          .max(10000000)
          .meta({
            description:
              'The quantity of items to be reordered (only required when auto_reorder is true).',
          })
          .exactOptional(),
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
      z.object({
        buckslip_id: BuckslipIdSchema,
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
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
      z.object({
        buckslip_id: BuckslipIdSchema,
        quantity: z
          .int()
          .min(5000)
          .max(10000000)
          .meta({ description: 'The quantity of buckslips in the order (minimum 5,000).' }),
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
      z.object({
        case: z.enum(['upper', 'proper']).default('upper').exactOptional(),
        addresses: z.array(MultipleComponentsSchema).min(1).max(20),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z.array(CampaignSchema).meta({ description: 'list of campaigns' }).exactOptional(),
        }),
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
    .input(z.object({ cmp_id: CmpIdSchema })),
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
    .input(z.object({ cmp_id: CmpIdSchema }))
    .output(
      z
        .object({
          id: CmpIdSchema.exactOptional(),
          deleted: z
            .boolean()
            .meta({ description: 'True if the resource has been successfully deleted.' })
            .exactOptional(),
        })
        .meta({
          description:
            "Lob uses RESTful HTTP response codes to indicate success or failure of an API request. In general, 2xx indicates success, 4xx indicate an input error, and 5xx indicates an error on Lob's end.",
        }),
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
      z.object({
        cmp_id: CmpIdSchema,
        name: z.string().exactOptional(),
        description: ResourceDescriptionSchema.exactOptional(),
        schedule_type: CmpScheduleTypeSchema.exactOptional(),
        target_delivery_date: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'If `schedule_type` is `target_delivery_date`, provide a targeted delivery date for mail pieces in this campaign.',
          })
          .exactOptional(),
        send_date: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'If `schedule_type` is `scheduled_send_date`, provide a date to send this campaign.',
          })
          .exactOptional(),
        cancel_window_campaign_minutes: z
          .int()
          .meta({ description: 'A window, in minutes, within which the campaign can be canceled.' })
          .exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        is_draft: z
          .boolean()
          .meta({
            description:
              'Whether or not the campaign is still a draft. Can either be excluded or `false`.',
          })
          .exactOptional(),
        use_type: CmpUseTypeSchema.exactOptional(),
        auto_cancel_if_ncoa: z
          .boolean()
          .meta({
            description:
              'Whether or not a mail piece should be automatically canceled and not sent if the address is updated via NCOA.',
          })
          .exactOptional(),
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
    .input(z.object({ cmp_id: CmpIdSchema })),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
    .input(z.object({ card_id: CardIdSchema })),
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
      z.object({
        card_id: CardIdSchema,
        description: CardDescriptionSchema.exactOptional(),
        auto_reorder: z
          .boolean()
          .meta({ description: 'Allows for auto reordering' })
          .exactOptional(),
        reorder_quantity: z
          .number()
          .min(10000)
          .max(10000000)
          .meta({
            description:
              'The quantity of items to be reordered (only required when auto_reorder is true).',
          })
          .exactOptional(),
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
    .input(z.object({ card_id: CardIdSchema }))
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
      z.object({
        card_id: CardIdSchema,
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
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
      z.object({
        card_id: CardIdSchema,
        quantity: z
          .int()
          .min(10000)
          .max(10000000)
          .meta({ description: 'The quantity of cards in the order (minimum 10,000).' }),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        scheduled: z.stringbool().exactOptional(),
        send_date: SendDateSchema.exactOptional(),
        mail_type: MailTypeSchema.exactOptional(),
        sort_by: z
          .intersection(
            z.object({
              date_created: z.enum(['asc', 'desc']).exactOptional(),
              send_date: z.enum(['asc', 'desc']).exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        status: StatusSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z.array(CheckSchema).meta({ description: 'list of checks' }).exactOptional(),
        }),
      ),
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
      z.object({
        idempotency_key: z
          .string()
          .max(256)
          .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
          .exactOptional(),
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
    .input(z.object({ chk_id: ChkIdSchema })),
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
    .input(z.object({ chk_id: ChkIdSchema }))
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
    .input(z.object({ crv_id: CrvIdSchema })),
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
      z.object({
        crv_id: CrvIdSchema,
        from: FromAttributeSchema.exactOptional(),
        description: ResourceDescriptionSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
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
      z.intersection(
        ListSchema,
        z.object({
          data: z
            .array(ResponseSchema)
            .meta({ description: 'list of Informed Delivery campaigns' })
            .exactOptional(),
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
    .input(z.object({ usps_campaign_id: UspsCampaignIdSchema })),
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
    .input(z.object({ usps_campaign_id: UspsCampaignIdSchema })),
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
    .input(z.object({ ltr_id: LtrIdSchema })),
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
    .input(z.object({ ltr_id: LtrIdSchema }))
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        campaign_id: CampaignIdSchema.exactOptional(),
        status: StatusSchema.exactOptional(),
        color: z.stringbool().exactOptional(),
        scheduled: z.stringbool().exactOptional(),
        send_date: SendDateSchema.exactOptional(),
        mail_type: MailTypeSchema.exactOptional(),
        sort_by: z
          .intersection(
            z.object({
              date_created: z.enum(['asc', 'desc']).exactOptional(),
              send_date: z.enum(['asc', 'desc']).exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z.array(LetterSchema).meta({ description: 'list of letters' }).exactOptional(),
        }),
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
      z.object({
        idempotency_key: z
          .string()
          .max(256)
          .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
          .exactOptional(),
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
    .input(z.object({ psc_id: PscIdSchema })),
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
    .input(z.object({ psc_id: PscIdSchema }))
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        campaign_id: CampaignIdSchema.exactOptional(),
        status: StatusSchema.exactOptional(),
        size: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PostcardSizeSchema),
          )
          .exactOptional(),
        scheduled: z.stringbool().exactOptional(),
        send_date: SendDateSchema.exactOptional(),
        mail_type: MailTypeSchema.exactOptional(),
        sort_by: z
          .intersection(
            z.object({
              date_created: z.enum(['asc', 'desc']).exactOptional(),
              send_date: z.enum(['asc', 'desc']).exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z.array(PostcardSchema).meta({ description: 'list of postcards' }).exactOptional(),
        }),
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
      z.object({
        idempotency_key: z
          .string()
          .max(256)
          .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
          .exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        scanned: z.stringbool().exactOptional(),
        resource_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.any()).max(100),
          )
          .default([])
          .exactOptional(),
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
    .input(z.object({ domain_id: z.string() }))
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
    .input(z.object({ domain_id: z.string() }))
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        status: z.enum(['configured', 'not_configured']).exactOptional(),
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
    .input(z.object({ link_id: z.string() }))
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
    .input(z.object({ link_id: z.string() }))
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
      z.object({
        link_id: z.string(),
        title: z.string().meta({ description: 'The title of the URL.' }).exactOptional(),
        redirect_link: RedirectLinkSchema,
        metadata: MetadataSchema.exactOptional(),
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        campaign_id: CampaignIdSchema.exactOptional(),
        domain_id: z
          .string()
          .regex(/^(dom)_[a-zA-Z0-9]+$/)
          .exactOptional(),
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
    .input(z.object({ res_prf_id: ResPrfIdSchema })),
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
      z.object({
        res_prf_id: ResPrfIdSchema,
        template_id: z
          .string()
          .nullable()
          .meta({ description: 'The template ID to associate with the resource proof.' })
          .exactOptional(),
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
    .input(z.object({ sfm_id: SfmIdSchema })),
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
    .input(z.object({ sfm_id: SfmIdSchema }))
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        size: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SelfMailerSizeSchema),
          )
          .exactOptional(),
        scheduled: z.stringbool().exactOptional(),
        send_date: SendDateSchema.exactOptional(),
        mail_type: MailTypeSchema.exactOptional(),
        sort_by: z
          .intersection(
            z.object({
              date_created: z.enum(['asc', 'desc']).exactOptional(),
              send_date: z.enum(['asc', 'desc']).exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        campaign_id: CampaignIdSchema.exactOptional(),
        status: StatusSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z
            .array(SelfMailerSchema)
            .meta({ description: 'list of self_mailers' })
            .exactOptional(),
        }),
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
      z.object({
        idempotency_key: z
          .string()
          .max(256)
          .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
          .exactOptional(),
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
    .input(z.object({ snap_pack_id: SnapPackIdSchema })),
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
    .input(z.object({ snap_pack_id: SnapPackIdSchema }))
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        send_date: SendDateSchema.exactOptional(),
        mail_type: MailTypeSchema.exactOptional(),
        sort_by: z
          .intersection(
            z.object({
              date_created: z.enum(['asc', 'desc']).exactOptional(),
              send_date: z.enum(['asc', 'desc']).exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        campaign_id: CampaignIdSchema.exactOptional(),
        status: StatusSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z.array(SnapPackSchema).meta({ description: 'list of snap_packs' }).exactOptional(),
        }),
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
      z.object({
        idempotency_key: z
          .string()
          .max(256)
          .meta({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] })
          .exactOptional(),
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
    .input(z.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema })),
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
      z.object({
        tmpl_id: TmplIdSchema,
        vrsn_id: VrsnIdSchema,
        description: ResourceDescriptionSchema.exactOptional(),
        engine: EngineSchema.exactOptional(),
        required_vars: TemplateRequiredVarsSchema.exactOptional(),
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
    .input(z.object({ tmpl_id: TmplIdSchema, vrsn_id: VrsnIdSchema }))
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
      z.object({
        tmpl_id: TmplIdSchema,
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z
            .array(TemplateVersionSchema)
            .meta({ description: 'list of template versions' })
            .exactOptional(),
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
      z.object({
        tmpl_id: TmplIdSchema,
        description: ResourceDescriptionSchema.exactOptional(),
        html: TemplateHtmlSchema,
        engine: EngineSchema.exactOptional(),
        required_vars: TemplateRequiredVarsSchema.exactOptional(),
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
    .input(z.object({ tmpl_id: TmplIdSchema })),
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
      z.object({
        tmpl_id: TmplIdSchema,
        description: ResourceDescriptionSchema.exactOptional(),
        published_version: z
          .intersection(
            z
              .string()
              .meta({
                description:
                  "The ID of the published version of a template you'd like to update. The published version is the one that will be used in any Print & Mail API requests that reference the specified template. Will err if the referenced `published_version` has been deleted or does not exist.",
              }),
            VrsnIdSchema,
          )
          .exactOptional(),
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
    .input(z.object({ tmpl_id: TmplIdSchema }))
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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ListSchema,
        z.object({
          data: z.array(TemplateSchema).meta({ description: 'list of templates' }).exactOptional(),
        }),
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
    .input(z.object({ campaignId: CmpIdSchema.exactOptional() }))
    .output(z.array(UploadSchema)),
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
    .input(z.object({ upl_id: UplIdSchema })),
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
    .input(z.object({ upl_id: UplIdSchema })),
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
      z.object({
        upl_id: UplIdSchema,
        originalFilename: z
          .string()
          .meta({ description: 'Original filename provided when the upload is created.' })
          .exactOptional(),
        requiredAddressColumnMapping: RequiredAddressColumnMappingSchema.exactOptional(),
        optionalAddressColumnMapping: OptionalAddressColumnMappingSchema.exactOptional(),
        metadata: UploadsMetadataSchema.exactOptional(),
        mergeVariableColumnMapping: MergeVariableColumnMappingSchema.exactOptional(),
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
    .input(z.object({ upl_id: UplIdSchema }))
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
      z.object({
        upl_id: UplIdSchema,
        type: z.enum(['all', 'failures', 'successes']).exactOptional(),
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
      z.object({
        upl_id: UplIdSchema,
        status: z.enum(['Validated', 'Failed', 'Processing']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(100)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
      }),
    )
    .output(
      z
        .looseObject({
          data: z.array(
            z.object({
              rowNumber: z
                .number()
                .meta({ description: 'The row number of the csv file containing this data.' })
                .exactOptional(),
              status: z
                .enum(['Validated', 'Failed', 'Processing'])
                .meta({ description: 'The processing status of line item.' })
                .exactOptional(),
              errorMessage: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The error message detailing the reason why processing the line item failed.',
                })
                .exactOptional(),
              mailpieceId: z
                .string()
                .nullable()
                .meta({
                  description: 'The mailpiece id created from the line item when it was validated.',
                })
                .exactOptional(),
              originalData: z
                .object({})
                .meta({
                  description:
                    'Key-value pairs where each key is the column header and each value is the value of the column for the row.',
                })
                .exactOptional(),
            }),
          ),
          next_url: z
            .string()
            .nullable()
            .meta({ description: 'Url of next page of items in list.' })
            .exactOptional(),
          prev_url: z
            .string()
            .nullable()
            .meta({ description: 'Url of previous page of items in list.' })
            .exactOptional(),
          count: CountSchema,
          total_count: z
            .int()
            .meta({
              description:
                'Indicates the total number of records. Provided when the request specifies an "include" query parameter',
            }),
        })
        .refine((val) => ['offset'].every((key) => key in val)),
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
    .input(z.object({ upl_id: UplIdSchema, ex_id: ExIdSchema }))
    .output(
      z.object({
        id: ExIdSchema,
        dateCreated: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'A timestamp in ISO 8601 format of the date the export was created',
          }),
        dateModified: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'A timestamp in ISO 8601 format of the date the export was last modified',
          }),
        deleted: z
          .boolean()
          .meta({
            description: 'Returns as `true` if the resource has been successfully deleted.',
          }),
        s3Url: z.string().meta({ description: 'The URL for the generated export file.' }),
        state: z
          .enum(['in_progress', 'failed', 'succeeded'])
          .meta({
            description:
              'The state of the export file, which can be `in_progress`, `failed` or `succeeded`.',
          }),
        type: z
          .enum(['all', 'failures', 'successes'])
          .meta({
            description: 'The export file type, which can be `all`, `failures` or `successes`.',
          }),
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
      z.object({
        case: z.enum(['upper', 'proper']).default('upper').exactOptional(),
        valid_addresses: z
          .stringbool()
          .pipe(z.union([z.literal(true), z.literal(false)]))
          .default(false)
          .exactOptional(),
        address_prefix: z
          .string()
          .meta({
            description: 'Only accepts numbers and street names in an alphanumeric format.\n',
          }),
        city: z
          .string()
          .meta({
            description:
              'An optional city input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
          })
          .exactOptional(),
        state: z
          .string()
          .meta({
            description:
              'An optional state input used to filter suggestions. Case insensitive and does not match partial abbreviations.\n',
          })
          .exactOptional(),
        zip_code: z
          .string()
          .meta({
            description:
              'An optional ZIP Code input used to filter suggestions. Matches partial entries.\n',
          })
          .exactOptional(),
        geo_ip_sort: z
          .boolean()
          .meta({
            description:
              'If `true`, sort suggestions by proximity to the IP set in the `X-Forwarded-For` header.\n',
          })
          .exactOptional(),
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
      z.object({
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(5)
          .meta({ examples: [5] })
          .exactOptional(),
        latitude: z
          .float32()
          .min(-90)
          .max(90)
          .nullable()
          .meta({
            description:
              'A positive or negative decimal indicating the geographic latitude of the address, specifying the north-to-south position of a location. This should be input with `longitude` to pinpoint locations on a map.\n',
          }),
        longitude: z
          .float32()
          .min(-180)
          .max(180)
          .nullable()
          .meta({
            description:
              'A positive or negative decimal indicating the geographic longitude of the address, specifying the north-to-south position of a location. This should be input with `latitude` to pinpoint locations on a map.\n',
          }),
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
    .input(z.object({ case: z.enum(['upper', 'proper']).default('upper').exactOptional() }))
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
