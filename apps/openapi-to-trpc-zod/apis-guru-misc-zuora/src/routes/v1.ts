import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountSchema,
  AmendRequestSchema,
  CommonResponseTypeSchema,
  CreateEntityTypeSchema,
  CreateOrderOrderActionSchema,
  CreateOrderOrderLineItemSchema,
  CreatePaymentTypeSchema,
  CreditMemoApplyDebitMemoRequestTypeSchema,
  CreditMemoApplyInvoiceRequestTypeSchema,
  CreditMemoEntityPrefixSchema,
  CreditMemoFromChargeTypeSchema,
  CreditMemoFromInvoiceTypeSchema,
  CreditMemoUnapplyDebitMemoRequestTypeSchema,
  CreditMemoUnapplyInvoiceRequestTypeSchema,
  DebitMemoEntityPrefixSchema,
  DebitMemoFromChargeTypeSchema,
  DebitMemoFromInvoiceTypeSchema,
  EventRevenueItemTypeSchema,
  GETPaymentRunCollectionTypeSchema,
  GETPaymentRunDataArrayResponseSchema,
  GETPaymentRunSummaryResponseSchema,
  GETPaymentRunTypeSchema,
  GetOrderLineItemResponseTypeSchema,
  InvoiceEntityPrefixSchema,
  OrderActionObjectCustomFieldsSchema,
  OrderObjectCustomFieldsSchema,
  POSTAccountTypeSchema,
  POSTAccountingCodeTypeSchema,
  POSTAccountingPeriodTypeSchema,
  POSTAuthorizeResponseSchema,
  POSTBillingDocumentFilesDeletionJobRequestSchema,
  POSTDecryptionTypeSchema,
  POSTDocumentPropertiesTypeSchema,
  POSTEntityConnectionsTypeSchema,
  POSTHMACSignatureTypeSchema,
  POSTInvoiceCollectTypeSchema,
  POSTJournalEntryTypeSchema,
  POSTJournalRunTypeSchema,
  POSTOrderPreviewRequestTypeSchema,
  POSTPaymentMethodDecryptionSchema,
  POSTPaymentMethodRequestSchema,
  POSTPaymentMethodTypeSchema,
  POSTPaymentRunRequestSchema,
  POSTQuoteDocTypeSchema,
  POSTRSASignatureTypeSchema,
  POSTReconcileRefundResponseSchema,
  POSTRevenueScheduleByChargeTypeSchema,
  POSTRevenueScheduleByDateRangeTypeSchema,
  POSTRevenueScheduleByTransactionRatablyCMTypeSchema,
  POSTRevenueScheduleByTransactionRatablyDMTypeSchema,
  POSTRevenueScheduleByTransactionTypeSchema,
  POSTSequenceSetsRequestSchema,
  POSTSubscriptionPreviewTypeSchema,
  POSTSubscriptionTypeSchema,
  POSTTaxationItemForCMTypeSchema,
  POSTTaxationItemForDMTypeSchema,
  POSTVoidAuthorizeResponseSchema,
  PUTAccountTypeSchema,
  PUTAccountingCodeTypeSchema,
  PUTAccountingPeriodTypeSchema,
  PUTAllocateManuallyTypeSchema,
  PUTBasicSummaryJournalEntryTypeSchema,
  PUTBatchDebitMemosRequestSchema,
  PUTCreditMemoTypeSchema,
  PUTDebitMemoTypeSchema,
  PUTPaymentMethodRequestSchema,
  PUTPaymentMethodTypeSchema,
  PUTRSBasicInfoTypeSchema,
  PUTRSTermTypeSchema,
  PUTRefundTypeSchema,
  PUTSpecificDateAllocationTypeSchema,
  PUTSubscriptionTypeSchema,
  PUTTaxationItemTypeSchema,
  PUTWriteOffInvoiceRequestSchema,
  PaymentDebitMemoApplicationApplyRequestTypeSchema,
  PaymentDebitMemoApplicationUnapplyRequestTypeSchema,
  PaymentEntityPrefixSchema,
  PaymentInvoiceApplicationApplyRequestTypeSchema,
  PaymentInvoiceApplicationUnapplyRequestTypeSchema,
  PostBillingPreviewParamSchema,
  PostBillingPreviewRunParamSchema,
  PostInvoiceTypeSchema,
  PostNonRefRefundTypeSchema,
  PostOrderLineItemsRequestTypeSchema,
  PostRefundTypeSchema,
  ProcessingOptionsSchema,
  ProxyActionqueryMoreResponseSchema,
  ProxyCreateAccountSchema,
  ProxyCreateContactSchema,
  ProxyCreateCreditBalanceAdjustmentSchema,
  ProxyCreateFeatureSchema,
  ProxyCreateInvoiceAdjustmentSchema,
  ProxyCreateOrModifyResponseSchema,
  ProxyCreatePaymentMethodSchema,
  ProxyCreatePaymentSchema,
  ProxyCreateProductRatePlanChargeSchema,
  ProxyCreateProductRatePlanSchema,
  ProxyCreateProductSchema,
  ProxyCreateRefundSchema,
  ProxyCreateTaxationItemSchema,
  ProxyCreateUsageSchema,
  ProxyDeleteResponseSchema,
  ProxyGetCommunicationProfileSchema,
  ProxyGetImportSchema,
  ProxyGetPaymentMethodTransactionLogSchema,
  ProxyGetRefundInvoicePaymentSchema,
  ProxyModifyAccountSchema,
  ProxyModifyAmendmentSchema,
  ProxyModifyContactSchema,
  ProxyModifyCreditBalanceAdjustmentSchema,
  ProxyModifyFeatureSchema,
  ProxyModifyInvoiceAdjustmentSchema,
  ProxyModifyInvoiceSchema,
  ProxyModifyPaymentMethodSchema,
  ProxyModifyPaymentSchema,
  ProxyModifyProductRatePlanChargeSchema,
  ProxyModifyProductRatePlanSchema,
  ProxyModifyProductSchema,
  ProxyModifyRatePlanChargeSchema,
  ProxyModifyRefundSchema,
  ProxyModifySubscriptionSchema,
  ProxyModifyTaxationItemSchema,
  ProxyModifyUsageSchema,
  PutBatchInvoiceTypeSchema,
  PutInvoiceTypeSchema,
  PutOrderLineItemUpdateTypeSchema,
  QuoteObjectFieldsSchema,
  RampRequestSchema,
  RatePlanChargeObjectCustomFieldsSchema,
  RatePlanObjectCustomFieldsSchema,
  RefundEntityPrefixSchema,
  RevenueScheduleItemTypeSchema,
  RevproAccountingCodesSchema,
  SubscribeRequestSchema,
  SubscriptionObjectCustomFieldsSchema,
  UpdatePaymentTypeSchema,
  ZObjectSchema,
  ZObjectUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AccountingCodes: t.procedure
    .input(z.object({ pageSize: z.int().max(300).default(300).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountingCodes: t.procedure.input(POSTAccountingCodeTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountingCodesAcId: t.procedure.input(z.object({ 'ac-id': z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1AccountingCodesAcId: t.procedure
    .input(z.object({ 'ac-id': z.string(), body: PUTAccountingCodeTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountingCodesAcId: t.procedure.input(z.object({ 'ac-id': z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1AccountingCodesAcIdActivate: t.procedure
    .input(z.object({ 'ac-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingCodesAcIdDeactivate: t.procedure
    .input(z.object({ 'ac-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountingPeriods: t.procedure
    .input(z.object({ pageSize: z.int().max(300).default(300).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountingPeriods: t.procedure.input(POSTAccountingPeriodTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountingPeriodsApId: t.procedure.input(z.object({ 'ap-id': z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1AccountingPeriodsApId: t.procedure
    .input(z.object({ 'ap-id': z.string(), body: PUTAccountingPeriodTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountingPeriodsApId: t.procedure
    .input(z.object({ 'ap-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApIdClose: t.procedure
    .input(z.object({ 'ap-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApIdPendingClose: t.procedure
    .input(z.object({ 'ap-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApIdReopen: t.procedure
    .input(z.object({ 'ap-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApIdRunTrialBalance: t.procedure
    .input(z.object({ 'ap-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accounts: t.procedure.input(POSTAccountTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AccountsBillingDocumentsFilesDeletionJobs: t.procedure
    .input(POSTBillingDocumentFilesDeletionJobRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsBillingDocumentsFilesDeletionJobsJobId: t.procedure
    .input(z.object({ jobId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountKey: t.procedure.input(z.object({ 'account-key': z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1AccountsAccountKey: t.procedure
    .input(z.object({ 'account-key': z.string(), body: PUTAccountTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountKeySummary: t.procedure
    .input(z.object({ 'account-key': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsIdBillingDocumentsGenerate: t.procedure
    .input(
      z.object({
        id: z.string(),
        autoPost: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .meta({
            description:
              'Whether to automatically post the billing documents after the draft billing documents are generated. \n\nIf an error occurs during posting billing documents, the draft billing documents are not generated too.\n',
          })
          .exactOptional(),
        autoRenew: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .meta({
            description:
              'Whether to automatically renew the subscriptions with **Auto Renew** set to **Yes**. \n',
          })
          .exactOptional(),
        chargeTypeToExclude: z
          .array(z.string())
          .meta({
            description:
              'The types of the charges to be excluded from the generation of billing documents. The field values are case insensitive. Supported values include `onetime`, `recurring`, and `usage`. \n',
          })
          .exactOptional(),
        effectiveDate: z.iso
          .date()
          .meta({
            description:
              'The date on which to generate the billing documents, in `yyyy-mm-dd` format.\n',
          })
          .exactOptional(),
        subscriptionIds: z
          .array(z.string())
          .meta({
            description:
              'The IDs of the subscriptions that you want to create the billing documents for. \n',
          })
          .exactOptional(),
        targetDate: z.iso
          .date()
          .meta({
            description:
              'The date used to determine which charges are to be billed, in `yyyy-mm-dd` format.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionAmend: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        requests: z
          .array(AmendRequestSchema)
          .meta({
            description:
              'The value of this field must be an array that contains a single AmendRequest object. To specify multiple Amendment objects, use the `Amendments` field of the AmendRequest object.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionCreate: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        objects: z.array(ZObjectSchema).meta({ description: '' }),
        type: z.string().meta({ description: '' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionDelete: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        ids: z
          .array(z.string())
          .meta({ description: 'A list of one or more IDs for the objects you want to delete.\n' }),
        type: z.string().meta({ description: 'The type of object that you are deleting.\n' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionExecute: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        ids: z
          .array(z.string())
          .meta({
            description: 'The ID of the object. **Values:** a valid InvoiceSplit object ID.\n',
          }),
        synchronous: z
          .boolean()
          .meta({
            description:
              'Indicates if the call is synchronous or asynchronous. **Values:** `false`\n',
          }),
        type: z
          .literal('InvoiceSplit')
          .meta({ description: 'Specifies the type of executed item. \n' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionGenerate: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        objects: z.array(ZObjectSchema).meta({ description: '' }),
        type: z.literal('Invoice').meta({ description: '' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionQuery: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        conf: z
          .object({
            batchSize: z
              .int()
              .meta({
                description:
                  'Defines the batch size of the query result. The range is 1 - 2000 (inclusive). If a value higher than 2000 is submitted, only 2000 results are returned.\n',
              })
              .exactOptional(),
          })
          .meta({ description: '' })
          .exactOptional(),
        queryString: z
          .string()
          .meta({
            description:
              '[ZOQL](https://knowledgecenter.zuora.com/DC_Developers/K_Zuora_Object_Query_Language) expression that specifies the object to query, the fields to retrieve, and any filters.\n\n**Note:** When querying one time charges from ProductRatePlanCharge, you need to specify the `ChargeType` value as `One-Time` rather than `OneTime`.\n',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionQueryMore: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        queryLocator: z.string().meta({ description: '' }),
      }),
    )
    .output(ProxyActionqueryMoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionSubscribe: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        subscribes: z.array(SubscribeRequestSchema).meta({ description: '' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionUpdate: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        objects: z.array(ZObjectUpdateSchema).meta({ description: '' }),
        type: z.string().meta({ description: '' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AmendmentsSubscriptionsSubscriptionId: t.procedure
    .input(z.object({ 'subscription-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AmendmentsAmendmentKey: t.procedure
    .input(z.object({ 'amendment-key': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsyncJobsJobId: t.procedure.input(z.object({ jobId: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AsyncOrders: t.procedure
    .input(
      z.object({
        returnIds: z.boolean().default(false).exactOptional(),
        customFields: OrderObjectCustomFieldsSchema.exactOptional(),
        description: z
          .string()
          .max(500)
          .meta({ description: 'A description of the order.' })
          .exactOptional(),
        existingAccountNumber: z
          .string()
          .max(70)
          .meta({
            description:
              'The account number that this order will be created under. It can be either the accountNumber or the account info provided. It will return an error if both are specified.\nNote that this actually specifies the invoice owner account of the subscriptions included in this order.\n',
          })
          .exactOptional(),
        newAccount: AccountSchema.exactOptional(),
        orderDate: z.iso
          .date()
          .meta({
            description:
              'The date when the order is signed. All the order actions under this order will use this order date as the contract effective date if the contract effective date field is skipped or its value is left as null.',
          }),
        orderLineItems: z
          .array(CreateOrderOrderLineItemSchema)
          .meta({
            description:
              '[Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) are non subscription based items created by an Order, representing transactional charges such as one-time fees, physical goods, or professional service charges that are not sold as subscription services. \n\nWith the Order Line Items feature enabled, you can now launch non-subscription and hybrid monetization business models in Zuora, in addition to subscription business models.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/). \n',
          })
          .exactOptional(),
        orderNumber: z
          .string()
          .max(100)
          .meta({
            description:
              'The order number of the new order. If not provided, system will auto-generate a number for this order.',
          })
          .exactOptional(),
        processingOptions: ProcessingOptionsSchema.exactOptional(),
        subscriptions: z
          .array(
            z.object({
              customFields: SubscriptionObjectCustomFieldsSchema.exactOptional(),
              orderActions: z
                .array(CreateOrderOrderActionSchema)
                .meta({
                  description:
                    'The actions to be applied to the subscription. Order actions will be stored with the sequence when it was provided in the request.',
                })
                .exactOptional(),
              quote: QuoteObjectFieldsSchema.exactOptional(),
              ramp: RampRequestSchema.exactOptional(),
              subscriptionNumber: z
                .string()
                .meta({
                  description:
                    'Leave this empty to represent new subscription creation. Specify a subscription number to update an existing subscription.\n',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Each item includes a set of order actions, which will be applied to the same base subscription.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AsyncOrdersPreview: t.procedure.input(POSTOrderPreviewRequestTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Attachments: t.procedure
    .input(
      z.object({
        description: z.string().exactOptional(),
        associatedObjectType: z.enum([
          'Account',
          'Invoice',
          'Subscription',
          'CreditMemo',
          'DebitMemo',
        ]),
        associatedObjectKey: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttachmentsAttachmentId: t.procedure
    .input(z.object({ 'attachment-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AttachmentsAttachmentId: t.procedure
    .input(
      z.object({
        'attachment-id': z.string(),
        description: z
          .string()
          .meta({ description: 'Description of the attachment.\n' })
          .exactOptional(),
        fileName: z
          .string()
          .meta({
            description:
              'File name of the attachment. The value should not contain the file extension. Only the file name without the extension can be edited.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AttachmentsAttachmentId: t.procedure
    .input(z.object({ 'attachment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttachmentsObjectTypeObjectKey: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        'object-type': z.enum(['account', 'invoice', 'subscription', 'creditmemo', 'debitmemo']),
        'object-key': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillRunsBillRunIdEmails: t.procedure
    .input(
      z.object({
        billRunId: z.string(),
        resend: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to send out emails for all the billing documents that are associated with the bill run. If the value is `false`, emails are sent out only for the billing documents that never have emails sent out.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingDocuments: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        accountId: z.uuid(),
        documentDate: z.iso.date().exactOptional(),
        status: z.enum(['Draft', 'Posted', 'Canceled', 'Error']).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPreviewRuns: t.procedure.input(PostBillingPreviewRunParamSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BillingPreviewRunsBillingPreviewRunId: t.procedure
    .input(z.object({ billingPreviewRunId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Bulk: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BulkBulkKey: t.procedure.input(z.object({ 'bulk-key': z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1BulkBulkKeyStop: t.procedure.input(z.object({ 'bulk-key': z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CatalogProductProductId: t.procedure
    .input(z.object({ 'product-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CatalogProducts: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().max(40).default(10).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CatalogProductsProductIdShare: t.procedure
    .input(
      z.object({
        'product-id': z.string(),
        toEntityIds: z
          .array(z.string())
          .meta({ description: 'The entity that you want to share the product with.\n' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargeRevenueSummariesSubscriptionChargesChargeKey: t.procedure
    .input(z.object({ 'charge-key': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargeRevenueSummariesCrsNumber: t.procedure
    .input(z.object({ 'crs-number': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connections: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1ContactsContactIdScrub: t.procedure
    .input(z.object({ contactId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Creditmemos: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        accountId: z.string().exactOptional(),
        amount: z.number().exactOptional(),
        appliedAmount: z.number().exactOptional(),
        autoApplyUponPosting: z.boolean().exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        creditMemoDate: z.iso.date().exactOptional(),
        currency: z.string().exactOptional(),
        excludeFromAutoApplyRules: z.boolean().exactOptional(),
        number: z.string().exactOptional(),
        referredInvoiceId: z.string().exactOptional(),
        refundAmount: z.number().exactOptional(),
        status: z
          .enum([
            'Draft',
            'Posted',
            'Canceled',
            'Error',
            'PendingForTax',
            'Generating',
            'CancelInProgress',
          ])
          .exactOptional(),
        targetDate: z.iso.date().exactOptional(),
        taxAmount: z.number().exactOptional(),
        totalTaxExemptAmount: z.number().exactOptional(),
        transferredToAccounting: z
          .enum(['Processing', 'Yes', 'No', 'Error', 'Ignore'])
          .exactOptional(),
        unappliedAmount: z.number().exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Creditmemos: t.procedure.input(CreditMemoFromChargeTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CreditmemosCreditMemoId: t.procedure
    .input(z.object({ creditMemoId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoId: t.procedure
    .input(z.object({ creditMemoId: z.string(), body: PUTCreditMemoTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CreditmemosCreditMemoId: t.procedure
    .input(z.object({ creditMemoId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdApply: t.procedure
    .input(
      z.object({
        creditMemoId: z.string(),
        debitMemos: z
          .array(CreditMemoApplyDebitMemoRequestTypeSchema)
          .meta({
            description:
              'Container for debit memos that the credit memo is applied to. The maximum number of debit memos is 1,000.\n',
          })
          .exactOptional(),
        effectiveDate: z.iso
          .date()
          .meta({ description: 'The date when the credit memo is applied.\n' })
          .exactOptional(),
        invoices: z
          .array(CreditMemoApplyInvoiceRequestTypeSchema)
          .meta({
            description:
              'Container for invoices that the credit memo is applied to. The maximum number of invoices is 1,000.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdCancel: t.procedure
    .input(z.object({ creditMemoId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditMemoIdEmails: t.procedure
    .input(
      z.object({
        creditMemoId: z.string(),
        emailAddresses: z
          .string()
          .meta({
            description:
              'The valid email addresses you want to email a credit memo to. Use commas to separate email addresses.\n\n**Note:** This field is only applicable if you set the `useEmailTemplateSetting` field to `false`.\n',
          })
          .exactOptional(),
        includeAdditionalEmailAddresses: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .meta({
            description:
              'Indicates whether to send a credit memo to the additional email addresses of the memo account. \n\n\nYou can set the additional email addresses in the **Additional Email Addresses** field on the account detail page from the Zuora UI. See [Create a Customer Account](https://knowledgecenter.zuora.com/BC_Subscription_Management/Customer_Accounts/B_Create_a_Customer_Account#section_2) for more information.\n',
          })
          .exactOptional(),
        useEmailTemplateSetting: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .meta({
            description:
              'Indicates whether to email a credit memo based on the email template setting. \n\nIf you set this field to `true`, the credit memo is sent to the email addresses specified in the **To Email** field of the email template. The email template is the one you set in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. See [Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information about how to edit the **To Email** field in the email template.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditMemoIdFiles: t.procedure
    .input(z.object({ creditMemoId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdItems: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        creditMemoId: z.string(),
        amount: z.number().exactOptional(),
        appliedAmount: z.number().exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        id: z.string().exactOptional(),
        refundAmount: z.number().exactOptional(),
        serviceEndDate: z.iso.date().exactOptional(),
        serviceStartDate: z.iso.date().exactOptional(),
        sku: z.string().exactOptional(),
        skuName: z.string().exactOptional(),
        sourceItemId: z.string().exactOptional(),
        subscriptionId: z.string().exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdItemsCmitemid: t.procedure
    .input(z.object({ cmitemid: z.string(), creditMemoId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItems: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        cmitemid: z.string(),
        creditMemoId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdParts: t.procedure
    .input(
      z.object({ pageSize: z.int().max(40).default(20).exactOptional(), creditMemoId: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdPartsPartid: t.procedure
    .input(z.object({ partid: z.string(), creditMemoId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdPartsPartidItemparts: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        partid: z.string(),
        creditMemoId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartid: t.procedure
    .input(z.object({ partid: z.string(), itempartid: z.string(), creditMemoId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditMemoIdPdfs: t.procedure
    .input(z.object({ creditMemoId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdPost: t.procedure
    .input(z.object({ creditMemoId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditMemoIdTaxationitems: t.procedure
    .input(
      z.object({
        creditMemoId: z.string(),
        taxationItems: z
          .array(POSTTaxationItemForCMTypeSchema)
          .meta({ description: 'Container for taxation items.\n' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdUnapply: t.procedure
    .input(
      z.object({
        creditMemoId: z.string(),
        debitMemos: z
          .array(CreditMemoUnapplyDebitMemoRequestTypeSchema)
          .meta({
            description:
              'Container for debit memos that the credit memo is unapplied from. The maximum number of debit memos is 1,000.\n',
          })
          .exactOptional(),
        effectiveDate: z.iso
          .date()
          .meta({ description: 'The date when the credit memo is unapplied.\n' })
          .exactOptional(),
        invoices: z
          .array(CreditMemoUnapplyInvoiceRequestTypeSchema)
          .meta({
            description:
              'Container for invoices that the credit memo is unapplied from. The maximum number of invoices is 1,000.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdUnpost: t.procedure
    .input(z.object({ creditMemoId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditmemoIdRefunds: t.procedure
    .input(z.object({ creditmemoId: z.string(), body: PostNonRefRefundTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomExchangeRatesCurrency: t.procedure
    .input(z.object({ currency: z.string(), startDate: z.string(), endDate: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Debitmemos: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        accountId: z.string().exactOptional(),
        amount: z.number().exactOptional(),
        balance: z.number().exactOptional(),
        beAppliedAmount: z.number().exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        currency: z.string().exactOptional(),
        debitMemoDate: z.iso.date().exactOptional(),
        dueDate: z.iso.date().exactOptional(),
        number: z.string().exactOptional(),
        referredInvoiceId: z.string().exactOptional(),
        status: z
          .enum([
            'Draft',
            'Posted',
            'Canceled',
            'Error',
            'PendingForTax',
            'Generating',
            'CancelInProgress',
          ])
          .exactOptional(),
        targetDate: z.iso.date().exactOptional(),
        taxAmount: z.number().exactOptional(),
        totalTaxExemptAmount: z.number().exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Debitmemos: t.procedure.input(PUTBatchDebitMemosRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Debitmemos: t.procedure.input(DebitMemoFromChargeTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DebitmemosDebitMemoId: t.procedure.input(z.object({ debitMemoId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1DebitmemosDebitMemoId: t.procedure
    .input(z.object({ debitMemoId: z.string(), body: PUTDebitMemoTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DebitmemosDebitMemoId: t.procedure
    .input(z.object({ debitMemoId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoIdApplicationParts: t.procedure
    .input(z.object({ debitMemoId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DebitmemosDebitMemoIdCancel: t.procedure
    .input(z.object({ debitMemoId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdCollect: t.procedure
    .input(
      z.object({
        debitMemoId: z.string(),
        applicationOrder: z
          .array(z.string())
          .meta({
            description:
              'The priority order to apply credit memos and/or unapplied payments to the debit memo. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply the debit memo.\n',
          })
          .exactOptional(),
        applyCredit: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to automatically apply credit memos or unapplied payments, or both to the debit memo.\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the debit memo. If no value is specified or the value is `false`, no action is taken.\n',
          })
          .exactOptional(),
        collect: z
          .boolean()
          .default(false)
          .meta({
            description: 'Indicates if the current request needs to collect payment or not.\n',
          })
          .exactOptional(),
        payment: z
          .object({
            gatewayId: z
              .string()
              .meta({
                description:
                  'The ID of the gateway instance that processes the payment. The ID must be a valid gateway instance ID and this gateway must support the specific payment method.\nIf no gateway ID is specified in the request body, the default gateway for the customer account is used automatically, if this default one is not configured, the default gateway of the tenant would be used.\n',
              })
              .exactOptional(),
            paymentMethodId: z
              .string()
              .meta({
                description:
                  'The unique ID of the payment method that the customer used to make the payment.\nIf no payment method ID is specified in the request body, the default payment method for the customer account is used automatically. If the default payment method is different from the type of payments that you want to create, an error occurs.\n',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Some detail info that would be used to processed an electronic payment.\nThe info would only effect when `collect` set to `true`.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdEmails: t.procedure
    .input(
      z.object({
        debitMemoId: z.string(),
        emailAddresses: z
          .string()
          .meta({
            description:
              'The valid email addresses you want to email a debit memo to. Use commas to separate email addresses.\n\n**Note:** This field is only applicable if you set the `useEmailTemplateSetting` field to `false`.\n',
          })
          .exactOptional(),
        includeAdditionalEmailAddresses: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .meta({
            description:
              'Indicates whether to send a debit memo to the additional email addresses of the memo account. \n\n\nYou can set the additional email addresses in the **Additional Email Addresses** field on the account detail page from the Zuora UI. See [Create a Customer Account](https://knowledgecenter.zuora.com/BC_Subscription_Management/Customer_Accounts/B_Create_a_Customer_Account#section_2) for more information.\n',
          })
          .exactOptional(),
        useEmailTemplateSetting: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .meta({
            description:
              'Indicates whether to email a debit memo based on the email template setting. \n\nIf you set this field to `true`, the debit memo is sent to the email addresses specified in the **To Email** field of the email template. The email template is the one you set in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. See [Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information about how to edit the **To Email** field in the email template.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdFiles: t.procedure
    .input(z.object({ debitMemoId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoIdItems: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        debitMemoId: z.string(),
        amount: z.number().exactOptional(),
        beAppliedAmount: z.number().exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        id: z.string().exactOptional(),
        serviceEndDate: z.iso.date().exactOptional(),
        serviceStartDate: z.iso.date().exactOptional(),
        sku: z.string().exactOptional(),
        skuName: z.string().exactOptional(),
        sourceItemId: z.string().exactOptional(),
        subscriptionId: z.string().exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoIdItemsDmitemid: t.procedure
    .input(z.object({ dmitemid: z.string(), debitMemoId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItems: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        dmitemid: z.string(),
        debitMemoId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdPdfs: t.procedure
    .input(z.object({ debitMemoId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DebitmemosDebitMemoIdPost: t.procedure
    .input(z.object({ debitMemoId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdTaxationitems: t.procedure
    .input(
      z.object({
        debitMemoId: z.string(),
        taxationItems: z
          .array(POSTTaxationItemForDMTypeSchema)
          .meta({ description: 'Container for taxation items.\n' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DebitmemosDebitMemoIdUnpost: t.procedure
    .input(z.object({ debitMemoId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DescribeObject: t.procedure.input(z.object({ object: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1DocumentProperties: t.procedure.input(POSTDocumentPropertiesTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1DocumentPropertiesDocumentPropertiesId: t.procedure
    .input(
      z.object({
        documentPropertiesId: z.string(),
        customFileName: z
          .string()
          .meta({
            description:
              'The custom file name to use to generate new Word or PDF files for the billing document.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DocumentPropertiesDocumentPropertiesId: t.procedure
    .input(z.object({ documentPropertiesId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DocumentPropertiesDocumentTypeDocumentId: t.procedure
    .input(
      z.object({
        documentType: z.enum(['Invoice', 'CreditMemo', 'DebitMemo']),
        documentId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Entities: t.procedure
    .input(z.object({ provisioned: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Entities: t.procedure.input(CreateEntityTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1EntitiesId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1EntitiesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        displayName: z
          .string()
          .max(255)
          .meta({
            description:
              'The display name of the entity that is shown in the Zuora UI and APIs\n\n**Note:** If you do not specify the display name in the request, the entity name is used as the display name.',
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'The locale that is used in this entity.' })
          .exactOptional(),
        name: z
          .string()
          .max(255)
          .meta({
            description:
              'The name of the entity that is the entity identifier and is unique across all entities in a multi-entity hierarchy.\n\n**Note:** Only alphanumeric characters (letters A–Z and a–z, and digits 0–9), space, period, and hyphen are allowed to be used in entity names. ',
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: 'The time zone that is used in this entity.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EntitiesId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1EntitiesIdProvision: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1EntityConnections: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(300).default(30).exactOptional(),
        type: z.enum(['inbound', 'outbound']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EntityConnections: t.procedure.input(POSTEntityConnectionsTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1EntityConnectionsConnectionIdAccept: t.procedure
    .input(z.object({ 'connection-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EntityConnectionsConnectionIdDeny: t.procedure
    .input(z.object({ 'connection-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EntityConnectionsConnectionIdDisconnect: t.procedure
    .input(z.object({ 'connection-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileId: t.procedure.input(z.object({ 'file-id': z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1GatewaySettlementPaymentsPaymentIdChargeback: t.procedure
    .input(
      z.object({
        'payment-id': z.string(),
        amount: z
          .number()
          .meta({
            description:
              'The amount that needs to be reversed (chargeback). It cannot be greater than the total Payment amount. \n',
          }),
        gatewayResponse: z
          .string()
          .meta({
            description:
              'The transaction response returned by the gateway for this transaction. If the transaction was declined, this reason is provided in the message.\n',
          })
          .exactOptional(),
        gatewayResponseCode: z
          .string()
          .meta({
            description:
              'Response message Code returned by the gateway about the transaction status.\n',
          })
          .exactOptional(),
        referenceId: z
          .string()
          .max(100)
          .meta({
            description:
              'Unique Id generated by the gateway for each transaction. Use this ID to find the respective Zuora Payment ID. \n',
          })
          .exactOptional(),
        secondReferenceId: z
          .string()
          .max(100)
          .meta({
            description: 'The second reference Id. Some gateways use two unique transaction IDs.\n',
          })
          .exactOptional(),
        settledOn: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time of the transaction settlement. The format is `yyyy-mm-dd hh:mm:ss`.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GatewaySettlementPaymentsPaymentIdReject: t.procedure
    .input(
      z.object({
        'payment-id': z.string(),
        gatewayResponse: z
          .string()
          .meta({
            description:
              'The transaction response returned by the gateway for this transaction. If the transaction was declined, this reason is provided in the message.\n',
          })
          .exactOptional(),
        gatewayResponseCode: z
          .string()
          .meta({
            description:
              'Response message Code returned by the gateway about the transaction status.\n',
          })
          .exactOptional(),
        referenceId: z
          .string()
          .max(100)
          .meta({
            description:
              'Unique Id generated by the gateway for each transaction. Use this ID to find the respective Zuora Payment ID. \n',
          })
          .exactOptional(),
        secondReferenceId: z
          .string()
          .max(100)
          .meta({
            description: 'The second reference Id. Some gateway uses two unique transaction IDs.\n',
          })
          .exactOptional(),
        settledOn: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time of the transaction settlement. The format is `yyyy-mm-dd hh:mm:ss`.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GatewaySettlementPaymentsPaymentIdSettle: t.procedure
    .input(
      z.object({
        'payment-id': z.string(),
        settledOn: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time of the transaction settlement. The format is `yyyy-mm-dd hh:mm:ss`.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HmacSignatures: t.procedure.input(POSTHMACSignatureTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Hostedpages: t.procedure
    .input(z.object({ versionNumber: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Invoices: t.procedure.input(PutBatchInvoiceTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Invoices: t.procedure.input(PostInvoiceTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1InvoicesInvoiceId: t.procedure
    .input(z.object({ invoiceId: z.string(), body: PutInvoiceTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceIdApplicationParts: t.procedure
    .input(z.object({ invoiceId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceIdCreditmemos: t.procedure
    .input(z.object({ invoiceId: z.string(), body: CreditMemoFromInvoiceTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceIdDebitmemos: t.procedure
    .input(z.object({ invoiceId: z.string(), body: DebitMemoFromInvoiceTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceIdEmails: t.procedure
    .input(
      z.object({
        invoiceId: z.string(),
        emailAddresses: z
          .string()
          .meta({
            description:
              'The valid email addresses you want to email an invoice to. Use commas to separate email addresses.\n\n**Note:** This field is only applicable if you set the `useEmailTemplateSetting` field to `false`.\n',
          })
          .exactOptional(),
        includeAdditionalEmailAddresses: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .meta({
            description:
              'Indicates whether to send an invoice to the additional email addresses of the invoice account. \n\n\nYou can set the additional email addresses in the **Additional Email Addresses** field on the account detail page from the Zuora UI. See [Create a Customer Account](https://knowledgecenter.zuora.com/BC_Subscription_Management/Customer_Accounts/B_Create_a_Customer_Account#section_2) for more information.\n',
          })
          .exactOptional(),
        useEmailTemplateSetting: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .meta({
            description:
              'Indicates whether to email an invoice based on the email template setting. \n\nIf you set this field to `true`, the invoice is sent to the email addresses specified in the **To Email** field of the email template. The email template is the one you set in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. See [Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information about how to edit the **To Email** field in the email template.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceIdFiles: t.procedure
    .input(
      z.object({ pageSize: z.int().max(40).default(20).exactOptional(), invoiceId: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceIdFiles: t.procedure
    .input(z.object({ invoiceId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceIdItems: t.procedure
    .input(
      z.object({ pageSize: z.int().max(40).default(20).exactOptional(), invoiceId: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceIdItemsItemIdTaxationItems: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        invoiceId: z.string(),
        itemId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1InvoicesInvoiceIdReverse: t.procedure
    .input(
      z.object({
        invoiceId: z.string(),
        applyEffectiveDate: z.iso
          .date()
          .meta({
            description:
              "The date when the credit memo was applied to the invoice that will be reversed, in `yyyy-mm-dd` format. The effective date must be later than or equal to the memo date.\n\nDefault value is today's date.\n",
          })
          .exactOptional(),
        memoDate: z.iso
          .date()
          .meta({
            description:
              "The date when the credit memo was created, in `yyyy-mm-dd` format. The memo date must be later than or equal to the invoice date.\n\nDefault value is today's date.\n",
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1InvoicesInvoiceIdWriteOff: t.procedure
    .input(z.object({ invoiceId: z.string(), body: PUTWriteOffInvoiceRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JournalEntries: t.procedure.input(POSTJournalEntryTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1JournalEntriesJournalRunsJrNumber: t.procedure
    .input(
      z.object({ pageSize: z.int().max(300).default(8).exactOptional(), 'jr-number': z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JournalEntriesJeNumber: t.procedure
    .input(z.object({ 'je-number': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1JournalEntriesJeNumber: t.procedure
    .input(z.object({ 'je-number': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1JournalEntriesJeNumberBasicInformation: t.procedure
    .input(z.object({ 'je-number': z.string(), body: PUTBasicSummaryJournalEntryTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1JournalEntriesJeNumberCancel: t.procedure
    .input(z.object({ 'je-number': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JournalRuns: t.procedure.input(POSTJournalRunTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1JournalRunsJrNumber: t.procedure.input(z.object({ 'jr-number': z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1JournalRunsJrNumber: t.procedure
    .input(z.object({ 'jr-number': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1JournalRunsJrNumberCancel: t.procedure
    .input(z.object({ 'jr-number': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationHistoryCallout: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        objectId: z.string().exactOptional(),
        failedOnly: z.boolean().exactOptional(),
        eventCategory: z.string().exactOptional(),
        includeResponseContent: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationHistoryEmail: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        endTime: z.iso.datetime({ offset: true }).exactOptional(),
        startTime: z.iso.datetime({ offset: true }).exactOptional(),
        objectId: z.string().exactOptional(),
        failedOnly: z.boolean().exactOptional(),
        eventCategory: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectAccount: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreateAccountSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectAccountId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectAccountId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyAccountSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectAccountId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectAmendmentId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectAmendmentId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyAmendmentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectAmendmentId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectBillRun: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        AccountId: z
          .string()
          .meta({
            description:
              'ID of the account used for single account bill run.\n\nThis field is only required if you create ad hoc bill run for a single customer account.\n\n**Character limit:** 32\n',
          })
          .exactOptional(),
        AutoEmail: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Determines whether to auto send email or not by this bill run once the bill run completes.\n\n**Note:** You must enable the [Support Bill Run Auto-Post Billing](https://knowledgecenter.zuora.com/CB_Billing/Billing_Settings/Define_Billing_Rules) rule to pass this field.\n',
          })
          .exactOptional(),
        AutoPost: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Determines whether to auto post bill run or not once the bill run completes.\n\n**Note:** You must enable the [Support Bill Run Auto-Post Billing](https://knowledgecenter.zuora.com/CB_Billing/Billing_Settings/Define_Billing_Rules) rule to pass this field.\n',
          })
          .exactOptional(),
        AutoRenewal: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Determines whether to auto renew subscription or not by this bill run once the bill run completes.\n',
          })
          .exactOptional(),
        Batch: z
          .string()
          .meta({
            description:
              'Batch of accounts for this bill run. \n\nWhen creating ad hoc bill run for multiple customer accounts, this field is only required if the `BillCycleDay`\n field is not specified.\n\n**Character limit:** 20\n\n**Values:** AllBatches or Batchn where n is a number between 1 and 50.\n',
          })
          .exactOptional(),
        BillCycleDay: z
          .string()
          .meta({
            description:
              'The day of the bill cycle.\n\nWhen creating ad hoc bill run for multiple customer accounts, this field is only required if the `Batch` field is not specified.\n\n**Character limit:** 32\n\n**Values:** `AllBillCycleDays` or 01 - 31.\n',
          })
          .exactOptional(),
        ChargeTypeToExclude: z
          .string()
          .meta({
            description:
              'Charge type or types to be excluded, separated with comma.\n\n**Possible Values:** `OneTime`, `Recurring`, `Usage`, or a combination of these values. \n\n**Character limit:** 50\n',
          })
          .exactOptional(),
        InvoiceDate: z.iso
          .date()
          .meta({ description: 'Invoice date for this bill run.\n\n**Character limit:** 29\n' }),
        NoEmailForZeroAmountInvoice: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Determines whether to suppress email for invoices with zero total or not for this bill run once the bill run completes. (Do not email invoices with 0 Invoice Total).\n',
          })
          .exactOptional(),
        TargetDate: z.iso
          .date()
          .meta({
            description:
              'Target date for this bill run. See [Create Bill Run](https://knowledgecenter.zuora.com/CB_Billing/J_Billing_Operations/G_Bill_Runs/Creating_Bill_Runs) for more information.\n\n**Character limit:** 29\n',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectBillRunId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectBillRunId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        InvoiceDate: z.iso
          .date()
          .meta({
            description:
              'The new invoice date of all invoices invloved in the bill run, or the new memo date of all credit memos invloved in the bill run. The date cannot fall in a closed accounting period.\n\nThis field takes effect only when `Status` is set to `Posted`.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
          })
          .exactOptional(),
        Status: z
          .string()
          .meta({
            description:
              'The status for this bill run. See [Status Types](https://knowledgecenter.zuora.com/CB_Billing/J_Billing_Operations/G_Bill_Runs#Status_Types) for more information.\n\nTo cancel a bill run, specify `Canceled`. To post a bill run, specify `Posted`.\n\n**Character limit:** 20\n\n**Values:** \n\n  * `Pending`\n  * `Processing`\n  * `Completed`\n  * `Error`\n  * `Canceled`\n  * `Posted`\n',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectBillRunId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectCommunicationProfileId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .output(ProxyGetCommunicationProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectContact: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreateContactSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectContactId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectContactId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyContactSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectContactId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectCreditBalanceAdjustment: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreateCreditBalanceAdjustmentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectCreditBalanceAdjustmentId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectCreditBalanceAdjustmentId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyCreditBalanceAdjustmentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectExport: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        ConvertToCurrencies: z
          .string()
          .meta({
            description:
              ' The currencies that you want to convert transaction amounts into. You can specify any number of currencies. Specify the currencies using their Foreign Currency Conversion enabled to use this field.\n**Character limit**: **Values**: a list of valid currency codes ',
          })
          .exactOptional(),
        Encrypted: z
          .boolean()
          .meta({
            description:
              ' Exports a secure version of encrypted data source fields. such as the AchAccountNumber field of the PaymentMethod object and the DefaultPaymentMethod data souce objects.\n**Character limit**: 5 **Values:** true, false ',
          })
          .exactOptional(),
        FileId: z
          .string()
          .meta({
            description:
              ' The ID of the file generated by an export query. This file is automatically generated when an Export object is created. Use this file ID with [Get files](https://www.zuora.com/developer/api-reference/#operation/GET_Files) to download the export file.\n**Character limit**: 32 **Values**: automatically generated ',
          })
          .exactOptional(),
        Format: z
          .enum(['csv', 'html', 'Excel'])
          .meta({
            description:
              ' The format that you want the export file to use.\n**Character limit**: 5 ',
          }),
        Name: z
          .string()
          .meta({
            description:
              ' The name of the export.\n**Character limit**: 255 **Values**: a string of 255 characters or fewer ',
          })
          .exactOptional(),
        Query: z
          .string()
          .meta({
            description:
              '[Export ZOQL](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL) query.\n',
          }),
        Size: z
          .int32()
          .meta({
            description:
              ' The number of records or rows exported. This field value is null until the export status is Completed.\n**Character limit**: **Values**: automatically generated ',
          })
          .exactOptional(),
        Status: z
          .string()
          .meta({
            description:
              ' The status of the export. Type: string (enum) **Character limit**: 10 **Values**: automatically generated to be one of the following values:\n\n- Pending\n- Processing\n- Completed\n- Canceled\n- Failed\n',
          })
          .exactOptional(),
        StatusReason: z
          .string()
          .meta({
            description:
              ' The reason for the given status. Use this information to help ascertain why an export failed.\n**Character limi**t: 255 **Values**: automatically generated ',
          })
          .exactOptional(),
        Zip: z
          .boolean()
          .meta({
            description:
              ' Indicates if you want the resulting export file to be compressed into a zip file.\n**Character limit**: **Values**: true, false (default) ',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectExportId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectFeature: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreateFeatureSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectFeatureId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectFeatureId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyFeatureSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectFeatureId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectImport: t.procedure
    .input(z.object({ rejectUnknownFields: z.boolean().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectImportId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .output(ProxyGetImportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectInvoiceAdjustment: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreateInvoiceAdjustmentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceAdjustmentId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectInvoiceAdjustmentId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyInvoiceAdjustmentSchema,
      }),
    )
    .output(ProxyCreateOrModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectInvoiceAdjustmentId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ProxyDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceItemAdjustmentId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectInvoiceItemAdjustmentId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ProxyDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceItemId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectInvoicePayment: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        Amount: z
          .number()
          .meta({
            description:
              ' The amount of the payment.\n**Character limit**: 16 **Values**: a valid currency amount ',
          }),
        InvoiceId: z
          .string()
          .meta({
            description:
              ' The unique ID of the invoice associated with this invoice payment.\n**Character limit**: 32 **Values**: a valid invoice ID ',
          }),
        PaymentId: z
          .string()
          .meta({
            description:
              ' The unique ID of the payment associated with this invoice payment.\n**Character limit**: 32 **V****alues**: a valid payment ID ',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoicePaymentId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectInvoicePaymentId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        Amount: z
          .number()
          .meta({
            description:
              ' The amount of the payment.\n**Character limit**: 16 **Values**: a valid currency amount ',
          })
          .exactOptional(),
      }),
    )
    .output(ProxyCreateOrModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceSplitItemId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceSplitId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectInvoiceId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyInvoiceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectInvoiceId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectPayment: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreatePaymentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectPaymentMethod: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreatePaymentMethodSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectPaymentMethodSnapshotId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectPaymentMethodTransactionLogId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .output(ProxyGetPaymentMethodTransactionLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectPaymentMethodId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectPaymentMethodId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyPaymentMethodSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectPaymentMethodId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectPaymentTransactionLogId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectPaymentId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1ObjectPaymentId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyPaymentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectPaymentId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectProduct: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreateProductSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductFeatureId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectProductFeatureId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectProductRatePlan: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreateProductRatePlanSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectProductRatePlanCharge: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreateProductRatePlanChargeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductRatePlanChargeTierId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectProductRatePlanChargeTierId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        Price: z
          .number()
          .meta({
            description:
              'The price of the tier if the charge is a flat fee, or the price of each unit in the tier if the charge model is tiered pricing.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductRatePlanChargeId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectProductRatePlanChargeId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyProductRatePlanChargeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectProductRatePlanChargeId: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductRatePlanId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectProductRatePlanId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyProductRatePlanSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectProductRatePlanId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectProductId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectProductId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyProductSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectProductId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectRatePlanChargeTierId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRatePlanChargeId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectRatePlanChargeId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyRatePlanChargeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRatePlanId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectRefund: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreateRefundSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRefundInvoicePaymentId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .output(ProxyGetRefundInvoicePaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRefundTransactionLogId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRefundId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectRefundId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyRefundSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectRefundId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectSubscriptionProductFeatureId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectSubscriptionId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectSubscriptionId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifySubscriptionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectSubscriptionId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectTaxationItem: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreateTaxationItemSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectTaxationItemId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectTaxationItemId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyTaxationItemSchema,
      }),
    )
    .output(ProxyCreateOrModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectTaxationItemId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ProxyDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectUnitOfMeasure: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        Active: z
          .boolean()
          .meta({
            description:
              ' Indicates if the UOM is available for new product rate plans. The default value is `true`.\n**Character limit**: 5 **Values**: `true`, `false ` ',
          })
          .exactOptional(),
        DecimalPlaces: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The number of digits to the right of the decimal point that you want to measure for the unit. To use whole numbers only, set this value to 0. You can't change this value after this `UOM` is used in any product, subscription, or usage. **Character limit**: 1 **Values**: an integer between 0 and 9, exclusive ",
          }),
        DisplayedAs: z
          .string()
          .meta({
            description:
              'The name of the UOM that you want displayed on invoices. The default value is the `UomName` field value. **Character limit**: 50 **Values**: A string of 50 characters or fewer ',
          })
          .exactOptional(),
        RoundingMode: z
          .string()
          .meta({
            description:
              ' Specifies whether to round the UOM value up or down when the value exceeds the `DecimalPlaces` field value. The default value is `Up`.\n**Character limit**: 4 **Values**: `Up`, `Down` ',
          })
          .exactOptional(),
        UomName: z
          .string()
          .meta({
            description:
              ' The name of the UOM, such as license or GB. This name is displayed in query results and in the web-based UI labels. If you want a different name to be displayed on invoices, then use the `DisplayedAs` field to provide the invoice label.\n**Character limit**: 50 **Values**: a string of 50 characters or fewer ',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectUnitOfMeasureId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectUnitOfMeasureId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        Active: z
          .boolean()
          .meta({
            description:
              ' Indicates if the UOM is available for new product rate plans. The default value is `true`.\n**Character limit**: 5 **Values**: `true`, `false ` ',
          })
          .exactOptional(),
        DecimalPlaces: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              "The number of digits to the right of the decimal point that you want to measure for the unit. To use whole numbers only, set this value to 0. You can't change this value after this `UOM` is used in any product, subscription, or usage. **Character limit**: 1 **Values**: an integer between 0 and 9, exclusive ",
          })
          .exactOptional(),
        DisplayedAs: z
          .string()
          .meta({
            description:
              'The name of the UOM that you want displayed on invoices. The default value is the `UomName` field value. **Character limit**: 50 **Values**: A string of 50 characters or fewer ',
          })
          .exactOptional(),
        RoundingMode: z
          .string()
          .meta({
            description:
              ' Specifies whether to round the UOM value up or down when the value exceeds the `DecimalPlaces` field value. The default value is `Up`.\n**Character limit**: 4 **Values**: `Up`, `Down` ',
          })
          .exactOptional(),
        UomName: z
          .string()
          .meta({
            description:
              ' The name of the UOM, such as license or GB. This name is displayed in query results and in the web-based UI labels. If you want a different name to be displayed on invoices, then use the `DisplayedAs` field to provide the invoice label.\n**Character limit**: 50 **Values**: a string of 50 characters or fewer ',
          })
          .exactOptional(),
      }),
    )
    .output(ProxyCreateOrModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectUnitOfMeasureId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ProxyDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectUsage: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        body: ProxyCreateUsageSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectUsageId: t.procedure
    .input(z.object({ fields: z.string().exactOptional(), id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectUsageId: t.procedure
    .input(
      z.object({
        rejectUnknownFields: z.boolean().default(false).exactOptional(),
        id: z.string(),
        body: ProxyModifyUsageSchema,
      }),
    )
    .output(ProxyCreateOrModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectUsageId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ProxyDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsBillingPreview: t.procedure.input(PostBillingPreviewParamSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1OperationsInvoiceCollect: t.procedure.input(POSTInvoiceCollectTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1OrderLineItemsBulk: t.procedure
    .input(PostOrderLineItemsRequestTypeSchema)
    .output(GetOrderLineItemResponseTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrderLineItemsItemId: t.procedure.input(z.object({ itemId: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1OrderLineItemsItemId: t.procedure
    .input(z.object({ itemId: z.uuid(), body: PutOrderLineItemUpdateTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Orders: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        pageSize: z.int().max(40).default(20).exactOptional(),
        dateFilterOption: z.string().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Orders: t.procedure
    .input(
      z.object({
        returnIds: z.boolean().default(false).exactOptional(),
        customFields: OrderObjectCustomFieldsSchema.exactOptional(),
        description: z
          .string()
          .max(500)
          .meta({ description: 'A description of the order.' })
          .exactOptional(),
        existingAccountNumber: z
          .string()
          .max(70)
          .meta({
            description:
              'The account number that this order will be created under. It can be either the accountNumber or the account info provided. It will return an error if both are specified.\nNote that this actually specifies the invoice owner account of the subscriptions included in this order.\n',
          })
          .exactOptional(),
        newAccount: AccountSchema.exactOptional(),
        orderDate: z.iso
          .date()
          .meta({
            description:
              'The date when the order is signed. All the order actions under this order will use this order date as the contract effective date if the contract effective date field is skipped or its value is left as null.',
          }),
        orderLineItems: z
          .array(CreateOrderOrderLineItemSchema)
          .meta({
            description:
              '[Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) are non subscription based items created by an Order, representing transactional charges such as one-time fees, physical goods, or professional service charges that are not sold as subscription services. \n\nWith the Order Line Items feature enabled, you can now launch non-subscription and hybrid monetization business models in Zuora, in addition to subscription business models.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/). \n',
          })
          .exactOptional(),
        orderNumber: z
          .string()
          .max(100)
          .meta({
            description:
              'The order number of the new order. If not provided, system will auto-generate a number for this order.',
          })
          .exactOptional(),
        processingOptions: ProcessingOptionsSchema.exactOptional(),
        subscriptions: z
          .array(
            z.object({
              customFields: SubscriptionObjectCustomFieldsSchema.exactOptional(),
              orderActions: z
                .array(CreateOrderOrderActionSchema)
                .meta({
                  description:
                    'The actions to be applied to the subscription. Order actions will be stored with the sequence when it was provided in the request.',
                })
                .exactOptional(),
              quote: QuoteObjectFieldsSchema.exactOptional(),
              ramp: RampRequestSchema.exactOptional(),
              subscriptionNumber: z
                .string()
                .meta({
                  description:
                    'Leave this empty to represent new subscription creation. Specify a subscription number to update an existing subscription.\n',
                })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Each item includes a set of order actions, which will be applied to the same base subscription.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersInvoiceOwnerAccountNumber: t.procedure
    .input(
      z.object({
        accountNumber: z.string(),
        page: z.int().exactOptional(),
        pageSize: z.int().max(40).default(20).exactOptional(),
        dateFilterOption: z.string().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersPreview: t.procedure.input(POSTOrderPreviewRequestTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1OrdersSubscriptionSubscriptionNumber: t.procedure
    .input(
      z.object({
        subscriptionNumber: z.string(),
        page: z.int().exactOptional(),
        pageSize: z.int().max(40).default(20).exactOptional(),
        dateFilterOption: z.string().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersSubscriptionOwnerAccountNumber: t.procedure
    .input(
      z.object({
        accountNumber: z.string(),
        page: z.int().exactOptional(),
        pageSize: z.int().max(40).default(20).exactOptional(),
        dateFilterOption: z.string().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersTermSubscriptionNumber: t.procedure
    .input(
      z.object({
        subscriptionNumber: z.string(),
        version: z.int().exactOptional(),
        page: z.int().default(1).exactOptional(),
        pageSize: z.int().max(40).default(20).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderNumber: t.procedure.input(z.object({ orderNumber: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1OrdersOrderNumber: t.procedure
    .input(z.object({ orderNumber: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersOrderNumberCustomFields: t.procedure
    .input(
      z.object({
        orderNumber: z.string(),
        customFields: OrderObjectCustomFieldsSchema.exactOptional(),
        subscriptions: z
          .array(
            z.object({
              orderActions: z
                .array(
                  z.object({
                    customFields: OrderActionObjectCustomFieldsSchema.exactOptional(),
                    orderActionId: z
                      .string()
                      .meta({
                        description:
                          'The Id of the order action in the order. You can provide either the `sequence` or the `orderActionId` field to specify which order action to update. You cannot use then both at the same time.\n',
                      })
                      .exactOptional(),
                    sequence: z
                      .int()
                      .meta({
                        description:
                          'The sequence number of the order action in the order. You can provide either the `sequence` or the `orderActionId` field to specify which order action to update. You cannot use then both at the same time.\n',
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              subscriptionNumber: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumber: t.procedure
    .input(
      z.object({
        orderNumber: z.string(),
        subscriptionNumber: z.string(),
        startDate: z.iso.date(),
        endDate: z.iso.date(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderNumberRampMetrics: t.procedure
    .input(z.object({ orderNumber: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersOrderNumberTriggerDates: t.procedure
    .input(
      z.object({
        orderNumber: z.string(),
        subscriptions: z
          .array(
            z.object({
              orderActions: z
                .array(
                  z.object({
                    charges: z
                      .array(
                        z.object({
                          chargeNumber: z
                            .string()
                            .meta({
                              description:
                                "Charge number of the charge which needs the triggering date to be provided. The charge's `triggerEvent` must have been set as `SpecificDate`.",
                            })
                            .exactOptional(),
                          specificTriggerDate: z.iso
                            .date()
                            .meta({
                              description:
                                'Date in YYYY-MM-DD format. The specific trigger date you are to set for the charge.',
                            })
                            .exactOptional(),
                        }),
                      )
                      .exactOptional(),
                    sequence: z
                      .int()
                      .meta({
                        description:
                          'Identifies which order action will have its triggering dates updated. \n',
                      }),
                    triggerDates: z
                      .array(
                        z.object({
                          name: z
                            .enum(['ServiceActivation', 'CustomerAcceptance'])
                            .meta({ description: 'Name of the trigger date of the order action.' })
                            .exactOptional(),
                          triggerDate: z.iso
                            .date()
                            .meta({
                              description:
                                'Trigger date in YYYY-MM-DD format. The date you are to set as the service activation date or the customer acceptance date.\n',
                            })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'Container for the service activation and customer acceptance dates of the order action.',
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              subscriptionNumber: z
                .string()
                .max(100)
                .meta({
                  description:
                    'Subscription number of a subscription in the `Pending` order for which you are to update the triggering dates. For example, A-S00000001.\n',
                }),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethods: t.procedure.input(POSTPaymentMethodRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1PaymentMethodsCreditCards: t.procedure.input(POSTPaymentMethodTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentMethodsCreditCardsAccountsAccountKey: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        'account-key': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentMethodsCreditCardsPaymentMethodId: t.procedure
    .input(z.object({ 'payment-method-id': z.string(), body: PUTPaymentMethodTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsDecryption: t.procedure
    .input(POSTPaymentMethodDecryptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentMethodsPaymentMethodId: t.procedure
    .input(z.object({ 'payment-method-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentMethodsPaymentMethodId: t.procedure
    .input(z.object({ 'payment-method-id': z.string(), body: PUTPaymentMethodRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentMethodsPaymentMethodId: t.procedure
    .input(z.object({ 'payment-method-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdAuthorize: t.procedure
    .input(
      z.object({
        'payment-method-id': z.string(),
        accountId: z.string().meta({ description: 'The ID of the customer account.' }),
        accountNumber: z.string().meta({ description: 'The number of the customer account.' }),
        amount: z.number().meta({ description: 'The amount of the trasaction.' }),
        gatewayOrderId: z.string().meta({ description: 'The order ID for the specific gateway.' }),
        mitTransactionSource: z
          .enum(['C_Unscheduled', 'M_Recurring', 'M_Unscheduled'])
          .meta({
            description:
              'Payment transaction source used to differentiate the transaction source in Stored Credential Transaction framework.\n  - `C_Unscheduled`: Cardholder-initiated transaction (CIT) that does not occur on scheduled or regularly occurring dates.\n  - `M_Recurring`: Merchant-initiated transaction (MIT) that occurs at regular intervals.\n  - `M_Unscheduled`: Merchant-initiated transaction (MIT) that does not occur on scheduled or regularly occurring dates.\n',
          })
          .exactOptional(),
        softDescriptor: z
          .string()
          .meta({
            description:
              'A text, rendered on a cardholder’s statement, describing a particular product or service purchased by the cardholder.',
          })
          .exactOptional(),
        softDescriptorPhone: z
          .string()
          .meta({
            description:
              'The phone number that relates to the soft descriptor, usually the phone number of customer service.',
          })
          .exactOptional(),
      }),
    )
    .output(POSTAuthorizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentMethodsPaymentMethodIdProfiles: t.procedure
    .input(
      z.object({
        'payment-method-id': z.string(),
        includeAll: z.boolean().default(false).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdProfiles: t.procedure
    .input(
      z.object({
        'payment-method-id': z.string(),
        action: z
          .enum(['Activate', 'Persist'])
          .meta({
            description:
              "Specifies how Zuora activates the stored credential profile. Only applicable if you set the `status` field to `Active`.\n\n* `Activate` (default) - Use this value if you are creating the stored credential profile after receiving the customer's consent.\n\n  Zuora will create the stored credential profile then send a cardholder-initiated transaction (CIT) to the payment gateway to validate the stored credential profile. If the CIT succeeds, the status of the stored credential profile will be `Active`. If the CIT does not succeed, Zuora will not create a stored credential profile.\n  \n  If the payment gateway does not support the stored credential transaction framework, the status of the stored credential profile will be `Agreed`.\n\n\n* `Persist` - Use this value if the stored credential profile represents a stored credential profile in an external system. The status of the payment method's stored credential profile will be `Active`.\n",
          })
          .exactOptional(),
        agreedOn: z.iso
          .date()
          .meta({
            description:
              'The date on which the profile is agreed. The date format is `yyyy-mm-dd`.\n',
          })
          .exactOptional(),
        authGateway: z
          .string()
          .meta({
            description:
              'Specifies the ID of the payment gateway that Zuora will use when activating the stored credential profile.\n',
          })
          .exactOptional(),
        cardSecurityCode: z
          .string()
          .meta({ description: 'The security code of the credit card.\n' })
          .exactOptional(),
        consentAgreementRef: z
          .string()
          .max(128)
          .meta({
            description:
              'Specifies your reference for the consent agreement that you have established with the customer.\n',
          })
          .exactOptional(),
        consentAgreementSrc: z.literal('External'),
        networkTransactionId: z
          .string()
          .max(128)
          .meta({ description: 'The ID of a network transaction.\n' })
          .exactOptional(),
        status: z
          .enum(['Agreed', 'Active'])
          .meta({
            description:
              "Specifies the status of the stored credential profile.\n\n* `Active` - Use this value if you are creating the stored credential profile after receiving the customer's consent, or if the stored credential profile represents a stored credential profile in an external system.\n\n  You can use the `action` field to specify how Zuora activates the stored credential profile.\n\n\n* `Agreed` - Use this value if you are migrating the payment method to the stored credential transaction framework.\n\n  In this case, Zuora will not send a cardholder-initiated transaction (CIT) to the payment gateway to validate the stored credential profile.\n",
          }),
        type: z.enum(['Recurring', 'Unscheduled']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancel: t.procedure
    .input(z.object({ 'payment-method-id': z.string(), 'profile-number': z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpire: t.procedure
    .input(z.object({ 'payment-method-id': z.string(), 'profile-number': z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentMethodsPaymentMethodIdScrub: t.procedure
    .input(z.object({ 'payment-method-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentMethodsPaymentMethodIdVerify: t.procedure
    .input(
      z.object({
        'payment-method-id': z.string(),
        currencyCode: z
          .string()
          .meta({ description: 'The currency used for payment method authorization. \n' })
          .exactOptional(),
        gatewayOptions: z
          .object({
            key: z
              .string()
              .meta({ description: 'The name of a gateway-specific parameter.\n' })
              .exactOptional(),
            value: z
              .string()
              .meta({ description: 'The value of the gateway-specific parameter.\n' })
              .exactOptional(),
          })
          .meta({
            description:
              'The field used to pass gateway-specific parameters and parameter values.\n',
          })
          .exactOptional(),
        paymentGatewayName: z
          .string()
          .meta({
            description:
              'The name of the payment gateway instance. If no value is specified for this field, the default payment gateway of the customer account will be used.\n',
          })
          .exactOptional(),
        securityCode: z
          .string()
          .meta({
            description:
              'The CVV or CVV2 security code for the credit card or debit card. To ensure PCI compliance, the value of this field is not stored and cannot be queried.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdVoidAuthorize: t.procedure
    .input(
      z.object({
        'payment-method-id': z.string(),
        accountId: z
          .string()
          .meta({
            description:
              'The ID of the customer account. This field is generally required, but is optional if you are using the Ingenico ePayments gateway.',
          })
          .exactOptional(),
        accountNumber: z
          .string()
          .meta({
            description:
              'The number of the customer account. This field is generally required, but is optional if you are using the Ingenico ePayments gateway.',
          })
          .exactOptional(),
        gatewayOrderId: z.string().meta({ description: 'The order ID for the specific gateway.' }),
        paymentGatewayId: z
          .string()
          .meta({
            description:
              'The ID of the payment gateway instance. This field is required if you do not specify the `accountId` and `accountNumber` fields.',
          })
          .exactOptional(),
        transactionId: z.string().meta({ description: 'The ID of the transaction.' }),
      }),
    )
    .output(POSTVoidAuthorizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentRuns: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        status: z.enum(['Pending', 'Processing', 'Completed', 'Error', 'Canceled']).exactOptional(),
        targetDate: z.iso.date().exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .output(GETPaymentRunCollectionTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentRuns: t.procedure.input(POSTPaymentRunRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentRunsPaymentRunId: t.procedure
    .input(z.object({ paymentRunId: z.string() }))
    .output(GETPaymentRunTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentRunsPaymentRunId: t.procedure
    .input(
      z.object({
        paymentRunId: z.string(),
        accountId: z
          .uuid()
          .meta({
            description:
              'The ID of the customer account associated with the payment run.\n\nThis field conflicts with each of the `batch`, `billCycleDay`, `currency`, `paymentGatewayId`, and `billingRunId` fields. If there are such conflicts, an error occurs and an error message is returned.\n',
          })
          .exactOptional(),
        applyCreditBalance: z
          .boolean()
          .meta({
            description:
              '**Note:** This field is only available if you have the Credit Balance feature enabled and the Invoice Settlement feature disabled.\n\nWhether to apply credit balances in the payment run. This field is only available when you have Invoice Settlement feature disabled.\n',
          })
          .exactOptional(),
        autoApplyCreditMemo: z
          .boolean()
          .meta({
            description:
              '**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nWhether to automatically apply a posted credit memo to one or more receivables in the payment run.\n',
          })
          .exactOptional(),
        autoApplyUnappliedPayment: z
          .boolean()
          .meta({
            description:
              '**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nWhether to automatically apply unapplied payments to  one or more receivables in the payment run.\n',
          })
          .exactOptional(),
        batch: z
          .string()
          .meta({
            description:
              'The alias name given to a batch. The batch name is a string of 50 characters or less.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned. \n',
          })
          .exactOptional(),
        billCycleDay: z
          .string()
          .meta({
            description:
              'The billing cycle day (BCD), the day of the month when a bill run generates invoices for the account. The value must be equal to or less then 31, and 31 is mean the EOM.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned.\n',
          })
          .exactOptional(),
        billingRunId: z
          .uuid()
          .meta({
            description:
              'The ID of a bill run.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned.\n',
          })
          .exactOptional(),
        collectPayment: z
          .boolean()
          .meta({
            description:
              'Whether to process electronic payments during the execution of payment runs. \n\nIf the Payment user permission "Process Electronic Payment" is disabled, this field will be ignored.\n',
          })
          .exactOptional(),
        consolidatedPayment: z
          .boolean()
          .meta({
            description:
              '**Note:** The **Process Electronic Payment** permission also needs to be allowed for a Manage Payment Runs role to work. See [Payments Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/e_Payments_Roles) for more information. \n\nWhether to process a single payment for all receivables that are due on an account.\n',
          })
          .exactOptional(),
        currency: z
          .string()
          .meta({
            description:
              'A currency defined in the web-based UI administrative settings.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned.\n',
          })
          .exactOptional(),
        paymentGatewayId: z
          .uuid()
          .meta({
            description:
              'The ID of the gateway instance that processes the payment.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned.\n',
          })
          .exactOptional(),
        processPaymentWithClosedPM: z
          .boolean()
          .meta({
            description:
              '**Note:** The **Process Electronic Payment** permission also needs to be allowed for a Manage Payment Runs role to work. See [Payments Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/e_Payments_Roles) for more information. \n\nWhether to process payments even if the default payment method is closed.\n',
          })
          .exactOptional(),
        runDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time when the scheduled payment run is to be executed, in `yyyy-mm-dd hh:mm:ss` format. The backend will ignore mintues and seconds in the field value. For example, if you specify `2017-03-01 11:30:37` for this value, this payment run will be run at 2017-03-01 11:00:00.\n',
          })
          .exactOptional(),
        targetDate: z.iso
          .date()
          .meta({
            description:
              'The target date used to determine which receivables to be paid in the payment run. The payments are collected for all receivables with the due date no later than the target date.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentRunsPaymentRunId: t.procedure
    .input(z.object({ paymentRunId: z.string() }))
    .output(CommonResponseTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentRunsPaymentRunIdData: t.procedure
    .input(z.object({ paymentRunId: z.string() }))
    .output(GETPaymentRunDataArrayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentRunsPaymentRunIdSummary: t.procedure
    .input(z.object({ paymentRunId: z.string() }))
    .output(GETPaymentRunSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Paymentgateways: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Payments: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        accountId: z.string().exactOptional(),
        amount: z.number().exactOptional(),
        appliedAmount: z.number().exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        creditBalanceAmount: z.number().exactOptional(),
        currency: z.string().exactOptional(),
        effectiveDate: z.iso.datetime({ offset: true }).exactOptional(),
        number: z.string().exactOptional(),
        refundAmount: z.number().exactOptional(),
        status: z
          .enum(['Draft', 'Processing', 'Processed', 'Error', 'Canceled', 'Posted'])
          .exactOptional(),
        type: z.enum(['External', 'Electronic']).exactOptional(),
        unappliedAmount: z.number().exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Payments: t.procedure.input(CreatePaymentTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentsPaymentId: t.procedure.input(z.object({ paymentId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PaymentsPaymentId: t.procedure
    .input(z.object({ paymentId: z.string(), body: UpdatePaymentTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentsPaymentId: t.procedure.input(z.object({ paymentId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PaymentsPaymentIdApply: t.procedure
    .input(
      z.object({
        paymentId: z.string(),
        debitMemos: z
          .array(PaymentDebitMemoApplicationApplyRequestTypeSchema)
          .meta({
            description: 'Container for debit memos. The maximum number of debit memos is 1,000.\n',
          })
          .exactOptional(),
        effectiveDate: z.iso
          .date()
          .meta({
            description:
              'The date when the payment application takes effect, in `yyyy-mm-dd` format.\n',
          })
          .exactOptional(),
        invoices: z
          .array(PaymentInvoiceApplicationApplyRequestTypeSchema)
          .meta({
            description: 'Container for invoices. The maximum number of invoices is 1,000.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsPaymentIdCancel: t.procedure
    .input(z.object({ paymentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentIdParts: t.procedure
    .input(
      z.object({ pageSize: z.int().max(40).default(20).exactOptional(), paymentId: z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentIdPartsPartid: t.procedure
    .input(z.object({ partid: z.string(), paymentId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentIdPartsPartidItemparts: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        partid: z.string(),
        paymentId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentIdPartsPartidItempartsItempartid: t.procedure
    .input(z.object({ partid: z.string(), itempartid: z.string(), paymentId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentsPaymentIdRefunds: t.procedure
    .input(z.object({ paymentId: z.string(), body: PostRefundTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsPaymentIdTransfer: t.procedure
    .input(
      z.object({
        paymentId: z.string(),
        accountId: z
          .string()
          .meta({
            description: 'The ID of the customer account that the payment is transferred to.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsPaymentIdUnapply: t.procedure
    .input(
      z.object({
        paymentId: z.string(),
        debitMemos: z
          .array(PaymentDebitMemoApplicationUnapplyRequestTypeSchema)
          .meta({
            description: 'Container for debit memos. The maximum number of debit memos is 1,000.\n',
          })
          .exactOptional(),
        effectiveDate: z.iso
          .date()
          .meta({
            description: 'The date when the payment is unapplied, in `yyyy-mm-dd` format.\n',
          })
          .exactOptional(),
        invoices: z
          .array(PaymentInvoiceApplicationUnapplyRequestTypeSchema)
          .meta({
            description: 'Container for invoices. The maximum number of invoice is 1,000.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesDocument: t.procedure.input(POSTQuoteDocTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RampsRampNumber: t.procedure.input(z.object({ rampNumber: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RampsRampNumberRampMetrics: t.procedure
    .input(z.object({ rampNumber: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RateplanProductIdProductRatePlan: t.procedure
    .input(
      z.object({
        page: z.int().min(1).default(1).exactOptional(),
        pageSize: z.int().max(40).default(20).exactOptional(),
        product_id: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Refunds: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        accountId: z.string().exactOptional(),
        amount: z.number().exactOptional(),
        createdById: z.string().exactOptional(),
        createdDate: z.iso.datetime({ offset: true }).exactOptional(),
        methodType: z
          .enum([
            'ACH',
            'Cash',
            'Check',
            'CreditCard',
            'PayPal',
            'WireTransfer',
            'DebitCard',
            'CreditCardReferenceTransaction',
            'BankTransfer',
            'Other',
          ])
          .exactOptional(),
        number: z.string().exactOptional(),
        paymentId: z.string().exactOptional(),
        refundDate: z.iso.date().exactOptional(),
        status: z.enum(['Processed', 'Canceled', 'Error', 'Processing']).exactOptional(),
        type: z.enum(['External', 'Electronic']).exactOptional(),
        updatedById: z.string().exactOptional(),
        updatedDate: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RefundsRefundIdReconcile: t.procedure
    .input(
      z.object({
        'refund-id': z.string(),
        action: z
          .enum(['settle', 'reject'])
          .meta({
            description:
              'The action of the refund reconciliation.\n  - `settle`: Sets the gatewayState to "Settled" and returns the refund object as response.\n  - `reject`: Sets the gatewayState to "FailedToSettle" and handle the event according to the settings configured in the Gateway Reconciliation Configuration in Payments Settings through Zuora UI. See [Configure how to handle refund rejected events](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/M_Payment_Gateways/Gateway_Reconciliation#Configure_how_to_handle_refund_rejected_events) for details.\n',
          })
          .exactOptional(),
        actionDate: z
          .string()
          .meta({
            description:
              'The date and time of the refund reconciliation action, in `yyyy-mm-dd hh:mm:ss` format.\n',
          })
          .exactOptional(),
        gatewayReconciliationReason: z
          .string()
          .meta({ description: 'The reason of gateway reconciliation.\n' })
          .exactOptional(),
        gatewayReconciliationStatus: z
          .string()
          .meta({ description: 'The status of gateway reconciliation.\n' })
          .exactOptional(),
        payoutId: z
          .string()
          .meta({ description: 'The payout ID of the refund from the gateway side.\n' })
          .exactOptional(),
      }),
    )
    .output(POSTReconcileRefundResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RefundsRefundId: t.procedure.input(z.object({ refundId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1RefundsRefundId: t.procedure
    .input(z.object({ refundId: z.string(), body: PUTRefundTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RefundsRefundId: t.procedure.input(z.object({ refundId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1RefundsRefundIdCancel: t.procedure.input(z.object({ refundId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RefundsRefundIdParts: t.procedure.input(z.object({ refundId: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RefundsRefundIdPartsRefundpartid: t.procedure
    .input(z.object({ refundpartid: z.string(), refundId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RefundsRefundIdPartsRefundpartidItemparts: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        refundpartid: z.string(),
        refundId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RefundsRefundIdPartsRefundpartidItempartsItempartid: t.procedure
    .input(z.object({ itempartid: z.string(), refundpartid: z.string(), refundId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueEventsRevenueSchedulesRsNumber: t.procedure
    .input(
      z.object({ pageSize: z.int().max(300).default(8).exactOptional(), 'rs-number': z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueEventsEventNumber: t.procedure
    .input(z.object({ 'event-number': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueItemsChargeRevenueSummariesCrsNumber: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(300).default(300).exactOptional(),
        'crs-number': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueItemsRevenueEventsEventNumber: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(300).default(300).exactOptional(),
        'event-number': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueItemsRevenueEventsEventNumber: t.procedure
    .input(
      z.object({
        'event-number': z.string(),
        revenueItems: z
          .array(EventRevenueItemTypeSchema)
          .meta({
            description:
              'Revenue items are listed in ascending order by the accounting period start date.\n\nInclude at least one custom field.\n',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueItemsRevenueSchedulesRsNumber: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(300).default(300).exactOptional(),
        'rs-number': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueItemsRevenueSchedulesRsNumber: t.procedure
    .input(
      z.object({
        'rs-number': z.string(),
        revenueItems: z
          .array(RevenueScheduleItemTypeSchema)
          .meta({
            description:
              'Revenue items are listed in ascending order by the accounting period start date.\n\nInclude at least one custom field.\n',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueRecognitionRulesProductChargesChargeKey: t.procedure
    .input(z.object({ 'charge-key': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueRecognitionRulesSubscriptionChargesChargeKey: t.procedure
    .input(z.object({ 'charge-key': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesCreditMemoItemsCmiId: t.procedure
    .input(z.object({ 'cmi-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesCreditMemoItemsCmiId: t.procedure
    .input(z.object({ 'cmi-id': z.string(), body: POSTRevenueScheduleByTransactionTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRange: t.procedure
    .input(
      z.object({ 'cmi-id': z.string(), body: POSTRevenueScheduleByTransactionRatablyCMTypeSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesDebitMemoItemsDmiId: t.procedure
    .input(z.object({ 'dmi-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesDebitMemoItemsDmiId: t.procedure
    .input(z.object({ 'dmi-id': z.string(), body: POSTRevenueScheduleByTransactionTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRange: t.procedure
    .input(
      z.object({ 'dmi-id': z.string(), body: POSTRevenueScheduleByTransactionRatablyDMTypeSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey: t.procedure
    .input(z.object({ 'invoice-item-adj-key': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey: t.procedure
    .input(
      z.object({
        'invoice-item-adj-key': z.string(),
        body: POSTRevenueScheduleByTransactionTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRange:
    t.procedure
      .input(
        z.object({
          'invoice-item-adj-key': z.string(),
          body: POSTRevenueScheduleByDateRangeTypeSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1RevenueSchedulesInvoiceItemsInvoiceItemId: t.procedure
    .input(z.object({ 'invoice-item-id': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesInvoiceItemsInvoiceItemId: t.procedure
    .input(
      z.object({ 'invoice-item-id': z.string(), body: POSTRevenueScheduleByTransactionTypeSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRange: t.procedure
    .input(
      z.object({ 'invoice-item-id': z.string(), body: POSTRevenueScheduleByDateRangeTypeSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesProductChargesChargeKeyAccountKey: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(300).default(8).exactOptional(),
        'account-key': z.string(),
        'charge-key': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesSubscriptionChargesChargeKey: t.procedure
    .input(
      z.object({ pageSize: z.int().max(300).default(8).exactOptional(), 'charge-key': z.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesSubscriptionChargesChargeKey: t.procedure
    .input(z.object({ 'charge-key': z.string(), body: POSTRevenueScheduleByChargeTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesRsNumber: t.procedure
    .input(z.object({ 'rs-number': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RevenueSchedulesRsNumber: t.procedure
    .input(z.object({ 'rs-number': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueSchedulesRsNumberBasicInformation: t.procedure
    .input(z.object({ 'rs-number': z.string(), body: PUTRSBasicInfoTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriods: t.procedure
    .input(z.object({ 'rs-number': z.string(), body: PUTAllocateManuallyTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDate: t.procedure
    .input(z.object({ 'rs-number': z.string(), body: PUTSpecificDateAllocationTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueSchedulesRsNumberDistributeRevenueWithDateRange: t.procedure
    .input(z.object({ 'rs-number': z.string(), body: PUTRSTermTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevproAccountingCodes: t.procedure.input(RevproAccountingCodesSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1RsaSignatures: t.procedure.input(POSTRSASignatureTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1RsaSignaturesDecrypt: t.procedure.input(POSTDecryptionTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SequenceSets: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SequenceSets: t.procedure.input(POSTSequenceSetsRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SequenceSetsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1SequenceSetsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        creditMemo: CreditMemoEntityPrefixSchema.exactOptional(),
        debitMemo: DebitMemoEntityPrefixSchema.exactOptional(),
        invoice: InvoiceEntityPrefixSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the sequence set configured for billing documents, payments, and refunds.\n',
          })
          .exactOptional(),
        payment: PaymentEntityPrefixSchema.exactOptional(),
        refund: RefundEntityPrefixSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SequenceSetsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SettingsFinanceRevenueAutomationStartDate: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Subscriptions: t.procedure.input(POSTSubscriptionTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SubscriptionsAccountsAccountKey: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        'account-key': z.string(),
        'charge-detail': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsPreview: t.procedure.input(POSTSubscriptionPreviewTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SubscriptionsSubscriptionKey: t.procedure
    .input(
      z.object({ 'subscription-key': z.string(), 'charge-detail': z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKey: t.procedure
    .input(z.object({ 'subscription-key': z.string(), body: PUTSubscriptionTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKeyCancel: t.procedure
    .input(
      z.object({
        'subscription-key': z.string(),
        applicationOrder: z
          .array(z.string())
          .meta({
            description:
              'The priority order to apply credit memos and/or unapplied payments to an invoice. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply to invoices.\n',
          })
          .exactOptional(),
        applyCredit: z
          .boolean()
          .meta({
            description:
              'Whether to automatically apply credit memos or unapplied payments, or both to an invoice.\n\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the invoice. If no value is specified or the value is `false`, no action is taken.\n\n**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
          })
          .exactOptional(),
        applyCreditBalance: z
          .boolean()
          .meta({
            description:
              'Whether to automatically apply a credit balance to an invoice.\n\nIf the value is `true`, the credit balance is applied to the invoice. If the value is `false`, no action is taken.\n\n\nTo view the credit balance adjustment, retrieve the details of the invoice using the Get Invoices method.\n\nPrerequisite: `invoice` must be `true`. \n\n**Note:** \n  - If you are using the field `invoiceCollect` rather than the field `invoice`, the `invoiceCollect` value must be `true`.\n  - This field is deprecated if you have the Invoice Settlement feature enabled.\n',
          })
          .exactOptional(),
        cancellationEffectiveDate: z.iso
          .date()
          .meta({
            description:
              'Date the cancellation takes effect, in the format yyyy-mm-dd.  Use only if `cancellationPolicy` is `SpecificDate`. Should not be earlier than the subscription contract-effective date, later than the subscription term-end date, or within a period for which the customer has been invoiced.\n',
          })
          .exactOptional(),
        cancellationPolicy: z
          .string()
          .meta({
            description:
              'Cancellation method. Possible values are: `EndOfCurrentTerm`, `EndOfLastInvoicePeriod`, `SpecificDate`. If using `SpecificDate`, the `cancellationEffectiveDate` field is required.\n',
          }),
        collect: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Collects an automatic payment for a subscription. The collection generated in this operation is only for this subscription, not for the entire customer account.\n\nIf the value is `true`, the automatic payment is collected. If the value is `false`, no action is taken.\n\nPrerequisite: The `invoice` or `runBilling` field must be `true`. \n\n**Note**: This field is only available if you set the `zuora-version` request header to `196.0` or later.\n',
          })
          .exactOptional(),
        contractEffectiveDate: z.iso
          .date()
          .meta({
            description:
              'The date when the customer notifies you that they want to cancel their subscription.\n',
          })
          .exactOptional(),
        documentDate: z.iso
          .date()
          .meta({
            description:
              'The date of the billing document, in `yyyy-mm-dd` format. It represents the invoice date for invoices, credit memo date for credit memos, and debit memo date for debit memos.\n\n- If this field is specified, the specified date is used as the billing document date. \n- If this field is not specified, the date specified in the `targetDate` is used as the billing document date.\n',
          })
          .exactOptional(),
        invoice: z
          .boolean()
          .meta({
            description:
              '**Note:** This field has been replaced by the `runBilling` field. The\n`invoice` field is only available for backward compatibility.\n\n\nCreates an invoice for a subscription. The invoice generated in this\noperation is only for this subscription, not for the entire customer\naccount.\n\n\nIf the value is `true`, an invoice is created. If the value is\n`false`, no action is taken. The default value is `false`. \n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `196.0` and `207.0`. To use this field in the method, you\nmust set the zuora-version parameter to the minor version number in\nthe request header. \n',
          })
          .exactOptional(),
        invoiceCollect: z
          .boolean()
          .default(false)
          .meta({
            description:
              'This field has been replaced by the `invoice` field and the\n`collect` field. `invoiceCollect` is available only for backward compatibility.\n\nIf this field is set to `true`, an invoice is generated and payment automatically collected.\n\n**Note**: This field is only available if you set the `zuora-version` request header to `186.0`, `187.0`, `188.0`, or `189.0`.\n',
          }),
        invoiceTargetDate: z.iso
          .date()
          .meta({
            description:
              '**Note:** This field has been replaced by the `targetDate` field. The\n`invoiceTargetDate` field is only available for backward\ncompatibility.\n\n\nDate through which to calculate charges if an invoice is generated, as\nyyyy-mm-dd. Default is current date.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `207.0` and earlier.  \n',
          })
          .exactOptional(),
        runBilling: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .meta({
            description:
              'Creates an invoice for a subscription. If you have the Invoice Settlement feature enabled, a credit memo might also be created based on the [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos).  \n\n\nThe billing documents generated\nin this operation is only for this subscription, not for the entire\ncustomer account.\n\n\nPossible values:\n\n- `true`: An invoice is created. If you have the Invoice Settlement feature enabled, a credit memo might also be created.\n\n\n- `false`: No invoice is created.\n\n\n**Note:** This field is in Zuora REST API version control. Supported\nminor versions are `211.0` or later. To use this field in the method,\nyou must set the `zuora-version` parameter to the minor version number\nin the request header.\n',
          })
          .exactOptional(),
        targetDate: z.iso
          .date()
          .meta({
            description:
              'Date through which to calculate charges if an invoice or a credit memo is generated, as\nyyyy-mm-dd. Default is current date.\n\n\n**Note:** The credit memo is only available if you have the Invoice Settlement feature enabled.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `211.0` and later. To use this field in the method, you\nmust set the  `zuora-version` parameter to the minor version number in\nthe request header.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKeyRenew: t.procedure
    .input(
      z.object({
        'subscription-key': z.string(),
        applicationOrder: z
          .array(z.string())
          .meta({
            description:
              'The priority order to apply credit memos and/or unapplied payments to an invoice. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply to invoices.\n',
          })
          .exactOptional(),
        applyCredit: z
          .boolean()
          .meta({
            description:
              'Whether to automatically apply credit memos or unapplied payments, or both to an invoice.\n\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the invoice. If no value is specified or the value is `false`, no action is taken.\n\n**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
          })
          .exactOptional(),
        applyCreditBalance: z
          .boolean()
          .meta({
            description:
              'Whether to automatically apply a credit balance to an invoice.\n\nIf the value is `true`, the credit balance is applied to the invoice. If the value is `false`, no action is taken.\n\n\nTo view the credit balance adjustment, retrieve the details of the invoice using the Get Invoices method.\n\nPrerequisite: `invoice` must be `true`. \n\n**Note:** \n  - If you are using the field `invoiceCollect` rather than the field `invoice`, the `invoiceCollect` value must be `true`.\n  - This field is deprecated if you have the Invoice Settlement feature enabled.\n',
          })
          .exactOptional(),
        collect: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Collects an automatic payment for a subscription. The collection generated in this operation is only for this subscription, not for the entire customer account.\n\nIf the value is `true`, the automatic payment is collected. If the value is `false`, no action is taken.\n\nPrerequisite: The `invoice` or `runBilling` field must be `true`. \n\n**Note**: This field is only available if you set the `zuora-version` request header to `196.0` or later.\n',
          })
          .exactOptional(),
        documentDate: z.iso
          .date()
          .meta({
            description:
              'The date of the billing document, in `yyyy-mm-dd` format. It represents the invoice date for invoices, credit memo date for credit memos, and debit memo date for debit memos.\n\n- If this field is specified, the specified date is used as the billing document date. \n- If this field is not specified, the date specified in the `targetDate` is used as the billing document date.\n',
          })
          .exactOptional(),
        invoice: z
          .boolean()
          .meta({
            description:
              '**Note:** This field has been replaced by the `runBilling` field. The\n`invoice` field is only available for backward compatibility.\n\n\nCreates an invoice for a subscription. The invoice generated in this\noperation is only for this subscription, not for the entire customer\naccount.\n\n\nIf the value is `true`, an invoice is created. If the value is\n`false`, no action is taken. The default value is `false`. \n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `196.0` and `207.0`. To use this field in the method, you\nmust set the zuora-version parameter to the minor version number in\nthe request header. \n',
          })
          .exactOptional(),
        invoiceCollect: z
          .boolean()
          .default(true)
          .meta({
            description:
              '**Note:** This field has been replaced by the `invoice` field\nand the `collect` field. `invoiceCollect` is available only for backward compatibility.\n\n\nIf this field is set to `true`, an invoice is generated and payment collected automatically during the subscription process. If `false`, no invoicing or payment takes place. The invoice generated in this operation is only for this subscription, not for the entire customer account.\n\n\n**Note**: This field is only available if you set the `zuora-version` request header to `186.0`, `187.0`, `188.0`, or `189.0`.\n',
          })
          .exactOptional(),
        invoiceTargetDate: z.iso
          .date()
          .meta({
            description:
              '**Note:** This field has been replaced by the `targetDate` field. The\n`invoiceTargetDate` field is only available for backward\ncompatibility.\n\n\nDate through which to calculate charges if an invoice is generated, as\nyyyy-mm-dd. Default is current date.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `207.0` and earlier.  \n',
          })
          .exactOptional(),
        runBilling: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .meta({
            description:
              'Creates an invoice for a subscription. If you have the Invoice Settlement feature enabled, a credit memo might also be created based on the [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos).  \n\n\nThe billing documents generated\nin this operation is only for this subscription, not for the entire\ncustomer account.\n\n\nPossible values:\n\n- `true`: An invoice is created. If you have the Invoice Settlement feature enabled, a credit memo might also be created.\n\n\n- `false`: No invoice is created.\n\n\n**Note:** This field is in Zuora REST API version control. Supported\nminor versions are `211.0` or later. To use this field in the method,\nyou must set the `zuora-version` parameter to the minor version number\nin the request header.\n',
          })
          .exactOptional(),
        targetDate: z.iso
          .date()
          .meta({
            description:
              'Date through which to calculate charges if an invoice or a credit memo is generated, as\nyyyy-mm-dd. Default is current date.\n\n\n**Note:** The credit memo is only available if you have the Invoice Settlement feature enabled.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `211.0` and later. To use this field in the method, you\nmust set the  `zuora-version` parameter to the minor version number in\nthe request header.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKeyResume: t.procedure
    .input(
      z.object({
        'subscription-key': z.string(),
        applicationOrder: z
          .array(z.string())
          .meta({
            description:
              'The priority order to apply credit memos and/or unapplied payments to an invoice. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply to invoices.\n',
          })
          .exactOptional(),
        applyCredit: z
          .boolean()
          .meta({
            description:
              'Whether to automatically apply credit memos or unapplied payments, or both to an invoice.\n\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the invoice. If no value is specified or the value is `false`, no action is taken.\n\n**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
          })
          .exactOptional(),
        applyCreditBalance: z
          .boolean()
          .meta({
            description:
              'Whether to automatically apply a credit balance to an invoice.\n\nIf the value is `true`, the credit balance is applied to the invoice. If the value is `false`, no action is taken.\n\n\nTo view the credit balance adjustment, retrieve the details of the invoice using the Get Invoices method.\n\nPrerequisite: `invoice` must be `true`. \n\n**Note:** \n  - If you are using the field `invoiceCollect` rather than the field `invoice`, the `invoiceCollect` value must be `true`.\n  - This field is deprecated if you have the Invoice Settlement feature enabled.\n',
          })
          .exactOptional(),
        collect: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Collects an automatic payment for a subscription. The collection generated in this operation is only for this subscription, not for the entire customer account.\n\nIf the value is `true`, the automatic payment is collected. If the value is `false`, no action is taken.\n\nPrerequisite: The `invoice` or `runBilling` field must be `true`. \n\n**Note**: This field is only available if you set the `zuora-version` request header to `196.0` or later.\n',
          })
          .exactOptional(),
        contractEffectiveDate: z.iso
          .date()
          .meta({
            description:
              'The date when the customer notifies you that they want to resume their subscription.\n',
          })
          .exactOptional(),
        documentDate: z.iso
          .date()
          .meta({
            description:
              'The date of the billing document, in `yyyy-mm-dd` format. It represents the invoice date for invoices, credit memo date for credit memos, and debit memo date for debit memos.\n\n- If this field is specified, the specified date is used as the billing document date. \n- If this field is not specified, the date specified in the `targetDate` is used as the billing document date.\n',
          })
          .exactOptional(),
        extendsTerm: z
          .boolean()
          .meta({
            description:
              'Whether to extend the subscription term by the length of time the suspension is in effect.\n\nValues: `true`, `false`.\n',
          })
          .exactOptional(),
        invoice: z
          .boolean()
          .meta({
            description:
              '**Note:** This field has been replaced by the `runBilling` field. The\n`invoice` field is only available for backward compatibility.\n\n\nCreates an invoice for a subscription. The invoice generated in this\noperation is only for this subscription, not for the entire customer\naccount.\n\n\nIf the value is `true`, an invoice is created. If the value is\n`false`, no action is taken. The default value is `false`.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `196.0` and `207.0`. To use this field in the method, you\nmust set the `zuora-version` parameter to the minor version number in\nthe request header. \n',
          })
          .exactOptional(),
        invoiceCollect: z
          .boolean()
          .default(false)
          .meta({
            description:
              '**Note:** This field has been replaced by the `invoice` field\nand the `collect` field. `invoiceCollect` is available only for backward\ncompatibility.\n\n\nIf `true`, an invoice is generated and payment collected automatically during\nthe subscription process. If `false`, no invoicing or payment\ntakes place.  The invoice generated in this operation is only for this subscription,\nnot for the entire customer account.\n\n\n**Note**: This field is only available if you set the `zuora-version` request header to `186.0`, `187.0`, `188.0`, or `189.0`.\n',
          })
          .exactOptional(),
        invoiceTargetDate: z.iso
          .date()
          .meta({
            description:
              '**Note:** This field has been replaced by the `targetDate` field. The\n`invoiceTargetDate` field is only available for backward\ncompatibility.\n\n\nDate through which to calculate charges if an invoice is generated, as\nyyyy-mm-dd. Default is current date.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `207.0` and earlier.  \n',
          })
          .exactOptional(),
        resumePeriods: z
          .string()
          .meta({
            description:
              "The length of the period used to specify when the subscription is resumed. The subscription resumption takes effect after a specified period based on the suspend date or today's date. You must use this field together with the `resumePeriodsType` field to specify the period.\n\n**Note:** This field is only applicable when the `suspendPolicy` field is set to `FixedPeriodsFromToday` or `FixedPeriodsFromSuspendDate`.\n",
          })
          .exactOptional(),
        resumePeriodsType: z
          .string()
          .meta({
            description:
              "The period type used to define when the subscription resumption takes effect. The subscription resumption takes effect after a specified period based on the suspend date or today's date. You must use this field together with the `resumePeriods` field to specify the period.\n\nValues: `Day`, `Week`, `Month`, `Year`\n\n**Note:** This field is only applicable when the `suspendPolicy` field is set to `FixedPeriodsFromToday` or `FixedPeriodsFromSuspendDate`.\n",
          })
          .exactOptional(),
        resumePolicy: z
          .string()
          .meta({
            description:
              "Resume methods. Specify a way to resume a subscription.\n\nValues:\n\n* `Today`: The subscription resumption takes effect on today's date.\n\n* `FixedPeriodsFromSuspendDate`: The subscription resumption takes effect after a specified period based on the suspend date. You must specify the `resumePeriods` and `resumePeriodsType` fields to define the period.\n\n* `SpecificDate`: The subscription resumption takes effect on a specific date. You must define the specific date in the `resumeSpecificDate` field.\n\n* `FixedPeriodsFromToday`: The subscription resumption takes effect after a specified period based on the today's date. You must specify the `resumePeriods` and `resumePeriodsType` fields to define the period.\n",
          }),
        resumeSpecificDate: z.iso
          .date()
          .meta({
            description:
              'A specific date when the subscription resumption takes effect, in the format yyyy-mm-dd.\n\n**Note:** This field is only applicable only when the `resumePolicy` field is set to `SpecificDate`.\n\nThe value should not be earlier than the subscription suspension date.\n',
          })
          .exactOptional(),
        runBilling: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .meta({
            description:
              'Creates an invoice for a subscription. If you have the Invoice Settlement feature enabled, a credit memo might also be created based on the [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos).  \n\n\nThe billing documents generated\nin this operation is only for this subscription, not for the entire\ncustomer account.\n\n\nPossible values:\n\n- `true`: An invoice is created. If you have the Invoice Settlement feature enabled, a credit memo might also be created.\n\n\n- `false`: No invoice is created.\n\n\n**Note:** This field is in Zuora REST API version control. Supported\nminor versions are `211.0` or later. To use this field in the method,\nyou must set the `zuora-version` parameter to the minor version number\nin the request header.\n',
          })
          .exactOptional(),
        targetDate: z.iso
          .date()
          .meta({
            description:
              'Date through which to calculate charges if an invoice or a credit memo is generated, as\nyyyy-mm-dd. Default is current date.\n\n\n**Note:** The credit memo is only available if you have the Invoice Settlement feature enabled.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `211.0` and later. To use this field in the method, you\nmust set the  `zuora-version` parameter to the minor version number in\nthe request header.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKeySuspend: t.procedure
    .input(
      z.object({
        'subscription-key': z.string(),
        applicationOrder: z
          .array(z.string())
          .meta({
            description:
              'The priority order to apply credit memos and/or unapplied payments to an invoice. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply to invoices.\n',
          })
          .exactOptional(),
        applyCredit: z
          .boolean()
          .meta({
            description:
              'Whether to automatically apply credit memos or unapplied payments, or both to an invoice.\n\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the invoice. If no value is specified or the value is `false`, no action is taken.\n\n**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
          })
          .exactOptional(),
        applyCreditBalance: z
          .boolean()
          .meta({
            description:
              'Whether to automatically apply a credit balance to an invoice.\n\nIf the value is `true`, the credit balance is applied to the invoice. If the value is `false`, no action is taken.\n\n\nTo view the credit balance adjustment, retrieve the details of the invoice using the Get Invoices method.\n\nPrerequisite: `invoice` must be `true`. \n\n**Note:** \n  - If you are using the field `invoiceCollect` rather than the field `invoice`, the `invoiceCollect` value must be `true`.\n  - This field is deprecated if you have the Invoice Settlement feature enabled.\n',
          })
          .exactOptional(),
        collect: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Collects an automatic payment for a subscription. The collection generated in this operation is only for this subscription, not for the entire customer account.\n\nIf the value is `true`, the automatic payment is collected. If the value is `false`, no action is taken.\n\nPrerequisite: The `invoice` or `runBilling` field must be `true`. \n\n**Note**: This field is only available if you set the `zuora-version` request header to `196.0` or later.\n',
          })
          .exactOptional(),
        contractEffectiveDate: z.iso
          .date()
          .meta({
            description:
              'The date when the customer notifies you that they want to amend their subscription.\n',
          })
          .exactOptional(),
        documentDate: z.iso
          .date()
          .meta({
            description:
              'The date of the billing document, in `yyyy-mm-dd` format. It represents the invoice date for invoices, credit memo date for credit memos, and debit memo date for debit memos.\n\n- If this field is specified, the specified date is used as the billing document date. \n- If this field is not specified, the date specified in the `targetDate` is used as the billing document date.\n',
          })
          .exactOptional(),
        extendsTerm: z
          .boolean()
          .meta({
            description:
              'Whether to extend the subscription term by the length of time the suspension is in effect. Values: `true`, `false`.\n',
          })
          .exactOptional(),
        invoice: z
          .boolean()
          .meta({
            description:
              '**Note:** This field has been replaced by the `runBilling` field. The\n`invoice` field is only available for backward compatibility.\n\n\nCreates an invoice for a subscription. The invoice generated in this\noperation is only for this subscription, not for the entire customer\naccount.\n\n\nIf the value is `true`, an invoice is created. If the value is\n`false`, no action is taken. The default value is `false`. \n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `196.0` and `207.0`. To use this field in the method, you\nmust set the zuora-version parameter to the minor version number in\nthe request header. \n',
          })
          .exactOptional(),
        invoiceCollect: z
          .boolean()
          .meta({
            description:
              '**Note:** This field has been replaced by the `invoice` field\nand the `collect` field. `invoiceCollect` is available only for backward\ncompatibility.\n\n\n**Note**: This field is only available if you set the `zuora-version` request header to `186.0`, `187.0`, `188.0`, or `189.0`.\n',
          })
          .exactOptional(),
        invoiceTargetDate: z.iso
          .date()
          .meta({
            description:
              '**Note:** This field has been replaced by the `targetDate` field. The\n`invoiceTargetDate` field is only available for backward\ncompatibility.\n\n\nDate through which to calculate charges if an invoice is generated, as\nyyyy-mm-dd. Default is current date.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `207.0` and earlier.  \n',
          })
          .exactOptional(),
        resume: z
          .boolean()
          .meta({
            description:
              'Whether to set when to resume a subscription when creating a suspend amendment. Values: `true`, `false`.\n',
          })
          .exactOptional(),
        resumePeriods: z
          .string()
          .meta({
            description:
              "The length of the period used to specify when the subscription is resumed. The subscription resumption takes effect after a specified period based on the suspend date or today's date. You must use this field together with the `resumePeriodsType` field to specify the period.\n\n**Note:** This field is only applicable when the `suspendPolicy` field is set to `FixedPeriodsFromToday` or `FixedPeriodsFromSuspendDate`.\n",
          })
          .exactOptional(),
        resumePeriodsType: z
          .string()
          .meta({
            description:
              "The period type used to define when the subscription resumption takes effect. The subscription resumption takes effect after a specified period based on the suspend date or today's date. You must use this field together with the resumePeriods field to specify the period.\n\nValues: `Day`, `Week`, `Month`, `Year`\n\n**Note:** This field is only applicable when the `suspendPolicy` field is set to `FixedPeriodsFromToday` or `FixedPeriodsFromSuspendDate`.\n",
          })
          .exactOptional(),
        resumePolicy: z
          .string()
          .meta({
            description:
              "Resume methods. Specify a way to resume a subscription. Values:\n\n* `Today`: The subscription resumption takes effect on today's date.\n\n* `FixedPeriodsFromSuspendDate`: The subscription resumption takes effect after a specified period based on the suspend date. You must specify the `resumePeriods` and `resumePeriodsType` fields to define the period.\n\n* `SpecificDate`: The subscription resumption takes effect on a specific date. You must define the specific date in the `resumeSpecificDate` field.\n\n* `FixedPeriodsFromToday`: The subscription resumption takes effect after a specified period based on the today's date. You must specify the `resumePeriods` and `resumePeriodsType` fields to define the period.\n",
          })
          .exactOptional(),
        resumeSpecificDate: z.iso
          .date()
          .meta({
            description:
              'A specific date when the subscription resumption takes effect, in the format yyyy-mm-dd.\n\n**Note:** This field is only applicable only when the `resumePolicy` field is set to `SpecificDate`.\n\nThe value should not be earlier than the subscription suspension date.\n',
          })
          .exactOptional(),
        runBilling: z
          .union([z.literal(true), z.literal(false)])
          .default(false)
          .meta({
            description:
              'Creates an invoice for a subscription. If you have the Invoice Settlement feature enabled, a credit memo might also be created based on the [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos).  \n\n\nThe billing documents generated\nin this operation is only for this subscription, not for the entire\ncustomer account.\n\n\nPossible values:\n\n- `true`: An invoice is created. If you have the Invoice Settlement feature enabled, a credit memo might also be created.\n\n\n- `false`: No invoice is created.\n\n\n**Note:** This field is in Zuora REST API version control. Supported\nminor versions are `211.0` or later. To use this field in the method,\nyou must set the `zuora-version` parameter to the minor version number\nin the request header.\n',
          })
          .exactOptional(),
        suspendPeriods: z
          .string()
          .meta({
            description:
              "The length of the period used to specify when the subscription suspension takes effect. The subscription suspension takes effect after a specified period based on today's date. You must use this field together with the `suspendPeriodsType` field to specify the period.\n\n**Note:** This field is only applicable only when the suspendPolicy field is set to FixedPeriodsFromToday.\n",
          })
          .exactOptional(),
        suspendPeriodsType: z
          .string()
          .meta({
            description:
              "The period type used to define when the subscription suspension takes effect. The subscription suspension takes effect after a specified period based on today's date. You must use this field together with the suspendPeriods field to specify the period.\n\nType: string (enum)\n\nValues: `Day`, `Week`, `Month`, `Year`\n\n**Note:** This field is only applicable only when the suspendPolicy field is set to FixedPeriodsFromToday.\n",
          })
          .exactOptional(),
        suspendPolicy: z
          .string()
          .meta({
            description:
              "Suspend methods. Specify a way to suspend a subscription. \n\nValue:\n\n* `Today`: The subscription suspension takes effect on today's date.\n* `EndOfLastInvoicePeriod`: The subscription suspension takes effect at the end of the last invoice period. The suspend date defaults to a date that is one day after the last invoiced period. You can choose this option to avoid any negative invoices (credits) issued back to the customer after the subscription suspension. \n* `SpecificDate`: The subscription suspension takes effect on a specific date. You must define the specific date in the `suspendSpecificDate` field.\n* `FixedPeriodsFromToday`: The subscription suspension takes effect after a specified period based on today's date. You must specify the `suspendPeriods` and `suspendPeriodsType` fields to define the period.\n",
          }),
        suspendSpecificDate: z.iso
          .date()
          .meta({
            description:
              'A specific date when the subscription suspension takes effect, in the format yyyy-mm-dd.\n\n**Note:** This field is only applicable only when the suspendPolicy field is set to SpecificDate.\n\nThe value should not be earlier than the subscription contract effective date, later than the subscription term end date, or within a period for which the customer has been invoiced.\n',
          })
          .exactOptional(),
        targetDate: z.iso
          .date()
          .meta({
            description:
              'Date through which to calculate charges if an invoice or a credit memo is generated, as\nyyyy-mm-dd. Default is current date.\n\n\n**Note:** The credit memo is only available if you have the Invoice Settlement feature enabled.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `211.0` and later. To use this field in the method, you\nmust set the  `zuora-version` parameter to the minor version number in\nthe request header.\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionKeyVersionsVersion: t.procedure
    .input(
      z.object({
        'subscription-key': z.string(),
        version: z.string(),
        'charge-detail': z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionKeyRampMetrics: t.procedure
    .input(z.object({ subscriptionKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionKeyRamps: t.procedure
    .input(z.object({ subscriptionKey: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionNumberCustomFields: t.procedure
    .input(
      z.object({
        subscriptionNumber: z.string(),
        customFields: SubscriptionObjectCustomFieldsSchema.exactOptional(),
        ratePlans: z
          .array(
            z.object({
              charges: z
                .array(
                  z.object({
                    chargeId: z
                      .string()
                      .meta({
                        description:
                          'Use either this field or the `chargeNumber` field to specify the charge for which you will be updating the custom fields. By using this field you actually specify a specific charge segment of a charge. See [Segmented rate plan charges](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/RatePlanCharge#Segmented_rate_plan_charges) for more information about charge segments.\n',
                      })
                      .exactOptional(),
                    chargeNumber: z
                      .string()
                      .meta({
                        description:
                          'Use either this field or the `chargeId` field to specify the charge for which you will be updating the custom fields. By using this field you actually specify the last charge segment of a charge. See [Segmented rate plan charges](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/RatePlanCharge#Segmented_rate_plan_charges) for more information about charge segments.\n',
                      })
                      .exactOptional(),
                    customFields: RatePlanChargeObjectCustomFieldsSchema.exactOptional(),
                  }),
                )
                .exactOptional(),
              customFields: RatePlanObjectCustomFieldsSchema.exactOptional(),
              ratePlanId: z
                .string()
                .meta({
                  description:
                    'The rate plan id in any version of the subscription. This will be linked to the only one rate plan in the current version.',
                }),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionNumberVersionsVersionCustomFields: t.procedure
    .input(
      z.object({
        subscriptionNumber: z.string(),
        version: z.string(),
        customFields: SubscriptionObjectCustomFieldsSchema.exactOptional(),
        ratePlans: z
          .array(
            z.object({
              charges: z
                .array(
                  z.object({
                    chargeId: z
                      .string()
                      .meta({
                        description:
                          'Use either this field or the `chargeNumber` field to specify the charge for which you will be updating the custom fields. By using this field you actually specify a specific charge segment of a charge. See [Segmented rate plan charges](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/RatePlanCharge#Segmented_rate_plan_charges) for more information about charge segments.\n',
                      })
                      .exactOptional(),
                    chargeNumber: z
                      .string()
                      .meta({
                        description:
                          'Use either this field or the `chargeId` field to specify the charge for which you will be updating the custom fields. By using this field you actually specify the last charge segment of a charge. See [Segmented rate plan charges](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/RatePlanCharge#Segmented_rate_plan_charges) for more information about charge segments.\n',
                      })
                      .exactOptional(),
                    customFields: RatePlanChargeObjectCustomFieldsSchema.exactOptional(),
                  }),
                )
                .exactOptional(),
              customFields: RatePlanObjectCustomFieldsSchema.exactOptional(),
              ratePlanId: z
                .string()
                .meta({
                  description:
                    'The rate plan id in any version of the subscription. This will be linked to the only one rate plan in the current version.',
                }),
            }),
          )
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxationitemsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1TaxationitemsId: t.procedure
    .input(z.object({ id: z.string(), body: PUTTaxationItemTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxationitemsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TransactionsInvoicesAccountsAccountKey: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        'account-key': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsPaymentsAccountsAccountKey: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        'account-key': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Usage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsageAccountsAccountKey: t.procedure
    .input(
      z.object({
        pageSize: z.int().max(40).default(20).exactOptional(),
        'account-key': z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUsernameAcceptAccess: t.procedure
    .input(z.object({ username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUsernameAccessibleEntities: t.procedure
    .input(z.object({ username: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUsernameDenyAccess: t.procedure
    .input(z.object({ username: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUsernameRequestAccess: t.procedure
    .input(
      z.object({
        username: z.string(),
        targetEntityIds: z
          .array(z.string())
          .meta({ description: 'The ID of the entities that the user wants to access.\n' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
