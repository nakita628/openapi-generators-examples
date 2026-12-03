import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        account_number: z.string(),
        account_number_iban: z.string().exactOptional(),
        currency: CurrencySchema,
        name: z.string(),
        need_qr: z.boolean().default(false).exactOptional(),
        swift: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .input(z.object({ from: CurrencySchema, to: CurrencySchema }))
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        block_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        partner_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        payment_method: PaymentMethodSchema.exactOptional(),
        payment_status: PaymentStatusSchema.exactOptional(),
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        start_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        end_number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        start_year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        end_year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(PaymentHistorySchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(PaymentHistorySchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(PaymentHistorySchema)),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        emails: z.array(z.string()).exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        account_number: z.string().exactOptional(),
        address: AddressSchema,
        emails: z.array(z.string()).exactOptional(),
        general_ledger_number: z.string().exactOptional(),
        iban: z.string().exactOptional(),
        name: z.string(),
        phone: z.string().exactOptional(),
        swift: z.string().exactOptional(),
        taxcode: z.string().exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        comment: z.string().exactOptional(),
        currency: CurrencySchema,
        general_ledger_number: z.string().exactOptional(),
        general_ledger_taxcode: z.string().exactOptional(),
        name: z.string(),
        net_unit_price: z.float32().exactOptional(),
        unit: z.string(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(IdSchema),
}
