import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AddressSchema,
  BankAccountListSchema,
  BankAccountSchema,
  ConversationRateSchema,
  CurrencySchema,
  DocumentBlockListSchema,
  DocumentInsertSchema,
  DocumentListSchema,
  DocumentPublicUrlSchema,
  DocumentSchema,
  IdSchema,
  OnlineSzamlaStatusSchema,
  OrganizationDataSchema,
  PartnerListSchema,
  PartnerSchema,
  PartnerUpsertSchema,
  PaymentHistorySchema,
  PaymentMethodSchema,
  PaymentStatusSchema,
  ProductListSchema,
  ProductSchema,
  SendDocumentSchema,
  VatSchema,
} from './components'

export const contract = {
  getBankAccounts: oc
    .route({
      method: 'GET',
      path: '/bank-accounts',
      tags: ['BankAccount'],
      summary: 'List all bank account',
      description:
        'Returns a list of your bank accounts. The bank accounts are returned sorted by creation date, with the most recent bank account appearing first.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        page: v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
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
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(BankAccountListSchema),
  postBankAccounts: oc
    .route({
      method: 'POST',
      path: '/bank-accounts',
      tags: ['BankAccount'],
      summary: 'Create a bank account',
      description:
        'Create a new bank account. Returns a bank account object if the create is succeded.',
      successStatus: 201,
      successDescription: 'BankAccount created successfully.',
    })
    .input(BankAccountSchema)
    .output(BankAccountSchema),
  getBankAccountsId: oc
    .route({
      method: 'GET',
      path: '/bank-accounts/{id}',
      tags: ['BankAccount'],
      summary: 'Retrieve a bank account',
      description: 'Retrieves the details of an existing bank account.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(BankAccountSchema),
  putBankAccountsId: oc
    .route({
      method: 'PUT',
      path: '/bank-accounts/{id}',
      tags: ['BankAccount'],
      summary: 'Update a bank account',
      description:
        'Update an existing bank accounts. Returns a bank account object if the update is succeded.',
      successDescription: 'Bank account updated successfully.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        account_number: v.string(),
        account_number_iban: v.optional(v.string()),
        currency: CurrencySchema,
        name: v.string(),
        need_qr: v.optional(v.optional(v.boolean(), false)),
        swift: v.optional(v.string()),
      }),
    )
    .output(BankAccountSchema),
  deleteBankAccountsId: oc
    .route({
      method: 'DELETE',
      path: '/bank-accounts/{id}',
      tags: ['BankAccount'],
      summary: 'Delete a bank account',
      description: 'Delete an existing bank account.',
      successStatus: 204,
      successDescription: 'Bank account deleted successfully.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getCurrencies: oc
    .route({
      method: 'GET',
      path: '/currencies',
      tags: ['Currency'],
      summary: 'Get currencies exchange rate.',
      description: 'Return with the exchange value of given currencies.',
      successDescription: 'Currencies exchange rate returned.',
    })
    .input(v.object({ from: CurrencySchema, to: CurrencySchema }))
    .output(ConversationRateSchema),
  getDocumentBlocks: oc
    .route({
      method: 'GET',
      path: '/document-blocks',
      tags: ['DocumentBlock'],
      summary: 'List all document blocks',
      description:
        'Returns a list of your document blocks. The document blocks are returned sorted by creation date, with the most recent document blocks appearing first.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        page: v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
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
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(DocumentBlockListSchema),
  getDocuments: oc
    .route({
      method: 'GET',
      path: '/documents',
      tags: ['Document'],
      summary: 'List all documents',
      description:
        'Returns a list of your documents. The documents are returned sorted by creation date, with the most recent documents appearing first.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        page: v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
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
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
        block_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        partner_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        payment_method: v.optional(PaymentMethodSchema),
        payment_status: v.optional(PaymentStatusSchema),
        start_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        start_number: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        end_number: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        start_year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        end_year: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(DocumentListSchema),
  postDocuments: oc
    .route({
      method: 'POST',
      path: '/documents',
      tags: ['Document'],
      summary: 'Create a document',
      description: 'Create a new document. Returns a document object if the create is succeded.',
      successStatus: 201,
      successDescription: 'Document created successfully.',
    })
    .input(DocumentInsertSchema)
    .output(DocumentSchema),
  getDocumentsId: oc
    .route({
      method: 'GET',
      path: '/documents/{id}',
      tags: ['Document'],
      summary: 'Retrieve a document',
      description: 'Retrieves the details of an existing document.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DocumentSchema),
  postDocumentsIdCancel: oc
    .route({
      method: 'POST',
      path: '/documents/{id}/cancel',
      tags: ['Document'],
      summary: 'Cancel a document',
      description:
        'Cancel a document. Returns a cancellation document object if the cancellation is succeded.',
      successDescription: 'Document cancellation successfully. Cancel document returned.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DocumentSchema),
  postDocumentsIdCreateFromProforma: oc
    .route({
      method: 'POST',
      path: '/documents/{id}/create-from-proforma',
      tags: ['Document'],
      summary: 'Create a document from proforma.',
      description:
        'Create a new document from proforma. Returns a document object if the create is succeded.',
      successStatus: 201,
      successDescription: 'Document created successfully.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DocumentSchema),
  getDocumentsIdDownload: oc
    .route({
      method: 'GET',
      path: '/documents/{id}/download',
      tags: ['Document'],
      summary: 'Download a document in PDF format.',
      description: 'Download a document. Returns a document in PDF format.',
      successDescription: 'Document PDF file.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getDocumentsIdOnlineSzamla: oc
    .route({
      method: 'GET',
      path: '/documents/{id}/online-szamla',
      tags: ['Document'],
      summary: 'Retrieve a document Online Számla status',
      description: 'Retrieves the details of an existing document status.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(OnlineSzamlaStatusSchema),
  getDocumentsIdPayments: oc
    .route({
      method: 'GET',
      path: '/documents/{id}/payments',
      tags: ['Document'],
      summary: 'Retrieve a payment histroy',
      description: 'Retrieves the details of payment history an existing document.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PaymentHistorySchema)),
  putDocumentsIdPayments: oc
    .route({
      method: 'PUT',
      path: '/documents/{id}/payments',
      tags: ['Document'],
      summary: 'Update payment history',
      description:
        'Update payment history an existing document. Returns a payment history object if the update is succeded.',
      successDescription: 'Payment history updated successfully.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PaymentHistorySchema)),
  deleteDocumentsIdPayments: oc
    .route({
      method: 'DELETE',
      path: '/documents/{id}/payments',
      tags: ['Document'],
      summary: 'Delete all payment history on document',
      description: 'Delete all exist payment history on document.',
      successDescription: 'Payment history deleted successfully.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(PaymentHistorySchema)),
  getDocumentsIdPublicUrl: oc
    .route({
      method: 'GET',
      path: '/documents/{id}/public-url',
      tags: ['Document'],
      summary: 'Retrieve a document download public url.',
      description: 'Retrieves public url to download an existing document.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(DocumentPublicUrlSchema),
  postDocumentsIdSend: oc
    .route({
      method: 'POST',
      path: '/documents/{id}/send',
      tags: ['Document'],
      summary: 'Send invoice to given email adresses.',
      description: 'Returns a list of emails, where the invoice is sent.',
      successDescription: 'List of email adresses where the invoice sent.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        emails: v.optional(v.array(v.string())),
      }),
    )
    .output(SendDocumentSchema),
  getOrganization: oc
    .route({
      method: 'GET',
      path: '/organization',
      tags: ['Organization'],
      summary: 'Retrieve a organization data.',
      description: 'Retrieves the data of organization.',
      successDescription: 'Success response',
    })
    .output(OrganizationDataSchema),
  getPartners: oc
    .route({
      method: 'GET',
      path: '/partners',
      tags: ['Partner'],
      summary: 'List all partners',
      description:
        'Returns a list of your partners. The partners are returned sorted by creation date, with the most recent partners appearing first.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        page: v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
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
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(PartnerListSchema),
  postPartners: oc
    .route({
      method: 'POST',
      path: '/partners',
      tags: ['Partner'],
      summary: 'Create a partner',
      description: 'Create a new partner. Returns a partner object if the create is succeded.',
      successStatus: 201,
      successDescription: 'Partner created successfully.',
    })
    .input(PartnerUpsertSchema)
    .output(PartnerSchema),
  getPartnersId: oc
    .route({
      method: 'GET',
      path: '/partners/{id}',
      tags: ['Partner'],
      summary: 'Retrieve a partner',
      description: 'Retrieves the details of an existing partner.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(PartnerSchema),
  putPartnersId: oc
    .route({
      method: 'PUT',
      path: '/partners/{id}',
      tags: ['Partner'],
      summary: 'Update a partner',
      description:
        'Update an existing partner. Returns a partner object if the update is succeded.',
      successDescription: 'Partner updated successfully.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        account_number: v.optional(v.string()),
        address: AddressSchema,
        emails: v.optional(v.array(v.string())),
        general_ledger_number: v.optional(v.string()),
        iban: v.optional(v.string()),
        name: v.string(),
        phone: v.optional(v.string()),
        swift: v.optional(v.string()),
        taxcode: v.optional(v.string()),
      }),
    )
    .output(PartnerSchema),
  deletePartnersId: oc
    .route({
      method: 'DELETE',
      path: '/partners/{id}',
      tags: ['Partner'],
      summary: 'Delete a partner',
      description: 'Delete an existing partner.',
      successStatus: 204,
      successDescription: 'Partner deleted successfully.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getProducts: oc
    .route({
      method: 'GET',
      path: '/products',
      tags: ['Product'],
      summary: 'List all product',
      description:
        'Returns a list of your products. The partners are returned sorted by creation date, with the most recent partners appearing first.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        page: v.optional(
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
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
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
              '25',
            ),
            v.metadata({ default: 25 }),
          ),
        ),
      }),
    )
    .output(ProductListSchema),
  postProducts: oc
    .route({
      method: 'POST',
      path: '/products',
      tags: ['Product'],
      summary: 'Create a product',
      description: 'Create a new product. Returns a product object if the create is succeded.',
      successStatus: 201,
      successDescription: 'Product created successfully.',
    })
    .input(ProductSchema)
    .output(ProductSchema),
  getProductsId: oc
    .route({
      method: 'GET',
      path: '/products/{id}',
      tags: ['Product'],
      summary: 'Retrieve a product',
      description: 'Retrieves the details of an existing product.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(ProductSchema),
  putProductsId: oc
    .route({
      method: 'PUT',
      path: '/products/{id}',
      tags: ['Product'],
      summary: 'Update a product',
      description:
        'Update an existing product. Returns a product object if the update is succeded.',
      successDescription: 'Product updated successfully.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        comment: v.optional(v.string()),
        currency: CurrencySchema,
        general_ledger_number: v.optional(v.string()),
        general_ledger_taxcode: v.optional(v.string()),
        name: v.string(),
        net_unit_price: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        unit: v.string(),
        vat: VatSchema,
      }),
    )
    .output(ProductSchema),
  deleteProductsId: oc
    .route({
      method: 'DELETE',
      path: '/products/{id}',
      tags: ['Product'],
      summary: 'Delete a product',
      description: 'Delete an existing product.',
      successStatus: 204,
      successDescription: 'Product deleted successfully.',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  getUtilsConvertLegacyIdId: oc
    .route({
      method: 'GET',
      path: '/utils/convert-legacy-id/{id}',
      tags: ['Util'],
      summary: 'Convert legacy ID to v3 ID.',
      description: 'Retrieves the API v3 ID.',
      successDescription: 'Success response',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(IdSchema),
}
