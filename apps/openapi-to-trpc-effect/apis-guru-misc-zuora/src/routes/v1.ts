import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(300)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountingCodes: t.procedure
    .input(Schema.toStandardSchemaV1(POSTAccountingCodeTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountingCodesAcId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ac-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingCodesAcId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ac-id': Schema.String, body: PUTAccountingCodeTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountingCodesAcId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ac-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingCodesAcIdActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ac-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingCodesAcIdDeactivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ac-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountingPeriods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(300)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountingPeriods: t.procedure
    .input(Schema.toStandardSchemaV1(POSTAccountingPeriodTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountingPeriodsApId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ap-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ap-id': Schema.String, body: PUTAccountingPeriodTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountingPeriodsApId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ap-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApIdClose: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ap-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApIdPendingClose: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ap-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApIdReopen: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ap-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountingPeriodsApIdRunTrialBalance: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'ap-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Accounts: t.procedure
    .input(Schema.toStandardSchemaV1(POSTAccountTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsBillingDocumentsFilesDeletionJobs: t.procedure
    .input(Schema.toStandardSchemaV1(POSTBillingDocumentFilesDeletionJobRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsBillingDocumentsFilesDeletionJobsJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'account-key': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'account-key': Schema.String, body: PUTAccountTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountKeySummary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'account-key': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsIdBillingDocumentsGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          autoPost: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Whether to automatically post the billing documents after the draft billing documents are generated. \n\nIf an error occurs during posting billing documents, the draft billing documents are not generated too.\n',
            }),
          autoRenew: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Whether to automatically renew the subscriptions with **Auto Renew** set to **Yes**. \n',
            }),
          chargeTypeToExclude: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The types of the charges to be excluded from the generation of billing documents. The field values are case insensitive. Supported values include `onetime`, `recurring`, and `usage`. \n',
            }),
          ),
          effectiveDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date on which to generate the billing documents, in `yyyy-mm-dd` format.\n',
            }),
          ),
          subscriptionIds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The IDs of the subscriptions that you want to create the billing documents for. \n',
            }),
          ),
          targetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date used to determine which charges are to be billed, in `yyyy-mm-dd` format.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionAmend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          requests: Schema.optionalKey(
            Schema.Array(AmendRequestSchema).annotate({
              description:
                'The value of this field must be an array that contains a single AmendRequest object. To specify multiple Amendment objects, use the `Amendments` field of the AmendRequest object.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          objects: Schema.Array(ZObjectSchema).annotate({ description: '' }),
          type: Schema.String.annotate({ description: '' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          ids: Schema.Array(Schema.String).annotate({
            description: 'A list of one or more IDs for the objects you want to delete.\n',
          }),
          type: Schema.String.annotate({
            description: 'The type of object that you are deleting.\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          ids: Schema.Array(Schema.String).annotate({
            description: 'The ID of the object. **Values:** a valid InvoiceSplit object ID.\n',
          }),
          synchronous: Schema.Boolean.annotate({
            description:
              'Indicates if the call is synchronous or asynchronous. **Values:** `false`\n',
          }),
          type: Schema.Literal('InvoiceSplit').annotate({
            description: 'Specifies the type of executed item. \n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionGenerate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          objects: Schema.Array(ZObjectSchema).annotate({ description: '' }),
          type: Schema.Literal('Invoice').annotate({ description: '' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionQuery: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          conf: Schema.optionalKey(
            Schema.Struct({
              batchSize: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Defines the batch size of the query result. The range is 1 - 2000 (inclusive). If a value higher than 2000 is submitted, only 2000 results are returned.\n',
                }),
              ),
            }).annotate({ description: '' }),
          ),
          queryString: Schema.String.annotate({
            description:
              '[ZOQL](https://knowledgecenter.zuora.com/DC_Developers/K_Zuora_Object_Query_Language) expression that specifies the object to query, the fields to retrieve, and any filters.\n\n**Note:** When querying one time charges from ProductRatePlanCharge, you need to specify the `ChargeType` value as `One-Time` rather than `OneTime`.\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionQueryMore: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          queryLocator: Schema.String.annotate({ description: '' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyActionqueryMoreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionSubscribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          subscribes: Schema.Array(SubscribeRequestSchema).annotate({ description: '' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ActionUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          objects: Schema.Array(ZObjectUpdateSchema).annotate({ description: '' }),
          type: Schema.String.annotate({ description: '' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AmendmentsSubscriptionsSubscriptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'subscription-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AmendmentsAmendmentKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'amendment-key': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AsyncJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AsyncOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          returnIds: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          customFields: Schema.optionalKey(OrderObjectCustomFieldsSchema),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({ description: 'A description of the order.' }),
          ),
          existingAccountNumber: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 70, {
                expected: 'a string of at most 70 characters',
              }),
            ).annotate({
              description:
                'The account number that this order will be created under. It can be either the accountNumber or the account info provided. It will return an error if both are specified.\nNote that this actually specifies the invoice owner account of the subscriptions included in this order.\n',
            }),
          ),
          newAccount: Schema.optionalKey(AccountSchema),
          orderDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description:
              'The date when the order is signed. All the order actions under this order will use this order date as the contract effective date if the contract effective date field is skipped or its value is left as null.',
          }),
          orderLineItems: Schema.optionalKey(
            Schema.Array(CreateOrderOrderLineItemSchema).annotate({
              description:
                '[Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) are non subscription based items created by an Order, representing transactional charges such as one-time fees, physical goods, or professional service charges that are not sold as subscription services. \n\nWith the Order Line Items feature enabled, you can now launch non-subscription and hybrid monetization business models in Zuora, in addition to subscription business models.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/). \n',
            }),
          ),
          orderNumber: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The order number of the new order. If not provided, system will auto-generate a number for this order.',
            }),
          ),
          processingOptions: Schema.optionalKey(ProcessingOptionsSchema),
          subscriptions: Schema.Array(
            Schema.Struct({
              customFields: Schema.optionalKey(SubscriptionObjectCustomFieldsSchema),
              orderActions: Schema.optionalKey(
                Schema.Array(CreateOrderOrderActionSchema).annotate({
                  description:
                    'The actions to be applied to the subscription. Order actions will be stored with the sequence when it was provided in the request.',
                }),
              ),
              quote: Schema.optionalKey(QuoteObjectFieldsSchema),
              ramp: Schema.optionalKey(RampRequestSchema),
              subscriptionNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Leave this empty to represent new subscription creation. Specify a subscription number to update an existing subscription.\n',
                }),
              ),
            }),
          ).annotate({
            description:
              'Each item includes a set of order actions, which will be applied to the same base subscription.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AsyncOrdersPreview: t.procedure
    .input(Schema.toStandardSchemaV1(POSTOrderPreviewRequestTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Attachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(Schema.String),
          associatedObjectType: Schema.Literals([
            'Account',
            'Invoice',
            'Subscription',
            'CreditMemo',
            'DebitMemo',
          ]),
          associatedObjectKey: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttachmentsAttachmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'attachment-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AttachmentsAttachmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'attachment-id': Schema.String,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the attachment.\n' }),
          ),
          fileName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'File name of the attachment. The value should not contain the file extension. Only the file name without the extension can be edited.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AttachmentsAttachmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'attachment-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AttachmentsObjectTypeObjectKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          'object-type': Schema.Literals([
            'account',
            'invoice',
            'subscription',
            'creditmemo',
            'debitmemo',
          ]),
          'object-key': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillRunsBillRunIdEmails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billRunId: Schema.String,
          resend: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether to send out emails for all the billing documents that are associated with the bill run. If the value is `false`, emails are sent out only for the billing documents that never have emails sent out.\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          accountId: Schema.String.check(Schema.isUUID()),
          documentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(Schema.Literals(['Draft', 'Posted', 'Canceled', 'Error'])),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1BillingPreviewRuns: t.procedure
    .input(Schema.toStandardSchemaV1(PostBillingPreviewRunParamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1BillingPreviewRunsBillingPreviewRunId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ billingPreviewRunId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Bulk: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1BulkBulkKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'bulk-key': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1BulkBulkKeyStop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'bulk-key': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CatalogProductProductId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'product-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CatalogProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CatalogProductsProductIdShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'product-id': Schema.String,
          toEntityIds: Schema.Array(Schema.String).annotate({
            description: 'The entity that you want to share the product with.\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargeRevenueSummariesSubscriptionChargesChargeKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'charge-key': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ChargeRevenueSummariesCrsNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'crs-number': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Connections: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV1ContactsContactIdScrub: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ contactId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Creditmemos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          accountId: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.Number),
          appliedAmount: Schema.optionalKey(Schema.Number),
          autoApplyUponPosting: Schema.optionalKey(Schema.Boolean),
          createdById: Schema.optionalKey(Schema.String),
          createdDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          creditMemoDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          currency: Schema.optionalKey(Schema.String),
          excludeFromAutoApplyRules: Schema.optionalKey(Schema.Boolean),
          number: Schema.optionalKey(Schema.String),
          referredInvoiceId: Schema.optionalKey(Schema.String),
          refundAmount: Schema.optionalKey(Schema.Number),
          status: Schema.optionalKey(
            Schema.Literals([
              'Draft',
              'Posted',
              'Canceled',
              'Error',
              'PendingForTax',
              'Generating',
              'CancelInProgress',
            ]),
          ),
          targetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          taxAmount: Schema.optionalKey(Schema.Number),
          totalTaxExemptAmount: Schema.optionalKey(Schema.Number),
          transferredToAccounting: Schema.optionalKey(
            Schema.Literals(['Processing', 'Yes', 'No', 'Error', 'Ignore']),
          ),
          unappliedAmount: Schema.optionalKey(Schema.Number),
          updatedById: Schema.optionalKey(Schema.String),
          updatedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Creditmemos: t.procedure
    .input(Schema.toStandardSchemaV1(CreditMemoFromChargeTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ creditMemoId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ creditMemoId: Schema.String, body: PUTCreditMemoTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CreditmemosCreditMemoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ creditMemoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditMemoId: Schema.String,
          debitMemos: Schema.optionalKey(
            Schema.Array(CreditMemoApplyDebitMemoRequestTypeSchema).annotate({
              description:
                'Container for debit memos that the credit memo is applied to. The maximum number of debit memos is 1,000.\n',
            }),
          ),
          effectiveDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The date when the credit memo is applied.\n' }),
          ),
          invoices: Schema.optionalKey(
            Schema.Array(CreditMemoApplyInvoiceRequestTypeSchema).annotate({
              description:
                'Container for invoices that the credit memo is applied to. The maximum number of invoices is 1,000.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ creditMemoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditMemoIdEmails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditMemoId: Schema.String,
          emailAddresses: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The valid email addresses you want to email a credit memo to. Use commas to separate email addresses.\n\n**Note:** This field is only applicable if you set the `useEmailTemplateSetting` field to `false`.\n',
            }),
          ),
          includeAdditionalEmailAddresses: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Indicates whether to send a credit memo to the additional email addresses of the memo account. \n\n\nYou can set the additional email addresses in the **Additional Email Addresses** field on the account detail page from the Zuora UI. See [Create a Customer Account](https://knowledgecenter.zuora.com/BC_Subscription_Management/Customer_Accounts/B_Create_a_Customer_Account#section_2) for more information.\n',
            }),
          useEmailTemplateSetting: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Indicates whether to email a credit memo based on the email template setting. \n\nIf you set this field to `true`, the credit memo is sent to the email addresses specified in the **To Email** field of the email template. The email template is the one you set in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. See [Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information about how to edit the **To Email** field in the email template.\n',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditMemoIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ creditMemoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          creditMemoId: Schema.String,
          amount: Schema.optionalKey(Schema.Number),
          appliedAmount: Schema.optionalKey(Schema.Number),
          createdById: Schema.optionalKey(Schema.String),
          createdDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.String),
          refundAmount: Schema.optionalKey(Schema.Number),
          serviceEndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          serviceStartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          sku: Schema.optionalKey(Schema.String),
          skuName: Schema.optionalKey(Schema.String),
          sourceItemId: Schema.optionalKey(Schema.String),
          subscriptionId: Schema.optionalKey(Schema.String),
          updatedById: Schema.optionalKey(Schema.String),
          updatedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdItemsCmitemid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ cmitemid: Schema.String, creditMemoId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdItemsCmitemidTaxationItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          cmitemid: Schema.String,
          creditMemoId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdParts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          creditMemoId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdPartsPartid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ partid: Schema.String, creditMemoId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdPartsPartidItemparts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          partid: Schema.String,
          creditMemoId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CreditmemosCreditMemoIdPartsPartidItempartsItempartid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partid: Schema.String,
          itempartid: Schema.String,
          creditMemoId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditMemoIdPdfs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ creditMemoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdPost: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ creditMemoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditMemoIdTaxationitems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditMemoId: Schema.String,
          taxationItems: Schema.optionalKey(
            Schema.Array(POSTTaxationItemForCMTypeSchema).annotate({
              description: 'Container for taxation items.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdUnapply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditMemoId: Schema.String,
          debitMemos: Schema.optionalKey(
            Schema.Array(CreditMemoUnapplyDebitMemoRequestTypeSchema).annotate({
              description:
                'Container for debit memos that the credit memo is unapplied from. The maximum number of debit memos is 1,000.\n',
            }),
          ),
          effectiveDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: 'The date when the credit memo is unapplied.\n' }),
          ),
          invoices: Schema.optionalKey(
            Schema.Array(CreditMemoUnapplyInvoiceRequestTypeSchema).annotate({
              description:
                'Container for invoices that the credit memo is unapplied from. The maximum number of invoices is 1,000.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CreditmemosCreditMemoIdUnpost: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ creditMemoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CreditmemosCreditmemoIdRefunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ creditmemoId: Schema.String, body: PostNonRefRefundTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CustomExchangeRatesCurrency: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.String,
          startDate: Schema.String,
          endDate: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Debitmemos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          accountId: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.Number),
          balance: Schema.optionalKey(Schema.Number),
          beAppliedAmount: Schema.optionalKey(Schema.Number),
          createdById: Schema.optionalKey(Schema.String),
          createdDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          currency: Schema.optionalKey(Schema.String),
          debitMemoDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          dueDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          number: Schema.optionalKey(Schema.String),
          referredInvoiceId: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
              'Draft',
              'Posted',
              'Canceled',
              'Error',
              'PendingForTax',
              'Generating',
              'CancelInProgress',
            ]),
          ),
          targetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          taxAmount: Schema.optionalKey(Schema.Number),
          totalTaxExemptAmount: Schema.optionalKey(Schema.Number),
          updatedById: Schema.optionalKey(Schema.String),
          updatedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Debitmemos: t.procedure
    .input(Schema.toStandardSchemaV1(PUTBatchDebitMemosRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Debitmemos: t.procedure
    .input(Schema.toStandardSchemaV1(DebitMemoFromChargeTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ debitMemoId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DebitmemosDebitMemoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ debitMemoId: Schema.String, body: PUTDebitMemoTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DebitmemosDebitMemoId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ debitMemoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoIdApplicationParts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ debitMemoId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DebitmemosDebitMemoIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ debitMemoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdCollect: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          debitMemoId: Schema.String,
          applicationOrder: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The priority order to apply credit memos and/or unapplied payments to the debit memo. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply the debit memo.\n',
            }),
          ),
          applyCredit: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Whether to automatically apply credit memos or unapplied payments, or both to the debit memo.\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the debit memo. If no value is specified or the value is `false`, no action is taken.\n',
          }),
          collect: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Indicates if the current request needs to collect payment or not.\n',
          }),
          payment: Schema.optionalKey(
            Schema.Struct({
              gatewayId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The ID of the gateway instance that processes the payment. The ID must be a valid gateway instance ID and this gateway must support the specific payment method.\nIf no gateway ID is specified in the request body, the default gateway for the customer account is used automatically, if this default one is not configured, the default gateway of the tenant would be used.\n',
                }),
              ),
              paymentMethodId: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The unique ID of the payment method that the customer used to make the payment.\nIf no payment method ID is specified in the request body, the default payment method for the customer account is used automatically. If the default payment method is different from the type of payments that you want to create, an error occurs.\n',
                }),
              ),
            }).annotate({
              description:
                'Some detail info that would be used to processed an electronic payment.\nThe info would only effect when `collect` set to `true`.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdEmails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          debitMemoId: Schema.String,
          emailAddresses: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The valid email addresses you want to email a debit memo to. Use commas to separate email addresses.\n\n**Note:** This field is only applicable if you set the `useEmailTemplateSetting` field to `false`.\n',
            }),
          ),
          includeAdditionalEmailAddresses: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Indicates whether to send a debit memo to the additional email addresses of the memo account. \n\n\nYou can set the additional email addresses in the **Additional Email Addresses** field on the account detail page from the Zuora UI. See [Create a Customer Account](https://knowledgecenter.zuora.com/BC_Subscription_Management/Customer_Accounts/B_Create_a_Customer_Account#section_2) for more information.\n',
            }),
          useEmailTemplateSetting: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Indicates whether to email a debit memo based on the email template setting. \n\nIf you set this field to `true`, the debit memo is sent to the email addresses specified in the **To Email** field of the email template. The email template is the one you set in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. See [Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information about how to edit the **To Email** field in the email template.\n',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ debitMemoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          debitMemoId: Schema.String,
          amount: Schema.optionalKey(Schema.Number),
          beAppliedAmount: Schema.optionalKey(Schema.Number),
          createdById: Schema.optionalKey(Schema.String),
          createdDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          id: Schema.optionalKey(Schema.String),
          serviceEndDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          serviceStartDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          sku: Schema.optionalKey(Schema.String),
          skuName: Schema.optionalKey(Schema.String),
          sourceItemId: Schema.optionalKey(Schema.String),
          subscriptionId: Schema.optionalKey(Schema.String),
          updatedById: Schema.optionalKey(Schema.String),
          updatedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoIdItemsDmitemid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ dmitemid: Schema.String, debitMemoId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DebitmemosDebitMemoIdItemsDmitemidTaxationItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          dmitemid: Schema.String,
          debitMemoId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdPdfs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ debitMemoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DebitmemosDebitMemoIdPost: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ debitMemoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DebitmemosDebitMemoIdTaxationitems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          debitMemoId: Schema.String,
          taxationItems: Schema.optionalKey(
            Schema.Array(POSTTaxationItemForDMTypeSchema).annotate({
              description: 'Container for taxation items.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DebitmemosDebitMemoIdUnpost: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ debitMemoId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DescribeObject: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ object: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DocumentProperties: t.procedure
    .input(Schema.toStandardSchemaV1(POSTDocumentPropertiesTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DocumentPropertiesDocumentPropertiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentPropertiesId: Schema.String,
          customFileName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The custom file name to use to generate new Word or PDF files for the billing document.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DocumentPropertiesDocumentPropertiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ documentPropertiesId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DocumentPropertiesDocumentTypeDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          documentType: Schema.Literals(['Invoice', 'CreditMemo', 'DebitMemo']),
          documentId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Entities: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ provisioned: Schema.optionalKey(Schema.String) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Entities: t.procedure
    .input(Schema.toStandardSchemaV1(CreateEntityTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EntitiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EntitiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          displayName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'The display name of the entity that is shown in the Zuora UI and APIs\n\n**Note:** If you do not specify the display name in the request, the entity name is used as the display name.',
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({ description: 'The locale that is used in this entity.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                'The name of the entity that is the entity identifier and is unique across all entities in a multi-entity hierarchy.\n\n**Note:** Only alphanumeric characters (letters A–Z and a–z, and digits 0–9), space, period, and hyphen are allowed to be used in entity names. ',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({ description: 'The time zone that is used in this entity.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1EntitiesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EntitiesIdProvision: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EntityConnections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(30)),
          ),
          type: Schema.optionalKey(Schema.Literals(['inbound', 'outbound'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EntityConnections: t.procedure
    .input(Schema.toStandardSchemaV1(POSTEntityConnectionsTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EntityConnectionsConnectionIdAccept: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'connection-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EntityConnectionsConnectionIdDeny: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'connection-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1EntityConnectionsConnectionIdDisconnect: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'connection-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'file-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GatewaySettlementPaymentsPaymentIdChargeback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-id': Schema.String,
          amount: Schema.Number.annotate({
            description:
              'The amount that needs to be reversed (chargeback). It cannot be greater than the total Payment amount. \n',
          }),
          gatewayResponse: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The transaction response returned by the gateway for this transaction. If the transaction was declined, this reason is provided in the message.\n',
            }),
          ),
          gatewayResponseCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Response message Code returned by the gateway about the transaction status.\n',
            }),
          ),
          referenceId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'Unique Id generated by the gateway for each transaction. Use this ID to find the respective Zuora Payment ID. \n',
            }),
          ),
          secondReferenceId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The second reference Id. Some gateways use two unique transaction IDs.\n',
            }),
          ),
          settledOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time of the transaction settlement. The format is `yyyy-mm-dd hh:mm:ss`.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GatewaySettlementPaymentsPaymentIdReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-id': Schema.String,
          gatewayResponse: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The transaction response returned by the gateway for this transaction. If the transaction was declined, this reason is provided in the message.\n',
            }),
          ),
          gatewayResponseCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Response message Code returned by the gateway about the transaction status.\n',
            }),
          ),
          referenceId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'Unique Id generated by the gateway for each transaction. Use this ID to find the respective Zuora Payment ID. \n',
            }),
          ),
          secondReferenceId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The second reference Id. Some gateway uses two unique transaction IDs.\n',
            }),
          ),
          settledOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time of the transaction settlement. The format is `yyyy-mm-dd hh:mm:ss`.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GatewaySettlementPaymentsPaymentIdSettle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-id': Schema.String,
          settledOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time of the transaction settlement. The format is `yyyy-mm-dd hh:mm:ss`.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1HmacSignatures: t.procedure
    .input(Schema.toStandardSchemaV1(POSTHMACSignatureTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Hostedpages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ versionNumber: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1Invoices: t.procedure
    .input(Schema.toStandardSchemaV1(PutBatchInvoiceTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invoices: t.procedure
    .input(Schema.toStandardSchemaV1(PostInvoiceTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1InvoicesInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ invoiceId: Schema.String, body: PutInvoiceTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceIdApplicationParts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ invoiceId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceIdCreditmemos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ invoiceId: Schema.String, body: CreditMemoFromInvoiceTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceIdDebitmemos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ invoiceId: Schema.String, body: DebitMemoFromInvoiceTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceIdEmails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String,
          emailAddresses: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The valid email addresses you want to email an invoice to. Use commas to separate email addresses.\n\n**Note:** This field is only applicable if you set the `useEmailTemplateSetting` field to `false`.\n',
            }),
          ),
          includeAdditionalEmailAddresses: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Indicates whether to send an invoice to the additional email addresses of the invoice account. \n\n\nYou can set the additional email addresses in the **Additional Email Addresses** field on the account detail page from the Zuora UI. See [Create a Customer Account](https://knowledgecenter.zuora.com/BC_Subscription_Management/Customer_Accounts/B_Create_a_Customer_Account#section_2) for more information.\n',
            }),
          useEmailTemplateSetting: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Indicates whether to email an invoice based on the email template setting. \n\nIf you set this field to `true`, the invoice is sent to the email addresses specified in the **To Email** field of the email template. The email template is the one you set in the **Delivery Options** panel of the **Edit notification** dialog from the Zuora UI. See [Edit Email Templates](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/Notifications/Create_Email_Templates) for more information about how to edit the **To Email** field in the email template.\n',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          invoiceId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvoicesInvoiceIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ invoiceId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceIdItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          invoiceId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvoicesInvoiceIdItemsItemIdTaxationItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          invoiceId: Schema.String,
          itemId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1InvoicesInvoiceIdReverse: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invoiceId: Schema.String,
          applyEffectiveDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                "The date when the credit memo was applied to the invoice that will be reversed, in `yyyy-mm-dd` format. The effective date must be later than or equal to the memo date.\n\nDefault value is today's date.\n",
            }),
          ),
          memoDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                "The date when the credit memo was created, in `yyyy-mm-dd` format. The memo date must be later than or equal to the invoice date.\n\nDefault value is today's date.\n",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1InvoicesInvoiceIdWriteOff: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ invoiceId: Schema.String, body: PUTWriteOffInvoiceRequestSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JournalEntries: t.procedure
    .input(Schema.toStandardSchemaV1(POSTJournalEntryTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JournalEntriesJournalRunsJrNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(8)),
          ),
          'jr-number': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JournalEntriesJeNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'je-number': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1JournalEntriesJeNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'je-number': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1JournalEntriesJeNumberBasicInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'je-number': Schema.String, body: PUTBasicSummaryJournalEntryTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1JournalEntriesJeNumberCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'je-number': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1JournalRuns: t.procedure
    .input(Schema.toStandardSchemaV1(POSTJournalRunTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1JournalRunsJrNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'jr-number': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1JournalRunsJrNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'jr-number': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1JournalRunsJrNumberCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'jr-number': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationHistoryCallout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          objectId: Schema.optionalKey(Schema.String),
          failedOnly: Schema.optionalKey(Schema.Boolean),
          eventCategory: Schema.optionalKey(Schema.String),
          includeResponseContent: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NotificationHistoryEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          objectId: Schema.optionalKey(Schema.String),
          failedOnly: Schema.optionalKey(Schema.Boolean),
          eventCategory: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreateAccountSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyAccountSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectAmendmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectAmendmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyAmendmentSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectAmendmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectBillRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          AccountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the account used for single account bill run.\n\nThis field is only required if you create ad hoc bill run for a single customer account.\n\n**Character limit:** 32\n',
            }),
          ),
          AutoEmail: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Determines whether to auto send email or not by this bill run once the bill run completes.\n\n**Note:** You must enable the [Support Bill Run Auto-Post Billing](https://knowledgecenter.zuora.com/CB_Billing/Billing_Settings/Define_Billing_Rules) rule to pass this field.\n',
          }),
          AutoPost: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
            {
              description:
                'Determines whether to auto post bill run or not once the bill run completes.\n\n**Note:** You must enable the [Support Bill Run Auto-Post Billing](https://knowledgecenter.zuora.com/CB_Billing/Billing_Settings/Define_Billing_Rules) rule to pass this field.\n',
            },
          ),
          AutoRenewal: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Determines whether to auto renew subscription or not by this bill run once the bill run completes.\n',
          }),
          Batch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Batch of accounts for this bill run. \n\nWhen creating ad hoc bill run for multiple customer accounts, this field is only required if the `BillCycleDay`\n field is not specified.\n\n**Character limit:** 20\n\n**Values:** AllBatches or Batchn where n is a number between 1 and 50.\n',
            }),
          ),
          BillCycleDay: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The day of the bill cycle.\n\nWhen creating ad hoc bill run for multiple customer accounts, this field is only required if the `Batch` field is not specified.\n\n**Character limit:** 32\n\n**Values:** `AllBillCycleDays` or 01 - 31.\n',
            }),
          ),
          ChargeTypeToExclude: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Charge type or types to be excluded, separated with comma.\n\n**Possible Values:** `OneTime`, `Recurring`, `Usage`, or a combination of these values. \n\n**Character limit:** 50\n',
            }),
          ),
          InvoiceDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description: 'Invoice date for this bill run.\n\n**Character limit:** 29\n',
          }),
          NoEmailForZeroAmountInvoice: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Determines whether to suppress email for invoices with zero total or not for this bill run once the bill run completes. (Do not email invoices with 0 Invoice Total).\n',
          }),
          TargetDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description:
              'Target date for this bill run. See [Create Bill Run](https://knowledgecenter.zuora.com/CB_Billing/J_Billing_Operations/G_Bill_Runs/Creating_Bill_Runs) for more information.\n\n**Character limit:** 29\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectBillRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectBillRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          InvoiceDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The new invoice date of all invoices invloved in the bill run, or the new memo date of all credit memos invloved in the bill run. The date cannot fall in a closed accounting period.\n\nThis field takes effect only when `Status` is set to `Posted`.\n\n**Note**: The Credit and Debit Memos feature is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information. \n',
            }),
          ),
          Status: Schema.String.annotate({
            description:
              'The status for this bill run. See [Status Types](https://knowledgecenter.zuora.com/CB_Billing/J_Billing_Operations/G_Bill_Runs#Status_Types) for more information.\n\nTo cancel a bill run, specify `Canceled`. To post a bill run, specify `Posted`.\n\n**Character limit:** 20\n\n**Values:** \n\n  * `Pending`\n  * `Processing`\n  * `Completed`\n  * `Error`\n  * `Canceled`\n  * `Posted`\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectBillRunId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectCommunicationProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyGetCommunicationProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectContact: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreateContactSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectContactId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyContactSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectContactId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectCreditBalanceAdjustment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreateCreditBalanceAdjustmentSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectCreditBalanceAdjustmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectCreditBalanceAdjustmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyCreditBalanceAdjustmentSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          ConvertToCurrencies: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' The currencies that you want to convert transaction amounts into. You can specify any number of currencies. Specify the currencies using their Foreign Currency Conversion enabled to use this field.\n**Character limit**: **Values**: a list of valid currency codes ',
            }),
          ),
          Encrypted: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                ' Exports a secure version of encrypted data source fields. such as the AchAccountNumber field of the PaymentMethod object and the DefaultPaymentMethod data souce objects.\n**Character limit**: 5 **Values:** true, false ',
            }),
          ),
          FileId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' The ID of the file generated by an export query. This file is automatically generated when an Export object is created. Use this file ID with [Get files](https://www.zuora.com/developer/api-reference/#operation/GET_Files) to download the export file.\n**Character limit**: 32 **Values**: automatically generated ',
            }),
          ),
          Format: Schema.Literals(['csv', 'html', 'Excel']).annotate({
            description:
              ' The format that you want the export file to use.\n**Character limit**: 5 ',
          }),
          Name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' The name of the export.\n**Character limit**: 255 **Values**: a string of 255 characters or fewer ',
            }),
          ),
          Query: Schema.String.annotate({
            description:
              '[Export ZOQL](https://knowledgecenter.zuora.com/DC_Developers/M_Export_ZOQL) query.\n',
          }),
          Size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                ' The number of records or rows exported. This field value is null until the export status is Completed.\n**Character limit**: **Values**: automatically generated ',
            }),
          ),
          Status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' The status of the export. Type: string (enum) **Character limit**: 10 **Values**: automatically generated to be one of the following values:\n\n- Pending\n- Processing\n- Completed\n- Canceled\n- Failed\n',
            }),
          ),
          StatusReason: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' The reason for the given status. Use this information to help ascertain why an export failed.\n**Character limi**t: 255 **Values**: automatically generated ',
            }),
          ),
          Zip: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                ' Indicates if you want the resulting export file to be compressed into a zip file.\n**Character limit**: **Values**: true, false (default) ',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectExportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectFeature: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreateFeatureSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectFeatureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectFeatureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyFeatureSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectFeatureId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectImportId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyGetImportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectInvoiceAdjustment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreateInvoiceAdjustmentSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceAdjustmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectInvoiceAdjustmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyInvoiceAdjustmentSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyCreateOrModifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectInvoiceAdjustmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProxyDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceItemAdjustmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectInvoiceItemAdjustmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProxyDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectInvoicePayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          Amount: Schema.Number.annotate({
            description:
              ' The amount of the payment.\n**Character limit**: 16 **Values**: a valid currency amount ',
          }),
          InvoiceId: Schema.String.annotate({
            description:
              ' The unique ID of the invoice associated with this invoice payment.\n**Character limit**: 32 **Values**: a valid invoice ID ',
          }),
          PaymentId: Schema.String.annotate({
            description:
              ' The unique ID of the payment associated with this invoice payment.\n**Character limit**: 32 **V****alues**: a valid payment ID ',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoicePaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectInvoicePaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          Amount: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                ' The amount of the payment.\n**Character limit**: 16 **Values**: a valid currency amount ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyCreateOrModifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceSplitItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceSplitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectInvoiceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyInvoiceSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectInvoiceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectPayment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreatePaymentSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectPaymentMethod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreatePaymentMethodSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectPaymentMethodSnapshotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectPaymentMethodTransactionLogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyGetPaymentMethodTransactionLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyPaymentMethodSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectPaymentMethodId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectPaymentTransactionLogId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectPaymentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyPaymentSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectPaymentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectProduct: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreateProductSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductFeatureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectProductFeatureId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectProductRatePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreateProductRatePlanSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectProductRatePlanCharge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreateProductRatePlanChargeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductRatePlanChargeTierId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectProductRatePlanChargeTierId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          Price: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'The price of the tier if the charge is a flat fee, or the price of each unit in the tier if the charge model is tiered pricing.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductRatePlanChargeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectProductRatePlanChargeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyProductRatePlanChargeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectProductRatePlanChargeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductRatePlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectProductRatePlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyProductRatePlanSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectProductRatePlanId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectProductId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyProductSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectProductId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRatePlanChargeTierId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRatePlanChargeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectRatePlanChargeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyRatePlanChargeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRatePlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectRefund: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreateRefundSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRefundInvoicePaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyGetRefundInvoicePaymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRefundTransactionLogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectRefundId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectRefundId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyRefundSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectRefundId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectSubscriptionProductFeatureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectSubscriptionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifySubscriptionSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectSubscriptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectTaxationItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreateTaxationItemSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectTaxationItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectTaxationItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyTaxationItemSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyCreateOrModifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectTaxationItemId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProxyDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectUnitOfMeasure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          Active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                ' Indicates if the UOM is available for new product rate plans. The default value is `true`.\n**Character limit**: 5 **Values**: `true`, `false ` ',
            }),
          ),
          DecimalPlaces: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                "The number of digits to the right of the decimal point that you want to measure for the unit. To use whole numbers only, set this value to 0. You can't change this value after this `UOM` is used in any product, subscription, or usage. **Character limit**: 1 **Values**: an integer between 0 and 9, exclusive ",
            }),
          DisplayedAs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the UOM that you want displayed on invoices. The default value is the `UomName` field value. **Character limit**: 50 **Values**: A string of 50 characters or fewer ',
            }),
          ),
          RoundingMode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' Specifies whether to round the UOM value up or down when the value exceeds the `DecimalPlaces` field value. The default value is `Up`.\n**Character limit**: 4 **Values**: `Up`, `Down` ',
            }),
          ),
          UomName: Schema.String.annotate({
            description:
              ' The name of the UOM, such as license or GB. This name is displayed in query results and in the web-based UI labels. If you want a different name to be displayed on invoices, then use the `DisplayedAs` field to provide the invoice label.\n**Character limit**: 50 **Values**: a string of 50 characters or fewer ',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectUnitOfMeasureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectUnitOfMeasureId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          Active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                ' Indicates if the UOM is available for new product rate plans. The default value is `true`.\n**Character limit**: 5 **Values**: `true`, `false ` ',
            }),
          ),
          DecimalPlaces: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  "The number of digits to the right of the decimal point that you want to measure for the unit. To use whole numbers only, set this value to 0. You can't change this value after this `UOM` is used in any product, subscription, or usage. **Character limit**: 1 **Values**: an integer between 0 and 9, exclusive ",
              }),
          ),
          DisplayedAs: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the UOM that you want displayed on invoices. The default value is the `UomName` field value. **Character limit**: 50 **Values**: A string of 50 characters or fewer ',
            }),
          ),
          RoundingMode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' Specifies whether to round the UOM value up or down when the value exceeds the `DecimalPlaces` field value. The default value is `Up`.\n**Character limit**: 4 **Values**: `Up`, `Down` ',
            }),
          ),
          UomName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                ' The name of the UOM, such as license or GB. This name is displayed in query results and in the web-based UI labels. If you want a different name to be displayed on invoices, then use the `DisplayedAs` field to provide the invoice label.\n**Character limit**: 50 **Values**: a string of 50 characters or fewer ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyCreateOrModifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectUnitOfMeasureId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProxyDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ObjectUsage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          body: ProxyCreateUsageSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ObjectUsageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ fields: Schema.optionalKey(Schema.String), id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ObjectUsageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rejectUnknownFields: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          id: Schema.String,
          body: ProxyModifyUsageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProxyCreateOrModifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ObjectUsageId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProxyDeleteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsBillingPreview: t.procedure
    .input(Schema.toStandardSchemaV1(PostBillingPreviewParamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OperationsInvoiceCollect: t.procedure
    .input(Schema.toStandardSchemaV1(POSTInvoiceCollectTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderLineItemsBulk: t.procedure
    .input(Schema.toStandardSchemaV1(PostOrderLineItemsRequestTypeSchema))
    .output(Schema.toStandardSchemaV1(GetOrderLineItemResponseTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrderLineItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.String.check(Schema.isUUID()) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrderLineItemsItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(Schema.isUUID()),
          body: PutOrderLineItemUpdateTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Orders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          dateFilterOption: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Orders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          returnIds: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          customFields: Schema.optionalKey(OrderObjectCustomFieldsSchema),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({ description: 'A description of the order.' }),
          ),
          existingAccountNumber: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 70, {
                expected: 'a string of at most 70 characters',
              }),
            ).annotate({
              description:
                'The account number that this order will be created under. It can be either the accountNumber or the account info provided. It will return an error if both are specified.\nNote that this actually specifies the invoice owner account of the subscriptions included in this order.\n',
            }),
          ),
          newAccount: Schema.optionalKey(AccountSchema),
          orderDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).annotate({
            description:
              'The date when the order is signed. All the order actions under this order will use this order date as the contract effective date if the contract effective date field is skipped or its value is left as null.',
          }),
          orderLineItems: Schema.optionalKey(
            Schema.Array(CreateOrderOrderLineItemSchema).annotate({
              description:
                '[Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) are non subscription based items created by an Order, representing transactional charges such as one-time fees, physical goods, or professional service charges that are not sold as subscription services. \n\nWith the Order Line Items feature enabled, you can now launch non-subscription and hybrid monetization business models in Zuora, in addition to subscription business models.\n\n**Note:** The [Order Line Items](https://knowledgecenter.zuora.com/Billing/Subscriptions/Orders/Order_Line_Items/AA_Overview_of_Order_Line_Items) feature is in the **Early Adopter** phase. We are actively soliciting feedback from a small set of early adopters before releasing it as generally available. If you want to join this early adopter program, submit a request at [Zuora Global Support](https://support.zuora.com/). \n',
            }),
          ),
          orderNumber: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The order number of the new order. If not provided, system will auto-generate a number for this order.',
            }),
          ),
          processingOptions: Schema.optionalKey(ProcessingOptionsSchema),
          subscriptions: Schema.Array(
            Schema.Struct({
              customFields: Schema.optionalKey(SubscriptionObjectCustomFieldsSchema),
              orderActions: Schema.optionalKey(
                Schema.Array(CreateOrderOrderActionSchema).annotate({
                  description:
                    'The actions to be applied to the subscription. Order actions will be stored with the sequence when it was provided in the request.',
                }),
              ),
              quote: Schema.optionalKey(QuoteObjectFieldsSchema),
              ramp: Schema.optionalKey(RampRequestSchema),
              subscriptionNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Leave this empty to represent new subscription creation. Specify a subscription number to update an existing subscription.\n',
                }),
              ),
            }),
          ).annotate({
            description:
              'Each item includes a set of order actions, which will be applied to the same base subscription.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersInvoiceOwnerAccountNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountNumber: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          dateFilterOption: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrdersPreview: t.procedure
    .input(Schema.toStandardSchemaV1(POSTOrderPreviewRequestTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersSubscriptionSubscriptionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionNumber: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          dateFilterOption: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersSubscriptionOwnerAccountNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountNumber: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          dateFilterOption: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersTermSubscriptionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionNumber: Schema.String,
          version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orderNumber: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1OrdersOrderNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orderNumber: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersOrderNumberCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderNumber: Schema.String,
          customFields: Schema.optionalKey(OrderObjectCustomFieldsSchema),
          subscriptions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                orderActions: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      customFields: Schema.optionalKey(OrderActionObjectCustomFieldsSchema),
                      orderActionId: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The Id of the order action in the order. You can provide either the `sequence` or the `orderActionId` field to specify which order action to update. You cannot use then both at the same time.\n',
                        }),
                      ),
                      sequence: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'The sequence number of the order action in the order. You can provide either the `sequence` or the `orderActionId` field to specify which order action to update. You cannot use then both at the same time.\n',
                        }),
                      ),
                    }),
                  ),
                ),
                subscriptionNumber: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderNumberEvergreenMetricsSubscriptionNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderNumber: Schema.String,
          subscriptionNumber: Schema.String,
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1OrdersOrderNumberRampMetrics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ orderNumber: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1OrdersOrderNumberTriggerDates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orderNumber: Schema.String,
          subscriptions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                orderActions: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      charges: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            chargeNumber: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  "Charge number of the charge which needs the triggering date to be provided. The charge's `triggerEvent` must have been set as `SpecificDate`.",
                              }),
                            ),
                            specificTriggerDate: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ).annotate({
                                description:
                                  'Date in YYYY-MM-DD format. The specific trigger date you are to set for the charge.',
                              }),
                            ),
                          }),
                        ),
                      ),
                      sequence: Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'Identifies which order action will have its triggering dates updated. \n',
                      }),
                      triggerDates: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            name: Schema.optionalKey(
                              Schema.Literals(['ServiceActivation', 'CustomerAcceptance']).annotate(
                                { description: 'Name of the trigger date of the order action.' },
                              ),
                            ),
                            triggerDate: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ).annotate({
                                description:
                                  'Trigger date in YYYY-MM-DD format. The date you are to set as the service activation date or the customer acceptance date.\n',
                              }),
                            ),
                          }),
                        ).annotate({
                          description:
                            'Container for the service activation and customer acceptance dates of the order action.',
                        }),
                      ),
                    }),
                  ),
                ),
                subscriptionNumber: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 100, {
                    expected: 'a string of at most 100 characters',
                  }),
                ).annotate({
                  description:
                    'Subscription number of a subscription in the `Pending` order for which you are to update the triggering dates. For example, A-S00000001.\n',
                }),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethods: t.procedure
    .input(Schema.toStandardSchemaV1(POSTPaymentMethodRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsCreditCards: t.procedure
    .input(Schema.toStandardSchemaV1(POSTPaymentMethodTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentMethodsCreditCardsAccountsAccountKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          'account-key': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentMethodsCreditCardsPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'payment-method-id': Schema.String, body: PUTPaymentMethodTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsDecryption: t.procedure
    .input(Schema.toStandardSchemaV1(POSTPaymentMethodDecryptionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentMethodsPaymentMethodId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'payment-method-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentMethodsPaymentMethodId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'payment-method-id': Schema.String, body: PUTPaymentMethodRequestSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentMethodsPaymentMethodId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'payment-method-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-method-id': Schema.String,
          accountId: Schema.String.annotate({ description: 'The ID of the customer account.' }),
          accountNumber: Schema.String.annotate({
            description: 'The number of the customer account.',
          }),
          amount: Schema.Number.annotate({ description: 'The amount of the trasaction.' }),
          gatewayOrderId: Schema.String.annotate({
            description: 'The order ID for the specific gateway.',
          }),
          mitTransactionSource: Schema.optionalKey(
            Schema.Literals(['C_Unscheduled', 'M_Recurring', 'M_Unscheduled']).annotate({
              description:
                'Payment transaction source used to differentiate the transaction source in Stored Credential Transaction framework.\n  - `C_Unscheduled`: Cardholder-initiated transaction (CIT) that does not occur on scheduled or regularly occurring dates.\n  - `M_Recurring`: Merchant-initiated transaction (MIT) that occurs at regular intervals.\n  - `M_Unscheduled`: Merchant-initiated transaction (MIT) that does not occur on scheduled or regularly occurring dates.\n',
            }),
          ),
          softDescriptor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A text, rendered on a cardholder’s statement, describing a particular product or service purchased by the cardholder.',
            }),
          ),
          softDescriptorPhone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The phone number that relates to the soft descriptor, usually the phone number of customer service.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(POSTAuthorizeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentMethodsPaymentMethodIdProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-method-id': Schema.String,
          includeAll: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-method-id': Schema.String,
          action: Schema.optionalKey(
            Schema.Literals(['Activate', 'Persist']).annotate({
              description:
                "Specifies how Zuora activates the stored credential profile. Only applicable if you set the `status` field to `Active`.\n\n* `Activate` (default) - Use this value if you are creating the stored credential profile after receiving the customer's consent.\n\n  Zuora will create the stored credential profile then send a cardholder-initiated transaction (CIT) to the payment gateway to validate the stored credential profile. If the CIT succeeds, the status of the stored credential profile will be `Active`. If the CIT does not succeed, Zuora will not create a stored credential profile.\n  \n  If the payment gateway does not support the stored credential transaction framework, the status of the stored credential profile will be `Agreed`.\n\n\n* `Persist` - Use this value if the stored credential profile represents a stored credential profile in an external system. The status of the payment method's stored credential profile will be `Active`.\n",
            }),
          ),
          agreedOn: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date on which the profile is agreed. The date format is `yyyy-mm-dd`.\n',
            }),
          ),
          authGateway: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Specifies the ID of the payment gateway that Zuora will use when activating the stored credential profile.\n',
            }),
          ),
          cardSecurityCode: Schema.optionalKey(
            Schema.String.annotate({ description: 'The security code of the credit card.\n' }),
          ),
          consentAgreementRef: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'Specifies your reference for the consent agreement that you have established with the customer.\n',
            }),
          ),
          consentAgreementSrc: Schema.Literal('External'),
          networkTransactionId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({ description: 'The ID of a network transaction.\n' }),
          ),
          status: Schema.Literals(['Agreed', 'Active']).annotate({
            description:
              "Specifies the status of the stored credential profile.\n\n* `Active` - Use this value if you are creating the stored credential profile after receiving the customer's consent, or if the stored credential profile represents a stored credential profile in an external system.\n\n  You can use the `action` field to specify how Zuora activates the stored credential profile.\n\n\n* `Agreed` - Use this value if you are migrating the payment method to the stored credential transaction framework.\n\n  In this case, Zuora will not send a cardholder-initiated transaction (CIT) to the payment gateway to validate the stored credential profile.\n",
          }),
          type: Schema.Literals(['Recurring', 'Unscheduled']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-method-id': Schema.String,
          'profile-number': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdProfilesProfileNumberExpire: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-method-id': Schema.String,
          'profile-number': Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentMethodsPaymentMethodIdScrub: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'payment-method-id': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentMethodsPaymentMethodIdVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-method-id': Schema.String,
          currencyCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The currency used for payment method authorization. \n',
            }),
          ),
          gatewayOptions: Schema.optionalKey(
            Schema.Struct({
              key: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of a gateway-specific parameter.\n',
                }),
              ),
              value: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The value of the gateway-specific parameter.\n',
                }),
              ),
            }).annotate({
              description:
                'The field used to pass gateway-specific parameters and parameter values.\n',
            }),
          ),
          paymentGatewayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the payment gateway instance. If no value is specified for this field, the default payment gateway of the customer account will be used.\n',
            }),
          ),
          securityCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The CVV or CVV2 security code for the credit card or debit card. To ensure PCI compliance, the value of this field is not stored and cannot be queried.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentMethodsPaymentMethodIdVoidAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'payment-method-id': Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the customer account. This field is generally required, but is optional if you are using the Ingenico ePayments gateway.',
            }),
          ),
          accountNumber: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The number of the customer account. This field is generally required, but is optional if you are using the Ingenico ePayments gateway.',
            }),
          ),
          gatewayOrderId: Schema.String.annotate({
            description: 'The order ID for the specific gateway.',
          }),
          paymentGatewayId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the payment gateway instance. This field is required if you do not specify the `accountId` and `accountNumber` fields.',
            }),
          ),
          transactionId: Schema.String.annotate({ description: 'The ID of the transaction.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(POSTVoidAuthorizeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          createdById: Schema.optionalKey(Schema.String),
          createdDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['Pending', 'Processing', 'Completed', 'Error', 'Canceled']),
          ),
          targetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updatedById: Schema.optionalKey(Schema.String),
          updatedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GETPaymentRunCollectionTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentRuns: t.procedure
    .input(Schema.toStandardSchemaV1(POSTPaymentRunRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentRunsPaymentRunId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ paymentRunId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GETPaymentRunTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentRunsPaymentRunId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentRunId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The ID of the customer account associated with the payment run.\n\nThis field conflicts with each of the `batch`, `billCycleDay`, `currency`, `paymentGatewayId`, and `billingRunId` fields. If there are such conflicts, an error occurs and an error message is returned.\n',
            }),
          ),
          applyCreditBalance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**Note:** This field is only available if you have the Credit Balance feature enabled and the Invoice Settlement feature disabled.\n\nWhether to apply credit balances in the payment run. This field is only available when you have Invoice Settlement feature disabled.\n',
            }),
          ),
          autoApplyCreditMemo: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nWhether to automatically apply a posted credit memo to one or more receivables in the payment run.\n',
            }),
          ),
          autoApplyUnappliedPayment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n\nWhether to automatically apply unapplied payments to  one or more receivables in the payment run.\n',
            }),
          ),
          batch: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The alias name given to a batch. The batch name is a string of 50 characters or less.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned. \n',
            }),
          ),
          billCycleDay: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The billing cycle day (BCD), the day of the month when a bill run generates invoices for the account. The value must be equal to or less then 31, and 31 is mean the EOM.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned.\n',
            }),
          ),
          billingRunId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The ID of a bill run.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned.\n',
            }),
          ),
          collectPayment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to process electronic payments during the execution of payment runs. \n\nIf the Payment user permission "Process Electronic Payment" is disabled, this field will be ignored.\n',
            }),
          ),
          consolidatedPayment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**Note:** The **Process Electronic Payment** permission also needs to be allowed for a Manage Payment Runs role to work. See [Payments Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/e_Payments_Roles) for more information. \n\nWhether to process a single payment for all receivables that are due on an account.\n',
            }),
          ),
          currency: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A currency defined in the web-based UI administrative settings.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned.\n',
            }),
          ),
          paymentGatewayId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description:
                'The ID of the gateway instance that processes the payment.\n\nThis field conflicts with the `accountId` field. If they are both specified in the request body, an error occurs and an error message is returned.\n',
            }),
          ),
          processPaymentWithClosedPM: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**Note:** The **Process Electronic Payment** permission also needs to be allowed for a Manage Payment Runs role to work. See [Payments Roles](https://knowledgecenter.zuora.com/CF_Users_and_Administrators/A_Administrator_Settings/User_Roles/e_Payments_Roles) for more information. \n\nWhether to process payments even if the default payment method is closed.\n',
            }),
          ),
          runDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The date and time when the scheduled payment run is to be executed, in `yyyy-mm-dd hh:mm:ss` format. The backend will ignore mintues and seconds in the field value. For example, if you specify `2017-03-01 11:30:37` for this value, this payment run will be run at 2017-03-01 11:00:00.\n',
            }),
          ),
          targetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The target date used to determine which receivables to be paid in the payment run. The payments are collected for all receivables with the due date no later than the target date.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentRunsPaymentRunId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ paymentRunId: Schema.String })))
    .output(Schema.toStandardSchemaV1(CommonResponseTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentRunsPaymentRunIdData: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ paymentRunId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GETPaymentRunDataArrayResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentRunsPaymentRunIdSummary: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ paymentRunId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GETPaymentRunSummaryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Paymentgateways: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Payments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          accountId: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.Number),
          appliedAmount: Schema.optionalKey(Schema.Number),
          createdById: Schema.optionalKey(Schema.String),
          createdDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          creditBalanceAmount: Schema.optionalKey(Schema.Number),
          currency: Schema.optionalKey(Schema.String),
          effectiveDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          number: Schema.optionalKey(Schema.String),
          refundAmount: Schema.optionalKey(Schema.Number),
          status: Schema.optionalKey(
            Schema.Literals(['Draft', 'Processing', 'Processed', 'Error', 'Canceled', 'Posted']),
          ),
          type: Schema.optionalKey(Schema.Literals(['External', 'Electronic'])),
          unappliedAmount: Schema.optionalKey(Schema.Number),
          updatedById: Schema.optionalKey(Schema.String),
          updatedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Payments: t.procedure
    .input(Schema.toStandardSchemaV1(CreatePaymentTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ paymentId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentId: Schema.String, body: UpdatePaymentTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PaymentsPaymentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ paymentId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsPaymentIdApply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: Schema.String,
          debitMemos: Schema.optionalKey(
            Schema.Array(PaymentDebitMemoApplicationApplyRequestTypeSchema).annotate({
              description:
                'Container for debit memos. The maximum number of debit memos is 1,000.\n',
            }),
          ),
          effectiveDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date when the payment application takes effect, in `yyyy-mm-dd` format.\n',
            }),
          ),
          invoices: Schema.optionalKey(
            Schema.Array(PaymentInvoiceApplicationApplyRequestTypeSchema).annotate({
              description: 'Container for invoices. The maximum number of invoices is 1,000.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsPaymentIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ paymentId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentIdParts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          paymentId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentIdPartsPartid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ partid: Schema.String, paymentId: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentIdPartsPartidItemparts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          partid: Schema.String,
          paymentId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PaymentsPaymentIdPartsPartidItempartsItempartid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partid: Schema.String,
          itempartid: Schema.String,
          paymentId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PaymentsPaymentIdRefunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentId: Schema.String, body: PostRefundTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsPaymentIdTransfer: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: Schema.String,
          accountId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the customer account that the payment is transferred to.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1PaymentsPaymentIdUnapply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paymentId: Schema.String,
          debitMemos: Schema.optionalKey(
            Schema.Array(PaymentDebitMemoApplicationUnapplyRequestTypeSchema).annotate({
              description:
                'Container for debit memos. The maximum number of debit memos is 1,000.\n',
            }),
          ),
          effectiveDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description: 'The date when the payment is unapplied, in `yyyy-mm-dd` format.\n',
            }),
          ),
          invoices: Schema.optionalKey(
            Schema.Array(PaymentInvoiceApplicationUnapplyRequestTypeSchema).annotate({
              description: 'Container for invoices. The maximum number of invoice is 1,000.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1QuotesDocument: t.procedure
    .input(Schema.toStandardSchemaV1(POSTQuoteDocTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RampsRampNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rampNumber: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RampsRampNumberRampMetrics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rampNumber: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RateplanProductIdProductRatePlan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          product_id: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Refunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          accountId: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.Number),
          createdById: Schema.optionalKey(Schema.String),
          createdDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          methodType: Schema.optionalKey(
            Schema.Literals([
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
          number: Schema.optionalKey(Schema.String),
          paymentId: Schema.optionalKey(Schema.String),
          refundDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['Processed', 'Canceled', 'Error', 'Processing']),
          ),
          type: Schema.optionalKey(Schema.Literals(['External', 'Electronic'])),
          updatedById: Schema.optionalKey(Schema.String),
          updatedDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RefundsRefundIdReconcile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'refund-id': Schema.String,
          action: Schema.optionalKey(
            Schema.Literals(['settle', 'reject']).annotate({
              description:
                'The action of the refund reconciliation.\n  - `settle`: Sets the gatewayState to "Settled" and returns the refund object as response.\n  - `reject`: Sets the gatewayState to "FailedToSettle" and handle the event according to the settings configured in the Gateway Reconciliation Configuration in Payments Settings through Zuora UI. See [Configure how to handle refund rejected events](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/M_Payment_Gateways/Gateway_Reconciliation#Configure_how_to_handle_refund_rejected_events) for details.\n',
            }),
          ),
          actionDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The date and time of the refund reconciliation action, in `yyyy-mm-dd hh:mm:ss` format.\n',
            }),
          ),
          gatewayReconciliationReason: Schema.optionalKey(
            Schema.String.annotate({ description: 'The reason of gateway reconciliation.\n' }),
          ),
          gatewayReconciliationStatus: Schema.optionalKey(
            Schema.String.annotate({ description: 'The status of gateway reconciliation.\n' }),
          ),
          payoutId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The payout ID of the refund from the gateway side.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(POSTReconcileRefundResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RefundsRefundId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ refundId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RefundsRefundId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ refundId: Schema.String, body: PUTRefundTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RefundsRefundId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ refundId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RefundsRefundIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ refundId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RefundsRefundIdParts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ refundId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RefundsRefundIdPartsRefundpartid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ refundpartid: Schema.String, refundId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RefundsRefundIdPartsRefundpartidItemparts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          refundpartid: Schema.String,
          refundId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RefundsRefundIdPartsRefundpartidItempartsItempartid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itempartid: Schema.String,
          refundpartid: Schema.String,
          refundId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueEventsRevenueSchedulesRsNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(8)),
          ),
          'rs-number': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueEventsEventNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'event-number': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueItemsChargeRevenueSummariesCrsNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(300)),
          ),
          'crs-number': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueItemsRevenueEventsEventNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(300)),
          ),
          'event-number': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueItemsRevenueEventsEventNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'event-number': Schema.String,
          revenueItems: Schema.Array(EventRevenueItemTypeSchema).annotate({
            description:
              'Revenue items are listed in ascending order by the accounting period start date.\n\nInclude at least one custom field.\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueItemsRevenueSchedulesRsNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(300)),
          ),
          'rs-number': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueItemsRevenueSchedulesRsNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'rs-number': Schema.String,
          revenueItems: Schema.Array(RevenueScheduleItemTypeSchema).annotate({
            description:
              'Revenue items are listed in ascending order by the accounting period start date.\n\nInclude at least one custom field.\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueRecognitionRulesProductChargesChargeKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'charge-key': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueRecognitionRulesSubscriptionChargesChargeKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'charge-key': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesCreditMemoItemsCmiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'cmi-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesCreditMemoItemsCmiId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cmi-id': Schema.String,
          body: POSTRevenueScheduleByTransactionTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesCreditMemoItemsCmiIdDistributeRevenueWithDateRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'cmi-id': Schema.String,
          body: POSTRevenueScheduleByTransactionRatablyCMTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesDebitMemoItemsDmiId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'dmi-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesDebitMemoItemsDmiId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'dmi-id': Schema.String,
          body: POSTRevenueScheduleByTransactionTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesDebitMemoItemsDmiIdDistributeRevenueWithDateRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'dmi-id': Schema.String,
          body: POSTRevenueScheduleByTransactionRatablyDMTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-item-adj-key': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'invoice-item-adj-key': Schema.String,
          body: POSTRevenueScheduleByTransactionTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesInvoiceItemAdjustmentsInvoiceItemAdjKeyDistributeRevenueWithDateRange:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            'invoice-item-adj-key': Schema.String,
            body: POSTRevenueScheduleByDateRangeTypeSchema,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getV1RevenueSchedulesInvoiceItemsInvoiceItemId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'invoice-item-id': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesInvoiceItemsInvoiceItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'invoice-item-id': Schema.String,
          body: POSTRevenueScheduleByTransactionTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesInvoiceItemsInvoiceItemIdDistributeRevenueWithDateRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'invoice-item-id': Schema.String,
          body: POSTRevenueScheduleByDateRangeTypeSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesProductChargesChargeKeyAccountKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(8)),
          ),
          'account-key': Schema.String,
          'charge-key': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesSubscriptionChargesChargeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300)).pipe(
            Schema.withDecodingDefault(Effect.succeed(8)),
          ),
          'charge-key': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RevenueSchedulesSubscriptionChargesChargeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'charge-key': Schema.String, body: POSTRevenueScheduleByChargeTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1RevenueSchedulesRsNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'rs-number': Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RevenueSchedulesRsNumber: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'rs-number': Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueSchedulesRsNumberBasicInformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'rs-number': Schema.String, body: PUTRSBasicInfoTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueSchedulesRsNumberDistributeRevenueAcrossAccountingPeriods: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'rs-number': Schema.String, body: PUTAllocateManuallyTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueSchedulesRsNumberDistributeRevenueOnSpecificDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'rs-number': Schema.String, body: PUTSpecificDateAllocationTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevenueSchedulesRsNumberDistributeRevenueWithDateRange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'rs-number': Schema.String, body: PUTRSTermTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1RevproAccountingCodes: t.procedure
    .input(Schema.toStandardSchemaV1(RevproAccountingCodesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RsaSignatures: t.procedure
    .input(Schema.toStandardSchemaV1(POSTRSASignatureTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RsaSignaturesDecrypt: t.procedure
    .input(Schema.toStandardSchemaV1(POSTDecryptionTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SequenceSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          page: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SequenceSets: t.procedure
    .input(Schema.toStandardSchemaV1(POSTSequenceSetsRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SequenceSetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SequenceSetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          creditMemo: Schema.optionalKey(CreditMemoEntityPrefixSchema),
          debitMemo: Schema.optionalKey(DebitMemoEntityPrefixSchema),
          invoice: Schema.optionalKey(InvoiceEntityPrefixSchema),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the sequence set configured for billing documents, payments, and refunds.\n',
            }),
          ),
          payment: Schema.optionalKey(PaymentEntityPrefixSchema),
          refund: Schema.optionalKey(RefundEntityPrefixSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1SequenceSetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SettingsFinanceRevenueAutomationStartDate: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1Subscriptions: t.procedure
    .input(Schema.toStandardSchemaV1(POSTSubscriptionTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsAccountsAccountKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          'account-key': Schema.String,
          'charge-detail': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SubscriptionsPreview: t.procedure
    .input(Schema.toStandardSchemaV1(POSTSubscriptionPreviewTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-key': Schema.String,
          'charge-detail': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'subscription-key': Schema.String, body: PUTSubscriptionTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKeyCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-key': Schema.String,
          applicationOrder: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The priority order to apply credit memos and/or unapplied payments to an invoice. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply to invoices.\n',
            }),
          ),
          applyCredit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to automatically apply credit memos or unapplied payments, or both to an invoice.\n\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the invoice. If no value is specified or the value is `false`, no action is taken.\n\n**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
            }),
          ),
          applyCreditBalance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to automatically apply a credit balance to an invoice.\n\nIf the value is `true`, the credit balance is applied to the invoice. If the value is `false`, no action is taken.\n\n\nTo view the credit balance adjustment, retrieve the details of the invoice using the Get Invoices method.\n\nPrerequisite: `invoice` must be `true`. \n\n**Note:** \n  - If you are using the field `invoiceCollect` rather than the field `invoice`, the `invoiceCollect` value must be `true`.\n  - This field is deprecated if you have the Invoice Settlement feature enabled.\n',
            }),
          ),
          cancellationEffectiveDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'Date the cancellation takes effect, in the format yyyy-mm-dd.  Use only if `cancellationPolicy` is `SpecificDate`. Should not be earlier than the subscription contract-effective date, later than the subscription term-end date, or within a period for which the customer has been invoiced.\n',
            }),
          ),
          cancellationPolicy: Schema.String.annotate({
            description:
              'Cancellation method. Possible values are: `EndOfCurrentTerm`, `EndOfLastInvoicePeriod`, `SpecificDate`. If using `SpecificDate`, the `cancellationEffectiveDate` field is required.\n',
          }),
          collect: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Collects an automatic payment for a subscription. The collection generated in this operation is only for this subscription, not for the entire customer account.\n\nIf the value is `true`, the automatic payment is collected. If the value is `false`, no action is taken.\n\nPrerequisite: The `invoice` or `runBilling` field must be `true`. \n\n**Note**: This field is only available if you set the `zuora-version` request header to `196.0` or later.\n',
          }),
          contractEffectiveDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date when the customer notifies you that they want to cancel their subscription.\n',
            }),
          ),
          documentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date of the billing document, in `yyyy-mm-dd` format. It represents the invoice date for invoices, credit memo date for credit memos, and debit memo date for debit memos.\n\n- If this field is specified, the specified date is used as the billing document date. \n- If this field is not specified, the date specified in the `targetDate` is used as the billing document date.\n',
            }),
          ),
          invoice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**Note:** This field has been replaced by the `runBilling` field. The\n`invoice` field is only available for backward compatibility.\n\n\nCreates an invoice for a subscription. The invoice generated in this\noperation is only for this subscription, not for the entire customer\naccount.\n\n\nIf the value is `true`, an invoice is created. If the value is\n`false`, no action is taken. The default value is `false`. \n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `196.0` and `207.0`. To use this field in the method, you\nmust set the zuora-version parameter to the minor version number in\nthe request header. \n',
            }),
          ),
          invoiceCollect: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'This field has been replaced by the `invoice` field and the\n`collect` field. `invoiceCollect` is available only for backward compatibility.\n\nIf this field is set to `true`, an invoice is generated and payment automatically collected.\n\n**Note**: This field is only available if you set the `zuora-version` request header to `186.0`, `187.0`, `188.0`, or `189.0`.\n',
          }),
          invoiceTargetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                '**Note:** This field has been replaced by the `targetDate` field. The\n`invoiceTargetDate` field is only available for backward\ncompatibility.\n\n\nDate through which to calculate charges if an invoice is generated, as\nyyyy-mm-dd. Default is current date.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `207.0` and earlier.  \n',
            }),
          ),
          runBilling: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Creates an invoice for a subscription. If you have the Invoice Settlement feature enabled, a credit memo might also be created based on the [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos).  \n\n\nThe billing documents generated\nin this operation is only for this subscription, not for the entire\ncustomer account.\n\n\nPossible values:\n\n- `true`: An invoice is created. If you have the Invoice Settlement feature enabled, a credit memo might also be created.\n\n\n- `false`: No invoice is created.\n\n\n**Note:** This field is in Zuora REST API version control. Supported\nminor versions are `211.0` or later. To use this field in the method,\nyou must set the `zuora-version` parameter to the minor version number\nin the request header.\n',
            }),
          targetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'Date through which to calculate charges if an invoice or a credit memo is generated, as\nyyyy-mm-dd. Default is current date.\n\n\n**Note:** The credit memo is only available if you have the Invoice Settlement feature enabled.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `211.0` and later. To use this field in the method, you\nmust set the  `zuora-version` parameter to the minor version number in\nthe request header.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKeyRenew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-key': Schema.String,
          applicationOrder: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The priority order to apply credit memos and/or unapplied payments to an invoice. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply to invoices.\n',
            }),
          ),
          applyCredit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to automatically apply credit memos or unapplied payments, or both to an invoice.\n\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the invoice. If no value is specified or the value is `false`, no action is taken.\n\n**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
            }),
          ),
          applyCreditBalance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to automatically apply a credit balance to an invoice.\n\nIf the value is `true`, the credit balance is applied to the invoice. If the value is `false`, no action is taken.\n\n\nTo view the credit balance adjustment, retrieve the details of the invoice using the Get Invoices method.\n\nPrerequisite: `invoice` must be `true`. \n\n**Note:** \n  - If you are using the field `invoiceCollect` rather than the field `invoice`, the `invoiceCollect` value must be `true`.\n  - This field is deprecated if you have the Invoice Settlement feature enabled.\n',
            }),
          ),
          collect: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Collects an automatic payment for a subscription. The collection generated in this operation is only for this subscription, not for the entire customer account.\n\nIf the value is `true`, the automatic payment is collected. If the value is `false`, no action is taken.\n\nPrerequisite: The `invoice` or `runBilling` field must be `true`. \n\n**Note**: This field is only available if you set the `zuora-version` request header to `196.0` or later.\n',
          }),
          documentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date of the billing document, in `yyyy-mm-dd` format. It represents the invoice date for invoices, credit memo date for credit memos, and debit memo date for debit memos.\n\n- If this field is specified, the specified date is used as the billing document date. \n- If this field is not specified, the date specified in the `targetDate` is used as the billing document date.\n',
            }),
          ),
          invoice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**Note:** This field has been replaced by the `runBilling` field. The\n`invoice` field is only available for backward compatibility.\n\n\nCreates an invoice for a subscription. The invoice generated in this\noperation is only for this subscription, not for the entire customer\naccount.\n\n\nIf the value is `true`, an invoice is created. If the value is\n`false`, no action is taken. The default value is `false`. \n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `196.0` and `207.0`. To use this field in the method, you\nmust set the zuora-version parameter to the minor version number in\nthe request header. \n',
            }),
          ),
          invoiceCollect: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              '**Note:** This field has been replaced by the `invoice` field\nand the `collect` field. `invoiceCollect` is available only for backward compatibility.\n\n\nIf this field is set to `true`, an invoice is generated and payment collected automatically during the subscription process. If `false`, no invoicing or payment takes place. The invoice generated in this operation is only for this subscription, not for the entire customer account.\n\n\n**Note**: This field is only available if you set the `zuora-version` request header to `186.0`, `187.0`, `188.0`, or `189.0`.\n',
          }),
          invoiceTargetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                '**Note:** This field has been replaced by the `targetDate` field. The\n`invoiceTargetDate` field is only available for backward\ncompatibility.\n\n\nDate through which to calculate charges if an invoice is generated, as\nyyyy-mm-dd. Default is current date.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `207.0` and earlier.  \n',
            }),
          ),
          runBilling: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Creates an invoice for a subscription. If you have the Invoice Settlement feature enabled, a credit memo might also be created based on the [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos).  \n\n\nThe billing documents generated\nin this operation is only for this subscription, not for the entire\ncustomer account.\n\n\nPossible values:\n\n- `true`: An invoice is created. If you have the Invoice Settlement feature enabled, a credit memo might also be created.\n\n\n- `false`: No invoice is created.\n\n\n**Note:** This field is in Zuora REST API version control. Supported\nminor versions are `211.0` or later. To use this field in the method,\nyou must set the `zuora-version` parameter to the minor version number\nin the request header.\n',
            }),
          targetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'Date through which to calculate charges if an invoice or a credit memo is generated, as\nyyyy-mm-dd. Default is current date.\n\n\n**Note:** The credit memo is only available if you have the Invoice Settlement feature enabled.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `211.0` and later. To use this field in the method, you\nmust set the  `zuora-version` parameter to the minor version number in\nthe request header.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKeyResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-key': Schema.String,
          applicationOrder: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The priority order to apply credit memos and/or unapplied payments to an invoice. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply to invoices.\n',
            }),
          ),
          applyCredit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to automatically apply credit memos or unapplied payments, or both to an invoice.\n\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the invoice. If no value is specified or the value is `false`, no action is taken.\n\n**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
            }),
          ),
          applyCreditBalance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to automatically apply a credit balance to an invoice.\n\nIf the value is `true`, the credit balance is applied to the invoice. If the value is `false`, no action is taken.\n\n\nTo view the credit balance adjustment, retrieve the details of the invoice using the Get Invoices method.\n\nPrerequisite: `invoice` must be `true`. \n\n**Note:** \n  - If you are using the field `invoiceCollect` rather than the field `invoice`, the `invoiceCollect` value must be `true`.\n  - This field is deprecated if you have the Invoice Settlement feature enabled.\n',
            }),
          ),
          collect: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Collects an automatic payment for a subscription. The collection generated in this operation is only for this subscription, not for the entire customer account.\n\nIf the value is `true`, the automatic payment is collected. If the value is `false`, no action is taken.\n\nPrerequisite: The `invoice` or `runBilling` field must be `true`. \n\n**Note**: This field is only available if you set the `zuora-version` request header to `196.0` or later.\n',
          }),
          contractEffectiveDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date when the customer notifies you that they want to resume their subscription.\n',
            }),
          ),
          documentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date of the billing document, in `yyyy-mm-dd` format. It represents the invoice date for invoices, credit memo date for credit memos, and debit memo date for debit memos.\n\n- If this field is specified, the specified date is used as the billing document date. \n- If this field is not specified, the date specified in the `targetDate` is used as the billing document date.\n',
            }),
          ),
          extendsTerm: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to extend the subscription term by the length of time the suspension is in effect.\n\nValues: `true`, `false`.\n',
            }),
          ),
          invoice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**Note:** This field has been replaced by the `runBilling` field. The\n`invoice` field is only available for backward compatibility.\n\n\nCreates an invoice for a subscription. The invoice generated in this\noperation is only for this subscription, not for the entire customer\naccount.\n\n\nIf the value is `true`, an invoice is created. If the value is\n`false`, no action is taken. The default value is `false`.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `196.0` and `207.0`. To use this field in the method, you\nmust set the `zuora-version` parameter to the minor version number in\nthe request header. \n',
            }),
          ),
          invoiceCollect: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              '**Note:** This field has been replaced by the `invoice` field\nand the `collect` field. `invoiceCollect` is available only for backward\ncompatibility.\n\n\nIf `true`, an invoice is generated and payment collected automatically during\nthe subscription process. If `false`, no invoicing or payment\ntakes place.  The invoice generated in this operation is only for this subscription,\nnot for the entire customer account.\n\n\n**Note**: This field is only available if you set the `zuora-version` request header to `186.0`, `187.0`, `188.0`, or `189.0`.\n',
          }),
          invoiceTargetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                '**Note:** This field has been replaced by the `targetDate` field. The\n`invoiceTargetDate` field is only available for backward\ncompatibility.\n\n\nDate through which to calculate charges if an invoice is generated, as\nyyyy-mm-dd. Default is current date.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `207.0` and earlier.  \n',
            }),
          ),
          resumePeriods: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The length of the period used to specify when the subscription is resumed. The subscription resumption takes effect after a specified period based on the suspend date or today's date. You must use this field together with the `resumePeriodsType` field to specify the period.\n\n**Note:** This field is only applicable when the `suspendPolicy` field is set to `FixedPeriodsFromToday` or `FixedPeriodsFromSuspendDate`.\n",
            }),
          ),
          resumePeriodsType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The period type used to define when the subscription resumption takes effect. The subscription resumption takes effect after a specified period based on the suspend date or today's date. You must use this field together with the `resumePeriods` field to specify the period.\n\nValues: `Day`, `Week`, `Month`, `Year`\n\n**Note:** This field is only applicable when the `suspendPolicy` field is set to `FixedPeriodsFromToday` or `FixedPeriodsFromSuspendDate`.\n",
            }),
          ),
          resumePolicy: Schema.String.annotate({
            description:
              "Resume methods. Specify a way to resume a subscription.\n\nValues:\n\n* `Today`: The subscription resumption takes effect on today's date.\n\n* `FixedPeriodsFromSuspendDate`: The subscription resumption takes effect after a specified period based on the suspend date. You must specify the `resumePeriods` and `resumePeriodsType` fields to define the period.\n\n* `SpecificDate`: The subscription resumption takes effect on a specific date. You must define the specific date in the `resumeSpecificDate` field.\n\n* `FixedPeriodsFromToday`: The subscription resumption takes effect after a specified period based on the today's date. You must specify the `resumePeriods` and `resumePeriodsType` fields to define the period.\n",
          }),
          resumeSpecificDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'A specific date when the subscription resumption takes effect, in the format yyyy-mm-dd.\n\n**Note:** This field is only applicable only when the `resumePolicy` field is set to `SpecificDate`.\n\nThe value should not be earlier than the subscription suspension date.\n',
            }),
          ),
          runBilling: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Creates an invoice for a subscription. If you have the Invoice Settlement feature enabled, a credit memo might also be created based on the [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos).  \n\n\nThe billing documents generated\nin this operation is only for this subscription, not for the entire\ncustomer account.\n\n\nPossible values:\n\n- `true`: An invoice is created. If you have the Invoice Settlement feature enabled, a credit memo might also be created.\n\n\n- `false`: No invoice is created.\n\n\n**Note:** This field is in Zuora REST API version control. Supported\nminor versions are `211.0` or later. To use this field in the method,\nyou must set the `zuora-version` parameter to the minor version number\nin the request header.\n',
            }),
          targetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'Date through which to calculate charges if an invoice or a credit memo is generated, as\nyyyy-mm-dd. Default is current date.\n\n\n**Note:** The credit memo is only available if you have the Invoice Settlement feature enabled.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `211.0` and later. To use this field in the method, you\nmust set the  `zuora-version` parameter to the minor version number in\nthe request header.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionKeySuspend: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-key': Schema.String,
          applicationOrder: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The priority order to apply credit memos and/or unapplied payments to an invoice. Possible item values are: `CreditMemo`, `UnappliedPayment`.\n\n**Note:**\n  - This field is valid only if the `applyCredit` field is set to `true`.\n  - If no value is specified for this field, the default priority order is used, ["CreditMemo", "UnappliedPayment"], to apply credit memos first and then apply unapplied payments.\n  - If only one item is specified, only the items of the spedified type are applied to invoices. For example, if the value is `["CreditMemo"]`, only credit memos are used to apply to invoices.\n',
            }),
          ),
          applyCredit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to automatically apply credit memos or unapplied payments, or both to an invoice.\n\nIf the value is `true`, the credit memo or unapplied payment, or both will be automatically applied to the invoice. If no value is specified or the value is `false`, no action is taken.\n\n**Note:** This field is only available if you have [Invoice Settlement](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement) enabled. The Invoice Settlement feature is generally available as of Zuora Billing Release 296 (March 2021). This feature includes Unapplied Payments, Credit and Debit Memo, and Invoice Item Settlement. If you want to enable Invoice Settlement, see [Invoice Settlement Enablement and Checklist Guide](https://knowledgecenter.zuora.com/Billing/Billing_and_Payments/Invoice_Settlement/Invoice_Settlement_Migration_Checklist_and_Guide) for more information.\n',
            }),
          ),
          applyCreditBalance: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to automatically apply a credit balance to an invoice.\n\nIf the value is `true`, the credit balance is applied to the invoice. If the value is `false`, no action is taken.\n\n\nTo view the credit balance adjustment, retrieve the details of the invoice using the Get Invoices method.\n\nPrerequisite: `invoice` must be `true`. \n\n**Note:** \n  - If you are using the field `invoiceCollect` rather than the field `invoice`, the `invoiceCollect` value must be `true`.\n  - This field is deprecated if you have the Invoice Settlement feature enabled.\n',
            }),
          ),
          collect: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Collects an automatic payment for a subscription. The collection generated in this operation is only for this subscription, not for the entire customer account.\n\nIf the value is `true`, the automatic payment is collected. If the value is `false`, no action is taken.\n\nPrerequisite: The `invoice` or `runBilling` field must be `true`. \n\n**Note**: This field is only available if you set the `zuora-version` request header to `196.0` or later.\n',
          }),
          contractEffectiveDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date when the customer notifies you that they want to amend their subscription.\n',
            }),
          ),
          documentDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'The date of the billing document, in `yyyy-mm-dd` format. It represents the invoice date for invoices, credit memo date for credit memos, and debit memo date for debit memos.\n\n- If this field is specified, the specified date is used as the billing document date. \n- If this field is not specified, the date specified in the `targetDate` is used as the billing document date.\n',
            }),
          ),
          extendsTerm: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to extend the subscription term by the length of time the suspension is in effect. Values: `true`, `false`.\n',
            }),
          ),
          invoice: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**Note:** This field has been replaced by the `runBilling` field. The\n`invoice` field is only available for backward compatibility.\n\n\nCreates an invoice for a subscription. The invoice generated in this\noperation is only for this subscription, not for the entire customer\naccount.\n\n\nIf the value is `true`, an invoice is created. If the value is\n`false`, no action is taken. The default value is `false`. \n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `196.0` and `207.0`. To use this field in the method, you\nmust set the zuora-version parameter to the minor version number in\nthe request header. \n',
            }),
          ),
          invoiceCollect: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                '**Note:** This field has been replaced by the `invoice` field\nand the `collect` field. `invoiceCollect` is available only for backward\ncompatibility.\n\n\n**Note**: This field is only available if you set the `zuora-version` request header to `186.0`, `187.0`, `188.0`, or `189.0`.\n',
            }),
          ),
          invoiceTargetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                '**Note:** This field has been replaced by the `targetDate` field. The\n`invoiceTargetDate` field is only available for backward\ncompatibility.\n\n\nDate through which to calculate charges if an invoice is generated, as\nyyyy-mm-dd. Default is current date.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `207.0` and earlier.  \n',
            }),
          ),
          resume: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to set when to resume a subscription when creating a suspend amendment. Values: `true`, `false`.\n',
            }),
          ),
          resumePeriods: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The length of the period used to specify when the subscription is resumed. The subscription resumption takes effect after a specified period based on the suspend date or today's date. You must use this field together with the `resumePeriodsType` field to specify the period.\n\n**Note:** This field is only applicable when the `suspendPolicy` field is set to `FixedPeriodsFromToday` or `FixedPeriodsFromSuspendDate`.\n",
            }),
          ),
          resumePeriodsType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The period type used to define when the subscription resumption takes effect. The subscription resumption takes effect after a specified period based on the suspend date or today's date. You must use this field together with the resumePeriods field to specify the period.\n\nValues: `Day`, `Week`, `Month`, `Year`\n\n**Note:** This field is only applicable when the `suspendPolicy` field is set to `FixedPeriodsFromToday` or `FixedPeriodsFromSuspendDate`.\n",
            }),
          ),
          resumePolicy: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Resume methods. Specify a way to resume a subscription. Values:\n\n* `Today`: The subscription resumption takes effect on today's date.\n\n* `FixedPeriodsFromSuspendDate`: The subscription resumption takes effect after a specified period based on the suspend date. You must specify the `resumePeriods` and `resumePeriodsType` fields to define the period.\n\n* `SpecificDate`: The subscription resumption takes effect on a specific date. You must define the specific date in the `resumeSpecificDate` field.\n\n* `FixedPeriodsFromToday`: The subscription resumption takes effect after a specified period based on the today's date. You must specify the `resumePeriods` and `resumePeriodsType` fields to define the period.\n",
            }),
          ),
          resumeSpecificDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'A specific date when the subscription resumption takes effect, in the format yyyy-mm-dd.\n\n**Note:** This field is only applicable only when the `resumePolicy` field is set to `SpecificDate`.\n\nThe value should not be earlier than the subscription suspension date.\n',
            }),
          ),
          runBilling: Schema.Literals([true, false])
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Creates an invoice for a subscription. If you have the Invoice Settlement feature enabled, a credit memo might also be created based on the [invoice and credit memo generation rule](https://knowledgecenter.zuora.com/CB_Billing/Invoice_Settlement/Credit_and_Debit_Memos/Rules_for_Generating_Invoices_and_Credit_Memos).  \n\n\nThe billing documents generated\nin this operation is only for this subscription, not for the entire\ncustomer account.\n\n\nPossible values:\n\n- `true`: An invoice is created. If you have the Invoice Settlement feature enabled, a credit memo might also be created.\n\n\n- `false`: No invoice is created.\n\n\n**Note:** This field is in Zuora REST API version control. Supported\nminor versions are `211.0` or later. To use this field in the method,\nyou must set the `zuora-version` parameter to the minor version number\nin the request header.\n',
            }),
          suspendPeriods: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The length of the period used to specify when the subscription suspension takes effect. The subscription suspension takes effect after a specified period based on today's date. You must use this field together with the `suspendPeriodsType` field to specify the period.\n\n**Note:** This field is only applicable only when the suspendPolicy field is set to FixedPeriodsFromToday.\n",
            }),
          ),
          suspendPeriodsType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The period type used to define when the subscription suspension takes effect. The subscription suspension takes effect after a specified period based on today's date. You must use this field together with the suspendPeriods field to specify the period.\n\nType: string (enum)\n\nValues: `Day`, `Week`, `Month`, `Year`\n\n**Note:** This field is only applicable only when the suspendPolicy field is set to FixedPeriodsFromToday.\n",
            }),
          ),
          suspendPolicy: Schema.String.annotate({
            description:
              "Suspend methods. Specify a way to suspend a subscription. \n\nValue:\n\n* `Today`: The subscription suspension takes effect on today's date.\n* `EndOfLastInvoicePeriod`: The subscription suspension takes effect at the end of the last invoice period. The suspend date defaults to a date that is one day after the last invoiced period. You can choose this option to avoid any negative invoices (credits) issued back to the customer after the subscription suspension. \n* `SpecificDate`: The subscription suspension takes effect on a specific date. You must define the specific date in the `suspendSpecificDate` field.\n* `FixedPeriodsFromToday`: The subscription suspension takes effect after a specified period based on today's date. You must specify the `suspendPeriods` and `suspendPeriodsType` fields to define the period.\n",
          }),
          suspendSpecificDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'A specific date when the subscription suspension takes effect, in the format yyyy-mm-dd.\n\n**Note:** This field is only applicable only when the suspendPolicy field is set to SpecificDate.\n\nThe value should not be earlier than the subscription contract effective date, later than the subscription term end date, or within a period for which the customer has been invoiced.\n',
            }),
          ),
          targetDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({
              description:
                'Date through which to calculate charges if an invoice or a credit memo is generated, as\nyyyy-mm-dd. Default is current date.\n\n\n**Note:** The credit memo is only available if you have the Invoice Settlement feature enabled.\n\n\nThis field is in Zuora REST API version control. Supported minor\nversions are `211.0` and later. To use this field in the method, you\nmust set the  `zuora-version` parameter to the minor version number in\nthe request header.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionKeyVersionsVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'subscription-key': Schema.String,
          version: Schema.String,
          'charge-detail': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionKeyRampMetrics: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscriptionKey: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SubscriptionsSubscriptionKeyRamps: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ subscriptionKey: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionNumberCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionNumber: Schema.String,
          customFields: Schema.optionalKey(SubscriptionObjectCustomFieldsSchema),
          ratePlans: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                charges: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      chargeId: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Use either this field or the `chargeNumber` field to specify the charge for which you will be updating the custom fields. By using this field you actually specify a specific charge segment of a charge. See [Segmented rate plan charges](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/RatePlanCharge#Segmented_rate_plan_charges) for more information about charge segments.\n',
                        }),
                      ),
                      chargeNumber: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Use either this field or the `chargeId` field to specify the charge for which you will be updating the custom fields. By using this field you actually specify the last charge segment of a charge. See [Segmented rate plan charges](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/RatePlanCharge#Segmented_rate_plan_charges) for more information about charge segments.\n',
                        }),
                      ),
                      customFields: Schema.optionalKey(RatePlanChargeObjectCustomFieldsSchema),
                    }),
                  ),
                ),
                customFields: Schema.optionalKey(RatePlanObjectCustomFieldsSchema),
                ratePlanId: Schema.String.annotate({
                  description:
                    'The rate plan id in any version of the subscription. This will be linked to the only one rate plan in the current version.',
                }),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1SubscriptionsSubscriptionNumberVersionsVersionCustomFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionNumber: Schema.String,
          version: Schema.String,
          customFields: Schema.optionalKey(SubscriptionObjectCustomFieldsSchema),
          ratePlans: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                charges: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      chargeId: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Use either this field or the `chargeNumber` field to specify the charge for which you will be updating the custom fields. By using this field you actually specify a specific charge segment of a charge. See [Segmented rate plan charges](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/RatePlanCharge#Segmented_rate_plan_charges) for more information about charge segments.\n',
                        }),
                      ),
                      chargeNumber: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Use either this field or the `chargeId` field to specify the charge for which you will be updating the custom fields. By using this field you actually specify the last charge segment of a charge. See [Segmented rate plan charges](https://knowledgecenter.zuora.com/Central_Platform/API/G_SOAP_API/E1_SOAP_API_Object_Reference/RatePlanCharge#Segmented_rate_plan_charges) for more information about charge segments.\n',
                        }),
                      ),
                      customFields: Schema.optionalKey(RatePlanChargeObjectCustomFieldsSchema),
                    }),
                  ),
                ),
                customFields: Schema.optionalKey(RatePlanObjectCustomFieldsSchema),
                ratePlanId: Schema.String.annotate({
                  description:
                    'The rate plan id in any version of the subscription. This will be linked to the only one rate plan in the current version.',
                }),
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxationitemsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1TaxationitemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String, body: PUTTaxationItemTypeSchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TaxationitemsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsInvoicesAccountsAccountKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          'account-key': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TransactionsPaymentsAccountsAccountKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          'account-key': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Usage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1UsageAccountsAccountKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageSize: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(40)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          'account-key': Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUsernameAcceptAccess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersUsernameAccessibleEntities: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUsernameDenyAccess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1UsersUsernameRequestAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.String,
          targetEntityIds: Schema.Array(Schema.String).annotate({
            description: 'The ID of the entities that the user wants to access.\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
