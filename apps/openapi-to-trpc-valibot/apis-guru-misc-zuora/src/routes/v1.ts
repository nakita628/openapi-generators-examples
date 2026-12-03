import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.object({ pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 300) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountingCodes: t.procedure.input(POSTAccountingCodeTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountingCodesAcId: t.procedure.input(v.object({ 'ac-id': v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1AccountingCodesAcId: t.procedure
    .input(v.object({ 'ac-id': v.string(), body: PUTAccountingCodeTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountingCodesAcId: t.procedure.input(v.object({ 'ac-id': v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1AccountingCodesAcIdActivate: t.procedure
    .input(v.object({ 'ac-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingCodesAcIdDeactivate: t.procedure
    .input(v.object({ 'ac-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountingPeriods: t.procedure
    .input(
      v.object({ pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 300) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountingPeriods: t.procedure.input(POSTAccountingPeriodTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AccountingPeriodsApId: t.procedure.input(v.object({ 'ap-id': v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1AccountingPeriodsApId: t.procedure
    .input(v.object({ 'ap-id': v.string(), body: PUTAccountingPeriodTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountingPeriodsApId: t.procedure
    .input(v.object({ 'ap-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApIdClose: t.procedure
    .input(v.object({ 'ap-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApIdPendingClose: t.procedure
    .input(v.object({ 'ap-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApIdReopen: t.procedure
    .input(v.object({ 'ap-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApIdRunTrialBalance: t.procedure
    .input(v.object({ 'ap-id': v.string() }))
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
    .input(v.object({ jobId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountKey: t.procedure.input(v.object({ 'account-key': v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1AccountsAccountKey: t.procedure
    .input(v.object({ 'account-key': v.string(), body: PUTAccountTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountKeySummary: t.procedure
    .input(v.object({ 'account-key': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsIdBillingDocumentsGenerate: t.procedure
    .input(
      v.object({
        id: v.string(),
        autoPost: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), false),
          v.description(
            'Whether to automatically post the billing documents after the draft billing documents are generated. \n\nIf an error occurs during posting billing documents, the draft billing documents are not generated too.\n',
          ),
        ),
        autoRenew: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), false),
          v.description(
            'Whether to automatically renew the subscriptions with **Auto Renew** set to **Yes**. \n',
          ),
        ),
        chargeTypeToExclude: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The types of the charges to be excluded from the generation of billing documents. The field values are case insensitive. Supported values include `onetime`, `recurring`, and `usage`. \n',
            ),
          ),
        ),
        effectiveDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date on which to generate the billing documents, in `yyyy-mm-dd` format.\n',
            ),
          ),
        ),
        subscriptionIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The IDs of the subscriptions that you want to create the billing documents for. \n',
            ),
          ),
        ),
        targetDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date used to determine which charges are to be billed, in `yyyy-mm-dd` format.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionAmend: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        requests: v.optional(
          v.pipe(
            v.array(AmendRequestSchema),
            v.description(
              'The value of this field must be an array that contains a single AmendRequest object. To specify multiple Amendment objects, use the `Amendments` field of the AmendRequest object.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionCreate: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        objects: v.pipe(v.array(ZObjectSchema), v.description('')),
        type: v.pipe(v.string(), v.description('')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionDelete: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        ids: v.pipe(
          v.array(v.string()),
          v.description('A list of one or more IDs for the objects you want to delete.\n'),
        ),
        type: v.pipe(v.string(), v.description('The type of object that you are deleting.\n')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionExecute: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        ids: v.pipe(
          v.array(v.string()),
          v.description('The ID of the object. **Values:** a valid InvoiceSplit object ID.\n'),
        ),
        synchronous: v.pipe(
          v.boolean(),
          v.description(
            'Indicates if the call is synchronous or asynchronous. **Values:** `false`\n',
          ),
        ),
        type: v.pipe(
          v.literal('InvoiceSplit'),
          v.description('Specifies the type of executed item. \n'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionGenerate: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        objects: v.pipe(v.array(ZObjectSchema), v.description('')),
        type: v.pipe(v.literal('Invoice'), v.description('')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionQuery: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        conf: v.optional(
          v.pipe(
            v.partial(
              v.object({
                batchSize: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'Defines the batch size of the query result. The range is 1 - 2000 (inclusive). If a value higher than 2000 is submitted, only 2000 results are returned.\n',
                  ),
                ),
              }),
            ),
            v.description(''),
          ),
        ),
        queryString: v.pipe(
          v.string(),
          v.description(
            '[ZOQL](https://knowledgecenter.zuora.com/DC_Developers/K_Zuora_Object_Query_Language) expression that specifies the object to query, the fields to retrieve, and any filters.\n\n**Note:** When querying one time charges from ProductRatePlanCharge, you need to specify the `ChargeType` value as `One-Time` rather than `OneTime`.\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionQueryMore: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        queryLocator: v.pipe(v.string(), v.description('')),
      }),
    )
    .output(ProxyActionqueryMoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionSubscribe: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        subscribes: v.pipe(v.array(SubscribeRequestSchema), v.description('')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionUpdate: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        objects: v.pipe(v.array(ZObjectUpdateSchema), v.description('')),
        type: v.pipe(v.string(), v.description('')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AmendmentsSubscriptionsSubscriptionId: t.procedure
    .input(v.object({ 'subscription-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AmendmentsAmendmentKey: t.procedure
    .input(v.object({ 'amendment-key': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsyncJobsJobId: t.procedure
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AsyncOrders: t.procedure
    .input(
      v.object({
        returnIds: v.optional(v.boolean(), false),
        customFields: v.optional(OrderObjectCustomFieldsSchema),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('A description of the order.'),
          ),
        ),
        existingAccountNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(70)),
            v.description(
              'The account number that this order will be created under. It can be either the accountNumber or the account info provided. It will return an error if both are specified.\nNote that this actually specifies the invoice owner account of the subscriptions included in this order.\n',
            ),
          ),
        ),
        newAccount: v.optional(AccountSchema),
        orderDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The date when the order is signed. All the order actions under this order will use this order date as the contract effective date if the contract effective date field is skipped or its value is left as null.',
          ),
        ),
        orderLineItems: v.optional(
          v.pipe(
            v.array(CreateOrderOrderLineItemSchema),
            v.description(
              '[Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) are non subscription based items created by an Order, representing transactional charges such as one-time fees, physical goods, or professional service charges that are not sold as subscription services. \n\nWith the Order Line Items feature enabled, you can now launch non-subscription and hybrid monetization business models in Zuora, in addition to subscription business models.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/). \n',
            ),
          ),
        ),
        orderNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'The order number of the new order. If not provided, system will auto-generate a number for this order.',
            ),
          ),
        ),
        processingOptions: v.optional(ProcessingOptionsSchema),
        subscriptions: v.pipe(
          v.array(
            v.partial(
              v.object({
                customFields: SubscriptionObjectCustomFieldsSchema,
                orderActions: v.pipe(
                  v.array(CreateOrderOrderActionSchema),
                  v.description(
                    'The actions to be applied to the subscription. Order actions will be stored with the sequence when it was provided in the request.',
                  ),
                ),
                quote: QuoteObjectFieldsSchema,
                ramp: RampRequestSchema,
                subscriptionNumber: v.pipe(
                  v.string(),
                  v.description(
                    'Leave this empty to represent new subscription creation. Specify a subscription number to update an existing subscription.\n',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Each item includes a set of order actions, which will be applied to the same base subscription.',
          ),
        ),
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
      v.object({
        description: v.optional(v.string()),
        associatedObjectType: v.picklist([
          'Account',
          'Invoice',
          'Subscription',
          'CreditMemo',
          'DebitMemo',
        ]),
        associatedObjectKey: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttachmentsAttachmentId: t.procedure
    .input(v.object({ 'attachment-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AttachmentsAttachmentId: t.procedure
    .input(
      v.object({
        'attachment-id': v.string(),
        description: v.optional(
          v.pipe(v.string(), v.description('Description of the attachment.\n')),
        ),
        fileName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'File name of the attachment. The value should not contain the file extension. Only the file name without the extension can be edited.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AttachmentsAttachmentId: t.procedure
    .input(v.object({ 'attachment-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttachmentsObjectTypeObjectKey: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        'object-type': v.picklist([
          'account',
          'invoice',
          'subscription',
          'creditmemo',
          'debitmemo',
        ]),
        'object-key': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillRunsBillRunIdEmails: t.procedure
    .input(
      v.object({
        billRunId: v.string(),
        resend: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to send out emails for all the billing documents that are associated with the bill run. If the value is `false`, emails are sent out only for the billing documents that never have emails sent out.\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingDocuments: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        accountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        documentDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        status: v.optional(v.picklist(['Draft', 'Posted', 'Canceled', 'Error'])),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPreviewRuns: t.procedure.input(PostBillingPreviewRunParamSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BillingPreviewRunsBillingPreviewRunId: t.procedure
    .input(v.object({ billingPreviewRunId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Bulk: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BulkBulkKey: t.procedure.input(v.object({ 'bulk-key': v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1BulkBulkKeyStop: t.procedure.input(v.object({ 'bulk-key': v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CatalogProductProductId: t.procedure
    .input(v.object({ 'product-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CatalogProducts: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 10),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CatalogProductsProductIdShare: t.procedure
    .input(
      v.object({
        'product-id': v.string(),
        toEntityIds: v.pipe(
          v.array(v.string()),
          v.description('The entity that you want to share the product with.\n'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargeRevenueSummariesSubscriptionChargesChargeKey: t.procedure
    .input(v.object({ 'charge-key': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargeRevenueSummariesCrsNumber: t.procedure
    .input(v.object({ 'crs-number': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connections: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1ContactsContactIdScrub: t.procedure
    .input(v.object({ contactId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Creditmemos: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        accountId: v.optional(v.string()),
        amount: v.optional(v.number()),
        appliedAmount: v.optional(v.number()),
        autoApplyUponPosting: v.optional(v.boolean()),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        creditMemoDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        currency: v.optional(v.string()),
        excludeFromAutoApplyRules: v.optional(v.boolean()),
        number: v.optional(v.string()),
        referredInvoiceId: v.optional(v.string()),
        refundAmount: v.optional(v.number()),
        status: v.optional(
          v.picklist([
            'Draft',
            'Posted',
            'Canceled',
            'Error',
            'PendingForTax',
            'Generating',
            'CancelInProgress',
          ]),
        ),
        targetDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        taxAmount: v.optional(v.number()),
        totalTaxExemptAmount: v.optional(v.number()),
        transferredToAccounting: v.optional(
          v.picklist(['Processing', 'Yes', 'No', 'Error', 'Ignore']),
        ),
        unappliedAmount: v.optional(v.number()),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Creditmemos: t.procedure.input(CreditMemoFromChargeTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1CreditmemosCreditMemoId: t.procedure
    .input(v.object({ creditMemoId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoId: t.procedure
    .input(v.object({ creditMemoId: v.string(), body: PUTCreditMemoTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CreditmemosCreditMemoId: t.procedure
    .input(v.object({ creditMemoId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdApply: t.procedure
    .input(
      v.object({
        creditMemoId: v.string(),
        debitMemos: v.optional(
          v.pipe(
            v.array(CreditMemoApplyDebitMemoRequestTypeSchema),
            v.description(
              'Container for debit memos that the credit memo is applied to. The maximum number of debit memos is 1,000.\n',
            ),
          ),
        ),
        effectiveDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The date when the credit memo is applied.\n'),
          ),
        ),
        invoices: v.optional(
          v.pipe(
            v.array(CreditMemoApplyInvoiceRequestTypeSchema),
            v.description(
              'Container for invoices that the credit memo is applied to. The maximum number of invoices is 1,000.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdCancel: t.procedure
    .input(v.object({ creditMemoId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditMemoIdEmails: t.procedure
    .input(
      v.object({
        creditMemoId: v.string(),
        emailAddresses: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The valid email addresses you want to email a credit memo to. Use commas to separate email addresses.\n\n**Note:** This field is only applicable if you set the `useEmailTemplateSetting` field to `false`.\n',
            ),
          ),
        ),
        includeAdditionalEmailAddresses: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), false),
          v.description(
            'Indicates whether to send a credit memo to the additional email addresses of the memo account. \n\n\nYou can set the additional email addresses in the **Additional Email Addresses** field on the account detail page from the Zuora UI. See [Create a Customer Account](https://knowledgecenter.zuora.com/BC_Subscription_Management/Customer_Accounts/B_Create_a_Customer_Account#section_2) for more information.\n',
          ),
        ),
        useEmailTemplateSetting: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), false),
          v.description(
            'Indicates whether to email a credit memo based on the email template setting. \n\nIf you set this field to `true`, the credit memo is sent to the email addresses specified in the **To Email** field of the email template. The email template is the one you set in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. See [Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information about how to edit the **To Email** field in the email template.\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditMemoIdFiles: t.procedure
    .input(v.object({ creditMemoId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdItems: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        creditMemoId: v.string(),
        amount: v.optional(v.number()),
        appliedAmount: v.optional(v.number()),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        id: v.optional(v.string()),
        refundAmount: v.optional(v.number()),
        serviceEndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        serviceStartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sku: v.optional(v.string()),
        skuName: v.optional(v.string()),
        sourceItemId: v.optional(v.string()),
        subscriptionId: v.optional(v.string()),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdItemsCmitemid: t.procedure
    .input(v.object({ cmitemid: v.string(), creditMemoId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItems: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        cmitemid: v.string(),
        creditMemoId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdParts: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        creditMemoId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdPartsPartid: t.procedure
    .input(v.object({ partid: v.string(), creditMemoId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdPartsPartidItemparts: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        partid: v.string(),
        creditMemoId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartid: t.procedure
    .input(v.object({ partid: v.string(), itempartid: v.string(), creditMemoId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditMemoIdPdfs: t.procedure
    .input(v.object({ creditMemoId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdPost: t.procedure
    .input(v.object({ creditMemoId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditMemoIdTaxationitems: t.procedure
    .input(
      v.object({
        creditMemoId: v.string(),
        taxationItems: v.optional(
          v.pipe(
            v.array(POSTTaxationItemForCMTypeSchema),
            v.description('Container for taxation items.\n'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdUnapply: t.procedure
    .input(
      v.object({
        creditMemoId: v.string(),
        debitMemos: v.optional(
          v.pipe(
            v.array(CreditMemoUnapplyDebitMemoRequestTypeSchema),
            v.description(
              'Container for debit memos that the credit memo is unapplied from. The maximum number of debit memos is 1,000.\n',
            ),
          ),
        ),
        effectiveDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The date when the credit memo is unapplied.\n'),
          ),
        ),
        invoices: v.optional(
          v.pipe(
            v.array(CreditMemoUnapplyInvoiceRequestTypeSchema),
            v.description(
              'Container for invoices that the credit memo is unapplied from. The maximum number of invoices is 1,000.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdUnpost: t.procedure
    .input(v.object({ creditMemoId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditmemoIdRefunds: t.procedure
    .input(v.object({ creditmemoId: v.string(), body: PostNonRefRefundTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomExchangeRatesCurrency: t.procedure
    .input(v.object({ currency: v.string(), startDate: v.string(), endDate: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Debitmemos: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        accountId: v.optional(v.string()),
        amount: v.optional(v.number()),
        balance: v.optional(v.number()),
        beAppliedAmount: v.optional(v.number()),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        currency: v.optional(v.string()),
        debitMemoDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        dueDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        number: v.optional(v.string()),
        referredInvoiceId: v.optional(v.string()),
        status: v.optional(
          v.picklist([
            'Draft',
            'Posted',
            'Canceled',
            'Error',
            'PendingForTax',
            'Generating',
            'CancelInProgress',
          ]),
        ),
        targetDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        taxAmount: v.optional(v.number()),
        totalTaxExemptAmount: v.optional(v.number()),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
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
  getV1DebitmemosDebitMemoId: t.procedure.input(v.object({ debitMemoId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1DebitmemosDebitMemoId: t.procedure
    .input(v.object({ debitMemoId: v.string(), body: PUTDebitMemoTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DebitmemosDebitMemoId: t.procedure
    .input(v.object({ debitMemoId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoIdApplicationParts: t.procedure
    .input(v.object({ debitMemoId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DebitmemosDebitMemoIdCancel: t.procedure
    .input(v.object({ debitMemoId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdCollect: t.procedure
    .input(
      v.object({
        debitMemoId: v.string(),
        applicationOrder: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The priority order to apply credit memos and/or unapplied payments to the debit memo. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply the debit memo.\n',
            ),
          ),
        ),
        applyCredit: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to automatically apply credit memos or unapplied payments, or both to the debit memo.\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the debit memo. If no value is specified or the value is `false`, no action is taken.\n',
          ),
        ),
        collect: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Indicates if the current request needs to collect payment or not.\n'),
        ),
        payment: v.optional(
          v.pipe(
            v.partial(
              v.object({
                gatewayId: v.pipe(
                  v.string(),
                  v.description(
                    'The ID of the gateway instance that processes the payment. The ID must be a valid gateway instance ID and this gateway must support the specific payment method.\nIf no gateway ID is specified in the request body, the default gateway for the customer account is used automatically, if this default one is not configured, the default gateway of the tenant would be used.\n',
                  ),
                ),
                paymentMethodId: v.pipe(
                  v.string(),
                  v.description(
                    'The unique ID of the payment method that the customer used to make the payment.\nIf no payment method ID is specified in the request body, the default payment method for the customer account is used automatically. If the default payment method is different from the type of payments that you want to create, an error occurs.\n',
                  ),
                ),
              }),
            ),
            v.description(
              'Some detail info that would be used to processed an electronic payment.\nThe info would only effect when `collect` set to `true`.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdEmails: t.procedure
    .input(
      v.object({
        debitMemoId: v.string(),
        emailAddresses: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The valid email addresses you want to email a debit memo to. Use commas to separate email addresses.\n\n**Note:** This field is only applicable if you set the `useEmailTemplateSetting` field to `false`.\n',
            ),
          ),
        ),
        includeAdditionalEmailAddresses: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), false),
          v.description(
            'Indicates whether to send a debit memo to the additional email addresses of the memo account. \n\n\nYou can set the additional email addresses in the **Additional Email Addresses** field on the account detail page from the Zuora UI. See [Create a Customer Account](https://knowledgecenter.zuora.com/BC_Subscription_Management/Customer_Accounts/B_Create_a_Customer_Account#section_2) for more information.\n',
          ),
        ),
        useEmailTemplateSetting: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), false),
          v.description(
            'Indicates whether to email a debit memo based on the email template setting. \n\nIf you set this field to `true`, the debit memo is sent to the email addresses specified in the **To Email** field of the email template. The email template is the one you set in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. See [Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information about how to edit the **To Email** field in the email template.\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdFiles: t.procedure
    .input(v.object({ debitMemoId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoIdItems: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        debitMemoId: v.string(),
        amount: v.optional(v.number()),
        beAppliedAmount: v.optional(v.number()),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        id: v.optional(v.string()),
        serviceEndDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        serviceStartDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sku: v.optional(v.string()),
        skuName: v.optional(v.string()),
        sourceItemId: v.optional(v.string()),
        subscriptionId: v.optional(v.string()),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoIdItemsDmitemid: t.procedure
    .input(v.object({ dmitemid: v.string(), debitMemoId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItems: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        dmitemid: v.string(),
        debitMemoId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdPdfs: t.procedure
    .input(v.object({ debitMemoId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DebitmemosDebitMemoIdPost: t.procedure
    .input(v.object({ debitMemoId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdTaxationitems: t.procedure
    .input(
      v.object({
        debitMemoId: v.string(),
        taxationItems: v.optional(
          v.pipe(
            v.array(POSTTaxationItemForDMTypeSchema),
            v.description('Container for taxation items.\n'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DebitmemosDebitMemoIdUnpost: t.procedure
    .input(v.object({ debitMemoId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DescribeObject: t.procedure.input(v.object({ object: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1DocumentProperties: t.procedure.input(POSTDocumentPropertiesTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1DocumentPropertiesDocumentPropertiesId: t.procedure
    .input(
      v.object({
        documentPropertiesId: v.string(),
        customFileName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The custom file name to use to generate new Word or PDF files for the billing document.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DocumentPropertiesDocumentPropertiesId: t.procedure
    .input(v.object({ documentPropertiesId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DocumentPropertiesDocumentTypeDocumentId: t.procedure
    .input(
      v.object({
        documentType: v.picklist(['Invoice', 'CreditMemo', 'DebitMemo']),
        documentId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Entities: t.procedure.input(v.partial(v.object({ provisioned: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Entities: t.procedure.input(CreateEntityTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1EntitiesId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1EntitiesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        displayName: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'The display name of the entity that is shown in the Zuora UI and APIs\n\n**Note:** If you do not specify the display name in the request, the entity name is used as the display name.',
            ),
          ),
        ),
        locale: v.optional(
          v.pipe(v.string(), v.description('The locale that is used in this entity.')),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              'The name of the entity that is the entity identifier and is unique across all entities in a multi-entity hierarchy.\n\n**Note:** Only alphanumeric characters (letters A–Z and a–z, and digits 0–9), space, period, and hyphen are allowed to be used in entity names. ',
            ),
          ),
        ),
        timezone: v.optional(
          v.pipe(v.string(), v.description('The time zone that is used in this entity.')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EntitiesId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1EntitiesIdProvision: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1EntityConnections: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 30),
        type: v.optional(v.picklist(['inbound', 'outbound'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EntityConnections: t.procedure.input(POSTEntityConnectionsTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1EntityConnectionsConnectionIdAccept: t.procedure
    .input(v.object({ 'connection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EntityConnectionsConnectionIdDeny: t.procedure
    .input(v.object({ 'connection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EntityConnectionsConnectionIdDisconnect: t.procedure
    .input(v.object({ 'connection-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileId: t.procedure.input(v.object({ 'file-id': v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1GatewaySettlementPaymentsPaymentIdChargeback: t.procedure
    .input(
      v.object({
        'payment-id': v.string(),
        amount: v.pipe(
          v.number(),
          v.description(
            'The amount that needs to be reversed (chargeback). It cannot be greater than the total Payment amount. \n',
          ),
        ),
        gatewayResponse: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The transaction response returned by the gateway for this transaction. If the transaction was declined, this reason is provided in the message.\n',
            ),
          ),
        ),
        gatewayResponseCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Response message Code returned by the gateway about the transaction status.\n',
            ),
          ),
        ),
        referenceId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'Unique Id generated by the gateway for each transaction. Use this ID to find the respective Zuora Payment ID. \n',
            ),
          ),
        ),
        secondReferenceId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'The second reference Id. Some gateways use two unique transaction IDs.\n',
            ),
          ),
        ),
        settledOn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time of the transaction settlement. The format is `yyyy-mm-dd hh:mm:ss`.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GatewaySettlementPaymentsPaymentIdReject: t.procedure
    .input(
      v.object({
        'payment-id': v.string(),
        gatewayResponse: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The transaction response returned by the gateway for this transaction. If the transaction was declined, this reason is provided in the message.\n',
            ),
          ),
        ),
        gatewayResponseCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Response message Code returned by the gateway about the transaction status.\n',
            ),
          ),
        ),
        referenceId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'Unique Id generated by the gateway for each transaction. Use this ID to find the respective Zuora Payment ID. \n',
            ),
          ),
        ),
        secondReferenceId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'The second reference Id. Some gateway uses two unique transaction IDs.\n',
            ),
          ),
        ),
        settledOn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time of the transaction settlement. The format is `yyyy-mm-dd hh:mm:ss`.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GatewaySettlementPaymentsPaymentIdSettle: t.procedure
    .input(
      v.object({
        'payment-id': v.string(),
        settledOn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time of the transaction settlement. The format is `yyyy-mm-dd hh:mm:ss`.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HmacSignatures: t.procedure.input(POSTHMACSignatureTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Hostedpages: t.procedure
    .input(v.partial(v.object({ versionNumber: v.string() })))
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
    .input(v.object({ invoiceId: v.string(), body: PutInvoiceTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceIdApplicationParts: t.procedure
    .input(v.object({ invoiceId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceIdCreditmemos: t.procedure
    .input(v.object({ invoiceId: v.string(), body: CreditMemoFromInvoiceTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceIdDebitmemos: t.procedure
    .input(v.object({ invoiceId: v.string(), body: DebitMemoFromInvoiceTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceIdEmails: t.procedure
    .input(
      v.object({
        invoiceId: v.string(),
        emailAddresses: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The valid email addresses you want to email an invoice to. Use commas to separate email addresses.\n\n**Note:** This field is only applicable if you set the `useEmailTemplateSetting` field to `false`.\n',
            ),
          ),
        ),
        includeAdditionalEmailAddresses: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), false),
          v.description(
            'Indicates whether to send an invoice to the additional email addresses of the invoice account. \n\n\nYou can set the additional email addresses in the **Additional Email Addresses** field on the account detail page from the Zuora UI. See [Create a Customer Account](https://knowledgecenter.zuora.com/BC_Subscription_Management/Customer_Accounts/B_Create_a_Customer_Account#section_2) for more information.\n',
          ),
        ),
        useEmailTemplateSetting: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), false),
          v.description(
            'Indicates whether to email an invoice based on the email template setting. \n\nIf you set this field to `true`, the invoice is sent to the email addresses specified in the **To Email** field of the email template. The email template is the one you set in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. See [Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information about how to edit the **To Email** field in the email template.\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceIdFiles: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        invoiceId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceIdFiles: t.procedure
    .input(v.object({ invoiceId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceIdItems: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        invoiceId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceIdItemsItemIdTaxationItems: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        invoiceId: v.string(),
        itemId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1InvoicesInvoiceIdReverse: t.procedure
    .input(
      v.object({
        invoiceId: v.string(),
        applyEffectiveDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              "The date when the credit memo was applied to the invoice that will be reversed, in `yyyy-mm-dd` format. The effective date must be later than or equal to the memo date.\n\nDefault value is today's date.\n",
            ),
          ),
        ),
        memoDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              "The date when the credit memo was created, in `yyyy-mm-dd` format. The memo date must be later than or equal to the invoice date.\n\nDefault value is today's date.\n",
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1InvoicesInvoiceIdWriteOff: t.procedure
    .input(v.object({ invoiceId: v.string(), body: PUTWriteOffInvoiceRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JournalEntries: t.procedure.input(POSTJournalEntryTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1JournalEntriesJournalRunsJrNumber: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 8),
        'jr-number': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JournalEntriesJeNumber: t.procedure
    .input(v.object({ 'je-number': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1JournalEntriesJeNumber: t.procedure
    .input(v.object({ 'je-number': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1JournalEntriesJeNumberBasicInformation: t.procedure
    .input(v.object({ 'je-number': v.string(), body: PUTBasicSummaryJournalEntryTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1JournalEntriesJeNumberCancel: t.procedure
    .input(v.object({ 'je-number': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JournalRuns: t.procedure.input(POSTJournalRunTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1JournalRunsJrNumber: t.procedure.input(v.object({ 'jr-number': v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1JournalRunsJrNumber: t.procedure
    .input(v.object({ 'jr-number': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1JournalRunsJrNumberCancel: t.procedure
    .input(v.object({ 'jr-number': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationHistoryCallout: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        objectId: v.optional(v.string()),
        failedOnly: v.optional(v.boolean()),
        eventCategory: v.optional(v.string()),
        includeResponseContent: v.optional(v.boolean()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationHistoryEmail: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        endTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        startTime: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        objectId: v.optional(v.string()),
        failedOnly: v.optional(v.boolean()),
        eventCategory: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectAccount: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreateAccountSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectAccountId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectAccountId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyAccountSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectAccountId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectAmendmentId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectAmendmentId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyAmendmentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectAmendmentId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectBillRun: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        AccountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the account used for single account bill run.\n\nThis field is only required if you create ad hoc bill run for a single customer account.\n\n**Character limit:** 32\n',
            ),
          ),
        ),
        AutoEmail: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Determines whether to auto send email or not by this bill run once the bill run completes.\n\n**Note:** You must enable the [Support Bill Run Auto-Post Billing](https://knowledgecenter.zuora.com/CB_Billing/Billing_Settings/Define_Billing_Rules) rule to pass this field.\n',
          ),
        ),
        AutoPost: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Determines whether to auto post bill run or not once the bill run completes.\n\n**Note:** You must enable the [Support Bill Run Auto-Post Billing](https://knowledgecenter.zuora.com/CB_Billing/Billing_Settings/Define_Billing_Rules) rule to pass this field.\n',
          ),
        ),
        AutoRenewal: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Determines whether to auto renew subscription or not by this bill run once the bill run completes.\n',
          ),
        ),
        Batch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Batch of accounts for this bill run. \n\nWhen creating ad hoc bill run for multiple customer accounts, this field is only required if the `BillCycleDay`\n field is not specified.\n\n**Character limit:** 20\n\n**Values:** AllBatches or Batchn where n is a number between 1 and 50.\n',
            ),
          ),
        ),
        BillCycleDay: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The day of the bill cycle.\n\nWhen creating ad hoc bill run for multiple customer accounts, this field is only required if the `Batch` field is not specified.\n\n**Character limit:** 32\n\n**Values:** `AllBillCycleDays` or 01 - 31.\n',
            ),
          ),
        ),
        ChargeTypeToExclude: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Charge type or types to be excluded, separated with comma.\n\n**Possible Values:** `OneTime`, `Recurring`, `Usage`, or a combination of these values. \n\n**Character limit:** 50\n',
            ),
          ),
        ),
        InvoiceDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Invoice date for this bill run.\n\n**Character limit:** 29\n'),
        ),
        NoEmailForZeroAmountInvoice: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Determines whether to suppress email for invoices with zero total or not for this bill run once the bill run completes. (Do not email invoices with 0 Invoice Total).\n',
          ),
        ),
        TargetDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'Target date for this bill run. See [Create Bill Run](https://knowledgecenter.zuora.com/CB_Billing/J_Billing_Operations/G_Bill_Runs/Creating_Bill_Runs) for more information.\n\n**Character limit:** 29\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectBillRunId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectBillRunId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        InvoiceDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The new invoice date of all invoices invloved in the bill run, or the new memo date of all credit memos invloved in the bill run. The date cannot fall in a closed accounting period.\n\nThis field takes effect only when `Status` is set to `Posted`.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
            ),
          ),
        ),
        Status: v.pipe(
          v.string(),
          v.description(
            'The status for this bill run. See [Status Types](https://knowledgecenter.zuora.com/CB_Billing/J_Billing_Operations/G_Bill_Runs#Status_Types) for more information.\n\nTo cancel a bill run, specify `Canceled`. To post a bill run, specify `Posted`.\n\n**Character limit:** 20\n\n**Values:** \n\n  * `Pending`\n  * `Processing`\n  * `Completed`\n  * `Error`\n  * `Canceled`\n  * `Posted`\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectBillRunId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectCommunicationProfileId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .output(ProxyGetCommunicationProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectContact: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreateContactSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectContactId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectContactId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyContactSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectContactId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectCreditBalanceAdjustment: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreateCreditBalanceAdjustmentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectCreditBalanceAdjustmentId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectCreditBalanceAdjustmentId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyCreditBalanceAdjustmentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectExport: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        ConvertToCurrencies: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' The currencies that you want to convert transaction amounts into. You can specify any number of currencies. Specify the currencies using their Foreign Currency Conversion enabled to use this field.\n**Character limit**: **Values**: a list of valid currency codes ',
            ),
          ),
        ),
        Encrypted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              ' Exports a secure version of encrypted data source fields. such as the AchAccountNumber field of the PaymentMethod object and the DefaultPaymentMethod data souce objects.\n**Character limit**: 5 **Values:** true, false ',
            ),
          ),
        ),
        FileId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' The ID of the file generated by an export query. This file is automatically generated when an Export object is created. Use this file ID with [Get files](https://www.zuora.com/developer/api-reference/#operation/GET_Files) to download the export file.\n**Character limit**: 32 **Values**: automatically generated ',
            ),
          ),
        ),
        Format: v.pipe(
          v.picklist(['csv', 'html', 'Excel']),
          v.description(
            ' The format that you want the export file to use.\n**Character limit**: 5 ',
          ),
        ),
        Name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' The name of the export.\n**Character limit**: 255 **Values**: a string of 255 characters or fewer ',
            ),
          ),
        ),
        Query: v.pipe(
          v.string(),
          v.description(
            '[Export ZOQL](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL) query.\n',
          ),
        ),
        Size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              ' The number of records or rows exported. This field value is null until the export status is Completed.\n**Character limit**: **Values**: automatically generated ',
            ),
          ),
        ),
        Status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' The status of the export. Type: string (enum) **Character limit**: 10 **Values**: automatically generated to be one of the following values:\n\n- Pending\n- Processing\n- Completed\n- Canceled\n- Failed\n',
            ),
          ),
        ),
        StatusReason: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' The reason for the given status. Use this information to help ascertain why an export failed.\n**Character limi**t: 255 **Values**: automatically generated ',
            ),
          ),
        ),
        Zip: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              ' Indicates if you want the resulting export file to be compressed into a zip file.\n**Character limit**: **Values**: true, false (default) ',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectExportId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectFeature: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreateFeatureSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectFeatureId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectFeatureId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyFeatureSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectFeatureId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectImport: t.procedure
    .input(v.object({ rejectUnknownFields: v.optional(v.boolean(), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectImportId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .output(ProxyGetImportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectInvoiceAdjustment: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreateInvoiceAdjustmentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceAdjustmentId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectInvoiceAdjustmentId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyInvoiceAdjustmentSchema,
      }),
    )
    .output(ProxyCreateOrModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectInvoiceAdjustmentId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ProxyDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceItemAdjustmentId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectInvoiceItemAdjustmentId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ProxyDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceItemId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectInvoicePayment: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        Amount: v.pipe(
          v.number(),
          v.description(
            ' The amount of the payment.\n**Character limit**: 16 **Values**: a valid currency amount ',
          ),
        ),
        InvoiceId: v.pipe(
          v.string(),
          v.description(
            ' The unique ID of the invoice associated with this invoice payment.\n**Character limit**: 32 **Values**: a valid invoice ID ',
          ),
        ),
        PaymentId: v.pipe(
          v.string(),
          v.description(
            ' The unique ID of the payment associated with this invoice payment.\n**Character limit**: 32 **V****alues**: a valid payment ID ',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoicePaymentId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectInvoicePaymentId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        Amount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              ' The amount of the payment.\n**Character limit**: 16 **Values**: a valid currency amount ',
            ),
          ),
        ),
      }),
    )
    .output(ProxyCreateOrModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceSplitItemId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceSplitId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectInvoiceId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyInvoiceSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectInvoiceId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectPayment: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreatePaymentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectPaymentMethod: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreatePaymentMethodSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectPaymentMethodSnapshotId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectPaymentMethodTransactionLogId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .output(ProxyGetPaymentMethodTransactionLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectPaymentMethodId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectPaymentMethodId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyPaymentMethodSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectPaymentMethodId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectPaymentTransactionLogId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectPaymentId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1ObjectPaymentId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyPaymentSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectPaymentId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectProduct: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreateProductSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductFeatureId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectProductFeatureId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectProductRatePlan: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreateProductRatePlanSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectProductRatePlanCharge: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreateProductRatePlanChargeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductRatePlanChargeTierId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectProductRatePlanChargeTierId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        Price: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The price of the tier if the charge is a flat fee, or the price of each unit in the tier if the charge model is tiered pricing.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductRatePlanChargeId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectProductRatePlanChargeId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyProductRatePlanChargeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectProductRatePlanChargeId: t.procedure
    .input(v.object({ id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductRatePlanId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectProductRatePlanId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyProductRatePlanSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectProductRatePlanId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectProductId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectProductId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyProductSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectProductId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectRatePlanChargeTierId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRatePlanChargeId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectRatePlanChargeId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyRatePlanChargeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRatePlanId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectRefund: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreateRefundSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRefundInvoicePaymentId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .output(ProxyGetRefundInvoicePaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRefundTransactionLogId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRefundId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectRefundId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyRefundSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectRefundId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ObjectSubscriptionProductFeatureId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectSubscriptionId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectSubscriptionId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifySubscriptionSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectSubscriptionId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1ObjectTaxationItem: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreateTaxationItemSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectTaxationItemId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectTaxationItemId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyTaxationItemSchema,
      }),
    )
    .output(ProxyCreateOrModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectTaxationItemId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ProxyDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectUnitOfMeasure: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        Active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              ' Indicates if the UOM is available for new product rate plans. The default value is `true`.\n**Character limit**: 5 **Values**: `true`, `false ` ',
            ),
          ),
        ),
        DecimalPlaces: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            "The number of digits to the right of the decimal point that you want to measure for the unit. To use whole numbers only, set this value to 0. You can't change this value after this `UOM` is used in any product, subscription, or usage. **Character limit**: 1 **Values**: an integer between 0 and 9, exclusive ",
          ),
        ),
        DisplayedAs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the UOM that you want displayed on invoices. The default value is the `UomName` field value. **Character limit**: 50 **Values**: A string of 50 characters or fewer ',
            ),
          ),
        ),
        RoundingMode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' Specifies whether to round the UOM value up or down when the value exceeds the `DecimalPlaces` field value. The default value is `Up`.\n**Character limit**: 4 **Values**: `Up`, `Down` ',
            ),
          ),
        ),
        UomName: v.pipe(
          v.string(),
          v.description(
            ' The name of the UOM, such as license or GB. This name is displayed in query results and in the web-based UI labels. If you want a different name to be displayed on invoices, then use the `DisplayedAs` field to provide the invoice label.\n**Character limit**: 50 **Values**: a string of 50 characters or fewer ',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectUnitOfMeasureId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectUnitOfMeasureId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        Active: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              ' Indicates if the UOM is available for new product rate plans. The default value is `true`.\n**Character limit**: 5 **Values**: `true`, `false ` ',
            ),
          ),
        ),
        DecimalPlaces: v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              "The number of digits to the right of the decimal point that you want to measure for the unit. To use whole numbers only, set this value to 0. You can't change this value after this `UOM` is used in any product, subscription, or usage. **Character limit**: 1 **Values**: an integer between 0 and 9, exclusive ",
            ),
          ),
        ),
        DisplayedAs: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the UOM that you want displayed on invoices. The default value is the `UomName` field value. **Character limit**: 50 **Values**: A string of 50 characters or fewer ',
            ),
          ),
        ),
        RoundingMode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' Specifies whether to round the UOM value up or down when the value exceeds the `DecimalPlaces` field value. The default value is `Up`.\n**Character limit**: 4 **Values**: `Up`, `Down` ',
            ),
          ),
        ),
        UomName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              ' The name of the UOM, such as license or GB. This name is displayed in query results and in the web-based UI labels. If you want a different name to be displayed on invoices, then use the `DisplayedAs` field to provide the invoice label.\n**Character limit**: 50 **Values**: a string of 50 characters or fewer ',
            ),
          ),
        ),
      }),
    )
    .output(ProxyCreateOrModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectUnitOfMeasureId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(ProxyDeleteResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectUsage: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        body: ProxyCreateUsageSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectUsageId: t.procedure
    .input(v.object({ fields: v.optional(v.string()), id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectUsageId: t.procedure
    .input(
      v.object({
        rejectUnknownFields: v.optional(v.boolean(), false),
        id: v.string(),
        body: ProxyModifyUsageSchema,
      }),
    )
    .output(ProxyCreateOrModifyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectUsageId: t.procedure
    .input(v.object({ id: v.string() }))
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
  getV1OrderLineItemsItemId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrderLineItemsItemId: t.procedure
    .input(
      v.object({
        itemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: PutOrderLineItemUpdateTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Orders: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        dateFilterOption: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Orders: t.procedure
    .input(
      v.object({
        returnIds: v.optional(v.boolean(), false),
        customFields: v.optional(OrderObjectCustomFieldsSchema),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(500)),
            v.description('A description of the order.'),
          ),
        ),
        existingAccountNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(70)),
            v.description(
              'The account number that this order will be created under. It can be either the accountNumber or the account info provided. It will return an error if both are specified.\nNote that this actually specifies the invoice owner account of the subscriptions included in this order.\n',
            ),
          ),
        ),
        newAccount: v.optional(AccountSchema),
        orderDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            'The date when the order is signed. All the order actions under this order will use this order date as the contract effective date if the contract effective date field is skipped or its value is left as null.',
          ),
        ),
        orderLineItems: v.optional(
          v.pipe(
            v.array(CreateOrderOrderLineItemSchema),
            v.description(
              '[Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) are non subscription based items created by an Order, representing transactional charges such as one-time fees, physical goods, or professional service charges that are not sold as subscription services. \n\nWith the Order Line Items feature enabled, you can now launch non-subscription and hybrid monetization business models in Zuora, in addition to subscription business models.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/). \n',
            ),
          ),
        ),
        orderNumber: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(100)),
            v.description(
              'The order number of the new order. If not provided, system will auto-generate a number for this order.',
            ),
          ),
        ),
        processingOptions: v.optional(ProcessingOptionsSchema),
        subscriptions: v.pipe(
          v.array(
            v.partial(
              v.object({
                customFields: SubscriptionObjectCustomFieldsSchema,
                orderActions: v.pipe(
                  v.array(CreateOrderOrderActionSchema),
                  v.description(
                    'The actions to be applied to the subscription. Order actions will be stored with the sequence when it was provided in the request.',
                  ),
                ),
                quote: QuoteObjectFieldsSchema,
                ramp: RampRequestSchema,
                subscriptionNumber: v.pipe(
                  v.string(),
                  v.description(
                    'Leave this empty to represent new subscription creation. Specify a subscription number to update an existing subscription.\n',
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Each item includes a set of order actions, which will be applied to the same base subscription.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersInvoiceOwnerAccountNumber: t.procedure
    .input(
      v.object({
        accountNumber: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        dateFilterOption: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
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
      v.object({
        subscriptionNumber: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        dateFilterOption: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersSubscriptionOwnerAccountNumber: t.procedure
    .input(
      v.object({
        accountNumber: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        dateFilterOption: v.optional(v.string()),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersTermSubscriptionNumber: t.procedure
    .input(
      v.object({
        subscriptionNumber: v.string(),
        version: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderNumber: t.procedure.input(v.object({ orderNumber: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1OrdersOrderNumber: t.procedure
    .input(v.object({ orderNumber: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersOrderNumberCustomFields: t.procedure
    .input(
      v.object({
        orderNumber: v.string(),
        customFields: v.optional(OrderObjectCustomFieldsSchema),
        subscriptions: v.optional(
          v.array(
            v.partial(
              v.object({
                orderActions: v.array(
                  v.partial(
                    v.object({
                      customFields: OrderActionObjectCustomFieldsSchema,
                      orderActionId: v.pipe(
                        v.string(),
                        v.description(
                          'The Id of the order action in the order. You can provide either the `sequence` or the `orderActionId` field to specify which order action to update. You cannot use then both at the same time.\n',
                        ),
                      ),
                      sequence: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The sequence number of the order action in the order. You can provide either the `sequence` or the `orderActionId` field to specify which order action to update. You cannot use then both at the same time.\n',
                        ),
                      ),
                    }),
                  ),
                ),
                subscriptionNumber: v.string(),
              }),
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumber: t.procedure
    .input(
      v.object({
        orderNumber: v.string(),
        subscriptionNumber: v.string(),
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderNumberRampMetrics: t.procedure
    .input(v.object({ orderNumber: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersOrderNumberTriggerDates: t.procedure
    .input(
      v.object({
        orderNumber: v.string(),
        subscriptions: v.optional(
          v.array(
            v.object({
              orderActions: v.optional(
                v.array(
                  v.object({
                    charges: v.optional(
                      v.array(
                        v.partial(
                          v.object({
                            chargeNumber: v.pipe(
                              v.string(),
                              v.description(
                                "Charge number of the charge which needs the triggering date to be provided. The charge's `triggerEvent` must have been set as `SpecificDate`.",
                              ),
                            ),
                            specificTriggerDate: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                              v.description(
                                'Date in YYYY-MM-DD format. The specific trigger date you are to set for the charge.',
                              ),
                            ),
                          }),
                        ),
                      ),
                    ),
                    sequence: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'Identifies which order action will have its triggering dates updated. \n',
                      ),
                    ),
                    triggerDates: v.optional(
                      v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              name: v.pipe(
                                v.picklist(['ServiceActivation', 'CustomerAcceptance']),
                                v.description('Name of the trigger date of the order action.'),
                              ),
                              triggerDate: v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                  ),
                                ),
                                v.description(
                                  'Trigger date in YYYY-MM-DD format. The date you are to set as the service activation date or the customer acceptance date.\n',
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'Container for the service activation and customer acceptance dates of the order action.',
                        ),
                      ),
                    ),
                  }),
                ),
              ),
              subscriptionNumber: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(100)),
                v.description(
                  'Subscription number of a subscription in the `Pending` order for which you are to update the triggering dates. For example, A-S00000001.\n',
                ),
              ),
            }),
          ),
        ),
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
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        'account-key': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentMethodsCreditCardsPaymentMethodId: t.procedure
    .input(v.object({ 'payment-method-id': v.string(), body: PUTPaymentMethodTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsDecryption: t.procedure
    .input(POSTPaymentMethodDecryptionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentMethodsPaymentMethodId: t.procedure
    .input(v.object({ 'payment-method-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentMethodsPaymentMethodId: t.procedure
    .input(v.object({ 'payment-method-id': v.string(), body: PUTPaymentMethodRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentMethodsPaymentMethodId: t.procedure
    .input(v.object({ 'payment-method-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdAuthorize: t.procedure
    .input(
      v.object({
        'payment-method-id': v.string(),
        accountId: v.pipe(v.string(), v.description('The ID of the customer account.')),
        accountNumber: v.pipe(v.string(), v.description('The number of the customer account.')),
        amount: v.pipe(v.number(), v.description('The amount of the trasaction.')),
        gatewayOrderId: v.pipe(v.string(), v.description('The order ID for the specific gateway.')),
        mitTransactionSource: v.optional(
          v.pipe(
            v.picklist(['C_Unscheduled', 'M_Recurring', 'M_Unscheduled']),
            v.description(
              'Payment transaction source used to differentiate the transaction source in Stored Credential Transaction framework.\n  - `C_Unscheduled`: Cardholder-initiated transaction (CIT) that does not occur on scheduled or regularly occurring dates.\n  - `M_Recurring`: Merchant-initiated transaction (MIT) that occurs at regular intervals.\n  - `M_Unscheduled`: Merchant-initiated transaction (MIT) that does not occur on scheduled or regularly occurring dates.\n',
            ),
          ),
        ),
        softDescriptor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A text, rendered on a cardholder’s statement, describing a particular product or service purchased by the cardholder.',
            ),
          ),
        ),
        softDescriptorPhone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The phone number that relates to the soft descriptor, usually the phone number of customer service.',
            ),
          ),
        ),
      }),
    )
    .output(POSTAuthorizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentMethodsPaymentMethodIdProfiles: t.procedure
    .input(
      v.object({ 'payment-method-id': v.string(), includeAll: v.optional(v.boolean(), false) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdProfiles: t.procedure
    .input(
      v.object({
        'payment-method-id': v.string(),
        action: v.optional(
          v.pipe(
            v.picklist(['Activate', 'Persist']),
            v.description(
              "Specifies how Zuora activates the stored credential profile. Only applicable if you set the `status` field to `Active`.\n\n* `Activate` (default) - Use this value if you are creating the stored credential profile after receiving the customer's consent.\n\n  Zuora will create the stored credential profile then send a cardholder-initiated transaction (CIT) to the payment gateway to validate the stored credential profile. If the CIT succeeds, the status of the stored credential profile will be `Active`. If the CIT does not succeed, Zuora will not create a stored credential profile.\n  \n  If the payment gateway does not support the stored credential transaction framework, the status of the stored credential profile will be `Agreed`.\n\n\n* `Persist` - Use this value if the stored credential profile represents a stored credential profile in an external system. The status of the payment method's stored credential profile will be `Active`.\n",
            ),
          ),
        ),
        agreedOn: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date on which the profile is agreed. The date format is `yyyy-mm-dd`.\n',
            ),
          ),
        ),
        authGateway: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the ID of the payment gateway that Zuora will use when activating the stored credential profile.\n',
            ),
          ),
        ),
        cardSecurityCode: v.optional(
          v.pipe(v.string(), v.description('The security code of the credit card.\n')),
        ),
        consentAgreementRef: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description(
              'Specifies your reference for the consent agreement that you have established with the customer.\n',
            ),
          ),
        ),
        consentAgreementSrc: v.literal('External'),
        networkTransactionId: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(128)),
            v.description('The ID of a network transaction.\n'),
          ),
        ),
        status: v.pipe(
          v.picklist(['Agreed', 'Active']),
          v.description(
            "Specifies the status of the stored credential profile.\n\n* `Active` - Use this value if you are creating the stored credential profile after receiving the customer's consent, or if the stored credential profile represents a stored credential profile in an external system.\n\n  You can use the `action` field to specify how Zuora activates the stored credential profile.\n\n\n* `Agreed` - Use this value if you are migrating the payment method to the stored credential transaction framework.\n\n  In this case, Zuora will not send a cardholder-initiated transaction (CIT) to the payment gateway to validate the stored credential profile.\n",
          ),
        ),
        type: v.picklist(['Recurring', 'Unscheduled']),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancel: t.procedure
    .input(
      v.object({
        'payment-method-id': v.string(),
        'profile-number': v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpire: t.procedure
    .input(
      v.object({
        'payment-method-id': v.string(),
        'profile-number': v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentMethodsPaymentMethodIdScrub: t.procedure
    .input(v.object({ 'payment-method-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentMethodsPaymentMethodIdVerify: t.procedure
    .input(
      v.object({
        'payment-method-id': v.string(),
        currencyCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The currency used for payment method authorization. \n'),
          ),
        ),
        gatewayOptions: v.optional(
          v.pipe(
            v.partial(
              v.object({
                key: v.pipe(
                  v.string(),
                  v.description('The name of a gateway-specific parameter.\n'),
                ),
                value: v.pipe(
                  v.string(),
                  v.description('The value of the gateway-specific parameter.\n'),
                ),
              }),
            ),
            v.description(
              'The field used to pass gateway-specific parameters and parameter values.\n',
            ),
          ),
        ),
        paymentGatewayName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the payment gateway instance. If no value is specified for this field, the default payment gateway of the customer account will be used.\n',
            ),
          ),
        ),
        securityCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The CVV or CVV2 security code for the credit card or debit card. To ensure PCI compliance, the value of this field is not stored and cannot be queried.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdVoidAuthorize: t.procedure
    .input(
      v.object({
        'payment-method-id': v.string(),
        accountId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the customer account. This field is generally required, but is optional if you are using the Ingenico ePayments gateway.',
            ),
          ),
        ),
        accountNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The number of the customer account. This field is generally required, but is optional if you are using the Ingenico ePayments gateway.',
            ),
          ),
        ),
        gatewayOrderId: v.pipe(v.string(), v.description('The order ID for the specific gateway.')),
        paymentGatewayId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the payment gateway instance. This field is required if you do not specify the `accountId` and `accountNumber` fields.',
            ),
          ),
        ),
        transactionId: v.pipe(v.string(), v.description('The ID of the transaction.')),
      }),
    )
    .output(POSTVoidAuthorizeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentRuns: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        status: v.optional(v.picklist(['Pending', 'Processing', 'Completed', 'Error', 'Canceled'])),
        targetDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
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
    .input(v.object({ paymentRunId: v.string() }))
    .output(GETPaymentRunTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentRunsPaymentRunId: t.procedure
    .input(
      v.object({
        paymentRunId: v.string(),
        accountId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The ID of the customer account associated with the payment run.\n\nThis field conflicts with each of the `batch`, `billCycleDay`, `currency`, `paymentGatewayId`, and `billingRunId` fields. If there are such conflicts, an error occurs and an error message is returned.\n',
            ),
          ),
        ),
        applyCreditBalance: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Note:** This field is only available if you have the Credit Balance feature enabled and the Invoice Settlement feature disabled.\n\nWhether to apply credit balances in the payment run. This field is only available when you have Invoice Settlement feature disabled.\n',
            ),
          ),
        ),
        autoApplyCreditMemo: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nWhether to automatically apply a posted credit memo to one or more receivables in the payment run.\n',
            ),
          ),
        ),
        autoApplyUnappliedPayment: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nWhether to automatically apply unapplied payments to  one or more receivables in the payment run.\n',
            ),
          ),
        ),
        batch: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The alias name given to a batch. The batch name is a string of 50 characters or less.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned. \n',
            ),
          ),
        ),
        billCycleDay: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The billing cycle day (BCD), the day of the month when a bill run generates invoices for the account. The value must be equal to or less then 31, and 31 is mean the EOM.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned.\n',
            ),
          ),
        ),
        billingRunId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The ID of a bill run.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned.\n',
            ),
          ),
        ),
        collectPayment: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to process electronic payments during the execution of payment runs. \n\nIf the Payment user permission "Process Electronic Payment" is disabled, this field will be ignored.\n',
            ),
          ),
        ),
        consolidatedPayment: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Note:** The **Process Electronic Payment** permission also needs to be allowed for a Manage Payment Runs role to work. See [Payments Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/e_Payments_Roles) for more information. \n\nWhether to process a single payment for all receivables that are due on an account.\n',
            ),
          ),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A currency defined in the web-based UI administrative settings.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned.\n',
            ),
          ),
        ),
        paymentGatewayId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The ID of the gateway instance that processes the payment.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned.\n',
            ),
          ),
        ),
        processPaymentWithClosedPM: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Note:** The **Process Electronic Payment** permission also needs to be allowed for a Manage Payment Runs role to work. See [Payments Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/e_Payments_Roles) for more information. \n\nWhether to process payments even if the default payment method is closed.\n',
            ),
          ),
        ),
        runDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time when the scheduled payment run is to be executed, in `yyyy-mm-dd hh:mm:ss` format. The backend will ignore mintues and seconds in the field value. For example, if you specify `2017-03-01 11:30:37` for this value, this payment run will be run at 2017-03-01 11:00:00.\n',
            ),
          ),
        ),
        targetDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The target date used to determine which receivables to be paid in the payment run. The payments are collected for all receivables with the due date no later than the target date.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentRunsPaymentRunId: t.procedure
    .input(v.object({ paymentRunId: v.string() }))
    .output(CommonResponseTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentRunsPaymentRunIdData: t.procedure
    .input(v.object({ paymentRunId: v.string() }))
    .output(GETPaymentRunDataArrayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentRunsPaymentRunIdSummary: t.procedure
    .input(v.object({ paymentRunId: v.string() }))
    .output(GETPaymentRunSummaryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Paymentgateways: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Payments: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        accountId: v.optional(v.string()),
        amount: v.optional(v.number()),
        appliedAmount: v.optional(v.number()),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        creditBalanceAmount: v.optional(v.number()),
        currency: v.optional(v.string()),
        effectiveDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        number: v.optional(v.string()),
        refundAmount: v.optional(v.number()),
        status: v.optional(
          v.picklist(['Draft', 'Processing', 'Processed', 'Error', 'Canceled', 'Posted']),
        ),
        type: v.optional(v.picklist(['External', 'Electronic'])),
        unappliedAmount: v.optional(v.number()),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Payments: t.procedure.input(CreatePaymentTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PaymentsPaymentId: t.procedure.input(v.object({ paymentId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PaymentsPaymentId: t.procedure
    .input(v.object({ paymentId: v.string(), body: UpdatePaymentTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentsPaymentId: t.procedure.input(v.object({ paymentId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1PaymentsPaymentIdApply: t.procedure
    .input(
      v.object({
        paymentId: v.string(),
        debitMemos: v.optional(
          v.pipe(
            v.array(PaymentDebitMemoApplicationApplyRequestTypeSchema),
            v.description(
              'Container for debit memos. The maximum number of debit memos is 1,000.\n',
            ),
          ),
        ),
        effectiveDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date when the payment application takes effect, in `yyyy-mm-dd` format.\n',
            ),
          ),
        ),
        invoices: v.optional(
          v.pipe(
            v.array(PaymentInvoiceApplicationApplyRequestTypeSchema),
            v.description('Container for invoices. The maximum number of invoices is 1,000.\n'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsPaymentIdCancel: t.procedure
    .input(v.object({ paymentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentIdParts: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        paymentId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentIdPartsPartid: t.procedure
    .input(v.object({ partid: v.string(), paymentId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentIdPartsPartidItemparts: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        partid: v.string(),
        paymentId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentIdPartsPartidItempartsItempartid: t.procedure
    .input(v.object({ partid: v.string(), itempartid: v.string(), paymentId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentsPaymentIdRefunds: t.procedure
    .input(v.object({ paymentId: v.string(), body: PostRefundTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsPaymentIdTransfer: t.procedure
    .input(
      v.object({
        paymentId: v.string(),
        accountId: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the customer account that the payment is transferred to.\n'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsPaymentIdUnapply: t.procedure
    .input(
      v.object({
        paymentId: v.string(),
        debitMemos: v.optional(
          v.pipe(
            v.array(PaymentDebitMemoApplicationUnapplyRequestTypeSchema),
            v.description(
              'Container for debit memos. The maximum number of debit memos is 1,000.\n',
            ),
          ),
        ),
        effectiveDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description('The date when the payment is unapplied, in `yyyy-mm-dd` format.\n'),
          ),
        ),
        invoices: v.optional(
          v.pipe(
            v.array(PaymentInvoiceApplicationUnapplyRequestTypeSchema),
            v.description('Container for invoices. The maximum number of invoice is 1,000.\n'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesDocument: t.procedure.input(POSTQuoteDocTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RampsRampNumber: t.procedure.input(v.object({ rampNumber: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RampsRampNumberRampMetrics: t.procedure
    .input(v.object({ rampNumber: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RateplanProductIdProductRatePlan: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        product_id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Refunds: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        accountId: v.optional(v.string()),
        amount: v.optional(v.number()),
        createdById: v.optional(v.string()),
        createdDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        methodType: v.optional(
          v.picklist([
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
          ]),
        ),
        number: v.optional(v.string()),
        paymentId: v.optional(v.string()),
        refundDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        status: v.optional(v.picklist(['Processed', 'Canceled', 'Error', 'Processing'])),
        type: v.optional(v.picklist(['External', 'Electronic'])),
        updatedById: v.optional(v.string()),
        updatedDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        sort: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RefundsRefundIdReconcile: t.procedure
    .input(
      v.object({
        'refund-id': v.string(),
        action: v.optional(
          v.pipe(
            v.picklist(['settle', 'reject']),
            v.description(
              'The action of the refund reconciliation.\n  - `settle`: Sets the gatewayState to "Settled" and returns the refund object as response.\n  - `reject`: Sets the gatewayState to "FailedToSettle" and handle the event according to the settings configured in the Gateway Reconciliation Configuration in Payments Settings through Zuora UI. See [Configure how to handle refund rejected events](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/M_Payment_Gateways/Gateway_Reconciliation#Configure_how_to_handle_refund_rejected_events) for details.\n',
            ),
          ),
        ),
        actionDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The date and time of the refund reconciliation action, in `yyyy-mm-dd hh:mm:ss` format.\n',
            ),
          ),
        ),
        gatewayReconciliationReason: v.optional(
          v.pipe(v.string(), v.description('The reason of gateway reconciliation.\n')),
        ),
        gatewayReconciliationStatus: v.optional(
          v.pipe(v.string(), v.description('The status of gateway reconciliation.\n')),
        ),
        payoutId: v.optional(
          v.pipe(v.string(), v.description('The payout ID of the refund from the gateway side.\n')),
        ),
      }),
    )
    .output(POSTReconcileRefundResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RefundsRefundId: t.procedure.input(v.object({ refundId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1RefundsRefundId: t.procedure
    .input(v.object({ refundId: v.string(), body: PUTRefundTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RefundsRefundId: t.procedure.input(v.object({ refundId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1RefundsRefundIdCancel: t.procedure.input(v.object({ refundId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RefundsRefundIdParts: t.procedure.input(v.object({ refundId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1RefundsRefundIdPartsRefundpartid: t.procedure
    .input(v.object({ refundpartid: v.string(), refundId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RefundsRefundIdPartsRefundpartidItemparts: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        refundpartid: v.string(),
        refundId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RefundsRefundIdPartsRefundpartidItempartsItempartid: t.procedure
    .input(v.object({ itempartid: v.string(), refundpartid: v.string(), refundId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueEventsRevenueSchedulesRsNumber: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 8),
        'rs-number': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueEventsEventNumber: t.procedure
    .input(v.object({ 'event-number': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueItemsChargeRevenueSummariesCrsNumber: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 300),
        'crs-number': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueItemsRevenueEventsEventNumber: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 300),
        'event-number': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueItemsRevenueEventsEventNumber: t.procedure
    .input(
      v.object({
        'event-number': v.string(),
        revenueItems: v.pipe(
          v.array(EventRevenueItemTypeSchema),
          v.description(
            'Revenue items are listed in ascending order by the accounting period start date.\n\nInclude at least one custom field.\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueItemsRevenueSchedulesRsNumber: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 300),
        'rs-number': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueItemsRevenueSchedulesRsNumber: t.procedure
    .input(
      v.object({
        'rs-number': v.string(),
        revenueItems: v.pipe(
          v.array(RevenueScheduleItemTypeSchema),
          v.description(
            'Revenue items are listed in ascending order by the accounting period start date.\n\nInclude at least one custom field.\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueRecognitionRulesProductChargesChargeKey: t.procedure
    .input(v.object({ 'charge-key': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueRecognitionRulesSubscriptionChargesChargeKey: t.procedure
    .input(v.object({ 'charge-key': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesCreditMemoItemsCmiId: t.procedure
    .input(v.object({ 'cmi-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesCreditMemoItemsCmiId: t.procedure
    .input(v.object({ 'cmi-id': v.string(), body: POSTRevenueScheduleByTransactionTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRange: t.procedure
    .input(
      v.object({ 'cmi-id': v.string(), body: POSTRevenueScheduleByTransactionRatablyCMTypeSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesDebitMemoItemsDmiId: t.procedure
    .input(v.object({ 'dmi-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesDebitMemoItemsDmiId: t.procedure
    .input(v.object({ 'dmi-id': v.string(), body: POSTRevenueScheduleByTransactionTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRange: t.procedure
    .input(
      v.object({ 'dmi-id': v.string(), body: POSTRevenueScheduleByTransactionRatablyDMTypeSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey: t.procedure
    .input(v.object({ 'invoice-item-adj-key': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey: t.procedure
    .input(
      v.object({
        'invoice-item-adj-key': v.string(),
        body: POSTRevenueScheduleByTransactionTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRange:
    t.procedure
      .input(
        v.object({
          'invoice-item-adj-key': v.string(),
          body: POSTRevenueScheduleByDateRangeTypeSchema,
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1RevenueSchedulesInvoiceItemsInvoiceItemId: t.procedure
    .input(v.object({ 'invoice-item-id': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesInvoiceItemsInvoiceItemId: t.procedure
    .input(
      v.object({ 'invoice-item-id': v.string(), body: POSTRevenueScheduleByTransactionTypeSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRange: t.procedure
    .input(
      v.object({ 'invoice-item-id': v.string(), body: POSTRevenueScheduleByDateRangeTypeSchema }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesProductChargesChargeKeyAccountKey: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 8),
        'account-key': v.string(),
        'charge-key': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesSubscriptionChargesChargeKey: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300)), 8),
        'charge-key': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesSubscriptionChargesChargeKey: t.procedure
    .input(v.object({ 'charge-key': v.string(), body: POSTRevenueScheduleByChargeTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesRsNumber: t.procedure
    .input(v.object({ 'rs-number': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RevenueSchedulesRsNumber: t.procedure
    .input(v.object({ 'rs-number': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueSchedulesRsNumberBasicInformation: t.procedure
    .input(v.object({ 'rs-number': v.string(), body: PUTRSBasicInfoTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriods: t.procedure
    .input(v.object({ 'rs-number': v.string(), body: PUTAllocateManuallyTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDate: t.procedure
    .input(v.object({ 'rs-number': v.string(), body: PUTSpecificDateAllocationTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueSchedulesRsNumberDistributeRevenueWithDateRange: t.procedure
    .input(v.object({ 'rs-number': v.string(), body: PUTRSTermTypeSchema }))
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
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        name: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SequenceSets: t.procedure.input(POSTSequenceSetsRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SequenceSetsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1SequenceSetsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        creditMemo: v.optional(CreditMemoEntityPrefixSchema),
        debitMemo: v.optional(DebitMemoEntityPrefixSchema),
        invoice: v.optional(InvoiceEntityPrefixSchema),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the sequence set configured for billing documents, payments, and refunds.\n',
            ),
          ),
        ),
        payment: v.optional(PaymentEntityPrefixSchema),
        refund: v.optional(RefundEntityPrefixSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SequenceSetsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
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
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        'account-key': v.string(),
        'charge-detail': v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsPreview: t.procedure.input(POSTSubscriptionPreviewTypeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1SubscriptionsSubscriptionKey: t.procedure
    .input(v.object({ 'subscription-key': v.string(), 'charge-detail': v.optional(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKey: t.procedure
    .input(v.object({ 'subscription-key': v.string(), body: PUTSubscriptionTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKeyCancel: t.procedure
    .input(
      v.object({
        'subscription-key': v.string(),
        applicationOrder: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The priority order to apply credit memos and/or unapplied payments to an invoice. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply to invoices.\n',
            ),
          ),
        ),
        applyCredit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to automatically apply credit memos or unapplied payments, or both to an invoice.\n\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the invoice. If no value is specified or the value is `false`, no action is taken.\n\n**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
            ),
          ),
        ),
        applyCreditBalance: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to automatically apply a credit balance to an invoice.\n\nIf the value is `true`, the credit balance is applied to the invoice. If the value is `false`, no action is taken.\n\n\nTo view the credit balance adjustment, retrieve the details of the invoice using the Get Invoices method.\n\nPrerequisite: `invoice` must be `true`. \n\n**Note:** \n  - If you are using the field `invoiceCollect` rather than the field `invoice`, the `invoiceCollect` value must be `true`.\n  - This field is deprecated if you have the Invoice Settlement feature enabled.\n',
            ),
          ),
        ),
        cancellationEffectiveDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'Date the cancellation takes effect, in the format yyyy-mm-dd.  Use only if `cancellationPolicy` is `SpecificDate`. Should not be earlier than the subscription contract-effective date, later than the subscription term-end date, or within a period for which the customer has been invoiced.\n',
            ),
          ),
        ),
        cancellationPolicy: v.pipe(
          v.string(),
          v.description(
            'Cancellation method. Possible values are: `EndOfCurrentTerm`, `EndOfLastInvoicePeriod`, `SpecificDate`. If using `SpecificDate`, the `cancellationEffectiveDate` field is required.\n',
          ),
        ),
        collect: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Collects an automatic payment for a subscription. The collection generated in this operation is only for this subscription, not for the entire customer account.\n\nIf the value is `true`, the automatic payment is collected. If the value is `false`, no action is taken.\n\nPrerequisite: The `invoice` or `runBilling` field must be `true`. \n\n**Note**: This field is only available if you set the `zuora-version` request header to `196.0` or later.\n',
          ),
        ),
        contractEffectiveDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date when the customer notifies you that they want to cancel their subscription.\n',
            ),
          ),
        ),
        documentDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date of the billing document, in `yyyy-mm-dd` format. It represents the invoice date for invoices, credit memo date for credit memos, and debit memo date for debit memos.\n\n- If this field is specified, the specified date is used as the billing document date. \n- If this field is not specified, the date specified in the `targetDate` is used as the billing document date.\n',
            ),
          ),
        ),
        invoice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Note:** This field has been replaced by the `runBilling` field. The\n`invoice` field is only available for backward compatibility.\n\n\nCreates an invoice for a subscription. The invoice generated in this\noperation is only for this subscription, not for the entire customer\naccount.\n\n\nIf the value is `true`, an invoice is created. If the value is\n`false`, no action is taken. The default value is `false`. \n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `196.0` and `207.0`. To use this field in the method, you\nmust set the zuora-version parameter to the minor version number in\nthe request header. \n',
            ),
          ),
        ),
        invoiceCollect: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This field has been replaced by the `invoice` field and the\n`collect` field. `invoiceCollect` is available only for backward compatibility.\n\nIf this field is set to `true`, an invoice is generated and payment automatically collected.\n\n**Note**: This field is only available if you set the `zuora-version` request header to `186.0`, `187.0`, `188.0`, or `189.0`.\n',
          ),
        ),
        invoiceTargetDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              '**Note:** This field has been replaced by the `targetDate` field. The\n`invoiceTargetDate` field is only available for backward\ncompatibility.\n\n\nDate through which to calculate charges if an invoice is generated, as\nyyyy-mm-dd. Default is current date.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `207.0` and earlier.  \n',
            ),
          ),
        ),
        runBilling: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), false),
          v.description(
            'Creates an invoice for a subscription. If you have the Invoice Settlement feature enabled, a credit memo might also be created based on the [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos).  \n\n\nThe billing documents generated\nin this operation is only for this subscription, not for the entire\ncustomer account.\n\n\nPossible values:\n\n- `true`: An invoice is created. If you have the Invoice Settlement feature enabled, a credit memo might also be created.\n\n\n- `false`: No invoice is created.\n\n\n**Note:** This field is in Zuora REST API version control. Supported\nminor versions are `211.0` or later. To use this field in the method,\nyou must set the `zuora-version` parameter to the minor version number\nin the request header.\n',
          ),
        ),
        targetDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'Date through which to calculate charges if an invoice or a credit memo is generated, as\nyyyy-mm-dd. Default is current date.\n\n\n**Note:** The credit memo is only available if you have the Invoice Settlement feature enabled.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `211.0` and later. To use this field in the method, you\nmust set the  `zuora-version` parameter to the minor version number in\nthe request header.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKeyRenew: t.procedure
    .input(
      v.object({
        'subscription-key': v.string(),
        applicationOrder: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The priority order to apply credit memos and/or unapplied payments to an invoice. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply to invoices.\n',
            ),
          ),
        ),
        applyCredit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to automatically apply credit memos or unapplied payments, or both to an invoice.\n\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the invoice. If no value is specified or the value is `false`, no action is taken.\n\n**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
            ),
          ),
        ),
        applyCreditBalance: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to automatically apply a credit balance to an invoice.\n\nIf the value is `true`, the credit balance is applied to the invoice. If the value is `false`, no action is taken.\n\n\nTo view the credit balance adjustment, retrieve the details of the invoice using the Get Invoices method.\n\nPrerequisite: `invoice` must be `true`. \n\n**Note:** \n  - If you are using the field `invoiceCollect` rather than the field `invoice`, the `invoiceCollect` value must be `true`.\n  - This field is deprecated if you have the Invoice Settlement feature enabled.\n',
            ),
          ),
        ),
        collect: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Collects an automatic payment for a subscription. The collection generated in this operation is only for this subscription, not for the entire customer account.\n\nIf the value is `true`, the automatic payment is collected. If the value is `false`, no action is taken.\n\nPrerequisite: The `invoice` or `runBilling` field must be `true`. \n\n**Note**: This field is only available if you set the `zuora-version` request header to `196.0` or later.\n',
          ),
        ),
        documentDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date of the billing document, in `yyyy-mm-dd` format. It represents the invoice date for invoices, credit memo date for credit memos, and debit memo date for debit memos.\n\n- If this field is specified, the specified date is used as the billing document date. \n- If this field is not specified, the date specified in the `targetDate` is used as the billing document date.\n',
            ),
          ),
        ),
        invoice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Note:** This field has been replaced by the `runBilling` field. The\n`invoice` field is only available for backward compatibility.\n\n\nCreates an invoice for a subscription. The invoice generated in this\noperation is only for this subscription, not for the entire customer\naccount.\n\n\nIf the value is `true`, an invoice is created. If the value is\n`false`, no action is taken. The default value is `false`. \n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `196.0` and `207.0`. To use this field in the method, you\nmust set the zuora-version parameter to the minor version number in\nthe request header. \n',
            ),
          ),
        ),
        invoiceCollect: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            '**Note:** This field has been replaced by the `invoice` field\nand the `collect` field. `invoiceCollect` is available only for backward compatibility.\n\n\nIf this field is set to `true`, an invoice is generated and payment collected automatically during the subscription process. If `false`, no invoicing or payment takes place. The invoice generated in this operation is only for this subscription, not for the entire customer account.\n\n\n**Note**: This field is only available if you set the `zuora-version` request header to `186.0`, `187.0`, `188.0`, or `189.0`.\n',
          ),
        ),
        invoiceTargetDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              '**Note:** This field has been replaced by the `targetDate` field. The\n`invoiceTargetDate` field is only available for backward\ncompatibility.\n\n\nDate through which to calculate charges if an invoice is generated, as\nyyyy-mm-dd. Default is current date.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `207.0` and earlier.  \n',
            ),
          ),
        ),
        runBilling: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), false),
          v.description(
            'Creates an invoice for a subscription. If you have the Invoice Settlement feature enabled, a credit memo might also be created based on the [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos).  \n\n\nThe billing documents generated\nin this operation is only for this subscription, not for the entire\ncustomer account.\n\n\nPossible values:\n\n- `true`: An invoice is created. If you have the Invoice Settlement feature enabled, a credit memo might also be created.\n\n\n- `false`: No invoice is created.\n\n\n**Note:** This field is in Zuora REST API version control. Supported\nminor versions are `211.0` or later. To use this field in the method,\nyou must set the `zuora-version` parameter to the minor version number\nin the request header.\n',
          ),
        ),
        targetDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'Date through which to calculate charges if an invoice or a credit memo is generated, as\nyyyy-mm-dd. Default is current date.\n\n\n**Note:** The credit memo is only available if you have the Invoice Settlement feature enabled.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `211.0` and later. To use this field in the method, you\nmust set the  `zuora-version` parameter to the minor version number in\nthe request header.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKeyResume: t.procedure
    .input(
      v.object({
        'subscription-key': v.string(),
        applicationOrder: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The priority order to apply credit memos and/or unapplied payments to an invoice. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply to invoices.\n',
            ),
          ),
        ),
        applyCredit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to automatically apply credit memos or unapplied payments, or both to an invoice.\n\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the invoice. If no value is specified or the value is `false`, no action is taken.\n\n**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
            ),
          ),
        ),
        applyCreditBalance: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to automatically apply a credit balance to an invoice.\n\nIf the value is `true`, the credit balance is applied to the invoice. If the value is `false`, no action is taken.\n\n\nTo view the credit balance adjustment, retrieve the details of the invoice using the Get Invoices method.\n\nPrerequisite: `invoice` must be `true`. \n\n**Note:** \n  - If you are using the field `invoiceCollect` rather than the field `invoice`, the `invoiceCollect` value must be `true`.\n  - This field is deprecated if you have the Invoice Settlement feature enabled.\n',
            ),
          ),
        ),
        collect: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Collects an automatic payment for a subscription. The collection generated in this operation is only for this subscription, not for the entire customer account.\n\nIf the value is `true`, the automatic payment is collected. If the value is `false`, no action is taken.\n\nPrerequisite: The `invoice` or `runBilling` field must be `true`. \n\n**Note**: This field is only available if you set the `zuora-version` request header to `196.0` or later.\n',
          ),
        ),
        contractEffectiveDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date when the customer notifies you that they want to resume their subscription.\n',
            ),
          ),
        ),
        documentDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date of the billing document, in `yyyy-mm-dd` format. It represents the invoice date for invoices, credit memo date for credit memos, and debit memo date for debit memos.\n\n- If this field is specified, the specified date is used as the billing document date. \n- If this field is not specified, the date specified in the `targetDate` is used as the billing document date.\n',
            ),
          ),
        ),
        extendsTerm: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to extend the subscription term by the length of time the suspension is in effect.\n\nValues: `true`, `false`.\n',
            ),
          ),
        ),
        invoice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Note:** This field has been replaced by the `runBilling` field. The\n`invoice` field is only available for backward compatibility.\n\n\nCreates an invoice for a subscription. The invoice generated in this\noperation is only for this subscription, not for the entire customer\naccount.\n\n\nIf the value is `true`, an invoice is created. If the value is\n`false`, no action is taken. The default value is `false`.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `196.0` and `207.0`. To use this field in the method, you\nmust set the `zuora-version` parameter to the minor version number in\nthe request header. \n',
            ),
          ),
        ),
        invoiceCollect: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            '**Note:** This field has been replaced by the `invoice` field\nand the `collect` field. `invoiceCollect` is available only for backward\ncompatibility.\n\n\nIf `true`, an invoice is generated and payment collected automatically during\nthe subscription process. If `false`, no invoicing or payment\ntakes place.  The invoice generated in this operation is only for this subscription,\nnot for the entire customer account.\n\n\n**Note**: This field is only available if you set the `zuora-version` request header to `186.0`, `187.0`, `188.0`, or `189.0`.\n',
          ),
        ),
        invoiceTargetDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              '**Note:** This field has been replaced by the `targetDate` field. The\n`invoiceTargetDate` field is only available for backward\ncompatibility.\n\n\nDate through which to calculate charges if an invoice is generated, as\nyyyy-mm-dd. Default is current date.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `207.0` and earlier.  \n',
            ),
          ),
        ),
        resumePeriods: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The length of the period used to specify when the subscription is resumed. The subscription resumption takes effect after a specified period based on the suspend date or today's date. You must use this field together with the `resumePeriodsType` field to specify the period.\n\n**Note:** This field is only applicable when the `suspendPolicy` field is set to `FixedPeriodsFromToday` or `FixedPeriodsFromSuspendDate`.\n",
            ),
          ),
        ),
        resumePeriodsType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The period type used to define when the subscription resumption takes effect. The subscription resumption takes effect after a specified period based on the suspend date or today's date. You must use this field together with the `resumePeriods` field to specify the period.\n\nValues: `Day`, `Week`, `Month`, `Year`\n\n**Note:** This field is only applicable when the `suspendPolicy` field is set to `FixedPeriodsFromToday` or `FixedPeriodsFromSuspendDate`.\n",
            ),
          ),
        ),
        resumePolicy: v.pipe(
          v.string(),
          v.description(
            "Resume methods. Specify a way to resume a subscription.\n\nValues:\n\n* `Today`: The subscription resumption takes effect on today's date.\n\n* `FixedPeriodsFromSuspendDate`: The subscription resumption takes effect after a specified period based on the suspend date. You must specify the `resumePeriods` and `resumePeriodsType` fields to define the period.\n\n* `SpecificDate`: The subscription resumption takes effect on a specific date. You must define the specific date in the `resumeSpecificDate` field.\n\n* `FixedPeriodsFromToday`: The subscription resumption takes effect after a specified period based on the today's date. You must specify the `resumePeriods` and `resumePeriodsType` fields to define the period.\n",
          ),
        ),
        resumeSpecificDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'A specific date when the subscription resumption takes effect, in the format yyyy-mm-dd.\n\n**Note:** This field is only applicable only when the `resumePolicy` field is set to `SpecificDate`.\n\nThe value should not be earlier than the subscription suspension date.\n',
            ),
          ),
        ),
        runBilling: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), false),
          v.description(
            'Creates an invoice for a subscription. If you have the Invoice Settlement feature enabled, a credit memo might also be created based on the [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos).  \n\n\nThe billing documents generated\nin this operation is only for this subscription, not for the entire\ncustomer account.\n\n\nPossible values:\n\n- `true`: An invoice is created. If you have the Invoice Settlement feature enabled, a credit memo might also be created.\n\n\n- `false`: No invoice is created.\n\n\n**Note:** This field is in Zuora REST API version control. Supported\nminor versions are `211.0` or later. To use this field in the method,\nyou must set the `zuora-version` parameter to the minor version number\nin the request header.\n',
          ),
        ),
        targetDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'Date through which to calculate charges if an invoice or a credit memo is generated, as\nyyyy-mm-dd. Default is current date.\n\n\n**Note:** The credit memo is only available if you have the Invoice Settlement feature enabled.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `211.0` and later. To use this field in the method, you\nmust set the  `zuora-version` parameter to the minor version number in\nthe request header.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKeySuspend: t.procedure
    .input(
      v.object({
        'subscription-key': v.string(),
        applicationOrder: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The priority order to apply credit memos and/or unapplied payments to an invoice. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply to invoices.\n',
            ),
          ),
        ),
        applyCredit: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to automatically apply credit memos or unapplied payments, or both to an invoice.\n\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the invoice. If no value is specified or the value is `false`, no action is taken.\n\n**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
            ),
          ),
        ),
        applyCreditBalance: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to automatically apply a credit balance to an invoice.\n\nIf the value is `true`, the credit balance is applied to the invoice. If the value is `false`, no action is taken.\n\n\nTo view the credit balance adjustment, retrieve the details of the invoice using the Get Invoices method.\n\nPrerequisite: `invoice` must be `true`. \n\n**Note:** \n  - If you are using the field `invoiceCollect` rather than the field `invoice`, the `invoiceCollect` value must be `true`.\n  - This field is deprecated if you have the Invoice Settlement feature enabled.\n',
            ),
          ),
        ),
        collect: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Collects an automatic payment for a subscription. The collection generated in this operation is only for this subscription, not for the entire customer account.\n\nIf the value is `true`, the automatic payment is collected. If the value is `false`, no action is taken.\n\nPrerequisite: The `invoice` or `runBilling` field must be `true`. \n\n**Note**: This field is only available if you set the `zuora-version` request header to `196.0` or later.\n',
          ),
        ),
        contractEffectiveDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date when the customer notifies you that they want to amend their subscription.\n',
            ),
          ),
        ),
        documentDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'The date of the billing document, in `yyyy-mm-dd` format. It represents the invoice date for invoices, credit memo date for credit memos, and debit memo date for debit memos.\n\n- If this field is specified, the specified date is used as the billing document date. \n- If this field is not specified, the date specified in the `targetDate` is used as the billing document date.\n',
            ),
          ),
        ),
        extendsTerm: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to extend the subscription term by the length of time the suspension is in effect. Values: `true`, `false`.\n',
            ),
          ),
        ),
        invoice: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Note:** This field has been replaced by the `runBilling` field. The\n`invoice` field is only available for backward compatibility.\n\n\nCreates an invoice for a subscription. The invoice generated in this\noperation is only for this subscription, not for the entire customer\naccount.\n\n\nIf the value is `true`, an invoice is created. If the value is\n`false`, no action is taken. The default value is `false`. \n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `196.0` and `207.0`. To use this field in the method, you\nmust set the zuora-version parameter to the minor version number in\nthe request header. \n',
            ),
          ),
        ),
        invoiceCollect: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '**Note:** This field has been replaced by the `invoice` field\nand the `collect` field. `invoiceCollect` is available only for backward\ncompatibility.\n\n\n**Note**: This field is only available if you set the `zuora-version` request header to `186.0`, `187.0`, `188.0`, or `189.0`.\n',
            ),
          ),
        ),
        invoiceTargetDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              '**Note:** This field has been replaced by the `targetDate` field. The\n`invoiceTargetDate` field is only available for backward\ncompatibility.\n\n\nDate through which to calculate charges if an invoice is generated, as\nyyyy-mm-dd. Default is current date.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `207.0` and earlier.  \n',
            ),
          ),
        ),
        resume: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to set when to resume a subscription when creating a suspend amendment. Values: `true`, `false`.\n',
            ),
          ),
        ),
        resumePeriods: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The length of the period used to specify when the subscription is resumed. The subscription resumption takes effect after a specified period based on the suspend date or today's date. You must use this field together with the `resumePeriodsType` field to specify the period.\n\n**Note:** This field is only applicable when the `suspendPolicy` field is set to `FixedPeriodsFromToday` or `FixedPeriodsFromSuspendDate`.\n",
            ),
          ),
        ),
        resumePeriodsType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The period type used to define when the subscription resumption takes effect. The subscription resumption takes effect after a specified period based on the suspend date or today's date. You must use this field together with the resumePeriods field to specify the period.\n\nValues: `Day`, `Week`, `Month`, `Year`\n\n**Note:** This field is only applicable when the `suspendPolicy` field is set to `FixedPeriodsFromToday` or `FixedPeriodsFromSuspendDate`.\n",
            ),
          ),
        ),
        resumePolicy: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Resume methods. Specify a way to resume a subscription. Values:\n\n* `Today`: The subscription resumption takes effect on today's date.\n\n* `FixedPeriodsFromSuspendDate`: The subscription resumption takes effect after a specified period based on the suspend date. You must specify the `resumePeriods` and `resumePeriodsType` fields to define the period.\n\n* `SpecificDate`: The subscription resumption takes effect on a specific date. You must define the specific date in the `resumeSpecificDate` field.\n\n* `FixedPeriodsFromToday`: The subscription resumption takes effect after a specified period based on the today's date. You must specify the `resumePeriods` and `resumePeriodsType` fields to define the period.\n",
            ),
          ),
        ),
        resumeSpecificDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'A specific date when the subscription resumption takes effect, in the format yyyy-mm-dd.\n\n**Note:** This field is only applicable only when the `resumePolicy` field is set to `SpecificDate`.\n\nThe value should not be earlier than the subscription suspension date.\n',
            ),
          ),
        ),
        runBilling: v.pipe(
          v.optional(v.union([v.literal(true), v.literal(false)]), false),
          v.description(
            'Creates an invoice for a subscription. If you have the Invoice Settlement feature enabled, a credit memo might also be created based on the [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos).  \n\n\nThe billing documents generated\nin this operation is only for this subscription, not for the entire\ncustomer account.\n\n\nPossible values:\n\n- `true`: An invoice is created. If you have the Invoice Settlement feature enabled, a credit memo might also be created.\n\n\n- `false`: No invoice is created.\n\n\n**Note:** This field is in Zuora REST API version control. Supported\nminor versions are `211.0` or later. To use this field in the method,\nyou must set the `zuora-version` parameter to the minor version number\nin the request header.\n',
          ),
        ),
        suspendPeriods: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The length of the period used to specify when the subscription suspension takes effect. The subscription suspension takes effect after a specified period based on today's date. You must use this field together with the `suspendPeriodsType` field to specify the period.\n\n**Note:** This field is only applicable only when the suspendPolicy field is set to FixedPeriodsFromToday.\n",
            ),
          ),
        ),
        suspendPeriodsType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The period type used to define when the subscription suspension takes effect. The subscription suspension takes effect after a specified period based on today's date. You must use this field together with the suspendPeriods field to specify the period.\n\nType: string (enum)\n\nValues: `Day`, `Week`, `Month`, `Year`\n\n**Note:** This field is only applicable only when the suspendPolicy field is set to FixedPeriodsFromToday.\n",
            ),
          ),
        ),
        suspendPolicy: v.pipe(
          v.string(),
          v.description(
            "Suspend methods. Specify a way to suspend a subscription. \n\nValue:\n\n* `Today`: The subscription suspension takes effect on today's date.\n* `EndOfLastInvoicePeriod`: The subscription suspension takes effect at the end of the last invoice period. The suspend date defaults to a date that is one day after the last invoiced period. You can choose this option to avoid any negative invoices (credits) issued back to the customer after the subscription suspension. \n* `SpecificDate`: The subscription suspension takes effect on a specific date. You must define the specific date in the `suspendSpecificDate` field.\n* `FixedPeriodsFromToday`: The subscription suspension takes effect after a specified period based on today's date. You must specify the `suspendPeriods` and `suspendPeriodsType` fields to define the period.\n",
          ),
        ),
        suspendSpecificDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'A specific date when the subscription suspension takes effect, in the format yyyy-mm-dd.\n\n**Note:** This field is only applicable only when the suspendPolicy field is set to SpecificDate.\n\nThe value should not be earlier than the subscription contract effective date, later than the subscription term end date, or within a period for which the customer has been invoiced.\n',
            ),
          ),
        ),
        targetDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            v.description(
              'Date through which to calculate charges if an invoice or a credit memo is generated, as\nyyyy-mm-dd. Default is current date.\n\n\n**Note:** The credit memo is only available if you have the Invoice Settlement feature enabled.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `211.0` and later. To use this field in the method, you\nmust set the  `zuora-version` parameter to the minor version number in\nthe request header.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionKeyVersionsVersion: t.procedure
    .input(
      v.object({
        'subscription-key': v.string(),
        version: v.string(),
        'charge-detail': v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionKeyRampMetrics: t.procedure
    .input(v.object({ subscriptionKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionKeyRamps: t.procedure
    .input(v.object({ subscriptionKey: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionNumberCustomFields: t.procedure
    .input(
      v.object({
        subscriptionNumber: v.string(),
        customFields: v.optional(SubscriptionObjectCustomFieldsSchema),
        ratePlans: v.optional(
          v.array(
            v.object({
              charges: v.optional(
                v.array(
                  v.partial(
                    v.object({
                      chargeId: v.pipe(
                        v.string(),
                        v.description(
                          'Use either this field or the `chargeNumber` field to specify the charge for which you will be updating the custom fields. By using this field you actually specify a specific charge segment of a charge. See [Segmented rate plan charges](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/RatePlanCharge#Segmented_rate_plan_charges) for more information about charge segments.\n',
                        ),
                      ),
                      chargeNumber: v.pipe(
                        v.string(),
                        v.description(
                          'Use either this field or the `chargeId` field to specify the charge for which you will be updating the custom fields. By using this field you actually specify the last charge segment of a charge. See [Segmented rate plan charges](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/RatePlanCharge#Segmented_rate_plan_charges) for more information about charge segments.\n',
                        ),
                      ),
                      customFields: RatePlanChargeObjectCustomFieldsSchema,
                    }),
                  ),
                ),
              ),
              customFields: v.optional(RatePlanObjectCustomFieldsSchema),
              ratePlanId: v.pipe(
                v.string(),
                v.description(
                  'The rate plan id in any version of the subscription. This will be linked to the only one rate plan in the current version.',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionNumberVersionsVersionCustomFields: t.procedure
    .input(
      v.object({
        subscriptionNumber: v.string(),
        version: v.string(),
        customFields: v.optional(SubscriptionObjectCustomFieldsSchema),
        ratePlans: v.optional(
          v.array(
            v.object({
              charges: v.optional(
                v.array(
                  v.partial(
                    v.object({
                      chargeId: v.pipe(
                        v.string(),
                        v.description(
                          'Use either this field or the `chargeNumber` field to specify the charge for which you will be updating the custom fields. By using this field you actually specify a specific charge segment of a charge. See [Segmented rate plan charges](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/RatePlanCharge#Segmented_rate_plan_charges) for more information about charge segments.\n',
                        ),
                      ),
                      chargeNumber: v.pipe(
                        v.string(),
                        v.description(
                          'Use either this field or the `chargeId` field to specify the charge for which you will be updating the custom fields. By using this field you actually specify the last charge segment of a charge. See [Segmented rate plan charges](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/RatePlanCharge#Segmented_rate_plan_charges) for more information about charge segments.\n',
                        ),
                      ),
                      customFields: RatePlanChargeObjectCustomFieldsSchema,
                    }),
                  ),
                ),
              ),
              customFields: v.optional(RatePlanObjectCustomFieldsSchema),
              ratePlanId: v.pipe(
                v.string(),
                v.description(
                  'The rate plan id in any version of the subscription. This will be linked to the only one rate plan in the current version.',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxationitemsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1TaxationitemsId: t.procedure
    .input(v.object({ id: v.string(), body: PUTTaxationItemTypeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxationitemsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TransactionsInvoicesAccountsAccountKey: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        'account-key': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsPaymentsAccountsAccountKey: t.procedure
    .input(
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        'account-key': v.string(),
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
      v.object({
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(40)), 20),
        'account-key': v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUsernameAcceptAccess: t.procedure
    .input(v.object({ username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUsernameAccessibleEntities: t.procedure
    .input(v.object({ username: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUsernameDenyAccess: t.procedure
    .input(v.object({ username: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUsernameRequestAccess: t.procedure
    .input(
      v.object({
        username: v.string(),
        targetEntityIds: v.pipe(
          v.array(v.string()),
          v.description('The ID of the entities that the user wants to access.\n'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
