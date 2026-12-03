import { type, scope } from 'arktype'

export const AttachmentMasterCardActionRefundSchema = type({
  'id?': type('number.integer').describe('The id of the attached Attachment.'),
})

export type AttachmentMasterCardActionRefundSchema =
  typeof AttachmentMasterCardActionRefundSchema.infer

export const AdditionalInformationSchema = type({
  'category?': type('string').describe('The category of the refund, required for chargeback.'),
  'reason?': type('string').describe('The reason to refund, required for chargeback.'),
  'comment?': type('string').describe('Comment about the refund.'),
  'attachment?': type(AttachmentMasterCardActionRefundSchema)
    .array()
    .describe('The Attachments to attach to the refund request.'),
  'terms_and_conditions?': type('string').describe(
    'Proof that the user acknowledged the terms and conditions for chargebacks.',
  ),
})

export type AdditionalInformationSchema = typeof AdditionalInformationSchema.infer

export const AdditionalTransactionInformationCategorySchema = type({
  'category?': type('string').describe('The category.'),
  'type?': type('string').describe('Who created this category.'),
  'status?': type('string').describe(
    'Whether this category is active. Only relevant for user-defined categories.',
  ),
  'order?': type('number.integer').describe('The sort order of the category.'),
  'description?': type('string').describe('The description of the category.'),
  'description_translated?': type('string').describe(
    'The translation of the description of the category.',
  ),
  'color?': type('string').describe('The color of the category.'),
  'icon?': type('string').describe('The icon of the category.'),
})

export type AdditionalTransactionInformationCategorySchema =
  typeof AdditionalTransactionInformationCategorySchema.infer

export const AdditionalTransactionInformationCategoryListingSchema = type({
  'category?': type('string').describe('The category.'),
  'type?': type('string').describe('Who created this category.'),
  'status?': type('string').describe(
    'Whether this category is active. Only relevant for user-defined categories.',
  ),
  'order?': type('number.integer').describe('The sort order of the category.'),
  'description?': type('string').describe('The description of the category.'),
  'description_translated?': type('string').describe(
    'The translation of the description of the category.',
  ),
  'color?': type('string').describe('The color of the category.'),
  'icon?': type('string').describe('The icon of the category.'),
})

export type AdditionalTransactionInformationCategoryListingSchema =
  typeof AdditionalTransactionInformationCategoryListingSchema.infer

export const AdditionalTransactionInformationCategoryUserDefinedSchema = type({
  'category?': type('string').describe('The category.'),
  status: type('string').describe(
    'Whether this category is active. Only relevant for user-defined categories.',
  ),
  'description?': type('string').describe('The description of the category.'),
  'color?': type('string').describe('The color of the category.'),
  'icon?': type('string').describe('The icon of the category.'),
})

export type AdditionalTransactionInformationCategoryUserDefinedSchema =
  typeof AdditionalTransactionInformationCategoryUserDefinedSchema.infer

export const BunqIdSchema = type({
  'id?': type('number.integer').describe('An integer ID of an object. Unique per object type.'),
})

export type BunqIdSchema = typeof BunqIdSchema.infer

export const AdditionalTransactionInformationCategoryUserDefinedCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type AdditionalTransactionInformationCategoryUserDefinedCreateSchema =
  typeof AdditionalTransactionInformationCategoryUserDefinedCreateSchema.infer

export const AddressSchema = type({
  'street?': type('string').describe('The street.'),
  'house_number?': type('string').describe('The house number.'),
  'po_box?': type('string').describe('The PO box.'),
  'postal_code?': type('string').describe('The postal code.'),
  'city?': type('string').describe('The city.'),
  'country?': type('string').describe('The country as an ISO 3166-1 alpha-2 country code.'),
  'extra?': type('string').describe(
    'The apartment, building or other extra information for addresses.',
  ),
  'mailbox_name?': type('string').describe(
    'The name on the mailbox (only used for Postal and Shipping addresses).',
  ),
  'province?': type('string').describe('The province according to local standard.'),
  'is_user_address_updated?': type('boolean').describe(
    'To show whether user created or updated her address for app event listing.',
  ),
})

export type AddressSchema = typeof AddressSchema.infer

export const AmountSchema = type({
  'value?': type('string').describe('The amount formatted to two decimal places.'),
  'currency?': type('string').describe(
    'The currency of the amount. It is an ISO 4217 formatted currency code.',
  ),
})

export type AmountSchema = typeof AmountSchema.infer

export const AttachmentUrlSchema = type({
  'type?': type('string').describe('The file type of attachment.'),
  'url?': type('string').describe('The URL where the attachment can be downloaded.'),
})

export type AttachmentUrlSchema = typeof AttachmentUrlSchema.infer

export const AttachmentSchema = type({
  'description?': type('string').describe('The description of the attachment.'),
  'content_type?': type('string').describe("The content type of the attachment's file."),
  'urls?': type(AttachmentUrlSchema).array().describe('The URLs where the file can be downloaded.'),
})

export type AttachmentSchema = typeof AttachmentSchema.infer

export const AttachmentConversationContentListingSchema = type({})

export type AttachmentConversationContentListingSchema =
  typeof AttachmentConversationContentListingSchema.infer

export const AttachmentMonetaryAccountSchema = type({})

export type AttachmentMonetaryAccountSchema = typeof AttachmentMonetaryAccountSchema.infer

export const AttachmentMonetaryAccountContentListingSchema = type({})

export type AttachmentMonetaryAccountContentListingSchema =
  typeof AttachmentMonetaryAccountContentListingSchema.infer

export const AttachmentMonetaryAccountCreateSchema = type({
  'id?': type('number.integer').describe('The ID of the attachment created.'),
})

export type AttachmentMonetaryAccountCreateSchema =
  typeof AttachmentMonetaryAccountCreateSchema.infer

export const AttachmentMonetaryAccountPaymentSchema = type({
  'id?': type('number.integer').describe('The id of the attached Attachment.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount this Attachment is attached from.',
  ),
})

export type AttachmentMonetaryAccountPaymentSchema =
  typeof AttachmentMonetaryAccountPaymentSchema.infer

export const AttachmentPublicSchema = type({})

export type AttachmentPublicSchema = typeof AttachmentPublicSchema.infer

export const AttachmentPublicContentListingSchema = type({})

export type AttachmentPublicContentListingSchema = typeof AttachmentPublicContentListingSchema.infer

export const AttachmentPublicCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type AttachmentPublicCreateSchema = typeof AttachmentPublicCreateSchema.infer

export const AttachmentPublicReadSchema = type({
  'uuid?': type('string').describe('The UUID of the attachment.'),
  'created?': type('string').describe("The timestamp of the attachment's creation."),
  'updated?': type('string').describe("The timestamp of the attachment's last update."),
  'attachment?': AttachmentSchema.describe('The attachment.'),
})

export type AttachmentPublicReadSchema = typeof AttachmentPublicReadSchema.infer

export const AttachmentUserContentListingSchema = type({})

export type AttachmentUserContentListingSchema = typeof AttachmentUserContentListingSchema.infer

export const AttachmentUserReadSchema = type({
  'id?': type('number.integer').describe('The id of the attachment.'),
  'created?': type('string').describe("The timestamp of the attachment's creation."),
  'updated?': type('string').describe("The timestamp of the attachment's last update."),
  'attachment?': AttachmentSchema.describe('The attachment.'),
})

export type AttachmentUserReadSchema = typeof AttachmentUserReadSchema.infer

export const ImageSchema = type({
  'attachment_public_uuid?': type('string').describe(
    'The public UUID of the public attachment containing the image.',
  ),
  'content_type?': type('string').describe('The content-type as a MIME filetype.'),
  'height?': type('number.integer').describe('The image height in pixels.'),
  'width?': type('number.integer').describe('The image width in pixels.'),
})

export type ImageSchema = typeof ImageSchema.infer

export const AvatarSchema = type({
  'uuid?': type('string').describe('The public UUID of the avatar.'),
  'anchor_uuid?': type('string').describe('The public UUID of object this avatar is anchored to.'),
  'image?': type(ImageSchema).array().describe('The actual image information of this avatar.'),
  'style?': type('string').describe('The style (if applicable) for this Avatar.'),
})

export type AvatarSchema = typeof AvatarSchema.infer

export const AvatarCreateSchema = type({
  'uuid?': type('string').describe('The UUID of the created avatar.'),
})

export type AvatarCreateSchema = typeof AvatarCreateSchema.infer

export const AvatarReadSchema = type({
  'uuid?': type('string').describe('The UUID of the created avatar.'),
  'image?': type(ImageSchema).array().describe('The content type of the image.'),
})

export type AvatarReadSchema = typeof AvatarReadSchema.infer

export const LabelUserSchema = type({
  'uuid?': type('string').describe('The public UUID of the label-user.'),
  'display_name?': type('string').describe(
    'The name to be displayed for this user, as it was given on the request.',
  ),
  'country?': type('string').describe('The country of the user. 000 stands for "unknown"'),
  'avatar?': AvatarSchema.describe('The current avatar of the user.'),
  'public_nick_name?': type('string').describe('The current nickname of the user.'),
})

export type LabelUserSchema = typeof LabelUserSchema.infer

export const PointerSchema = type({
  'type?': type('string').describe('The alias type, can be: EMAIL|PHONE_NUMBER|IBAN.'),
  'value?': type('string').describe('The alias value.'),
  'name?': type('string').describe('The alias name.'),
  'service?': type('string').describe(
    'The pointer service. Only required for external counterparties.',
  ),
})

export type PointerSchema = typeof PointerSchema.infer

export const LabelMonetaryAccountSchema = type({
  'iban?': type('string').describe('The IBAN of the monetary account.'),
  'display_name?': type('string').describe('The name to display with this monetary account.'),
  'avatar?': AvatarSchema.describe('The avatar of the monetary account.'),
  'label_user?': LabelUserSchema.describe('The user this monetary account belongs to.'),
  'country?': type('string').describe(
    'The country of the user. Formatted as a ISO 3166-1 alpha-2 country code.',
  ),
  'bunq_me?': PointerSchema.describe('Bunq.me pointer with type and value.'),
  'is_light?': type('boolean').describe('Whether or not the monetary account is light.'),
  'swift_bic?': type('string').describe('The BIC used for a SWIFT payment.'),
  'swift_account_number?': type('string').describe(
    'The account number used for a SWIFT payment. May or may not be an IBAN.',
  ),
  'transferwise_account_number?': type('string').describe(
    'The account number used for a Transferwise payment. May or may not be an IBAN.',
  ),
  'transferwise_bank_code?': type('string').describe(
    'The bank code used for a Transferwise payment. May or may not be a BIC.',
  ),
  'merchant_category_code?': type('string').describe('The merchant category code.'),
})

export type LabelMonetaryAccountSchema = typeof LabelMonetaryAccountSchema.infer

export const BankSwitchServiceNetherlandsIncomingSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    'The label of the monetary of this switch service.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    "The IBAN alias that's displayed for this switch service.",
  ),
  'status?': type('string').describe('The status of the switch service.'),
  'user_alias?': LabelUserSchema.describe('The label of the user creator of this switch service.'),
  'sub_status?': type('string').describe('The sub status of the switch service.'),
  'time_start_desired?': type('string').describe(
    'The timestamp when the switch service desired to be start.',
  ),
  'time_start_actual?': type('string').describe(
    'The timestamp when the switch service actually starts.',
  ),
  'time_end?': type('string').describe('The timestamp when the switch service ends.'),
  'attachment?': AttachmentSchema.describe(
    'Reference to the bank transfer form for this switch-service.',
  ),
  'rejection_reason?': type('string').describe('Rejection reason enum.'),
  'rejection_reason_description?': type('string').describe(
    'Rejection reason description to be shown to the user.',
  ),
  'rejection_reason_description_translated?': type('string').describe(
    'Rejection reason description to be shown to the user, translated.',
  ),
  'rejection_reason_together_url?': type('string').describe('Rejection reason together URL.'),
})

export type BankSwitchServiceNetherlandsIncomingSchema =
  typeof BankSwitchServiceNetherlandsIncomingSchema.infer

export const PaymentArrivalExpectedSchema = type({
  'status?': type('string').describe('Indicates when we expect the payment to arrive.'),
  'time?': type('string').describe('The time when the payment is expected to arrive.'),
})

export type PaymentArrivalExpectedSchema = typeof PaymentArrivalExpectedSchema.infer

export const GeolocationSchema = type({
  'latitude?': type('number.integer').describe('The latitude for a geolocation restriction.'),
  'longitude?': type('number.integer').describe('The longitude for a geolocation restriction.'),
  'altitude?': type('number.integer').describe('The altitude for a geolocation restriction.'),
  'radius?': type('number.integer').describe('The radius for a geolocation restriction.'),
})

export type GeolocationSchema = typeof GeolocationSchema.infer

export const RequestInquiryReferenceSchema = type({
  'type?': type('string').describe(
    'The type of request inquiry. Can be RequestInquiry or RequestInquiryBatch.',
  ),
  'id?': type('number.integer').describe('The id of the request inquiry (batch).'),
})

export type RequestInquiryReferenceSchema = typeof RequestInquiryReferenceSchema.infer

export const ErrorSchema = type(
  type({
    'error_description?': type('string').describe('The error description in English.'),
    'error_description_translated?': type('string').describe(
      "The error description translated to the user's language.",
    ),
  }),
).array()

export type ErrorSchema = typeof ErrorSchema.infer

export const GinmonTransactionSchema = type({
  'status?': type('string').describe('The status of the transaction.'),
  'status_description?': type('string').describe('The status of the transaction.'),
  'status_description_translated?': type('string').describe(
    'The translated status of the transaction.',
  ),
  'amount_billing?': AmountSchema.describe('The final amount the user will pay or receive.'),
  'amount_billing_original?': AmountSchema.describe(
    'The estimated amount the user will pay or receive.',
  ),
  'isin?': type('string').describe('The ISIN of the security.'),
  'external_identifier?': type('string').describe('External identifier of this order at Ginmon.'),
  'label_user?': LabelUserSchema.describe('The label of the user.'),
  'label_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The label of the monetary account.',
  ),
  'counter_label_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The label of the counter monetary account.',
  ),
  'event_id?': type('number.integer').describe('The id of the event of transaction.'),
})

export type GinmonTransactionSchema = typeof GinmonTransactionSchema.infer

export const PaymentSuspendedOutgoingSchema = type({
  'status?': type('string').describe('The status of the payment.'),
  'monetary_account_id?': type('string').describe(
    'The ID of the monetary account the payment was sent from.',
  ),
  'time_execution?': type('string').describe('The time this payment should be executed.'),
})

export type PaymentSuspendedOutgoingSchema = typeof PaymentSuspendedOutgoingSchema.infer

export const PaymentFeeSchema = type({
  'value?': type('string').describe('The amount formatted to two decimal places.'),
  'currency?': type('string').describe(
    'The currency of the amount. It is an ISO 4217 formatted currency code.',
  ),
  'invoice_id?': type('number.integer').describe(
    'The id of the invoice related to possible payment fee.',
  ),
})

export type PaymentFeeSchema = typeof PaymentFeeSchema.infer

export const PaymentSchema = scope({
  AmountSchema: AmountSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  AttachmentMonetaryAccountPaymentSchema: AttachmentMonetaryAccountPaymentSchema,
  PaymentArrivalExpectedSchema: PaymentArrivalExpectedSchema,
  AddressSchema: AddressSchema,
  GeolocationSchema: GeolocationSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  PaymentSuspendedOutgoingSchema: PaymentSuspendedOutgoingSchema,
  PaymentFeeSchema: PaymentFeeSchema,
  ErrorSchema: ErrorSchema,
  GinmonTransactionSchema: GinmonTransactionSchema,
  PaymentSchema: {
    'amount?': [
      'AmountSchema',
      '@',
      'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
    ],
    'description?': [
      'string',
      '@',
      'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
    ],
    'attachment?': [
      'AttachmentMonetaryAccountPaymentSchema[]',
      '@',
      'The Attachments attached to the Payment.',
    ],
    'merchant_reference?': [
      'string',
      '@',
      'Optional data included with the Payment specific to the merchant.',
    ],
    'allow_bunqto?': ['boolean', '@', 'Whether or not sending a bunq.to payment is allowed.'],
    'id?': ['number.integer', '@', 'The id of the created Payment.'],
    'created?': ['string', '@', 'The timestamp when the Payment was done.'],
    'updated?': [
      'string',
      '@',
      'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
    ],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
    ],
    'type?': [
      'string',
      '@',
      'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
    ],
    'sub_type?': [
      'string',
      '@',
      'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
    ],
    'payment_arrival_expected?': [
      'PaymentArrivalExpectedSchema',
      '@',
      'Information about the expected arrival of the payment.',
    ],
    'bunqto_status?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_sub_status?': ['string', '@', 'The sub status of the bunq.to payment.'],
    'bunqto_share_url?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_expiry?': ['string', '@', 'When bunq.to payment is about to expire.'],
    'bunqto_time_responded?': [
      'string',
      '@',
      'The timestamp of when the bunq.to payment was responded to.',
    ],
    'batch_id?': [
      'number.integer',
      '@',
      'The id of the PaymentBatch if this Payment was part of one.',
    ],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the JobScheduled if the Payment was scheduled.',
    ],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'A shipping Address provided with the Payment, currently unused.',
    ],
    'address_billing?': [
      'AddressSchema',
      '@',
      'A billing Address provided with the Payment, currently unused.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The Geolocation where the Payment was done from.'],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'balance_after_mutation?': [
      'AmountSchema',
      '@',
      'The new balance of the monetary account after the mutation.',
    ],
    'payment_auto_allocate_instance?': [
      'PaymentAutoAllocateInstanceSchema',
      '@',
      'A reference to the PaymentAutoAllocateInstance if it exists.',
    ],
    'payment_suspended_outgoing?': [
      'PaymentSuspendedOutgoingSchema',
      '@',
      'A reference to the PaymentSuspendedOutgoing if it exists.',
    ],
    'payment_fee?': ['PaymentFeeSchema', '@', 'Incurred fee for the payment.'],
  },
  PaymentBatchAnchoredPaymentSchema: { 'Payment?': ['PaymentSchema[]', '@', ''] },
  PaymentBatchSchema: {
    'payments?': [
      'PaymentBatchAnchoredPaymentSchema',
      '@',
      'The list of mutations that were made.',
    ],
  },
  PaymentAutoAllocateInstanceSchema: {
    'id?': ['number.integer', '@', 'The id of the PaymentAutoAllocateInstance.'],
    'created?': ['string', '@', 'The timestamp when the PaymentAutoAllocateInstance was created.'],
    'updated?': [
      'string',
      '@',
      'The timestamp when the PaymentAutoAllocateInstance was last updated.',
    ],
    'payment_auto_allocate_id?': [
      'number.integer',
      '@',
      'The ID of the payment auto allocate this instance belongs to.',
    ],
    'status?': [
      'string',
      '@',
      'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
    ],
    'error_message?': [
      'ErrorSchema[]',
      '@',
      'The error message, if the payment auto allocating failed.',
    ],
    'payment_batch?': ['PaymentBatchSchema', '@', 'The payment batch allocating all the payments.'],
    'payment_id?': [
      'number.integer',
      '@',
      'The ID of the payment that triggered the allocating of the payments.',
    ],
    'all_ginmon_transaction_order?': [
      'GinmonTransactionSchema[]',
      '@',
      'All Ginmon transaction orders executed with this instance.',
    ],
  },
}).export().PaymentSchema

export type PaymentSchema = typeof PaymentSchema.infer

export const PaymentAutoAllocateInstanceSchema = scope({
  AmountSchema: AmountSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  AttachmentMonetaryAccountPaymentSchema: AttachmentMonetaryAccountPaymentSchema,
  PaymentArrivalExpectedSchema: PaymentArrivalExpectedSchema,
  AddressSchema: AddressSchema,
  GeolocationSchema: GeolocationSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  PaymentSuspendedOutgoingSchema: PaymentSuspendedOutgoingSchema,
  PaymentFeeSchema: PaymentFeeSchema,
  ErrorSchema: ErrorSchema,
  GinmonTransactionSchema: GinmonTransactionSchema,
  PaymentSchema: {
    'amount?': [
      'AmountSchema',
      '@',
      'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
    ],
    'description?': [
      'string',
      '@',
      'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
    ],
    'attachment?': [
      'AttachmentMonetaryAccountPaymentSchema[]',
      '@',
      'The Attachments attached to the Payment.',
    ],
    'merchant_reference?': [
      'string',
      '@',
      'Optional data included with the Payment specific to the merchant.',
    ],
    'allow_bunqto?': ['boolean', '@', 'Whether or not sending a bunq.to payment is allowed.'],
    'id?': ['number.integer', '@', 'The id of the created Payment.'],
    'created?': ['string', '@', 'The timestamp when the Payment was done.'],
    'updated?': [
      'string',
      '@',
      'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
    ],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
    ],
    'type?': [
      'string',
      '@',
      'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
    ],
    'sub_type?': [
      'string',
      '@',
      'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
    ],
    'payment_arrival_expected?': [
      'PaymentArrivalExpectedSchema',
      '@',
      'Information about the expected arrival of the payment.',
    ],
    'bunqto_status?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_sub_status?': ['string', '@', 'The sub status of the bunq.to payment.'],
    'bunqto_share_url?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_expiry?': ['string', '@', 'When bunq.to payment is about to expire.'],
    'bunqto_time_responded?': [
      'string',
      '@',
      'The timestamp of when the bunq.to payment was responded to.',
    ],
    'batch_id?': [
      'number.integer',
      '@',
      'The id of the PaymentBatch if this Payment was part of one.',
    ],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the JobScheduled if the Payment was scheduled.',
    ],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'A shipping Address provided with the Payment, currently unused.',
    ],
    'address_billing?': [
      'AddressSchema',
      '@',
      'A billing Address provided with the Payment, currently unused.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The Geolocation where the Payment was done from.'],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'balance_after_mutation?': [
      'AmountSchema',
      '@',
      'The new balance of the monetary account after the mutation.',
    ],
    'payment_auto_allocate_instance?': [
      'PaymentAutoAllocateInstanceSchema',
      '@',
      'A reference to the PaymentAutoAllocateInstance if it exists.',
    ],
    'payment_suspended_outgoing?': [
      'PaymentSuspendedOutgoingSchema',
      '@',
      'A reference to the PaymentSuspendedOutgoing if it exists.',
    ],
    'payment_fee?': ['PaymentFeeSchema', '@', 'Incurred fee for the payment.'],
  },
  PaymentBatchAnchoredPaymentSchema: { 'Payment?': ['PaymentSchema[]', '@', ''] },
  PaymentBatchSchema: {
    'payments?': [
      'PaymentBatchAnchoredPaymentSchema',
      '@',
      'The list of mutations that were made.',
    ],
  },
  PaymentAutoAllocateInstanceSchema: {
    'id?': ['number.integer', '@', 'The id of the PaymentAutoAllocateInstance.'],
    'created?': ['string', '@', 'The timestamp when the PaymentAutoAllocateInstance was created.'],
    'updated?': [
      'string',
      '@',
      'The timestamp when the PaymentAutoAllocateInstance was last updated.',
    ],
    'payment_auto_allocate_id?': [
      'number.integer',
      '@',
      'The ID of the payment auto allocate this instance belongs to.',
    ],
    'status?': [
      'string',
      '@',
      'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
    ],
    'error_message?': [
      'ErrorSchema[]',
      '@',
      'The error message, if the payment auto allocating failed.',
    ],
    'payment_batch?': ['PaymentBatchSchema', '@', 'The payment batch allocating all the payments.'],
    'payment_id?': [
      'number.integer',
      '@',
      'The ID of the payment that triggered the allocating of the payments.',
    ],
    'all_ginmon_transaction_order?': [
      'GinmonTransactionSchema[]',
      '@',
      'All Ginmon transaction orders executed with this instance.',
    ],
  },
}).export().PaymentAutoAllocateInstanceSchema

export type PaymentAutoAllocateInstanceSchema = typeof PaymentAutoAllocateInstanceSchema.infer

export const PaymentBatchSchema = scope({
  AmountSchema: AmountSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  AttachmentMonetaryAccountPaymentSchema: AttachmentMonetaryAccountPaymentSchema,
  PaymentArrivalExpectedSchema: PaymentArrivalExpectedSchema,
  AddressSchema: AddressSchema,
  GeolocationSchema: GeolocationSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  PaymentSuspendedOutgoingSchema: PaymentSuspendedOutgoingSchema,
  PaymentFeeSchema: PaymentFeeSchema,
  ErrorSchema: ErrorSchema,
  GinmonTransactionSchema: GinmonTransactionSchema,
  PaymentSchema: {
    'amount?': [
      'AmountSchema',
      '@',
      'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
    ],
    'description?': [
      'string',
      '@',
      'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
    ],
    'attachment?': [
      'AttachmentMonetaryAccountPaymentSchema[]',
      '@',
      'The Attachments attached to the Payment.',
    ],
    'merchant_reference?': [
      'string',
      '@',
      'Optional data included with the Payment specific to the merchant.',
    ],
    'allow_bunqto?': ['boolean', '@', 'Whether or not sending a bunq.to payment is allowed.'],
    'id?': ['number.integer', '@', 'The id of the created Payment.'],
    'created?': ['string', '@', 'The timestamp when the Payment was done.'],
    'updated?': [
      'string',
      '@',
      'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
    ],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
    ],
    'type?': [
      'string',
      '@',
      'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
    ],
    'sub_type?': [
      'string',
      '@',
      'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
    ],
    'payment_arrival_expected?': [
      'PaymentArrivalExpectedSchema',
      '@',
      'Information about the expected arrival of the payment.',
    ],
    'bunqto_status?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_sub_status?': ['string', '@', 'The sub status of the bunq.to payment.'],
    'bunqto_share_url?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_expiry?': ['string', '@', 'When bunq.to payment is about to expire.'],
    'bunqto_time_responded?': [
      'string',
      '@',
      'The timestamp of when the bunq.to payment was responded to.',
    ],
    'batch_id?': [
      'number.integer',
      '@',
      'The id of the PaymentBatch if this Payment was part of one.',
    ],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the JobScheduled if the Payment was scheduled.',
    ],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'A shipping Address provided with the Payment, currently unused.',
    ],
    'address_billing?': [
      'AddressSchema',
      '@',
      'A billing Address provided with the Payment, currently unused.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The Geolocation where the Payment was done from.'],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'balance_after_mutation?': [
      'AmountSchema',
      '@',
      'The new balance of the monetary account after the mutation.',
    ],
    'payment_auto_allocate_instance?': [
      'PaymentAutoAllocateInstanceSchema',
      '@',
      'A reference to the PaymentAutoAllocateInstance if it exists.',
    ],
    'payment_suspended_outgoing?': [
      'PaymentSuspendedOutgoingSchema',
      '@',
      'A reference to the PaymentSuspendedOutgoing if it exists.',
    ],
    'payment_fee?': ['PaymentFeeSchema', '@', 'Incurred fee for the payment.'],
  },
  PaymentBatchAnchoredPaymentSchema: { 'Payment?': ['PaymentSchema[]', '@', ''] },
  PaymentBatchSchema: {
    'payments?': [
      'PaymentBatchAnchoredPaymentSchema',
      '@',
      'The list of mutations that were made.',
    ],
  },
  PaymentAutoAllocateInstanceSchema: {
    'id?': ['number.integer', '@', 'The id of the PaymentAutoAllocateInstance.'],
    'created?': ['string', '@', 'The timestamp when the PaymentAutoAllocateInstance was created.'],
    'updated?': [
      'string',
      '@',
      'The timestamp when the PaymentAutoAllocateInstance was last updated.',
    ],
    'payment_auto_allocate_id?': [
      'number.integer',
      '@',
      'The ID of the payment auto allocate this instance belongs to.',
    ],
    'status?': [
      'string',
      '@',
      'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
    ],
    'error_message?': [
      'ErrorSchema[]',
      '@',
      'The error message, if the payment auto allocating failed.',
    ],
    'payment_batch?': ['PaymentBatchSchema', '@', 'The payment batch allocating all the payments.'],
    'payment_id?': [
      'number.integer',
      '@',
      'The ID of the payment that triggered the allocating of the payments.',
    ],
    'all_ginmon_transaction_order?': [
      'GinmonTransactionSchema[]',
      '@',
      'All Ginmon transaction orders executed with this instance.',
    ],
  },
}).export().PaymentBatchSchema

export type PaymentBatchSchema = typeof PaymentBatchSchema.infer

export const PaymentBatchAnchoredPaymentSchema = scope({
  AmountSchema: AmountSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  AttachmentMonetaryAccountPaymentSchema: AttachmentMonetaryAccountPaymentSchema,
  PaymentArrivalExpectedSchema: PaymentArrivalExpectedSchema,
  AddressSchema: AddressSchema,
  GeolocationSchema: GeolocationSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  PaymentSuspendedOutgoingSchema: PaymentSuspendedOutgoingSchema,
  PaymentFeeSchema: PaymentFeeSchema,
  ErrorSchema: ErrorSchema,
  GinmonTransactionSchema: GinmonTransactionSchema,
  PaymentSchema: {
    'amount?': [
      'AmountSchema',
      '@',
      'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
    ],
    'description?': [
      'string',
      '@',
      'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
    ],
    'attachment?': [
      'AttachmentMonetaryAccountPaymentSchema[]',
      '@',
      'The Attachments attached to the Payment.',
    ],
    'merchant_reference?': [
      'string',
      '@',
      'Optional data included with the Payment specific to the merchant.',
    ],
    'allow_bunqto?': ['boolean', '@', 'Whether or not sending a bunq.to payment is allowed.'],
    'id?': ['number.integer', '@', 'The id of the created Payment.'],
    'created?': ['string', '@', 'The timestamp when the Payment was done.'],
    'updated?': [
      'string',
      '@',
      'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
    ],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
    ],
    'type?': [
      'string',
      '@',
      'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
    ],
    'sub_type?': [
      'string',
      '@',
      'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
    ],
    'payment_arrival_expected?': [
      'PaymentArrivalExpectedSchema',
      '@',
      'Information about the expected arrival of the payment.',
    ],
    'bunqto_status?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_sub_status?': ['string', '@', 'The sub status of the bunq.to payment.'],
    'bunqto_share_url?': ['string', '@', 'The status of the bunq.to payment.'],
    'bunqto_expiry?': ['string', '@', 'When bunq.to payment is about to expire.'],
    'bunqto_time_responded?': [
      'string',
      '@',
      'The timestamp of when the bunq.to payment was responded to.',
    ],
    'batch_id?': [
      'number.integer',
      '@',
      'The id of the PaymentBatch if this Payment was part of one.',
    ],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the JobScheduled if the Payment was scheduled.',
    ],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'A shipping Address provided with the Payment, currently unused.',
    ],
    'address_billing?': [
      'AddressSchema',
      '@',
      'A billing Address provided with the Payment, currently unused.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The Geolocation where the Payment was done from.'],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'balance_after_mutation?': [
      'AmountSchema',
      '@',
      'The new balance of the monetary account after the mutation.',
    ],
    'payment_auto_allocate_instance?': [
      'PaymentAutoAllocateInstanceSchema',
      '@',
      'A reference to the PaymentAutoAllocateInstance if it exists.',
    ],
    'payment_suspended_outgoing?': [
      'PaymentSuspendedOutgoingSchema',
      '@',
      'A reference to the PaymentSuspendedOutgoing if it exists.',
    ],
    'payment_fee?': ['PaymentFeeSchema', '@', 'Incurred fee for the payment.'],
  },
  PaymentBatchAnchoredPaymentSchema: { 'Payment?': ['PaymentSchema[]', '@', ''] },
  PaymentBatchSchema: {
    'payments?': [
      'PaymentBatchAnchoredPaymentSchema',
      '@',
      'The list of mutations that were made.',
    ],
  },
  PaymentAutoAllocateInstanceSchema: {
    'id?': ['number.integer', '@', 'The id of the PaymentAutoAllocateInstance.'],
    'created?': ['string', '@', 'The timestamp when the PaymentAutoAllocateInstance was created.'],
    'updated?': [
      'string',
      '@',
      'The timestamp when the PaymentAutoAllocateInstance was last updated.',
    ],
    'payment_auto_allocate_id?': [
      'number.integer',
      '@',
      'The ID of the payment auto allocate this instance belongs to.',
    ],
    'status?': [
      'string',
      '@',
      'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
    ],
    'error_message?': [
      'ErrorSchema[]',
      '@',
      'The error message, if the payment auto allocating failed.',
    ],
    'payment_batch?': ['PaymentBatchSchema', '@', 'The payment batch allocating all the payments.'],
    'payment_id?': [
      'number.integer',
      '@',
      'The ID of the payment that triggered the allocating of the payments.',
    ],
    'all_ginmon_transaction_order?': [
      'GinmonTransactionSchema[]',
      '@',
      'All Ginmon transaction orders executed with this instance.',
    ],
  },
}).export().PaymentBatchAnchoredPaymentSchema

export type PaymentBatchAnchoredPaymentSchema = typeof PaymentBatchAnchoredPaymentSchema.infer

export const BankSwitchServiceNetherlandsIncomingPaymentSchema = type({
  'bank_switch_service?': BankSwitchServiceNetherlandsIncomingSchema.describe(
    'The bank switch service details.',
  ),
  'payment?': PaymentSchema.describe('The payment made using bank switch service.'),
})

export type BankSwitchServiceNetherlandsIncomingPaymentSchema =
  typeof BankSwitchServiceNetherlandsIncomingPaymentSchema.infer

export const BankSwitchServiceNetherlandsIncomingPaymentReadSchema = type({
  'bank_switch_service?': BankSwitchServiceNetherlandsIncomingSchema.describe(
    'The bank switch service details.',
  ),
  'payment?': PaymentSchema.describe('The payment made using bank switch service.'),
})

export type BankSwitchServiceNetherlandsIncomingPaymentReadSchema =
  typeof BankSwitchServiceNetherlandsIncomingPaymentReadSchema.infer

export const BillingContractSubscriptionSchema = type({
  'subscription_type?': type('string').describe(
    'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
  ),
  'id?': type('number.integer').describe('The id of the billing contract.'),
  'created?': type('string').describe('The timestamp when the billing contract was made.'),
  'updated?': type('string').describe('The timestamp when the billing contract was last updated.'),
  'contract_date_start?': type('string').describe(
    'The date from when the billing contract is valid.',
  ),
  'contract_date_end?': type('string').describe(
    'The date until when the billing contract is valid.',
  ),
  'contract_version?': type('number.integer').describe('The version of the billing contract.'),
  'subscription_type_downgrade?': type('string').describe(
    'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
  ),
  'status?': type('string').describe('The subscription status.'),
  'sub_status?': type('string').describe('The subscription substatus.'),
})

export type BillingContractSubscriptionSchema = typeof BillingContractSubscriptionSchema.infer

export const BillingContractSubscriptionListingSchema = type({
  'id?': type('number.integer').describe('The id of the billing contract.'),
  'created?': type('string').describe('The timestamp when the billing contract was made.'),
  'updated?': type('string').describe('The timestamp when the billing contract was last updated.'),
  'contract_date_start?': type('string').describe(
    'The date from when the billing contract is valid.',
  ),
  'contract_date_end?': type('string').describe(
    'The date until when the billing contract is valid.',
  ),
  'contract_version?': type('number.integer').describe('The version of the billing contract.'),
  'subscription_type?': type('string').describe(
    'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
  ),
  'subscription_type_downgrade?': type('string').describe(
    'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
  ),
  'status?': type('string').describe('The subscription status.'),
  'sub_status?': type('string').describe('The subscription substatus.'),
})

export type BillingContractSubscriptionListingSchema =
  typeof BillingContractSubscriptionListingSchema.infer

export const BirdeeInvestmentPortfolioGoalSchema = type({
  'amount_target?': AmountSchema.describe('The investment goal amount.'),
  'time_end?': type('string').describe('The investment goal end time.'),
})

export type BirdeeInvestmentPortfolioGoalSchema = typeof BirdeeInvestmentPortfolioGoalSchema.infer

export const BirdeeInvestmentPortfolioBalanceSchema = type({
  'amount_available?': AmountSchema.describe(
    'The current valuation of the portfolio, minus any amount pending withdrawal.',
  ),
  'amount_deposit_total?': AmountSchema.describe('The total amount deposited.'),
  'amount_withdrawal_total?': AmountSchema.describe('The total amount withdrawn.'),
  'amount_fee_total?': AmountSchema.describe('The total fee amount.'),
  'amount_profit?': AmountSchema.describe(
    'The difference between the netto deposited amount and the current valuation.',
  ),
  'amount_deposit_pending?': AmountSchema.describe(
    "The amount that's sent to Birdee, but pending investment on the portfolio.",
  ),
  'amount_withdrawal_pending?': AmountSchema.describe(
    "The amount that's sent to Birdee, but pending withdrawal.",
  ),
})

export type BirdeeInvestmentPortfolioBalanceSchema =
  typeof BirdeeInvestmentPortfolioBalanceSchema.infer

export const BirdeePortfolioAllocationSchema = type({
  'instrument_currency?': type('string').describe('Currency of the instrument.'),
  'instrument_asset_class?': type('string').describe('Asset Class of the instrument.'),
  'instrument_asset_class_name?': type('string').describe('Name of the asset class.'),
  'instrument_isin?': type('string').describe('ISIN code of the instrument.'),
  'instrument_name?': type('string').describe('Name of the instrument.'),
  'instrument_region_name?': type('string').describe(
    'Name of the geographical region covered by the instrument',
  ),
  'instrument_key_information_document_uri?': type('string').describe(
    'Key Information Document of the instrument.',
  ),
  'weight?': type('string').describe('Weight of the financial instrument in the model portfolio.'),
  'quantity?': type('string').describe('Quantity of the financial instrument in the portfolio.'),
  'price?': type('string').describe('Unit price of the financial instrument.'),
  'amount?': type('string').describe(
    'Monetary amount of the financial instrument in the portfolio.',
  ),
})

export type BirdeePortfolioAllocationSchema = typeof BirdeePortfolioAllocationSchema.infer

export const BirdeeInvestmentPortfolioSchema = type({
  'risk_profile_type?': type('string').describe(
    'The type of risk profile associated with the portfolio.',
  ),
  'investment_theme?': type('string').describe('The investment theme.'),
  'name?': type('string').describe('The name associated with the investment portfolio.'),
  'goal?': BirdeeInvestmentPortfolioGoalSchema.describe('The investment goal.'),
  'status?': type('string').describe('Status of the portfolio.'),
  'number_of_strategy_change_annual_maximum?': type('number.integer').describe(
    'Maximum number of strategy changes in a year.',
  ),
  'number_of_strategy_change_annual_used?': type('number.integer').describe(
    'Maximum number of strategy changes used.',
  ),
  'external_identifier?': type('string').describe('The external identifier of the portfolio.'),
  'balance?': BirdeeInvestmentPortfolioBalanceSchema.describe('The investment portfolio balance.'),
  'allocations?': type(BirdeePortfolioAllocationSchema)
    .array()
    .describe('The allocations of the investment portfolio.'),
})

export type BirdeeInvestmentPortfolioSchema = typeof BirdeeInvestmentPortfolioSchema.infer

export const BunqMeMerchantAvailableSchema = type({
  'merchant_type?': type('string').describe('A merchant type supported by bunq.me.'),
  'available?': type('boolean').describe('Whether or not the merchant is available for the user.'),
})

export type BunqMeMerchantAvailableSchema = typeof BunqMeMerchantAvailableSchema.infer

export const BunqMeFundraiserProfileSchema = type({
  'pointer?': PointerSchema.describe(
    'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
  ),
  'color?': type('string').describe(
    'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
  ),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
  ),
  'description?': type('string').describe('The description of the bunq.me fundraiser profile.'),
  'attachment?': AttachmentPublicSchema.describe(
    'The attachment attached to the fundraiser profile.',
  ),
  'status?': type('string').describe(
    'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to when a payment is completed.',
  ),
  'invite_profile_name?': type('string').describe(
    'Provided if the user has enabled their invite link.',
  ),
  'merchant_available?': type(BunqMeMerchantAvailableSchema)
    .array()
    .describe('List of available merchants.'),
})

export type BunqMeFundraiserProfileSchema = typeof BunqMeFundraiserProfileSchema.infer

export const BunqMeFundraiserProfileUserListingSchema = type({
  'monetary_account_id?': type('number.integer').describe(
    'Id of the monetary account on which you want to receive bunq.me payments.',
  ),
  'owner_user_id?': type('number.integer').describe('Id of the user owning the profile.'),
  'color?': type('string').describe(
    'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
  ),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
  ),
  'description?': type('string').describe('The description of the bunq.me fundraiser profile.'),
  'attachment?': AttachmentPublicSchema.describe(
    'The attachment used for the background of the bunq.me fundraiser profile.',
  ),
  'pointer?': PointerSchema.describe(
    'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to when a payment is completed.',
  ),
  'status?': type('string').describe(
    'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
  ),
})

export type BunqMeFundraiserProfileUserListingSchema =
  typeof BunqMeFundraiserProfileUserListingSchema.infer

export const BunqMeFundraiserProfileUserReadSchema = type({
  'monetary_account_id?': type('number.integer').describe(
    'Id of the monetary account on which you want to receive bunq.me payments.',
  ),
  'owner_user_id?': type('number.integer').describe('Id of the user owning the profile.'),
  'color?': type('string').describe(
    'The color chosen for the bunq.me fundraiser profile in hexadecimal format.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
  ),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
  ),
  'description?': type('string').describe('The description of the bunq.me fundraiser profile.'),
  'attachment?': AttachmentPublicSchema.describe(
    'The attachment used for the background of the bunq.me fundraiser profile.',
  ),
  'pointer?': PointerSchema.describe(
    'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to when a payment is completed.',
  ),
  'status?': type('string').describe(
    'The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.',
  ),
})

export type BunqMeFundraiserProfileUserReadSchema =
  typeof BunqMeFundraiserProfileUserReadSchema.infer

export const BunqMeFundraiserResultSchema = type({
  'id?': type('number.integer').describe('The id of the bunq.me.'),
  'created?': type('string').describe('The timestamp when the bunq.me was created.'),
  'updated?': type('string').describe('The timestamp when the bunq.me was last updated.'),
  'bunqme_fundraiser_profile?': BunqMeFundraiserProfileSchema.describe(
    'The bunq.me fundraiser profile.',
  ),
  'payments?': type(PaymentSchema)
    .array()
    .describe('The list of payments, paid to the bunq.me fundraiser profile.'),
})

export type BunqMeFundraiserResultSchema = typeof BunqMeFundraiserResultSchema.infer

export const BunqMeFundraiserResultReadSchema = type({
  'id?': type('number.integer').describe('The id of the bunq.me.'),
  'created?': type('string').describe('The timestamp when the bunq.me was created.'),
  'updated?': type('string').describe('The timestamp when the bunq.me was last updated.'),
  'bunqme_fundraiser_profile?': BunqMeFundraiserProfileSchema.describe(
    'The bunq.me fundraiser profile.',
  ),
  'payments?': type(PaymentSchema)
    .array()
    .describe('The list of payments, paid to the bunq.me fundraiser profile.'),
})

export type BunqMeFundraiserResultReadSchema = typeof BunqMeFundraiserResultReadSchema.infer

export const BunqMeTabEntrySchema = type({
  'amount_inquired?': AmountSchema.describe('The requested Amount.'),
  'description?': type('string').describe(
    'The description for the bunq.me. Maximum 9000 characters.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to when a payment is completed.',
  ),
  'uuid?': type('string').describe('The uuid of the bunq.me.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
  ),
  'status?': type('string').describe(
    'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
  ),
  'merchant_available?': type(BunqMeMerchantAvailableSchema)
    .array()
    .describe('List of available merchants.'),
  'invite_profile_name?': type('string').describe(
    'Provided if the user has enabled their invite link.',
  ),
})

export type BunqMeTabEntrySchema = typeof BunqMeTabEntrySchema.infer

export const BunqMeTabSchema = type({
  bunqme_tab_entry: BunqMeTabEntrySchema.describe(
    'The bunq.me entry containing the payment information.',
  ),
  'status?': type('string').describe(
    'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
  ),
  'event_id?': type('number.integer').describe(
    "The ID of the related event if the bunqMeTab made by 'split' functionality.",
  ),
})

export type BunqMeTabSchema = typeof BunqMeTabSchema.infer

export const BunqMeTabCreateSchema = type({
  'id?': type('number.integer').describe('The id of the created bunq.me.'),
})

export type BunqMeTabCreateSchema = typeof BunqMeTabCreateSchema.infer

export const BunqMeTabResultInquirySchema = type({
  'payment?': PaymentSchema.describe('The payment made for the Tab.'),
  'bunq_me_tab_id?': type('number.integer').describe(
    'The Id of the bunq.me tab that this BunqMeTabResultInquiry belongs to.',
  ),
})

export type BunqMeTabResultInquirySchema = typeof BunqMeTabResultInquirySchema.infer

export const BunqMeTabListingSchema = type({
  'id?': type('number.integer').describe('The id of the created bunq.me.'),
  'created?': type('string').describe('The timestamp when the bunq.me was created.'),
  'updated?': type('string').describe('The timestamp when the bunq.me was last updated.'),
  'time_expiry?': type('string').describe(
    'The timestamp of when the bunq.me expired or will expire.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the bunq.me was sent from.',
  ),
  'status?': type('string').describe(
    'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
  ),
  'type?': type('string').describe('The type of the bunq.me Tab. Should be BUNQ_ME'),
  'alias_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
  ),
  'bunqme_tab_share_url?': type('string').describe('The url that points to the bunq.me page.'),
  'bunqme_tab_entry?': BunqMeTabEntrySchema.describe(
    'The bunq.me entry containing the payment information.',
  ),
  'bunqme_tab_entries?': type(BunqMeTabEntrySchema)
    .array()
    .describe('The bunq.me tab entries attached to this bunq.me Tab.'),
  'result_inquiries?': type(BunqMeTabResultInquirySchema)
    .array()
    .describe('The list of bunq.me result Inquiries successfully made and paid.'),
})

export type BunqMeTabListingSchema = typeof BunqMeTabListingSchema.infer

export const BunqMeTabReadSchema = type({
  'id?': type('number.integer').describe('The id of the created bunq.me.'),
  'created?': type('string').describe('The timestamp when the bunq.me was created.'),
  'updated?': type('string').describe('The timestamp when the bunq.me was last updated.'),
  'time_expiry?': type('string').describe(
    'The timestamp of when the bunq.me expired or will expire.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the bunq.me was sent from.',
  ),
  'status?': type('string').describe(
    'The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.',
  ),
  'type?': type('string').describe('The type of the bunq.me Tab. Should be BUNQ_ME'),
  'alias_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
  ),
  'bunqme_tab_share_url?': type('string').describe('The url that points to the bunq.me page.'),
  'bunqme_tab_entry?': BunqMeTabEntrySchema.describe(
    'The bunq.me entry containing the payment information.',
  ),
  'bunqme_tab_entries?': type(BunqMeTabEntrySchema)
    .array()
    .describe('The bunq.me tab entries attached to this bunq.me Tab.'),
  'result_inquiries?': type(BunqMeTabResultInquirySchema)
    .array()
    .describe('The list of bunq.me result Inquiries successfully made and paid.'),
})

export type BunqMeTabReadSchema = typeof BunqMeTabReadSchema.infer

export const BunqMeTabResultResponseSchema = type({
  'payment?': PaymentSchema.describe('The payment made for the bunq.me tab.'),
})

export type BunqMeTabResultResponseSchema = typeof BunqMeTabResultResponseSchema.infer

export const BunqMeTabResultResponseReadSchema = type({
  'payment?': PaymentSchema.describe('The payment made for the bunq.me tab.'),
})

export type BunqMeTabResultResponseReadSchema = typeof BunqMeTabResultResponseReadSchema.infer

export const BunqMeTabUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type BunqMeTabUpdateSchema = typeof BunqMeTabUpdateSchema.infer

export const CardCountryPermissionSchema = type({
  'country?': type('string').describe('The country to allow transactions in (e.g. NL, DE).'),
  'expiry_time?': type('string').describe('Expiry time of this rule.'),
  'id?': type('number.integer').describe('The id of the card country permission entry.'),
})

export type CardCountryPermissionSchema = typeof CardCountryPermissionSchema.infer

export const CardPinAssignmentSchema = type({
  'type?': type('string').describe('PIN type. Can be PRIMARY, SECONDARY or TERTIARY'),
  'routing_type?': type('string').describe('Routing type.'),
  'pin_code?': type('string').describe('The 4 digit PIN to be assigned to this account.'),
  'monetary_account_id?': type('number.integer').describe(
    'The ID of the monetary account to assign to this pin for the card.',
  ),
  'status?': type('string').describe('The status of the card pin assignment.'),
})

export type CardPinAssignmentSchema = typeof CardPinAssignmentSchema.infer

export const CardPrimaryAccountNumberSchema = type({
  'id?': type('number.integer').describe('The ID for this Virtual PAN.'),
  'description?': type('string').describe('The description for this PAN.'),
  'status?': type('string').describe('The status for this PAN, only for Online Cards.'),
  'monetary_account_id?': type('number.integer').describe(
    'The ID of the monetary account to assign to this PAN, only for Online Cards.',
  ),
  'uuid?': type('string').describe('The UUID for this Virtual PAN.'),
  'four_digit?': type('string').describe('The last four digits of the PAN.'),
  'type?': type('string').describe('The type of the PAN.'),
})

export type CardPrimaryAccountNumberSchema = typeof CardPrimaryAccountNumberSchema.infer

export const CardSchema = type({
  'pin_code?': type('string').describe(
    'The plaintext pin code. Requests require encryption to be enabled.',
  ),
  'activation_code?': type('string').describe(
    'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
  ),
  'status?': type('string').describe(
    'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
  ),
  'order_status?': type('string').describe(
    'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
  ),
  'card_limit?': AmountSchema.describe('The spending limit for the card.'),
  'card_limit_atm?': AmountSchema.describe('The ATM spending limit for the card.'),
  'country_permission?': type(CardCountryPermissionSchema)
    .array()
    .describe('The countries for which to grant (temporary) permissions to use the card.'),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'primary_account_numbers?': type(CardPrimaryAccountNumberSchema)
    .array()
    .describe('Array of PANs and their attributes.'),
  'monetary_account_id_fallback?': type('number.integer').describe(
    'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
  ),
  'preferred_name_on_card?': type('string').describe(
    "The user's preferred name as it will be on the card.",
  ),
  'second_line?': type('string').describe('The second line of text on the card'),
  'cancellation_reason?': type('string').describe('The reason for card cancellation.'),
})

export type CardSchema = typeof CardSchema.infer

export const CardBatchEntrySchema = type({
  id: type('number.integer').describe('The ID of the card that needs to be updated.'),
  'status?': type('string').describe(
    'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
  ),
  'card_limit?': AmountSchema.describe('The spending limit for the card.'),
  'card_limit_atm?': AmountSchema.describe('The ATM spending limit for the card.'),
  'country_permission?': type(CardCountryPermissionSchema)
    .array()
    .describe('The countries for which to grant (temporary) permissions to use the card.'),
  'monetary_account_id_fallback?': type('number.integer').describe(
    'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
  ),
})

export type CardBatchEntrySchema = typeof CardBatchEntrySchema.infer

export const CardBatchSchema = type({
  cards: type(CardBatchEntrySchema).array().describe('The cards that need to be updated.'),
})

export type CardBatchSchema = typeof CardBatchSchema.infer

export const CardBatchCreateSchema = type({
  'updated_card_ids?': type(BunqIdSchema)
    .array()
    .describe('The ids of the cards that have been updated.'),
})

export type CardBatchCreateSchema = typeof CardBatchCreateSchema.infer

export const CardBatchReplaceEntrySchema = type({
  id: type('number.integer').describe('The ID of the card that needs to be replaced.'),
  'name_on_card?': type('string').describe(
    "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
  ),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'second_line?': type('string').describe('The second line on the card.'),
})

export type CardBatchReplaceEntrySchema = typeof CardBatchReplaceEntrySchema.infer

export const CardBatchReplaceSchema = type({
  cards: type(CardBatchReplaceEntrySchema).array().describe('The cards that need to be replaced.'),
})

export type CardBatchReplaceSchema = typeof CardBatchReplaceSchema.infer

export const CardBatchReplaceCreateSchema = type({
  'updated_card_ids?': type(BunqIdSchema)
    .array()
    .describe('The ids of the cards that have been replaced.'),
})

export type CardBatchReplaceCreateSchema = typeof CardBatchReplaceCreateSchema.infer

export const CardCreditSchema = type({
  'first_line?': type('string').describe(
    'The first line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
  ),
  second_line: type('string').describe(
    'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
  ),
  name_on_card: type('string').describe(
    "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
  ),
  'preferred_name_on_card?': type('string').describe(
    "The user's preferred name that can be put on the card.",
  ),
  'alias?': PointerSchema.describe(
    'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
  ),
  type: type('string').describe('The type of card to order. Can be MASTERCARD.'),
  product_type: type('string').describe('The product type of the card to order.'),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'monetary_account_id_fallback?': type('number.integer').describe(
    'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
  ),
  'order_status?': type('string').describe(
    'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
  ),
})

export type CardCreditSchema = typeof CardCreditSchema.infer

export const CardCreditCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CardCreditCreateSchema = typeof CardCreditCreateSchema.infer

export const CardDebitSchema = type({
  second_line: type('string').describe(
    'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
  ),
  name_on_card: type('string').describe(
    "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
  ),
  'preferred_name_on_card?': type('string').describe(
    "The user's preferred name that can be put on the card.",
  ),
  'alias?': PointerSchema.describe(
    'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
  ),
  type: type('string').describe('The type of card to order. Can be MAESTRO or MASTERCARD.'),
  product_type: type('string').describe('The product type of the card to order.'),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'monetary_account_id_fallback?': type('number.integer').describe(
    'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
  ),
  'order_status?': type('string').describe(
    'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
  ),
})

export type CardDebitSchema = typeof CardDebitSchema.infer

export const CardDebitCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CardDebitCreateSchema = typeof CardDebitCreateSchema.infer

export const CardGeneratedCvc2Schema = type({
  'type?': type('string').describe('The type of generated cvc2. Can be STATIC or GENERATED.'),
})

export type CardGeneratedCvc2Schema = typeof CardGeneratedCvc2Schema.infer

export const CardGeneratedCvc2CreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CardGeneratedCvc2CreateSchema = typeof CardGeneratedCvc2CreateSchema.infer

export const CardGeneratedCvc2ListingSchema = type({
  'id?': type('number.integer').describe('The id of the cvc code.'),
  'created?': type('string').describe("The timestamp of the cvc code's creation."),
  'updated?': type('string').describe("The timestamp of the cvc code's last update."),
  'type?': type('string').describe('The type of generated cvc2. Can be STATIC or GENERATED.'),
  'cvc2?': type('string').describe('The cvc2 code.'),
  'status?': type('string').describe(
    'The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.',
  ),
  'expiry_time?': type('string').describe('Expiry time of the cvc2.'),
})

export type CardGeneratedCvc2ListingSchema = typeof CardGeneratedCvc2ListingSchema.infer

export const CardGeneratedCvc2ReadSchema = type({
  'id?': type('number.integer').describe('The id of the cvc code.'),
  'created?': type('string').describe("The timestamp of the cvc code's creation."),
  'updated?': type('string').describe("The timestamp of the cvc code's last update."),
  'type?': type('string').describe('The type of generated cvc2. Can be STATIC or GENERATED.'),
  'cvc2?': type('string').describe('The cvc2 code.'),
  'status?': type('string').describe(
    'The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.',
  ),
  'expiry_time?': type('string').describe('Expiry time of the cvc2.'),
})

export type CardGeneratedCvc2ReadSchema = typeof CardGeneratedCvc2ReadSchema.infer

export const CardGeneratedCvc2UpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CardGeneratedCvc2UpdateSchema = typeof CardGeneratedCvc2UpdateSchema.infer

export const IssuerSchema = type({
  'bic?': type('string').describe('The BIC code.'),
  'name?': type('string').describe('The name of the bank.'),
})

export type IssuerSchema = typeof IssuerSchema.infer

export const MonetaryAccountProfileFillSchema = type({
  'status?': type('string').describe('The status of the profile.'),
  'balance_preferred?': AmountSchema.describe('The goal balance.'),
  'balance_threshold_low?': AmountSchema.describe('The low threshold balance.'),
  'issuer?': IssuerSchema.describe(
    'The bank the fill is supposed to happen from, with BIC and bank name.',
  ),
})

export type MonetaryAccountProfileFillSchema = typeof MonetaryAccountProfileFillSchema.infer

export const MonetaryAccountProfileDrainSchema = type({
  'status?': type('string').describe('The status of the profile.'),
  'balance_preferred?': AmountSchema.describe('The goal balance.'),
  'balance_threshold_high?': AmountSchema.describe('The high threshold balance.'),
  'savings_account_alias?': LabelMonetaryAccountSchema.describe('The savings monetary account.'),
})

export type MonetaryAccountProfileDrainSchema = typeof MonetaryAccountProfileDrainSchema.infer

export const MonetaryAccountProfileSchema = type({
  'profile_fill?': MonetaryAccountProfileFillSchema.describe(
    'The profile settings for triggering the fill of a monetary account.',
  ),
  'profile_drain?': MonetaryAccountProfileDrainSchema.describe(
    'The profile settings for moving excesses to a savings account',
  ),
})

export type MonetaryAccountProfileSchema = typeof MonetaryAccountProfileSchema.infer

export const MonetaryAccountSettingSchema = type({
  'color?': type('string').describe('The color chosen for the MonetaryAccount.'),
  'icon?': type('string').describe('The icon chosen for the MonetaryAccount.'),
  'default_avatar_status?': type('string').describe(
    'The status of the avatar. Can be either AVATAR_DEFAULT, AVATAR_CUSTOM or AVATAR_UNDETERMINED.',
  ),
  'restriction_chat?': type('string').describe(
    'The chat restriction. Possible values are ALLOW_INCOMING or BLOCK_INCOMING',
  ),
  'sdd_expiration_action?': type('string').describe(
    'The preference for this monetary account on whether to automatically accept or reject expiring SDDs.',
  ),
})

export type MonetaryAccountSettingSchema = typeof MonetaryAccountSettingSchema.infer

export const MonetaryAccountBudgetSchema = type({
  all_category: type('string[]').describe(
    'DEPRECATED. The list of categories on which the user wants to set the budget.',
  ),
  amount: AmountSchema.describe('DEPRECATED. The amount for the budget.'),
  recurrence_type: type('string').describe(
    'DEPRECATED. The recurrence type for the automatic top-up.',
  ),
  monetary_account_source_funding_id: type('number.integer').describe(
    "DEPRECATED. The monetary account's ID from/to which the missing/exceeding funds will be transferred.",
  ),
  'payment_day_of_month?': type('number.integer').describe(
    'DEPRECATED. The day of the month for the automatic top-up.',
  ),
})

export type MonetaryAccountBudgetSchema = typeof MonetaryAccountBudgetSchema.infer

export const ShareDetailPaymentSchema = type({
  'make_payments?': type('boolean').describe(
    'If set to true, the invited user will be able to make payments from the shared account.',
  ),
  'make_draft_payments?': type('boolean').describe(
    'If set to true, the invited user will be able to make draft payments from the shared account.',
  ),
  'view_balance?': type('boolean').describe(
    'If set to true, the invited user will be able to view the account balance.',
  ),
  'view_old_events?': type('boolean').describe(
    'If set to true, the invited user will be able to view events from before the share was active.',
  ),
  'view_new_events?': type('boolean').describe(
    'If set to true, the invited user will be able to view events starting from the time the share became active.',
  ),
})

export type ShareDetailPaymentSchema = typeof ShareDetailPaymentSchema.infer

export const ShareDetailReadOnlySchema = type({
  'view_balance?': type('boolean').describe(
    'If set to true, the invited user will be able to view the account balance.',
  ),
  'view_old_events?': type('boolean').describe(
    'If set to true, the invited user will be able to view events from before the share was active.',
  ),
  'view_new_events?': type('boolean').describe(
    'If set to true, the invited user will be able to view events starting from the time the share became active.',
  ),
})

export type ShareDetailReadOnlySchema = typeof ShareDetailReadOnlySchema.infer

export const ShareDetailDraftPaymentSchema = type({
  'make_draft_payments?': type('boolean').describe(
    'If set to true, the invited user will be able to make draft payments from the shared account.',
  ),
  'view_balance?': type('boolean').describe(
    'If set to true, the invited user will be able to view the account balance.',
  ),
  'view_old_events?': type('boolean').describe(
    'If set to true, the invited user will be able to view events from before the share was active.',
  ),
  'view_new_events?': type('boolean').describe(
    'If set to true, the invited user will be able to view events starting from the time the share became active.',
  ),
})

export type ShareDetailDraftPaymentSchema = typeof ShareDetailDraftPaymentSchema.infer

export const ShareDetailSchema = type({
  'payment?': ShareDetailPaymentSchema.describe(
    "The share details for a payment share. In the response 'payment' is replaced by 'ShareDetailPayment'.",
  ),
  'read_only?': ShareDetailReadOnlySchema.describe(
    "The share details for viewing a share. In the response 'read_only' is replaced by 'ShareDetailReadOnly'.",
  ),
  'draft_payment?': ShareDetailDraftPaymentSchema.describe(
    "The share details for a draft payment share. In the response 'draft_payment' is replaced by 'ShareDetailDraftPayment'.",
  ),
})

export type ShareDetailSchema = typeof ShareDetailSchema.infer

export const CompanyEmployeeSettingAdyenCardTransactionSchema = type({
  pointer_counter_user: PointerSchema.describe(
    'The pointer to the employee for which you want to create a card.',
  ),
  'status?': type('string').describe('Whether the user is allowed to use Tap to Pay.'),
  'monetary_account_payout_id?': type('number.integer').describe(
    'The ID of the monetary account where Tap to Pay transactions should be paid out to.',
  ),
})

export type CompanyEmployeeSettingAdyenCardTransactionSchema =
  typeof CompanyEmployeeSettingAdyenCardTransactionSchema.infer

export const CompanyEmployeeCardSchema = type({
  pointer_counter_user: PointerSchema.describe(
    'The pointer to the employee for which you want to create a card.',
  ),
  pointer_monetary_account: PointerSchema.describe(
    'The pointer to the monetary account that will be connected at first with the card.',
  ),
  type: type('string').describe('The type of card to order.'),
  product_type: type('string').describe('The product type of the card to order.'),
  'company_name_on_card?': type('string').describe(
    'The name of the company that should be displayed on the card.',
  ),
  'employee_name_on_card?': type('string').describe(
    'The name of the employee that should be displayed on the card.',
  ),
  'employee_preferred_name_on_card?': type('string').describe(
    "The user's preferred name as it will be on the card.",
  ),
  'amount_limit_monthly?': AmountSchema.describe(
    'The monthly spending limit for this employee on the card.',
  ),
  'status?': type('string').describe('The status of the employee card.'),
  'card?': CardSchema.describe('The actual card.'),
  'amount_spent_monthly?': AmountSchema.describe(
    'The monthly spend for this employee on the card.',
  ),
  'number_of_company_employee_card_receipt_pending?': type('number.integer').describe(
    'The number of transactions that still need a receipt.',
  ),
})

export type CompanyEmployeeCardSchema = typeof CompanyEmployeeCardSchema.infer

export const RelationUserSchema = type({
  'user_id?': type('string').describe("The user's ID."),
  'counter_user_id?': type('string').describe("The counter user's ID."),
  'label_user?': LabelUserSchema.describe("The user's label."),
  'counter_label_user?': LabelUserSchema.describe("The counter user's label."),
  'relationship?': type('string').describe('The requested relation type.'),
  'status?': type('string').describe("The request's status, only for UPDATE."),
  'user_status?': type('string').describe('The account status of a user'),
  'counter_user_status?': type('string').describe('The account status of a user'),
  'company_employee_setting_adyen_card_transaction?':
    CompanyEmployeeSettingAdyenCardTransactionSchema.describe(
      'Tap to Pay settings for the company employee.',
    ),
  'all_company_employee_card?': type(CompanyEmployeeCardSchema)
    .array()
    .describe('Cards accessible by the company employee'),
})

export type RelationUserSchema = typeof RelationUserSchema.infer

export const ShareInviteMonetaryAccountResponseSchema = type({
  'status?': type('string').describe('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
  'card_id?': type('number.integer').describe(
    'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
  ),
  'id?': type('number.integer').describe('The id of the ShareInviteBankResponse.'),
  'created?': type('string').describe('The timestamp of the ShareInviteBankResponse creation.'),
  'updated?': type('string').describe('The timestamp of the ShareInviteBankResponse last update.'),
  'counter_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account and user who created the share.',
  ),
  'user_alias_cancelled?': LabelUserSchema.describe(
    'The user who cancelled the share if it has been revoked or rejected.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
  ),
  'draft_share_invite_bank_id?': type('number.integer').describe(
    'The id of the draft share invite bank.',
  ),
  'share_detail?': ShareDetailSchema.describe('The share details.'),
  'access_type?': type('string').describe(
    'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
  ),
  'relation_user?': RelationUserSchema.describe('All of the relation users towards this MA.'),
  'share_type?': type('string').describe('The share type, either STANDARD or MUTUAL.'),
  'start_date?': type('string').describe('The start date of this share.'),
  'end_date?': type('string').describe('The expiration date of this share.'),
  'description?': type('string').describe(
    'The description of this share. It is basically the monetary account description.',
  ),
})

export type ShareInviteMonetaryAccountResponseSchema =
  typeof ShareInviteMonetaryAccountResponseSchema.infer

export const FulfillmentSchema = type({
  'type?': type('string').describe('Type of the information fulfillment.'),
  'reason?': type('string').describe('The reason why this fulfillment is requested.'),
  'reason_translated?': type('string').describe(
    'The translated reason why this fulfillment is requested.',
  ),
  'status?': type('string').describe('Status of this fulfillment.'),
  'time_mandatory?': type('string').describe(
    'Time when the information fulfillment becomes mandatory.',
  ),
  'user_id?': type('number.integer').describe('The user id this fulfillment is required for.'),
  'all_status_allowed?': type('string[]').describe('The allowed statusses for this fulfillment.'),
})

export type FulfillmentSchema = typeof FulfillmentSchema.infer

export const CoOwnerSchema = type({
  'alias?': LabelUserSchema.describe('The Alias of the co-owner.'),
  'status?': type('string').describe('Can be: ACCEPTED, REJECTED, PENDING or REVOKED'),
})

export type CoOwnerSchema = typeof CoOwnerSchema.infer

export const CoOwnerInviteResponseSchema = type({
  'status?': type('string').describe(
    "The status of the invite. Can be PENDING, REVOKED (the user deletes the share inquiry before it's accepted) or ACCEPTED",
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account and user who get the invite for the joint account.',
  ),
  'counter_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account and user who created the joint account.',
  ),
  'monetary_account_id?': type('number.integer').describe('The ID of the monetaryAccount'),
  'monetary_account_type?': type('string').describe('The extension type of the monetaryAccount'),
  'freeze_status?': type('string').describe('The freeze_status of the invite.'),
  'label_freeze_user?': LabelUserSchema.describe(
    'The label of the user that froze the coowner invite (if frozen).',
  ),
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
})

export type CoOwnerInviteResponseSchema = typeof CoOwnerInviteResponseSchema.infer

export const OpenBankingProviderBankSchema = type({
  'account_information_service_status?': type('string').describe(
    'Whether we support Open Banking budgeting using the bank provider.',
  ),
  'payment_information_service_status?': type('string').describe(
    'Whether we support top ups using the bank provider.',
  ),
  'name?': type('string').describe('The name of the bank provider.'),
  'aiia_provider_id?': type('string').describe('The external identifier for this bank.'),
  'country?': type('string').describe('Country of provider'),
  'all_payment_method_allowed_sepa?': type('string[]').describe(
    'All payment methods allowed for Sepa payments.',
  ),
  'all_payment_method_allowed_domestic?': type('string[]').describe(
    'All payment methods allowed for Domestic payments.',
  ),
  'audience_business_status?': type('boolean').describe(
    'Whether business banking is supported by the provider.',
  ),
  'audience_private_status?': type('boolean').describe(
    'Whether personal banking is supported by the provider.',
  ),
  'avatar?': AvatarSchema.describe('The avatar of the bank.'),
})

export type OpenBankingProviderBankSchema = typeof OpenBankingProviderBankSchema.infer

export const OpenBankingAccountSchema = type({
  'status?': type('string').describe('The status of this account.'),
  'iban?': type('string').describe('The iban of this account.'),
  'time_synced_last?': type('string').describe(
    'The timestamp of the last time the account was synced with our open banking partner.',
  ),
  'provider_bank?': OpenBankingProviderBankSchema.describe(
    'The bank provider the account comes from.',
  ),
  'balance_booked?': AmountSchema.describe('The booked balance of the account.'),
  'balance_available?': AmountSchema.describe(
    'The available balance of the account, if provided by the other bank.',
  ),
})

export type OpenBankingAccountSchema = typeof OpenBankingAccountSchema.infer

export const MonetaryAccountLightSchema = type({
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountLight as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountLight. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountLight. Defaults to 1000 EUR. Currency must match the MonetaryAccountLight's currency. Limited to 10000 EUR.",
  ),
  'avatar_uuid?': type('string').describe('The UUID of the Avatar of the MonetaryAccountLight.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountLight. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountLight providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountLight.'),
  'id?': type('number.integer').describe('The id of the MonetaryAccountLight.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountLight's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountLight's last update."),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountLight.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountLight.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountLight.'),
  'public_uuid?': type('string').describe("The MonetaryAccountLight's public UUID."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountLight.',
  ),
  'balance_maximum?': AmountSchema.describe(
    'The maximum balance Amount of the MonetaryAccountLight.',
  ),
  'budget_month_used?': AmountSchema.describe('The amount of the monthly budget used.'),
  'budget_month_maximum?': AmountSchema.describe('The total amount of the monthly budget.'),
  'budget_year_used?': AmountSchema.describe('The amount of the yearly budget used.'),
  'budget_year_maximum?': AmountSchema.describe('The total amount of the yearly budget.'),
  'budget_withdrawal_year_used?': AmountSchema.describe(
    'The amount of the yearly withdrawal budget used.',
  ),
  'budget_withdrawal_year_maximum?': AmountSchema.describe(
    'The total amount of the yearly withdrawal budget.',
  ),
})

export type MonetaryAccountLightSchema = typeof MonetaryAccountLightSchema.infer

export const MonetaryAccountBankSchema = type({
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
  ),
  'avatar_uuid?': type('string').describe('The UUID of the Avatar of the MonetaryAccountBank.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
  ),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountBank.'),
  'country_iban?': type('string').describe('The country of the monetary account IBAN.'),
  'id?': type('number.integer').describe('The id of the MonetaryAccountBank.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountBank's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountBank's last update."),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountBank.'),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountBank.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountBank.'),
  'public_uuid?': type('string').describe("The MonetaryAccountBank's public UUID."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountBank.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
})

export type MonetaryAccountBankSchema = typeof MonetaryAccountBankSchema.infer

export const MonetaryAccountExternalSchema = type({
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
  ),
  'service?': type('string').describe(
    'The external service the Monetary Account is connected with.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
  ),
  'avatar_uuid?': type('string').describe('The UUID of the Avatar of the MonetaryAccountExternal.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
  ),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountExternal.'),
  'id?': type('number.integer').describe('The id of the MonetaryAccountExternal.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountExternal's creation."),
  'updated?': type('string').describe(
    "The timestamp of the MonetaryAccountExternal's last update.",
  ),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountExternal.'),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountExternal.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountExternal.'),
  'public_uuid?': type('string').describe("The MonetaryAccountExternal's public UUID."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountExternal.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'open_banking_account?': OpenBankingAccountSchema.describe(
    'The open banking account for information about the external account.',
  ),
})

export type MonetaryAccountExternalSchema = typeof MonetaryAccountExternalSchema.infer

export const MonetaryAccountInvestmentSchema = type({
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountInvestment as an ISO 4217 formatted currency code.',
  ),
  provider: type('string').describe('The provider of the investment service.'),
  'description?': type('string').describe(
    "The description of the MonetaryAccountInvestment. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountInvestment. Defaults to 1000 EUR. Currency must match the MonetaryAccountInvestment's currency. Limited to 10000 EUR.",
  ),
  'avatar_uuid?': type('string').describe(
    'The UUID of the Avatar of the MonetaryAccountInvestment.',
  ),
  'status?': type('string').describe(
    'The status of the MonetaryAccountInvestment. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountInvestment providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountInvestment, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountInvestment. Can be any user provided message.',
  ),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe(
    'The settings of the MonetaryAccountInvestment.',
  ),
  'birdee_investment_portfolio?': BirdeeInvestmentPortfolioSchema.describe(
    'The Birdee investment portfolio.',
  ),
  'monetary_account_deposit_initial_id?': type('number.integer').describe(
    'ID of the MA to be used for the initial deposit to the investment account.',
  ),
  'amount_deposit_initial?': AmountSchema.describe(
    'The amount to be transferred to the investment account as the initial deposit.',
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountInvestment.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountInvestment's creation."),
  'updated?': type('string').describe(
    "The timestamp of the MonetaryAccountInvestment's last update.",
  ),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountInvestment.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountInvestment.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountInvestment.'),
  'public_uuid?': type('string').describe("The MonetaryAccountInvestment's public UUID."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountInvestment.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
})

export type MonetaryAccountInvestmentSchema = typeof MonetaryAccountInvestmentSchema.infer

export const MonetaryAccountJointSchema = type({
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
  ),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountJoint.'),
  'avatar_uuid?': type('string').describe('The UUID of the Avatar of the MonetaryAccountJoint.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
  ),
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountJoint.'),
  'id?': type('number.integer').describe('The id of the MonetaryAccountJoint.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountJoint's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountJoint's last update."),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountJoint.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountJoint.',
  ),
  'public_uuid?': type('string').describe("The MonetaryAccountJoint's public UUID."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountJoint.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
})

export type MonetaryAccountJointSchema = typeof MonetaryAccountJointSchema.infer

export const MonetaryAccountSavingsSchema = type({
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
  ),
  'avatar_uuid?': type('string').describe('The UUID of the Avatar of the MonetaryAccountSavings.'),
  'status?': type('string').describe(
    'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
  ),
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountSavings.'),
  'savings_goal?': AmountSchema.describe('The Savings Goal set for this MonetaryAccountSavings.'),
  'id?': type('number.integer').describe('The id of the MonetaryAccountSavings.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountSavings's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountSavings's last update."),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountSavings.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountSavings.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountSavings.'),
  'public_uuid?': type('string').describe("The MonetaryAccountSavings's public UUID."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountSavings.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'savings_goal_progress?': type('number.integer').describe(
    'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
  ),
  'number_of_payment_remaining?': type('string').describe(
    'The number of payments that can be made from this savings account',
  ),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
})

export type MonetaryAccountSavingsSchema = typeof MonetaryAccountSavingsSchema.infer

export const MonetaryAccountSwitchServiceSchema = type({
  'id?': type('number.integer').describe('The id of the monetary account.'),
  'created?': type('string').describe("The timestamp of the monetary account's creation."),
  'description?': type('string').describe('The description for the bank account.'),
  'status?': type('string').describe('The status of the account.'),
  'sub_status?': type('string').describe('The sub-status of the account.'),
})

export type MonetaryAccountSwitchServiceSchema = typeof MonetaryAccountSwitchServiceSchema.infer

export const MonetaryAccountExternalSavingsSchema = type({
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
  ),
  service: type('string').describe(
    'The service the MonetaryAccountExternalSavings is connected with.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
  ),
  'avatar_uuid?': type('string').describe(
    'The UUID of the Avatar of the MonetaryAccountExternalSavings.',
  ),
  'status?': type('string').describe(
    'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
  ),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe(
    'The settings of the MonetaryAccountExternalSavings.',
  ),
  'savings_goal?': AmountSchema.describe(
    'The Savings Goal set for this MonetaryAccountExternalSavings.',
  ),
  'id?': type('number.integer').describe('The id of the MonetaryAccountExternalSavings.'),
  'created?': type('string').describe(
    "The timestamp of the MonetaryAccountExternalSavings's creation.",
  ),
  'updated?': type('string').describe(
    "The timestamp of the MonetaryAccountExternalSavings's last update.",
  ),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountExternalSavings.'),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountExternalSavings.',
  ),
  'alias?': type(PointerSchema)
    .array()
    .describe('The Aliases for the MonetaryAccountExternalSavings.'),
  'public_uuid?': type('string').describe("The MonetaryAccountExternalSavings's public UUID."),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountExternalSavings.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'savings_goal_progress?': type('number.integer').describe(
    'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
  ),
  'number_of_payment_remaining?': type('string').describe(
    'The number of payments that can be made from this savings account',
  ),
})

export type MonetaryAccountExternalSavingsSchema = typeof MonetaryAccountExternalSavingsSchema.infer

export const MonetaryAccountCardSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountCard.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountCard's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountCard's last update."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
  ),
  'daily_limit?': AmountSchema.describe(
    'The daily spending limit Amount of the MonetaryAccountCard.',
  ),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountCard can be 'in the red'.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountCard.',
  ),
  'balance_real?': AmountSchema.describe(
    'The current real balance Amount of the MonetaryAccountCard.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountCard.'),
  'public_uuid?': type('string').describe("The MonetaryAccountCard's public UUID."),
  'status?': type('string').describe('The status of the MonetaryAccountCard.'),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountCard.',
  ),
})

export type MonetaryAccountCardSchema = typeof MonetaryAccountCardSchema.infer

export const MonetaryAccountSchema = type({
  'alias?': type(PointerSchema).array().describe('The aliases for the MonetaryAccount.'),
  'balance?': AmountSchema.describe('The current available balance amount of the MonetaryAccount.'),
  'monetary_account_profile?': type(MonetaryAccountProfileSchema)
    .array()
    .describe('The profiles of the account.'),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccount.'),
  'budget?': type(MonetaryAccountBudgetSchema)
    .array()
    .describe('The budgets of the MonetaryAccount.'),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccount.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccount. Can be any user provided message.',
  ),
  'share?': ShareInviteMonetaryAccountResponseSchema.describe(
    'The ShareInviteBankResponse when the MonetaryAccount is accessed by the User via a share/connect.',
  ),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'fulfillments?': type(FulfillmentSchema)
    .array()
    .describe('The fulfillments for this MonetaryAccount.'),
  'relation_user?': RelationUserSchema.describe(
    'The RelationUser when the MonetaryAccount is accessed by the User via a share/connect.',
  ),
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
  'co_owner_invite?': CoOwnerInviteResponseSchema.describe(
    'The CoOwnerInvite when the MonetaryAccount is accessed by the User via a CoOwnerInvite.',
  ),
  'open_banking_account?': OpenBankingAccountSchema.describe(
    'The open banking account for information about the external account.',
  ),
  'birdee_investment_portfolio?': BirdeeInvestmentPortfolioSchema.describe(
    'The Birdee investment portfolio.',
  ),
  'MonetaryAccountLight?': MonetaryAccountLightSchema.describe(''),
  'MonetaryAccountBank?': MonetaryAccountBankSchema.describe(''),
  'MonetaryAccountExternal?': MonetaryAccountExternalSchema.describe(''),
  'MonetaryAccountInvestment?': MonetaryAccountInvestmentSchema.describe(''),
  'MonetaryAccountJoint?': MonetaryAccountJointSchema.describe(''),
  'MonetaryAccountSavings?': MonetaryAccountSavingsSchema.describe(''),
  'MonetaryAccountSwitchService?': MonetaryAccountSwitchServiceSchema.describe(''),
  'MonetaryAccountExternalSavings?': MonetaryAccountExternalSavingsSchema.describe(''),
  'MonetaryAccountCard?': MonetaryAccountCardSchema.describe(''),
})

export type MonetaryAccountSchema = typeof MonetaryAccountSchema.infer

export const CardReplacementSchema = type({
  'status?': type('string').describe('The status of the CardReplacement.'),
  'address_main?': AddressSchema.describe("The user's main address."),
  'address_postal?': AddressSchema.describe("The user's postal address."),
  'card_id?': type('number.integer').describe(
    'The original card that belongs to the CardReplacement.',
  ),
  'card_new_id?': type('number.integer').describe(
    'The new card that replaces the original card in the CardReplacement.',
  ),
})

export type CardReplacementSchema = typeof CardReplacementSchema.infer

export const CardListingSchema = type({
  'id?': type('number.integer').describe('The id of the card.'),
  'created?': type('string').describe("The timestamp of the card's creation."),
  'updated?': type('string').describe("The timestamp of the card's last update."),
  'public_uuid?': type('string').describe('The public UUID of the card.'),
  'user_id?': type('number.integer').describe(
    'DEPRECATED. ID of the user who is owner of the card.',
  ),
  'user_owner_id?': type('number.integer').describe('ID of the user who is owner of the card.'),
  'user_holder_id?': type('number.integer').describe('ID of the user who is holder of the card.'),
  'type?': type('string').describe('The type of the card. Can be MAESTRO, MASTERCARD.'),
  'sub_type?': type('string').describe('The sub-type of the card.'),
  'product_type?': type('string').describe('The product type of the card.'),
  'product_sub_type?': type('string').describe('The product sub-type of the card.'),
  'first_line?': type('string').describe('The first line of text on the card'),
  'second_line?': type('string').describe('The second line of text on the card'),
  'status?': type('string').describe(
    'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
  ),
  'sub_status?': type('string').describe('The sub-status of the card. Can be NONE or REPLACED.'),
  'order_status?': type('string').describe(
    'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
  ),
  'expiry_date?': type('string').describe('Expiry date of the card.'),
  'name_on_card?': type('string').describe("The user's name on the card."),
  'preferred_name_on_card?': type('string').describe("The user's preferred name on the card."),
  'primary_account_numbers?': type(CardPrimaryAccountNumberSchema)
    .array()
    .describe('Array of PANs and their attributes.'),
  'payment_account_reference?': type('string').describe(
    'The payment account reference number associated with the card.',
  ),
  'card_limit?': AmountSchema.describe('The spending limit for the card.'),
  'card_limit_atm?': AmountSchema.describe('The ATM spending limit for the card.'),
  'country_permission?': type(CardCountryPermissionSchema)
    .array()
    .describe('The countries for which to grant (temporary) permissions to use the card.'),
  'label_monetary_account_ordered?': LabelMonetaryAccountSchema.describe(
    'The monetary account this card was ordered on and the label user that owns the card.',
  ),
  'label_monetary_account_current?': LabelMonetaryAccountSchema.describe(
    'The monetary account that this card is currently linked to and the label user viewing it.',
  ),
  'monetary_account?': MonetaryAccountSchema.describe(
    'Current monetary account (only for prepaid credit cards).',
  ),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'monetary_account_id_fallback?': type('number.integer').describe(
    'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
  ),
  'country?': type('string').describe(
    'The country that is domestic to the card. Defaults to country of residence of user.',
  ),
  'card_shipment_tracking_url?': type('string').describe(
    'A tracking link provided by our shipment provider.',
  ),
  'is_card_eligible_for_free_replacement?': type('boolean').describe(
    'Whether this card is eligible for a free replacement.',
  ),
  'card_replacement?': CardReplacementSchema.describe('The card replacement for this card.'),
  'card_generated_cvc2?': CardGeneratedCvc2Schema.describe(
    'The generated CVC2 code for this card.',
  ),
  'is_limited_edition?': type('boolean').describe(
    'Whether this card is a limited edition metal card.',
  ),
  'card_metal_member_since_date?': type('string').describe(
    'The date for the member since field on the black metal card.',
  ),
  'company_employee_card?': CompanyEmployeeCardSchema.describe(
    'Details of this card belonging to a company, if applicable.',
  ),
})

export type CardListingSchema = typeof CardListingSchema.infer

export const CardNameListingSchema = type({
  'possible_card_name_array?': type('string[]').describe(
    "All possible variations (of suitable length) of user's legal name for the debit card.",
  ),
})

export type CardNameListingSchema = typeof CardNameListingSchema.infer

export const CardReadSchema = type({
  'id?': type('number.integer').describe('The id of the card.'),
  'created?': type('string').describe("The timestamp of the card's creation."),
  'updated?': type('string').describe("The timestamp of the card's last update."),
  'public_uuid?': type('string').describe('The public UUID of the card.'),
  'user_id?': type('number.integer').describe(
    'DEPRECATED. ID of the user who is owner of the card.',
  ),
  'user_owner_id?': type('number.integer').describe('ID of the user who is owner of the card.'),
  'user_holder_id?': type('number.integer').describe('ID of the user who is holder of the card.'),
  'type?': type('string').describe('The type of the card. Can be MAESTRO, MASTERCARD.'),
  'sub_type?': type('string').describe('The sub-type of the card.'),
  'product_type?': type('string').describe('The product type of the card.'),
  'product_sub_type?': type('string').describe('The product sub-type of the card.'),
  'first_line?': type('string').describe('The first line of text on the card'),
  'second_line?': type('string').describe('The second line of text on the card'),
  'status?': type('string').describe(
    'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
  ),
  'sub_status?': type('string').describe('The sub-status of the card. Can be NONE or REPLACED.'),
  'order_status?': type('string').describe(
    'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
  ),
  'expiry_date?': type('string').describe('Expiry date of the card.'),
  'name_on_card?': type('string').describe("The user's name on the card."),
  'preferred_name_on_card?': type('string').describe("The user's preferred name on the card."),
  'primary_account_numbers?': type(CardPrimaryAccountNumberSchema)
    .array()
    .describe('Array of PANs and their attributes.'),
  'payment_account_reference?': type('string').describe(
    'The payment account reference number associated with the card.',
  ),
  'card_limit?': AmountSchema.describe('The spending limit for the card.'),
  'card_limit_atm?': AmountSchema.describe('The ATM spending limit for the card.'),
  'country_permission?': type(CardCountryPermissionSchema)
    .array()
    .describe('The countries for which to grant (temporary) permissions to use the card.'),
  'label_monetary_account_ordered?': LabelMonetaryAccountSchema.describe(
    'The monetary account this card was ordered on and the label user that owns the card.',
  ),
  'label_monetary_account_current?': LabelMonetaryAccountSchema.describe(
    'The monetary account that this card is currently linked to and the label user viewing it.',
  ),
  'monetary_account?': MonetaryAccountSchema.describe(
    'Current monetary account (only for prepaid credit cards).',
  ),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'monetary_account_id_fallback?': type('number.integer').describe(
    'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
  ),
  'country?': type('string').describe(
    'The country that is domestic to the card. Defaults to country of residence of user.',
  ),
  'card_shipment_tracking_url?': type('string').describe(
    'A tracking link provided by our shipment provider.',
  ),
  'is_card_eligible_for_free_replacement?': type('boolean').describe(
    'Whether this card is eligible for a free replacement.',
  ),
  'card_replacement?': CardReplacementSchema.describe('The card replacement for this card.'),
  'card_generated_cvc2?': CardGeneratedCvc2Schema.describe(
    'The generated CVC2 code for this card.',
  ),
  'is_limited_edition?': type('boolean').describe(
    'Whether this card is a limited edition metal card.',
  ),
  'card_metal_member_since_date?': type('string').describe(
    'The date for the member since field on the black metal card.',
  ),
  'company_employee_card?': CompanyEmployeeCardSchema.describe(
    'Details of this card belonging to a company, if applicable.',
  ),
})

export type CardReadSchema = typeof CardReadSchema.infer

export const CardReplaceSchema = type({
  'name_on_card?': type('string').describe(
    "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
  ),
  'preferred_name_on_card?': type('string').describe(
    "The user's preferred name that can be put on the card.",
  ),
  'pin_code_assignment?': type(CardPinAssignmentSchema)
    .array()
    .describe('Array of Types, PINs, account IDs assigned to the card.'),
  'second_line?': type('string').describe('The second line on the card.'),
})

export type CardReplaceSchema = typeof CardReplaceSchema.infer

export const CardReplaceCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CardReplaceCreateSchema = typeof CardReplaceCreateSchema.infer

export const CardUpdateSchema = type({ 'Id?': BunqIdSchema.describe('The id of the created item') })

export type CardUpdateSchema = typeof CardUpdateSchema.infer

export const PartnerPromotionCashbackSchema = type({
  'public_uuid?': type('string').describe('The public UUID of the cashback promotion.'),
  'status?': type('string').describe('The status of the cashback promotion.'),
  'promotion_code?': type('string').describe(
    'The promotion code used in signup to indicate the partner that referred the user.',
  ),
  'amount_cashback_per_transaction_maximum?': AmountSchema.describe(
    'The amount of cashback per transaction, will not be higher than the amount of the transaction.',
  ),
  'number_of_transaction_maximum?': type('number.integer').describe(
    'The maximum number of transactions that can be made.',
  ),
  'amount_transaction_minimum?': AmountSchema.describe('The minimum amount of a transaction.'),
  'url_together?': type('string').describe(
    'The URL to the Together page with FAQs about this promotion.',
  ),
  'deeplink?': type('string').describe('The deeplink to the cashback promotion.'),
  'partner_name?': type('string').describe('The name of the partner.'),
  'partner_avatar?': AvatarSchema.describe('The avatar of the partner.'),
  'promotion_title_short?': type('string[]').describe('The short title of the promotion.'),
  'promotion_title_long?': type('string[]').describe('The long title of the promotion.'),
  'promotion_description?': type('string[]').describe('The description of the promotion.'),
})

export type PartnerPromotionCashbackSchema = typeof PartnerPromotionCashbackSchema.infer

export const UserPartnerPromotionCashbackSchema = type({
  promotion_code: type('string').describe(
    'The promotion code used in signup to indicate the partner that referred the user.',
  ),
  'status?': type('string').describe('The status of the user partner promotion.'),
  'number_of_transaction_remaining?': type('number.integer').describe(
    'The number of transactions that are still eligible for this promotion.',
  ),
  'partner_promotion?': PartnerPromotionCashbackSchema.describe(
    'The promotion that the user signed up with.',
  ),
})

export type UserPartnerPromotionCashbackSchema = typeof UserPartnerPromotionCashbackSchema.infer

export const CashbackPayoutItemSchema = type({
  'status?': type('string').describe('The status of the cashback payout item.'),
  'amount?': AmountSchema.describe('The amount of cashback earned.'),
  'rate_applied?': type('string').describe('The cashback rate.'),
  'transaction_category?': AdditionalTransactionInformationCategorySchema.describe(
    'The transaction category that this cashback is for.',
  ),
  'user_partner_promotion?': UserPartnerPromotionCashbackSchema.describe(
    'The partner promotion that this cashback is for.',
  ),
})

export type CashbackPayoutItemSchema = typeof CashbackPayoutItemSchema.infer

export const CertificateSchema = type({
  'certificate?': type('string').describe('A single certificate in the chain in .PEM format.'),
})

export type CertificateSchema = typeof CertificateSchema.infer

export const CertificatePinnedSchema = type({
  certificate_chain: type(CertificateSchema)
    .array()
    .describe('The certificate chain in .PEM format.'),
})

export type CertificatePinnedSchema = typeof CertificatePinnedSchema.infer

export const CertificatePinnedCreateSchema = type({
  'id?': type('number.integer').describe('The id generated for the pinned certificate chain.'),
})

export type CertificatePinnedCreateSchema = typeof CertificatePinnedCreateSchema.infer

export const CertificatePinnedDeleteSchema = type({})

export type CertificatePinnedDeleteSchema = typeof CertificatePinnedDeleteSchema.infer

export const CertificatePinnedListingSchema = type({
  'certificate_chain?': type('string').describe(
    'The certificate chain in .PEM format. Certificates are glued with newline characters.',
  ),
  'id?': type('number.integer').describe('The id generated for the pinned certificate chain.'),
})

export type CertificatePinnedListingSchema = typeof CertificatePinnedListingSchema.infer

export const CertificatePinnedReadSchema = type({
  'certificate_chain?': type('string').describe(
    'The certificate chain in .PEM format. Certificates are glued with newline characters.',
  ),
  'id?': type('number.integer').describe('The id generated for the pinned certificate chain.'),
})

export type CertificatePinnedReadSchema = typeof CertificatePinnedReadSchema.infer

export const UboSchema = type({
  'name?': type('string').describe('The name of the ultimate beneficiary owner.'),
  'date_of_birth?': type('string').describe('The date of birth of the ultimate beneficiary owner.'),
  'nationality?': type('string').describe('The nationality of the ultimate beneficiary owner.'),
})

export type UboSchema = typeof UboSchema.infer

export const CompanyVatNumberSchema = type({
  'type?': type('string').describe('The VAT identification number type.'),
  'country?': type('string').describe('The country of the VAT identification number.'),
  'value?': type('string').describe('The VAT identification number number.'),
})

export type CompanyVatNumberSchema = typeof CompanyVatNumberSchema.infer

export const CompanySchema = type({
  name: type('string').describe('The company name.'),
  address_main: AddressSchema.describe("The company's main address."),
  address_postal: AddressSchema.describe("The company's postal address."),
  country: type('string').describe('The country where the company is registered.'),
  'ubo?': type(UboSchema)
    .array()
    .describe(
      "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
    ),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  legal_form: type('string').describe("The company's legal form."),
  subscription_type: type('string').describe('The subscription type for the company.'),
  'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
  'vat_number?': CompanyVatNumberSchema.describe('DEPRECATED All the vat numbers of the company'),
  'vat_numbers?': type(CompanyVatNumberSchema)
    .array()
    .describe('All the vat numbers of the company'),
  'signup_track_type?': type('string').describe('The type of signup track the user is following.'),
})

export type CompanySchema = typeof CompanySchema.infer

export const CompanyCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CompanyCreateSchema = typeof CompanyCreateSchema.infer

export const CompanyEmployeeCardReceiptSchema = type({
  'status?': type('string').describe('The status of the receipt.'),
})

export type CompanyEmployeeCardReceiptSchema = typeof CompanyEmployeeCardReceiptSchema.infer

export const NotificationFilterSchema = type({
  'notification_delivery_method?': type('string').describe(
    'The delivery method via which notifications that match this notification filter will be delivered. Possible choices are PUSH for delivery via push notification and URL for delivery via URL callback.',
  ),
  'notification_target?': type('string').describe(
    'The target of notifications that match this notification filter. For URL notification filters this is the URL to which the callback will be made. For PUSH notifications filters this should always be null.',
  ),
  'category?': type('string').describe(
    'The notification category that will match this notification filter. Possible choices are BILLING, CARD_TRANSACTION_FAILED, CARD_TRANSACTION_SUCCESSFUL, CHAT, DRAFT_PAYMENT, IDEAL, SOFORT, MONETARY_ACCOUNT_PROFILE, MUTATION, PAYMENT, PROMOTION, REQUEST, SCHEDULE_RESULT, SCHEDULE_STATUS, SHARE, SUPPORT, TAB_RESULT, USER_APPROVAL.',
  ),
})

export type NotificationFilterSchema = typeof NotificationFilterSchema.infer

export const CustomerSchema = type({
  'billing_account_id?': type('string').describe("The primary billing account account's id."),
  'invoice_notification_preference?': type('string').describe(
    'The preferred notification type for invoices.',
  ),
  'id?': type('number.integer').describe('The id of the customer.'),
  'created?': type('string').describe("The timestamp of the customer object's creation."),
  'updated?': type('string').describe("The timestamp of the customer object's last update."),
})

export type CustomerSchema = typeof CustomerSchema.infer

export const CustomerLimitSchema = type({
  'limit_monetary_account?': type('number.integer').describe('The limit of monetary accounts.'),
  'limit_monetary_account_remaining?': type('number.integer').describe(
    'The amount of additional monetary accounts you can create.',
  ),
  'limit_card_debit_maestro?': type('number.integer').describe('The limit of Maestro cards.'),
  'limit_card_debit_mastercard?': type('number.integer').describe('The limit of MasterCard cards.'),
  'limit_card_debit_wildcard?': type('number.integer').describe(
    'DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.',
  ),
  'limit_card_wildcard?': type('number.integer').describe(
    'The limit of wildcards, e.g. Maestro or MasterCard cards.',
  ),
  'limit_card_replacement?': type('number.integer').describe(
    'The limit of free replacement cards.',
  ),
  'limit_amount_monthly?': AmountSchema.describe(
    'The maximum amount a user is allowed to spend in a month.',
  ),
  'spent_amount_monthly?': AmountSchema.describe(
    'The amount the user has spent in the last month.',
  ),
})

export type CustomerLimitSchema = typeof CustomerLimitSchema.infer

export const TaxResidentSchema = type({
  'country?': type('string').describe('The country of the tax number.'),
  'tax_number?': type('string').describe('The tax number.'),
  'status?': type('string').describe(
    'The status of the tax number. Either CONFIRMED or UNCONFIRMED.',
  ),
  'id?': type('number.integer').describe('The id of the tax resident.'),
})

export type TaxResidentSchema = typeof TaxResidentSchema.infer

export const UserCompanySchema = type({
  'name?': type('string').describe('The company name.'),
  'public_nick_name?': type('string').describe("The company's public nick name."),
  'avatar_uuid?': type('string').describe("The public UUID of the company's avatar."),
  'address_main?': AddressSchema.describe("The company's main address."),
  'address_postal?': AddressSchema.describe("The company's postal address."),
  'language?': type('string').describe(
    "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'region?': type('string').describe(
    "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'country?': type('string').describe('The country as an ISO 3166-1 alpha-2 country code.'),
  'ubo?': type(UboSchema)
    .array()
    .describe(
      "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
    ),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'legal_form?': type('string').describe("The company's legal form."),
  'status?': type('string').describe('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
  'sub_status?': type('string').describe(
    'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
  ),
  'session_timeout?': type('number.integer').describe(
    'The setting for the session timeout of the company in seconds.',
  ),
  'daily_limit_without_confirmation_login?': AmountSchema.describe(
    'The amount the company can pay in the session without asking for credentials.',
  ),
  'id?': type('number.integer').describe('The id of the modified company.'),
  'created?': type('string').describe("The timestamp of the company object's creation."),
  'updated?': type('string').describe("The timestamp of the company object's last update."),
  'public_uuid?': type('string').describe("The company's public UUID."),
  'display_name?': type('string').describe("The company's display name."),
  'alias?': type(PointerSchema).array().describe('The aliases of the account.'),
  'type_of_business_entity?': type('string').describe('The type of business entity.'),
  'sector_of_industry?': type('string').describe('The sector of industry.'),
  'counter_bank_iban?': type('string').describe(
    "The company's other bank account IBAN, through which we verify it.",
  ),
  'avatar?': AvatarSchema.describe("The company's avatar."),
  'address_shipping?': AddressSchema.describe("The company's shipping address."),
  'version_terms_of_service?': type('string').describe(
    'The version of the terms of service accepted by the user.',
  ),
  'directors?': type(LabelUserSchema)
    .array()
    .describe("The existing bunq aliases for the company's directors."),
  'notification_filters?': type(NotificationFilterSchema)
    .array()
    .describe(
      'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
    ),
  'customer?': CustomerSchema.describe('The customer profile of the company.'),
  'customer_limit?': CustomerLimitSchema.describe('The customer limits of the company.'),
  'billing_contract?': type(BillingContractSubscriptionSchema)
    .array()
    .describe('The subscription of the company.'),
  'deny_reason?': type('string').describe('The user deny reason.'),
  'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
  'tax_resident?': type(TaxResidentSchema)
    .array()
    .describe("The user's tax residence numbers for different countries."),
})

export type UserCompanySchema = typeof UserCompanySchema.infer

export const CompanyListingSchema = type({ 'UserCompany?': UserCompanySchema.describe('') })

export type CompanyListingSchema = typeof CompanyListingSchema.infer

export const CompanyReadSchema = type({ 'UserCompany?': UserCompanySchema.describe('') })

export type CompanyReadSchema = typeof CompanyReadSchema.infer

export const CompanyUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CompanyUpdateSchema = typeof CompanyUpdateSchema.infer

export const ConfirmationOfFundsSchema = type({
  pointer_iban: PointerSchema.describe("The pointer (IBAN) of the account we're querying."),
  amount: AmountSchema.describe('The amount we want to check for.'),
})

export type ConfirmationOfFundsSchema = typeof ConfirmationOfFundsSchema.infer

export const ConfirmationOfFundsCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ConfirmationOfFundsCreateSchema = typeof ConfirmationOfFundsCreateSchema.infer

export const CurrencyCloudBeneficiarySchema = type({
  name: type('string').describe('The name of the beneficiary.'),
  country: type('string').describe('The country of the beneficiary.'),
  currency: type('string').describe('The currency of the beneficiary.'),
  payment_type: type('string').describe('The payment type this requirement is for.'),
  legal_entity_type: type('string').describe('The legal entity type of the beneficiary.'),
  all_field: type('string[]').describe(
    'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
  ),
})

export type CurrencyCloudBeneficiarySchema = typeof CurrencyCloudBeneficiarySchema.infer

export const CurrencyCloudBeneficiaryCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CurrencyCloudBeneficiaryCreateSchema = typeof CurrencyCloudBeneficiaryCreateSchema.infer

export const CurrencyCloudBeneficiaryListingSchema = type({
  'id?': type('number.integer').describe('The id of the profile.'),
  'created?': type('string').describe('The timestamp of the beneficiaries creation.'),
  'updated?': type('string').describe('The timestamp of the beneficiaries last update.'),
  'name?': type('string').describe('The name of the beneficiary.'),
  'account_number?': type('string').describe('The account number to display for the beneficiary.'),
  'currency?': type('string').describe('The currency of the beneficiary.'),
  'external_identifier?': type('string').describe('The external identifier of the beneficiary.'),
})

export type CurrencyCloudBeneficiaryListingSchema =
  typeof CurrencyCloudBeneficiaryListingSchema.infer

export const CurrencyCloudBeneficiaryReadSchema = type({
  'id?': type('number.integer').describe('The id of the profile.'),
  'created?': type('string').describe('The timestamp of the beneficiaries creation.'),
  'updated?': type('string').describe('The timestamp of the beneficiaries last update.'),
  'name?': type('string').describe('The name of the beneficiary.'),
  'account_number?': type('string').describe('The account number to display for the beneficiary.'),
  'currency?': type('string').describe('The currency of the beneficiary.'),
  'external_identifier?': type('string').describe('The external identifier of the beneficiary.'),
})

export type CurrencyCloudBeneficiaryReadSchema = typeof CurrencyCloudBeneficiaryReadSchema.infer

export const CurrencyCloudBeneficiaryRequirementFieldSchema = type({
  'label?': type('string').describe('The label to display for the field.'),
  'name?': type('string').describe('The name of the field.'),
  'validation_expression?': type('string').describe('The expression to validate field input.'),
  'input_type?': type('string').describe(
    'The type of data to input. Determines the keyboard to display.',
  ),
})

export type CurrencyCloudBeneficiaryRequirementFieldSchema =
  typeof CurrencyCloudBeneficiaryRequirementFieldSchema.infer

export const CurrencyCloudBeneficiaryRequirementListingSchema = type({
  'payment_type?': type('string').describe('The payment type this requirement is for.'),
  'legal_entity_type?': type('string').describe('The entity type this requirement is for.'),
  'all_field?': type(CurrencyCloudBeneficiaryRequirementFieldSchema)
    .array()
    .describe('The fields that are required.'),
})

export type CurrencyCloudBeneficiaryRequirementListingSchema =
  typeof CurrencyCloudBeneficiaryRequirementListingSchema.infer

export const CurrencyCloudPaymentQuoteSchema = type({
  pointers: type(PointerSchema).array().describe('The points we want to know the fees for.'),
})

export type CurrencyCloudPaymentQuoteSchema = typeof CurrencyCloudPaymentQuoteSchema.infer

export const CurrencyCloudPaymentQuoteCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CurrencyCloudPaymentQuoteCreateSchema =
  typeof CurrencyCloudPaymentQuoteCreateSchema.infer

export const CurrencyConversionSchema = type({
  'id?': type('number.integer').describe('The id of the conversion.'),
  'created?': type('string').describe("The timestamp of the conversion's creation."),
  'updated?': type('string').describe("The timestamp of the conversion's last update."),
  'status?': type('string').describe('The status of the conversion.'),
  'date_delivery_expected?': type('string').describe(
    'The expected delivery date of the conversion.',
  ),
  'rate?': type('string').describe('The rate of the conversion.'),
  'amount?': AmountSchema.describe('The amount of the conversion.'),
  'counter_amount?': AmountSchema.describe('The amount of the counter conversion.'),
  'group_uuid?': type('string').describe('The group uuid of the conversion.'),
  'type?': type('string').describe('The type of this conversion.'),
  'order_type?': type('string').describe('The order type, buying or selling.'),
  'label_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The label of the monetary account.',
  ),
  'counter_label_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The label of the counter monetary account.',
  ),
  'payment?': PaymentSchema.describe('The payment associated with this conversion.'),
})

export type CurrencyConversionSchema = typeof CurrencyConversionSchema.infer

export const CurrencyConversionListingSchema = type({
  'id?': type('number.integer').describe('The id of the conversion.'),
  'created?': type('string').describe("The timestamp of the conversion's creation."),
  'updated?': type('string').describe("The timestamp of the conversion's last update."),
  'status?': type('string').describe('The status of the conversion.'),
  'date_delivery_expected?': type('string').describe(
    'The expected delivery date of the conversion.',
  ),
  'rate?': type('string').describe('The rate of the conversion.'),
  'amount?': AmountSchema.describe('The amount of the conversion.'),
  'counter_amount?': AmountSchema.describe('The amount of the counter conversion.'),
  'group_uuid?': type('string').describe('The group uuid of the conversion.'),
  'type?': type('string').describe('The type of this conversion.'),
  'order_type?': type('string').describe('The order type, buying or selling.'),
  'label_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The label of the monetary account.',
  ),
  'counter_label_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The label of the counter monetary account.',
  ),
  'payment?': PaymentSchema.describe('The payment associated with this conversion.'),
})

export type CurrencyConversionListingSchema = typeof CurrencyConversionListingSchema.infer

export const CurrencyConversionQuoteSchema = type({
  amount: AmountSchema.describe('The amount to convert.'),
  currency_source: type('string').describe('The currency we are converting.'),
  currency_target: type('string').describe('The currency we are converting towards.'),
  order_type: type('string').describe('The type of the quote, SELL or BUY.'),
  counterparty_alias: PointerSchema.describe(
    'The Alias of the party we are transferring the money to.',
  ),
  'status?': type('string').describe('The status of the quote.'),
})

export type CurrencyConversionQuoteSchema = typeof CurrencyConversionQuoteSchema.infer

export const CurrencyConversionQuoteCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CurrencyConversionQuoteCreateSchema = typeof CurrencyConversionQuoteCreateSchema.infer

export const CurrencyConversionQuoteReadSchema = type({
  'id?': type('number.integer').describe('The id of the quote.'),
  'created?': type('string').describe("The timestamp of the quote's creation."),
  'updated?': type('string').describe("The timestamp of the quote's last update."),
  'status?': type('string').describe('The status of the quote.'),
  'amount_source?': AmountSchema.describe('The amount to convert.'),
  'amount_target?': AmountSchema.describe('The amount to convert to.'),
  'rate?': type('string').describe('The conversion rate.'),
  'time_expiry?': type('string').describe(
    'Timestamp for when this quote expires and the user should request a new one.',
  ),
})

export type CurrencyConversionQuoteReadSchema = typeof CurrencyConversionQuoteReadSchema.infer

export const CurrencyConversionQuoteUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type CurrencyConversionQuoteUpdateSchema = typeof CurrencyConversionQuoteUpdateSchema.infer

export const CurrencyConversionReadSchema = type({
  'id?': type('number.integer').describe('The id of the conversion.'),
  'created?': type('string').describe("The timestamp of the conversion's creation."),
  'updated?': type('string').describe("The timestamp of the conversion's last update."),
  'status?': type('string').describe('The status of the conversion.'),
  'date_delivery_expected?': type('string').describe(
    'The expected delivery date of the conversion.',
  ),
  'rate?': type('string').describe('The rate of the conversion.'),
  'amount?': AmountSchema.describe('The amount of the conversion.'),
  'counter_amount?': AmountSchema.describe('The amount of the counter conversion.'),
  'group_uuid?': type('string').describe('The group uuid of the conversion.'),
  'type?': type('string').describe('The type of this conversion.'),
  'order_type?': type('string').describe('The order type, buying or selling.'),
  'label_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The label of the monetary account.',
  ),
  'counter_label_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The label of the counter monetary account.',
  ),
  'payment?': PaymentSchema.describe('The payment associated with this conversion.'),
})

export type CurrencyConversionReadSchema = typeof CurrencyConversionReadSchema.infer

export const CustomerLimitListingSchema = type({
  'limit_monetary_account?': type('number.integer').describe('The limit of monetary accounts.'),
  'limit_monetary_account_remaining?': type('number.integer').describe(
    'The amount of additional monetary accounts you can create.',
  ),
  'limit_card_debit_maestro?': type('number.integer').describe('The limit of Maestro cards.'),
  'limit_card_debit_mastercard?': type('number.integer').describe('The limit of MasterCard cards.'),
  'limit_card_debit_wildcard?': type('number.integer').describe(
    'DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.',
  ),
  'limit_card_wildcard?': type('number.integer').describe(
    'The limit of wildcards, e.g. Maestro or MasterCard cards.',
  ),
  'limit_card_replacement?': type('number.integer').describe(
    'The limit of free replacement cards.',
  ),
  'limit_amount_monthly?': AmountSchema.describe(
    'The maximum amount a user is allowed to spend in a month.',
  ),
  'spent_amount_monthly?': AmountSchema.describe(
    'The amount the user has spent in the last month.',
  ),
})

export type CustomerLimitListingSchema = typeof CustomerLimitListingSchema.infer

export const DeviceServerSchema = type({
  description: type('string').describe(
    'The description of the DeviceServer. This is only for your own reference when reading the DeviceServer again.',
  ),
  secret: type('string').describe('The API key. You can request an API key in the bunq app.'),
  'permitted_ips?': type('string[]').describe(
    'An array of IPs (v4 or v6) this DeviceServer will be able to do calls from. These will be linked to the API key.',
  ),
})

export type DeviceServerSchema = typeof DeviceServerSchema.infer

export const DeviceListingSchema = type({ 'DeviceServer?': DeviceServerSchema.describe('') })

export type DeviceListingSchema = typeof DeviceListingSchema.infer

export const DeviceReadSchema = type({ 'DeviceServer?': DeviceServerSchema.describe('') })

export type DeviceReadSchema = typeof DeviceReadSchema.infer

export const DeviceServerCreateSchema = type({
  'id?': type('number.integer').describe('The id of the DeviceServer as created on the server.'),
})

export type DeviceServerCreateSchema = typeof DeviceServerCreateSchema.infer

export const DeviceServerListingSchema = type({
  'id?': type('number.integer').describe('The id of the DeviceServer as created on the server.'),
  'created?': type('string').describe("The timestamp of the DeviceServer's creation."),
  'updated?': type('string').describe("The timestamp of the DeviceServer's last update."),
  'description?': type('string').describe('The description of the DeviceServer.'),
  'ip?': type('string').describe('The ip address which was used to create the DeviceServer.'),
  'status?': type('string').describe(
    'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
  ),
})

export type DeviceServerListingSchema = typeof DeviceServerListingSchema.infer

export const DeviceServerReadSchema = type({
  'id?': type('number.integer').describe('The id of the DeviceServer as created on the server.'),
  'created?': type('string').describe("The timestamp of the DeviceServer's creation."),
  'updated?': type('string').describe("The timestamp of the DeviceServer's last update."),
  'description?': type('string').describe('The description of the DeviceServer.'),
  'ip?': type('string').describe('The ip address which was used to create the DeviceServer.'),
  'status?': type('string').describe(
    'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
  ),
})

export type DeviceServerReadSchema = typeof DeviceServerReadSchema.infer

export const DraftPaymentEntrySchema = type({
  'amount?': AmountSchema.describe('The amount of the payment.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the DraftPayment.',
  ),
  'description?': type('string').describe(
    'The description for the DraftPayment. Maximum 140 characters for DraftPayments to external IBANs, 9000 characters for DraftPayments to only other bunq MonetaryAccounts.',
  ),
  'merchant_reference?': type('string').describe(
    'Optional data to be included with the Payment specific to the merchant.',
  ),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The Attachments attached to the DraftPayment.'),
  'id?': type('number.integer').describe('The id of the draft payment entry.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the DraftPayment.",
  ),
  'type?': type('string').describe('The type of the draft payment entry.'),
})

export type DraftPaymentEntrySchema = typeof DraftPaymentEntrySchema.infer

export const ScheduleAnchorObjectSchema = type({
  'Payment?': PaymentSchema.describe(''),
  'PaymentBatch?': PaymentBatchSchema.describe(''),
})

export type ScheduleAnchorObjectSchema = typeof ScheduleAnchorObjectSchema.infer

export const ScheduleSchema = type({
  'time_start?': type('string').describe('The schedule start time (UTC).'),
  'time_end?': type('string').describe('The schedule end time (UTC).'),
  'recurrence_unit?': type('string').describe(
    'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
  ),
  'recurrence_size?': type('number.integer').describe(
    'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
  ),
  'status?': type('string').describe('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
  'object?': ScheduleAnchorObjectSchema.describe('The scheduled object. (Payment, PaymentBatch)'),
})

export type ScheduleSchema = typeof ScheduleSchema.infer

export const DraftPaymentSchema = type({
  'status?': type('string').describe('The status of the DraftPayment.'),
  entries: type(DraftPaymentEntrySchema)
    .array()
    .describe(
      'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
    ),
  'previous_updated_timestamp?': type('string').describe(
    'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
  ),
  number_of_required_accepts: type('number.integer').describe(
    'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
  ),
  'schedule?': ScheduleSchema.describe(
    'The schedule details when creating or updating a scheduled payment.',
  ),
})

export type DraftPaymentSchema = typeof DraftPaymentSchema.infer

export const DraftPaymentAnchorObjectSchema = type({
  'Payment?': PaymentSchema.describe(''),
  'PaymentBatch?': PaymentBatchSchema.describe(''),
})

export type DraftPaymentAnchorObjectSchema = typeof DraftPaymentAnchorObjectSchema.infer

export const DraftPaymentCreateSchema = type({
  'id?': type('number.integer').describe('The id of the created DrafPayment.'),
})

export type DraftPaymentCreateSchema = typeof DraftPaymentCreateSchema.infer

export const DraftPaymentResponseSchema = type({
  'status?': type('string').describe('The status with which was responded.'),
  'user_alias_created?': LabelUserSchema.describe('The user that responded to the DraftPayment.'),
})

export type DraftPaymentResponseSchema = typeof DraftPaymentResponseSchema.infer

export const DraftPaymentListingSchema = type({
  'id?': type('number.integer').describe('The id of the created DrafPayment.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the DraftPayment applies to.',
  ),
  'user_alias_created?': LabelUserSchema.describe(
    'The label of the User who created the DraftPayment.',
  ),
  'responses?': type(DraftPaymentResponseSchema)
    .array()
    .describe('All responses to this draft payment.'),
  'status?': type('string').describe('The status of the DraftPayment.'),
  'type?': type('string').describe('The type of the DraftPayment.'),
  'entries?': type(DraftPaymentEntrySchema).array().describe('The entries in the DraftPayment.'),
  'object?': DraftPaymentAnchorObjectSchema.describe(
    'The Payment or PaymentBatch. This will only be present after the DraftPayment has been accepted.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
})

export type DraftPaymentListingSchema = typeof DraftPaymentListingSchema.infer

export const DraftPaymentReadSchema = type({
  'id?': type('number.integer').describe('The id of the created DrafPayment.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the DraftPayment applies to.',
  ),
  'user_alias_created?': LabelUserSchema.describe(
    'The label of the User who created the DraftPayment.',
  ),
  'responses?': type(DraftPaymentResponseSchema)
    .array()
    .describe('All responses to this draft payment.'),
  'status?': type('string').describe('The status of the DraftPayment.'),
  'type?': type('string').describe('The type of the DraftPayment.'),
  'entries?': type(DraftPaymentEntrySchema).array().describe('The entries in the DraftPayment.'),
  'object?': DraftPaymentAnchorObjectSchema.describe(
    'The Payment or PaymentBatch. This will only be present after the DraftPayment has been accepted.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
})

export type DraftPaymentReadSchema = typeof DraftPaymentReadSchema.infer

export const DraftPaymentUpdateSchema = type({
  'id?': type('number.integer').describe('The id of the created DrafPayment.'),
})

export type DraftPaymentUpdateSchema = typeof DraftPaymentUpdateSchema.infer

export const FeatureAnnouncementSchema = type({
  'avatar?': AvatarSchema.describe('The Avatar of the event overview.'),
  'title?': type('string').describe('The event overview title of the feature display'),
  'sub_title?': type('string').describe('The event overview subtitle of the feature display'),
  'type?': type('string').describe(
    'The type of the feature announcement so apps can override with their own stuff if desired',
  ),
})

export type FeatureAnnouncementSchema = typeof FeatureAnnouncementSchema.infer

export const IdealMerchantTransactionSchema = type({
  'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
  'issuer?': type('string').describe('The BIC of the issuer.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this ideal merchant transaction links to.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account to add money to.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account the money comes from.',
  ),
  'amount_guaranteed?': AmountSchema.describe(
    'In case of a successful transaction, the amount of money that will be transferred.',
  ),
  'expiration?': type('string').describe('When the transaction will expire.'),
  'issuer_name?': type('string').describe('The Name of the issuer.'),
  'issuer_authentication_url?': type('string').describe('The URL to visit to '),
  'purchase_identifier?': type('string').describe("The 'purchase ID' of the iDEAL transaction."),
  'status?': type('string').describe('The status of the transaction.'),
  'status_timestamp?': type('string').describe('When the status was last updated.'),
  'transaction_identifier?': type('string').describe(
    "The 'transaction ID' of the iDEAL transaction.",
  ),
})

export type IdealMerchantTransactionSchema = typeof IdealMerchantTransactionSchema.infer

export const InvoiceItemSchema = type({
  'id?': type('number.integer').describe('The id of the invoice item.'),
  'billing_date?': type('string').describe('The billing date of the item.'),
  'type_description?': type('string').describe('The price description.'),
  'type_description_translated?': type('string').describe('The translated price description.'),
  'unit_vat_exclusive?': AmountSchema.describe('The unit item price excluding VAT.'),
  'unit_vat_inclusive?': AmountSchema.describe('The unit item price including VAT.'),
  'vat?': type('number.integer').describe('The VAT tax fraction.'),
  'quantity?': type('number.integer').describe('The number of items priced.'),
  'total_vat_exclusive?': AmountSchema.describe('The item price excluding VAT.'),
  'total_vat_inclusive?': AmountSchema.describe('The item price including VAT.'),
})

export type InvoiceItemSchema = typeof InvoiceItemSchema.infer

export const InvoiceItemGroupSchema = type({
  'type?': type('string').describe('The type of the invoice item group.'),
  'type_description?': type('string').describe(
    'The description of the type of the invoice item group.',
  ),
  'type_description_translated?': type('string').describe(
    'The translated description of the type of the invoice item group.',
  ),
  'instance_description?': type('string').describe('The identifier of the invoice item group.'),
  'product_vat_exclusive?': AmountSchema.describe('The unit item price excluding VAT.'),
  'product_vat_inclusive?': AmountSchema.describe('The unit item price including VAT.'),
  'item?': type(InvoiceItemSchema).array().describe('The invoice items in the group.'),
})

export type InvoiceItemGroupSchema = typeof InvoiceItemGroupSchema.infer

export const InvoiceSchema = type({
  'status?': type('string').describe('The invoice status.'),
  description: type('string').describe('The description provided by the admin.'),
  external_url: type('string').describe('The external url provided by the admin.'),
  'id?': type('number.integer').describe('The id of the invoice object.'),
  'created?': type('string').describe("The timestamp of the invoice object's creation."),
  'updated?': type('string').describe("The timestamp of the invoice object's last update."),
  'invoice_date?': type('string').describe('The invoice date.'),
  'invoice_number?': type('string').describe('The invoice number.'),
  'category?': type('string').describe('The category to display to the user.'),
  'group?': type(InvoiceItemGroupSchema).array().describe('The invoice item groups.'),
  'total_vat_inclusive?': AmountSchema.describe('The total discounted item price including VAT.'),
  'total_vat_exclusive?': AmountSchema.describe('The total discounted item price excluding VAT.'),
  'total_vat?': AmountSchema.describe('The VAT on the total discounted item price.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label that's displayed to the counterparty with the invoice. Includes user.",
  ),
  'address?': AddressSchema.describe("The customer's address."),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The label of the counterparty of the invoice. Includes user.',
  ),
  'counterparty_address?': AddressSchema.describe("The company's address."),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'vat_number?': type('string').describe("The company's chamber of commerce number."),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
})

export type InvoiceSchema = typeof InvoiceSchema.infer

export const SchedulePaymentEntrySchema = type({
  'amount?': AmountSchema.describe(
    'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
  ),
  'description?': type('string').describe(
    'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
  ),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The Attachments attached to the Payment.'),
  'merchant_reference?': type('string').describe(
    'Optional data included with the Payment specific to the merchant.',
  ),
  'allow_bunqto?': type('boolean').describe('Whether or not sending a bunq.to payment is allowed.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
})

export type SchedulePaymentEntrySchema = typeof SchedulePaymentEntrySchema.infer

export const SchedulePaymentSchema = type({
  'payment?': SchedulePaymentEntrySchema.describe('The payment details.'),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
  'purpose?': type('string').describe('The schedule purpose.'),
  'status?': type('string').describe('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
})

export type SchedulePaymentSchema = typeof SchedulePaymentSchema.infer

export const SchedulePaymentBatchSchema = type({
  'payments?': type(SchedulePaymentEntrySchema).array().describe('The payment details.'),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
})

export type SchedulePaymentBatchSchema = typeof SchedulePaymentBatchSchema.infer

export const ScheduleInstanceAnchorObjectSchema = type({
  'Payment?': PaymentSchema.describe(''),
  'PaymentBatch?': PaymentBatchSchema.describe(''),
})

export type ScheduleInstanceAnchorObjectSchema = typeof ScheduleInstanceAnchorObjectSchema.infer

export const ScheduleInstanceSchema = type({
  'state?': type('string').describe(
    'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
  ),
  'time_start?': type('string').describe('The schedule start time (UTC).'),
  'time_end?': type('string').describe('The schedule end time (UTC).'),
  'error_message?': type(ErrorSchema)
    .array()
    .describe('The message when the scheduled instance has run and failed due to user error.'),
  'scheduled_object?': ScheduleAnchorObjectSchema.describe(
    'The scheduled object. (Payment, PaymentBatch)',
  ),
  'result_object?': ScheduleInstanceAnchorObjectSchema.describe(
    'The result object of this schedule instance. (Payment, PaymentBatch)',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
})

export type ScheduleInstanceSchema = typeof ScheduleInstanceSchema.infer

export const LabelCardSchema = type({
  'uuid?': type('string').describe('The public UUID.'),
  'type?': type('string').describe('The type of the card.'),
  'second_line?': type('string').describe('The second line on the card.'),
  'expiry_date?': type('string').describe('The date this card will expire.'),
  'status?': type('string').describe('The status of the card.'),
  'label_user?': LabelUserSchema.describe('The owner of this card.'),
})

export type LabelCardSchema = typeof LabelCardSchema.infer

export const MasterCardActionReferenceSchema = type({
  'event_id?': type('number.integer').describe('The id of the event.'),
})

export type MasterCardActionReferenceSchema = typeof MasterCardActionReferenceSchema.infer

export const MasterCardActionRefundSchema = type({
  'type?': type('string').describe('Type of this refund. Can de REFUND or CHARGEBACK'),
  'sub_type?': type('string').describe(
    'The sub type of this refund indicating whether the chargeback will be FULL or PARTIAL.',
  ),
  'amount?': AmountSchema.describe('The amount to refund.'),
  'category?': type('string').describe('The category of the refund, required for chargeback.'),
  'reason?': type('string').describe(
    'The reason of the refund. Can be REFUND_EXPIRED_TRANSACTION, REFUND_REQUESTED, REFUND_MERCHANT, REFUND_CHARGEBACK.',
  ),
  'comment?': type('string').describe('Comment about the refund.'),
  'attachment?': type(AttachmentMasterCardActionRefundSchema)
    .array()
    .describe('The Attachments to attach to the refund request.'),
  'terms_and_conditions?': type('string').describe(
    'Proof that the user acknowledged the terms and conditions for chargebacks.',
  ),
  'id?': type('number.integer').describe('The id of the refund.'),
  'created?': type('string').describe("The timestamp of the refund's creation."),
  'updated?': type('string').describe("The timestamp of the refund's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'status?': type('string').describe(
    'The status of the refunded mastercard action. Can be AUTO_APPROVED, AUTO_APPROVED_WAITING_FOR_EXPIRY, PENDING_APPROVAL, APPROVED, REFUNDED, DENIED or FAILED',
  ),
  'reference_mastercard_action_event?': type(MasterCardActionReferenceSchema)
    .array()
    .describe('The reference to the object this refund applies to.'),
  'mastercard_action_id?': type('number.integer').describe(
    'The id of mastercard action being refunded.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the account that this action is created for.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the counterparty.',
  ),
  'description?': type('string').describe('The description for this transaction to display.'),
  'label_card?': LabelCardSchema.describe('The label of the card.'),
  'time_refund?': type('string').describe('The time the refund will take place.'),
  'additional_information?': AdditionalInformationSchema.describe(
    'All additional information provided by the user.',
  ),
  'status_description?': type('string').describe("Description of the refund's current status."),
  'status_description_translated?': type('string').describe(
    "Description of the refund's current status, translated in user's language.",
  ),
  'status_together_url?': type('string').describe(
    "Together topic concerning the refund's current status.",
  ),
})

export type MasterCardActionRefundSchema = typeof MasterCardActionRefundSchema.infer

export const PointMutationSchema = type({
  'number_of_point?': type('number.integer').describe('The number of points earned.'),
})

export type PointMutationSchema = typeof PointMutationSchema.infer

export const UserBlocklistMasterCardMerchantSchema = type({
  'merchant_name?': type('string').describe('The name of the merchant.'),
  'merchant_id?': type('string').describe('The blocklisted merchant.'),
  'merchant_identifier?': type('string').describe(
    'Identifier of the merchant we are blocklisting.',
  ),
  'mastercard_merchant_id?': type('string').describe('The blocklisted merchant.'),
  'external_merchant_id?': type('string').describe('Externally provided merchant identification.'),
  'id?': type('number.integer').describe('The id of the blocklist.'),
  'created?': type('string').describe("The timestamp of the object's creation."),
  'updated?': type('string').describe("The timestamp of the object's last update."),
  'status?': type('string').describe('The status of the the blocklist.'),
  'merchant_hash?': type('string').describe('Hash of the merchant we are blocklisting.'),
  'merchant_avatar?': AvatarSchema.describe(''),
})

export type UserBlocklistMasterCardMerchantSchema =
  typeof UserBlocklistMasterCardMerchantSchema.infer

export const MasterCardActionReportSchema = type({
  'mastercard_action_id?': type('number.integer').describe(
    'The id of mastercard action being reported.',
  ),
  'type?': type('string').describe('The id of mastercard action being reported.'),
  'status?': type('string').describe('The id of mastercard action being reported.'),
  'merchant_id?': type('string').describe('The reported merchant.'),
  'merchant_name?': type('string').describe('The name of the merchant.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the merchant.',
  ),
})

export type MasterCardActionReportSchema = typeof MasterCardActionReportSchema.infer

export const RequestResponseSchema = type({
  'amount_responded?': AmountSchema.describe('The Amount the RequestResponse was accepted with.'),
  'status?': type('string').describe(
    'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'currency_conversion_quote_id?': type('number.integer').describe(
    'When the request is accepted on a monetary account with a different currency, a quote is expected to convert.',
  ),
  'id?': type('number.integer').describe('The id of the Request Response.'),
  'created?': type('string').describe('The timestamp when the Request Response was created.'),
  'updated?': type('string').describe(
    'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
  ),
  'time_responded?': type('string').describe(
    'The timestamp of when the RequestResponse was responded to.',
  ),
  'time_expiry?': type('string').describe(
    'The timestamp of when the RequestResponse expired or will expire.',
  ),
  'time_refund_requested?': type('string').describe(
    'The timestamp of when a refund request for the RequestResponse was claimed.',
  ),
  'time_refunded?': type('string').describe(
    'The timestamp of when the RequestResponse was refunded.',
  ),
  'user_refund_requested?': LabelUserSchema.describe(
    'The label of the user that requested the refund.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the RequestResponse was received on.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested Amount.'),
  'description?': type('string').describe(
    'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
  ),
  'attachment?': type(AttachmentSchema)
    .array()
    .describe('The Attachments attached to the RequestResponse.'),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestResponse must have.',
  ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'geolocation?': GeolocationSchema.describe(
    'The Geolocation where the RequestResponse was created.',
  ),
  'type?': type('string').describe(
    'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
  ),
  'sub_type?': type('string').describe(
    'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
  ),
  'mandate_identifier?': type('string').describe(
    'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
  ),
  'registration_action?': type('string').describe(
    'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
  ),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'event_id?': type('number.integer').describe('The ID of the latest event for the request.'),
  'monetary_account_preferred_id?': type('number.integer').describe(
    'The ID of the monetary account this user prefers to pay the request from.',
  ),
})

export type RequestResponseSchema = typeof RequestResponseSchema.infer

export const WhitelistSchema = type({})

export type WhitelistSchema = typeof WhitelistSchema.infer

export const WhitelistResultViewAnchoredObjectSchema = type({
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'requestResponse?': RequestResponseSchema.describe('The RequestResponse object'),
  'draftPayment?': DraftPaymentSchema.describe('The DraftPayment object'),
})

export type WhitelistResultViewAnchoredObjectSchema =
  typeof WhitelistResultViewAnchoredObjectSchema.infer

export const WhitelistResultSchema = type({
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'status?': type('string').describe('The status of the WhitelistResult.'),
  'sub_status?': type('string').describe('The subStatus of the WhitelistResult.'),
  'error_message?': type(ErrorSchema)
    .array()
    .describe('The message when the whitelist result has failed due to user error.'),
  'whitelist?': WhitelistSchema.describe('The corresponding whitelist.'),
  'object?': WhitelistResultViewAnchoredObjectSchema.describe(
    'The details of the external object the event was created for.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
})

export type WhitelistResultSchema = typeof WhitelistResultSchema.infer

export const TransferwiseQuoteSchema = type({
  currency_source: type('string').describe('The source currency.'),
  currency_target: type('string').describe('The target currency.'),
  'amount_source?': AmountSchema.describe('The source amount.'),
  'amount_target?': AmountSchema.describe('The target amount.'),
  'id?': type('number.integer').describe('The id of the quote.'),
  'created?': type('string').describe("The timestamp of the quote's creation."),
  'updated?': type('string').describe("The timestamp of the quote's last update."),
  'time_expiry?': type('string').describe('The expiration timestamp of the quote.'),
  'quote_id?': type('string').describe('The quote id Transferwise needs.'),
  'amount_fee?': AmountSchema.describe('The fee amount.'),
  'rate?': type('string').describe('The rate.'),
  'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
})

export type TransferwiseQuoteSchema = typeof TransferwiseQuoteSchema.infer

export const TransferwiseTransferSchema = type({
  monetary_account_id: type('string').describe(
    'The id of the monetary account the payment should be made from.',
  ),
  recipient_id: type('string').describe('The id of the target account.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
  ),
  'status?': type('string').describe('The status.'),
  'sub_status?': type('string').describe('The subStatus.'),
  'status_transferwise?': type('string').describe('The status as Transferwise reports it.'),
  'status_transferwise_issue?': type('string').describe(
    'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
  ),
  'amount_source?': AmountSchema.describe('The source amount.'),
  'amount_target?': AmountSchema.describe('The target amount.'),
  'rate?': type('string').describe('The rate of the payment.'),
  'reference?': type('string').describe('The reference of the payment.'),
  'pay_in_reference?': type('string').describe('The Pay-In reference of the payment.'),
  'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
  'quote?': TransferwiseQuoteSchema.describe('The quote details used to created the payment.'),
})

export type TransferwiseTransferSchema = typeof TransferwiseTransferSchema.infer

export const ShareInviteMonetaryAccountInquirySchema = type({
  'counter_user_alias?': LabelUserSchema.describe('The label of the user to share with.'),
  'access_type?': type('string').describe('Type of access that is in place.'),
  'draft_share_invite_bank_id?': type('number.integer').describe(
    'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
  ),
  'share_detail?': ShareDetailSchema.describe(
    'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
  ),
  'status?': type('string').describe('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
  'relationship?': type('string').describe(
    'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
  ),
  'share_type?': type('string').describe(
    'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
  ),
  'start_date?': type('string').describe(
    'DEPRECATED: USE `access_type` INSTEAD | The start date of this share.',
  ),
  'end_date?': type('string').describe(
    'DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label of the monetary account that's being shared.",
  ),
  'user_alias_created?': LabelUserSchema.describe('The user who created the share.'),
  'user_alias_revoked?': LabelUserSchema.describe('The user who revoked the share.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the share applies to.',
  ),
  'id?': type('number.integer').describe('The id of the newly created share invite.'),
})

export type ShareInviteMonetaryAccountInquirySchema =
  typeof ShareInviteMonetaryAccountInquirySchema.infer

export const SofortMerchantTransactionSchema = type({
  'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
  'issuer?': type('string').describe('The BIC of the issuer.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this sofort merchant transaction links to.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account to add money to.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account the money comes from.',
  ),
  'amount_guaranteed?': AmountSchema.describe(
    'In case of a successful transaction, the amount of money that will be transferred.',
  ),
  'issuer_authentication_url?': type('string').describe('The URL to visit to '),
  'status?': type('string').describe('The status of the transaction.'),
  'error_message?': type(ErrorSchema).array().describe('The error message of the transaction.'),
  'transaction_identifier?': type('string').describe(
    "The 'transaction ID' of the Sofort transaction.",
  ),
})

export type SofortMerchantTransactionSchema = typeof SofortMerchantTransactionSchema.infer

export const EventSchema = scope({
  BunqMeTabSchema: BunqMeTabSchema,
  BunqMeTabResultResponseSchema: BunqMeTabResultResponseSchema,
  BunqMeFundraiserResultSchema: BunqMeFundraiserResultSchema,
  CardSchema: CardSchema,
  CardDebitSchema: CardDebitSchema,
  DraftPaymentSchema: DraftPaymentSchema,
  FeatureAnnouncementSchema: FeatureAnnouncementSchema,
  IdealMerchantTransactionSchema: IdealMerchantTransactionSchema,
  InvoiceSchema: InvoiceSchema,
  SchedulePaymentSchema: SchedulePaymentSchema,
  SchedulePaymentBatchSchema: SchedulePaymentBatchSchema,
  ScheduleInstanceSchema: ScheduleInstanceSchema,
  BankSwitchServiceNetherlandsIncomingPaymentSchema:
    BankSwitchServiceNetherlandsIncomingPaymentSchema,
  PaymentSchema: PaymentSchema,
  PaymentBatchSchema: PaymentBatchSchema,
  RequestResponseSchema: RequestResponseSchema,
  ShareInviteMonetaryAccountInquirySchema: ShareInviteMonetaryAccountInquirySchema,
  ShareInviteMonetaryAccountResponseSchema: ShareInviteMonetaryAccountResponseSchema,
  SofortMerchantTransactionSchema: SofortMerchantTransactionSchema,
  TransferwiseTransferSchema: TransferwiseTransferSchema,
  AmountSchema: AmountSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  LabelCardSchema: LabelCardSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  MasterCardActionRefundSchema: MasterCardActionRefundSchema,
  CashbackPayoutItemSchema: CashbackPayoutItemSchema,
  PointMutationSchema: PointMutationSchema,
  UserBlocklistMasterCardMerchantSchema: UserBlocklistMasterCardMerchantSchema,
  MasterCardActionReportSchema: MasterCardActionReportSchema,
  CompanyEmployeeCardReceiptSchema: CompanyEmployeeCardReceiptSchema,
  BunqIdSchema: BunqIdSchema,
  LabelUserSchema: LabelUserSchema,
  AddressSchema: AddressSchema,
  GeolocationSchema: GeolocationSchema,
  WhitelistResultSchema: WhitelistResultSchema,
  CurrencyConversionSchema: CurrencyConversionSchema,
  EventSchema: {
    'id?': ['number.integer', '@', 'The id of the event.'],
    'created?': ['string', '@', "The timestamp of the event's creation."],
    'updated?': ['string', '@', "The timestamp of the event's last update."],
    'action?': ['string', '@', 'The performed action. Can be: CREATE or UPDATE.'],
    'user_id?': [
      'string',
      '@',
      'The id of the user the event applied to (if it was a user event).',
    ],
    'monetary_account_id?': [
      'string',
      '@',
      'The id of the monetary account the event applied to (if it was a monetary account event).',
    ],
    'object?': [
      'EventObjectSchema',
      '@',
      'The details of the external object the event was created for.',
    ],
    'status?': [
      'string',
      '@',
      'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
    ],
    'object_data_at_event?': [
      'EventObjectSchema',
      '@',
      'Fields of the external model which we have stored so we know what they were at the time of the event.',
    ],
    'is_event_latest_for_object?': [
      'boolean',
      '@',
      'Indicator whether this is the latest event for the object.',
    ],
    'is_event_reassignable?': [
      'boolean',
      '@',
      'Indicator whether this is event can be reassigned to another Monetary Account.',
    ],
  },
  MasterCardActionSchema: {
    'id?': ['number.integer', '@', 'The id of the MastercardAction.'],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the monetary account this action links to.',
    ],
    'card_id?': ['number.integer', '@', 'The id of the card this action links to.'],
    'amount_local?': ['AmountSchema', '@', 'The amount of the transaction in local currency.'],
    'amount_converted?': ['AmountSchema', '@', 'The amount of the transaction in local currency.'],
    'amount_billing?': [
      'AmountSchema',
      '@',
      "The amount of the transaction in the monetary account's currency.",
    ],
    'amount_original_local?': ['AmountSchema', '@', 'The original amount in local currency.'],
    'amount_original_billing?': [
      'AmountSchema',
      '@',
      "The original amount in the monetary account's currency.",
    ],
    'amount_fee?': [
      'AmountSchema',
      '@',
      'The fee amount as charged by the merchant, if applicable.',
    ],
    'card_authorisation_id_response?': [
      'string',
      '@',
      'The response code by which authorised transaction can be identified as authorised by bunq.',
    ],
    'decision?': [
      'string',
      '@',
      'Why the transaction was denied, if it was denied, or just ALLOWED.',
    ],
    'payment_status?': [
      'string',
      '@',
      'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
    ],
    'decision_description?': [
      'string',
      '@',
      'Empty if allowed, otherwise a textual explanation of why it was denied.',
    ],
    'decision_description_translated?': [
      'string',
      '@',
      "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
    ],
    'decision_together_url?': [
      'string',
      '@',
      'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
    ],
    'description?': ['string', '@', 'The description for this transaction to display.'],
    'authorisation_status?': ['string', '@', 'The status in the authorisation process.'],
    'authorisation_type?': [
      'string',
      '@',
      'The type of transaction that was delivered using the card.',
    ],
    'pan_entry_mode_user?': [
      'string',
      '@',
      "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
    ],
    'settlement_status?': ['string', '@', 'The setlement status in the authorisation process.'],
    'clearing_status?': [
      'string',
      '@',
      "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
    ],
    'maturity_date?': ['string', '@', 'The maturity date.'],
    'city?': [
      'string',
      '@',
      'The city where the message originates from as announced by the terminal.',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The monetary account label of the account that this action is created for.',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The monetary account label of the counterparty.',
    ],
    'label_card?': ['LabelCardSchema', '@', 'The label of the card.'],
    'merchant_id?': ['string', '@', 'The identification string of the merchant.'],
    'token_status?': [
      'string',
      '@',
      'If this is a tokenisation action, this shows the status of the token.',
    ],
    'reservation_expiry_time?': [
      'string',
      '@',
      'If this is a reservation, the moment the reservation will expire.',
    ],
    'clearing_expiry_time?': [
      'string',
      '@',
      'The time when the processing of the clearing is expired, refunding the authorisation.',
    ],
    'applied_limit?': [
      'string',
      '@',
      'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
    ],
    'secure_code_id?': [
      'number.integer',
      '@',
      'The secure code id for this mastercard action or null.',
    ],
    'wallet_provider_id?': [
      'string',
      '@',
      'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
    ],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'card_tokenization_event?': [
      'EventSchema',
      '@',
      'The cardTokenization event awaiting acceptance by the user',
    ],
    'all_mastercard_action_refund?': [
      'MasterCardActionRefundSchema[]',
      '@',
      'A reference to the Refunds if they exist.',
    ],
    'pos_card_presence?': ['string', '@', 'The Card Presence type of the POS.'],
    'pos_card_holder_presence?': ['string', '@', 'The Card Holder Presence type of the POS.'],
    'eligible_whitelist_id?': ['number.integer', '@', 'The whitelist id for this action or null.'],
    'cashback_payout_item?': [
      'CashbackPayoutItemSchema',
      '@',
      'The cashback payout item for this action or null',
    ],
    'point_mutation?': ['PointMutationSchema', '@', 'The point mutation for this action or null'],
    'blacklist?': [
      'UserBlocklistMasterCardMerchantSchema',
      '@',
      'DEPRECATED. The blacklist enabled for the merchant of this transaction',
    ],
    'blocklist?': [
      'UserBlocklistMasterCardMerchantSchema',
      '@',
      'The blocklist enabled for the merchant of this transaction',
    ],
    'additional_authentication_status?': [
      'string',
      '@',
      'The status of the additional authentication performed (3ds) by the user for this transaction.',
    ],
    'pin_status?': ['string', '@', 'Status checking the provided PIN.'],
    'mastercard_action_report?': [
      'MasterCardActionReportSchema',
      '@',
      'The report for this transaction',
    ],
    'merchant_category_code?': ['string', '@', 'The MCC provided.'],
    'company_employee_card_receipt?': [
      'CompanyEmployeeCardReceiptSchema',
      '@',
      'The receipt the company employee has to provide for this transaction.',
    ],
  },
  RequestReferenceSplitTheBillAnchorObjectSchema: {
    'BillingInvoice?': ['InvoiceSchema', '@', ''],
    'DraftPayment?': ['DraftPaymentSchema', '@', ''],
    'MasterCardAction?': ['MasterCardActionSchema', '@', ''],
    'Payment?': ['PaymentSchema', '@', ''],
    'PaymentBatch?': ['PaymentBatchSchema', '@', ''],
    'RequestResponse?': ['RequestResponseSchema', '@', ''],
    'ScheduleInstance?': ['ScheduleInstanceSchema', '@', ''],
    'WhitelistResult?': ['WhitelistResultSchema', '@', ''],
    'TransferwisePayment?': ['TransferwiseTransferSchema', '@', ''],
    'CurrencyConversion?': ['CurrencyConversionSchema', '@', ''],
  },
  RequestInquirySchema: {
    'amount_inquired?': ['AmountSchema', '@', 'The requested amount.'],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
    ],
    'description?': ['string', '@', 'The description of the inquiry.'],
    'attachment?': ['BunqIdSchema[]', '@', 'The attachments attached to the payment.'],
    'merchant_reference?': [
      'string',
      '@',
      "The client's custom reference that was attached to the request and the mutation.",
    ],
    'status?': ['string', '@', 'The status of the request.'],
    'minimum_age?': [
      'number.integer',
      '@',
      'The minimum age the user accepting the RequestInquiry must have.',
    ],
    'require_address?': ['string', '@', 'Whether or not an address must be provided on accept.'],
    'want_tip?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
    ],
    'allow_amount_lower?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
    ],
    'allow_amount_higher?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
    ],
    allow_bunqme: ['boolean', '@', 'Whether or not sending a bunq.me request is allowed.'],
    'redirect_url?': [
      'string',
      '@',
      'The URL which the user is sent to after accepting or rejecting the Request.',
    ],
    'event_id?': [
      'number.integer',
      '@',
      "The ID of the associated event if the request was made using 'split the bill'.",
    ],
    'id?': ['number.integer', '@', 'The id of the created RequestInquiry.'],
    'created?': ['string', '@', "The timestamp of the payment request's creation."],
    'updated?': ['string', '@', "The timestamp of the payment request's last update."],
    'time_responded?': [
      'string',
      '@',
      'The timestamp of when the payment request was responded to.',
    ],
    'time_expiry?': ['string', '@', 'The timestamp of when the payment request expired.'],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the monetary account the request response applies to.',
    ],
    'amount_responded?': ['AmountSchema', '@', 'The responded amount.'],
    'user_alias_created?': [
      'LabelUserSchema',
      '@',
      "The label that's displayed to the counterparty with the mutation. Includes user.",
    ],
    'user_alias_revoked?': [
      'LabelUserSchema',
      '@',
      "The label that's displayed to the counterparty with the mutation. Includes user.",
    ],
    'batch_id?': ['number.integer', '@', 'The id of the batch if the request was part of a batch.'],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the scheduled job if the request was scheduled.',
    ],
    'bunqme_share_url?': ['string', '@', 'The url that points to the bunq.me request.'],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'The shipping address provided by the accepting user if an address was requested.',
    ],
    'address_billing?': [
      'AddressSchema',
      '@',
      'The billing address provided by the accepting user if an address was requested.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The geolocation where the payment was done.'],
    'reference_split_the_bill?': [
      'RequestReferenceSplitTheBillAnchorObjectSchema',
      '@',
      'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
    ],
  },
  RequestInquiryBatchSchema: {
    'request_inquiries?': ['RequestInquirySchema[]', '@', 'The list of requests that were made.'],
    'status?': ['string', '@', 'The status of the request.'],
    'total_amount_inquired?': [
      'AmountSchema',
      '@',
      'The total amount originally inquired for this batch.',
    ],
    'event_id?': [
      'number.integer',
      '@',
      "The ID of the associated event if the request batch was made using 'split the bill'.",
    ],
    'reference_split_the_bill?': [
      'RequestReferenceSplitTheBillAnchorObjectSchema',
      '@',
      'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
    ],
  },
  EventObjectSchema: {
    'BunqMeTab?': ['BunqMeTabSchema', '@', ''],
    'BunqMeTabResultResponse?': ['BunqMeTabResultResponseSchema', '@', ''],
    'BunqMeFundraiserResult?': ['BunqMeFundraiserResultSchema', '@', ''],
    'Card?': ['CardSchema', '@', ''],
    'CardDebit?': ['CardDebitSchema', '@', ''],
    'DraftPayment?': ['DraftPaymentSchema', '@', ''],
    'FeatureAnnouncement?': ['FeatureAnnouncementSchema', '@', ''],
    'IdealMerchantTransaction?': ['IdealMerchantTransactionSchema', '@', ''],
    'Invoice?': ['InvoiceSchema', '@', ''],
    'ScheduledPayment?': ['SchedulePaymentSchema', '@', ''],
    'ScheduledPaymentBatch?': ['SchedulePaymentBatchSchema', '@', ''],
    'ScheduledInstance?': ['ScheduleInstanceSchema', '@', ''],
    'MasterCardAction?': ['MasterCardActionSchema', '@', ''],
    'BankSwitchServiceNetherlandsIncomingPayment?': [
      'BankSwitchServiceNetherlandsIncomingPaymentSchema',
      '@',
      '',
    ],
    'Payment?': ['PaymentSchema', '@', ''],
    'PaymentBatch?': ['PaymentBatchSchema', '@', ''],
    'RequestInquiryBatch?': ['RequestInquiryBatchSchema', '@', ''],
    'RequestInquiry?': ['RequestInquirySchema', '@', ''],
    'RequestResponse?': ['RequestResponseSchema', '@', ''],
    'ShareInviteBankInquiry?': ['ShareInviteMonetaryAccountInquirySchema', '@', ''],
    'ShareInviteBankResponse?': ['ShareInviteMonetaryAccountResponseSchema', '@', ''],
    'SofortMerchantTransaction?': ['SofortMerchantTransactionSchema', '@', ''],
    'TransferwisePayment?': ['TransferwiseTransferSchema', '@', ''],
  },
}).export().EventSchema

export type EventSchema = typeof EventSchema.infer

export const EventObjectSchema = scope({
  BunqMeTabSchema: BunqMeTabSchema,
  BunqMeTabResultResponseSchema: BunqMeTabResultResponseSchema,
  BunqMeFundraiserResultSchema: BunqMeFundraiserResultSchema,
  CardSchema: CardSchema,
  CardDebitSchema: CardDebitSchema,
  DraftPaymentSchema: DraftPaymentSchema,
  FeatureAnnouncementSchema: FeatureAnnouncementSchema,
  IdealMerchantTransactionSchema: IdealMerchantTransactionSchema,
  InvoiceSchema: InvoiceSchema,
  SchedulePaymentSchema: SchedulePaymentSchema,
  SchedulePaymentBatchSchema: SchedulePaymentBatchSchema,
  ScheduleInstanceSchema: ScheduleInstanceSchema,
  BankSwitchServiceNetherlandsIncomingPaymentSchema:
    BankSwitchServiceNetherlandsIncomingPaymentSchema,
  PaymentSchema: PaymentSchema,
  PaymentBatchSchema: PaymentBatchSchema,
  RequestResponseSchema: RequestResponseSchema,
  ShareInviteMonetaryAccountInquirySchema: ShareInviteMonetaryAccountInquirySchema,
  ShareInviteMonetaryAccountResponseSchema: ShareInviteMonetaryAccountResponseSchema,
  SofortMerchantTransactionSchema: SofortMerchantTransactionSchema,
  TransferwiseTransferSchema: TransferwiseTransferSchema,
  AmountSchema: AmountSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  LabelCardSchema: LabelCardSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  MasterCardActionRefundSchema: MasterCardActionRefundSchema,
  CashbackPayoutItemSchema: CashbackPayoutItemSchema,
  PointMutationSchema: PointMutationSchema,
  UserBlocklistMasterCardMerchantSchema: UserBlocklistMasterCardMerchantSchema,
  MasterCardActionReportSchema: MasterCardActionReportSchema,
  CompanyEmployeeCardReceiptSchema: CompanyEmployeeCardReceiptSchema,
  BunqIdSchema: BunqIdSchema,
  LabelUserSchema: LabelUserSchema,
  AddressSchema: AddressSchema,
  GeolocationSchema: GeolocationSchema,
  WhitelistResultSchema: WhitelistResultSchema,
  CurrencyConversionSchema: CurrencyConversionSchema,
  EventSchema: {
    'id?': ['number.integer', '@', 'The id of the event.'],
    'created?': ['string', '@', "The timestamp of the event's creation."],
    'updated?': ['string', '@', "The timestamp of the event's last update."],
    'action?': ['string', '@', 'The performed action. Can be: CREATE or UPDATE.'],
    'user_id?': [
      'string',
      '@',
      'The id of the user the event applied to (if it was a user event).',
    ],
    'monetary_account_id?': [
      'string',
      '@',
      'The id of the monetary account the event applied to (if it was a monetary account event).',
    ],
    'object?': [
      'EventObjectSchema',
      '@',
      'The details of the external object the event was created for.',
    ],
    'status?': [
      'string',
      '@',
      'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
    ],
    'object_data_at_event?': [
      'EventObjectSchema',
      '@',
      'Fields of the external model which we have stored so we know what they were at the time of the event.',
    ],
    'is_event_latest_for_object?': [
      'boolean',
      '@',
      'Indicator whether this is the latest event for the object.',
    ],
    'is_event_reassignable?': [
      'boolean',
      '@',
      'Indicator whether this is event can be reassigned to another Monetary Account.',
    ],
  },
  MasterCardActionSchema: {
    'id?': ['number.integer', '@', 'The id of the MastercardAction.'],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the monetary account this action links to.',
    ],
    'card_id?': ['number.integer', '@', 'The id of the card this action links to.'],
    'amount_local?': ['AmountSchema', '@', 'The amount of the transaction in local currency.'],
    'amount_converted?': ['AmountSchema', '@', 'The amount of the transaction in local currency.'],
    'amount_billing?': [
      'AmountSchema',
      '@',
      "The amount of the transaction in the monetary account's currency.",
    ],
    'amount_original_local?': ['AmountSchema', '@', 'The original amount in local currency.'],
    'amount_original_billing?': [
      'AmountSchema',
      '@',
      "The original amount in the monetary account's currency.",
    ],
    'amount_fee?': [
      'AmountSchema',
      '@',
      'The fee amount as charged by the merchant, if applicable.',
    ],
    'card_authorisation_id_response?': [
      'string',
      '@',
      'The response code by which authorised transaction can be identified as authorised by bunq.',
    ],
    'decision?': [
      'string',
      '@',
      'Why the transaction was denied, if it was denied, or just ALLOWED.',
    ],
    'payment_status?': [
      'string',
      '@',
      'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
    ],
    'decision_description?': [
      'string',
      '@',
      'Empty if allowed, otherwise a textual explanation of why it was denied.',
    ],
    'decision_description_translated?': [
      'string',
      '@',
      "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
    ],
    'decision_together_url?': [
      'string',
      '@',
      'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
    ],
    'description?': ['string', '@', 'The description for this transaction to display.'],
    'authorisation_status?': ['string', '@', 'The status in the authorisation process.'],
    'authorisation_type?': [
      'string',
      '@',
      'The type of transaction that was delivered using the card.',
    ],
    'pan_entry_mode_user?': [
      'string',
      '@',
      "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
    ],
    'settlement_status?': ['string', '@', 'The setlement status in the authorisation process.'],
    'clearing_status?': [
      'string',
      '@',
      "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
    ],
    'maturity_date?': ['string', '@', 'The maturity date.'],
    'city?': [
      'string',
      '@',
      'The city where the message originates from as announced by the terminal.',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The monetary account label of the account that this action is created for.',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The monetary account label of the counterparty.',
    ],
    'label_card?': ['LabelCardSchema', '@', 'The label of the card.'],
    'merchant_id?': ['string', '@', 'The identification string of the merchant.'],
    'token_status?': [
      'string',
      '@',
      'If this is a tokenisation action, this shows the status of the token.',
    ],
    'reservation_expiry_time?': [
      'string',
      '@',
      'If this is a reservation, the moment the reservation will expire.',
    ],
    'clearing_expiry_time?': [
      'string',
      '@',
      'The time when the processing of the clearing is expired, refunding the authorisation.',
    ],
    'applied_limit?': [
      'string',
      '@',
      'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
    ],
    'secure_code_id?': [
      'number.integer',
      '@',
      'The secure code id for this mastercard action or null.',
    ],
    'wallet_provider_id?': [
      'string',
      '@',
      'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
    ],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'card_tokenization_event?': [
      'EventSchema',
      '@',
      'The cardTokenization event awaiting acceptance by the user',
    ],
    'all_mastercard_action_refund?': [
      'MasterCardActionRefundSchema[]',
      '@',
      'A reference to the Refunds if they exist.',
    ],
    'pos_card_presence?': ['string', '@', 'The Card Presence type of the POS.'],
    'pos_card_holder_presence?': ['string', '@', 'The Card Holder Presence type of the POS.'],
    'eligible_whitelist_id?': ['number.integer', '@', 'The whitelist id for this action or null.'],
    'cashback_payout_item?': [
      'CashbackPayoutItemSchema',
      '@',
      'The cashback payout item for this action or null',
    ],
    'point_mutation?': ['PointMutationSchema', '@', 'The point mutation for this action or null'],
    'blacklist?': [
      'UserBlocklistMasterCardMerchantSchema',
      '@',
      'DEPRECATED. The blacklist enabled for the merchant of this transaction',
    ],
    'blocklist?': [
      'UserBlocklistMasterCardMerchantSchema',
      '@',
      'The blocklist enabled for the merchant of this transaction',
    ],
    'additional_authentication_status?': [
      'string',
      '@',
      'The status of the additional authentication performed (3ds) by the user for this transaction.',
    ],
    'pin_status?': ['string', '@', 'Status checking the provided PIN.'],
    'mastercard_action_report?': [
      'MasterCardActionReportSchema',
      '@',
      'The report for this transaction',
    ],
    'merchant_category_code?': ['string', '@', 'The MCC provided.'],
    'company_employee_card_receipt?': [
      'CompanyEmployeeCardReceiptSchema',
      '@',
      'The receipt the company employee has to provide for this transaction.',
    ],
  },
  RequestReferenceSplitTheBillAnchorObjectSchema: {
    'BillingInvoice?': ['InvoiceSchema', '@', ''],
    'DraftPayment?': ['DraftPaymentSchema', '@', ''],
    'MasterCardAction?': ['MasterCardActionSchema', '@', ''],
    'Payment?': ['PaymentSchema', '@', ''],
    'PaymentBatch?': ['PaymentBatchSchema', '@', ''],
    'RequestResponse?': ['RequestResponseSchema', '@', ''],
    'ScheduleInstance?': ['ScheduleInstanceSchema', '@', ''],
    'WhitelistResult?': ['WhitelistResultSchema', '@', ''],
    'TransferwisePayment?': ['TransferwiseTransferSchema', '@', ''],
    'CurrencyConversion?': ['CurrencyConversionSchema', '@', ''],
  },
  RequestInquirySchema: {
    'amount_inquired?': ['AmountSchema', '@', 'The requested amount.'],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
    ],
    'description?': ['string', '@', 'The description of the inquiry.'],
    'attachment?': ['BunqIdSchema[]', '@', 'The attachments attached to the payment.'],
    'merchant_reference?': [
      'string',
      '@',
      "The client's custom reference that was attached to the request and the mutation.",
    ],
    'status?': ['string', '@', 'The status of the request.'],
    'minimum_age?': [
      'number.integer',
      '@',
      'The minimum age the user accepting the RequestInquiry must have.',
    ],
    'require_address?': ['string', '@', 'Whether or not an address must be provided on accept.'],
    'want_tip?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
    ],
    'allow_amount_lower?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
    ],
    'allow_amount_higher?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
    ],
    allow_bunqme: ['boolean', '@', 'Whether or not sending a bunq.me request is allowed.'],
    'redirect_url?': [
      'string',
      '@',
      'The URL which the user is sent to after accepting or rejecting the Request.',
    ],
    'event_id?': [
      'number.integer',
      '@',
      "The ID of the associated event if the request was made using 'split the bill'.",
    ],
    'id?': ['number.integer', '@', 'The id of the created RequestInquiry.'],
    'created?': ['string', '@', "The timestamp of the payment request's creation."],
    'updated?': ['string', '@', "The timestamp of the payment request's last update."],
    'time_responded?': [
      'string',
      '@',
      'The timestamp of when the payment request was responded to.',
    ],
    'time_expiry?': ['string', '@', 'The timestamp of when the payment request expired.'],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the monetary account the request response applies to.',
    ],
    'amount_responded?': ['AmountSchema', '@', 'The responded amount.'],
    'user_alias_created?': [
      'LabelUserSchema',
      '@',
      "The label that's displayed to the counterparty with the mutation. Includes user.",
    ],
    'user_alias_revoked?': [
      'LabelUserSchema',
      '@',
      "The label that's displayed to the counterparty with the mutation. Includes user.",
    ],
    'batch_id?': ['number.integer', '@', 'The id of the batch if the request was part of a batch.'],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the scheduled job if the request was scheduled.',
    ],
    'bunqme_share_url?': ['string', '@', 'The url that points to the bunq.me request.'],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'The shipping address provided by the accepting user if an address was requested.',
    ],
    'address_billing?': [
      'AddressSchema',
      '@',
      'The billing address provided by the accepting user if an address was requested.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The geolocation where the payment was done.'],
    'reference_split_the_bill?': [
      'RequestReferenceSplitTheBillAnchorObjectSchema',
      '@',
      'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
    ],
  },
  RequestInquiryBatchSchema: {
    'request_inquiries?': ['RequestInquirySchema[]', '@', 'The list of requests that were made.'],
    'status?': ['string', '@', 'The status of the request.'],
    'total_amount_inquired?': [
      'AmountSchema',
      '@',
      'The total amount originally inquired for this batch.',
    ],
    'event_id?': [
      'number.integer',
      '@',
      "The ID of the associated event if the request batch was made using 'split the bill'.",
    ],
    'reference_split_the_bill?': [
      'RequestReferenceSplitTheBillAnchorObjectSchema',
      '@',
      'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
    ],
  },
  EventObjectSchema: {
    'BunqMeTab?': ['BunqMeTabSchema', '@', ''],
    'BunqMeTabResultResponse?': ['BunqMeTabResultResponseSchema', '@', ''],
    'BunqMeFundraiserResult?': ['BunqMeFundraiserResultSchema', '@', ''],
    'Card?': ['CardSchema', '@', ''],
    'CardDebit?': ['CardDebitSchema', '@', ''],
    'DraftPayment?': ['DraftPaymentSchema', '@', ''],
    'FeatureAnnouncement?': ['FeatureAnnouncementSchema', '@', ''],
    'IdealMerchantTransaction?': ['IdealMerchantTransactionSchema', '@', ''],
    'Invoice?': ['InvoiceSchema', '@', ''],
    'ScheduledPayment?': ['SchedulePaymentSchema', '@', ''],
    'ScheduledPaymentBatch?': ['SchedulePaymentBatchSchema', '@', ''],
    'ScheduledInstance?': ['ScheduleInstanceSchema', '@', ''],
    'MasterCardAction?': ['MasterCardActionSchema', '@', ''],
    'BankSwitchServiceNetherlandsIncomingPayment?': [
      'BankSwitchServiceNetherlandsIncomingPaymentSchema',
      '@',
      '',
    ],
    'Payment?': ['PaymentSchema', '@', ''],
    'PaymentBatch?': ['PaymentBatchSchema', '@', ''],
    'RequestInquiryBatch?': ['RequestInquiryBatchSchema', '@', ''],
    'RequestInquiry?': ['RequestInquirySchema', '@', ''],
    'RequestResponse?': ['RequestResponseSchema', '@', ''],
    'ShareInviteBankInquiry?': ['ShareInviteMonetaryAccountInquirySchema', '@', ''],
    'ShareInviteBankResponse?': ['ShareInviteMonetaryAccountResponseSchema', '@', ''],
    'SofortMerchantTransaction?': ['SofortMerchantTransactionSchema', '@', ''],
    'TransferwisePayment?': ['TransferwiseTransferSchema', '@', ''],
  },
}).export().EventObjectSchema

export type EventObjectSchema = typeof EventObjectSchema.infer

export const MasterCardActionSchema = scope({
  BunqMeTabSchema: BunqMeTabSchema,
  BunqMeTabResultResponseSchema: BunqMeTabResultResponseSchema,
  BunqMeFundraiserResultSchema: BunqMeFundraiserResultSchema,
  CardSchema: CardSchema,
  CardDebitSchema: CardDebitSchema,
  DraftPaymentSchema: DraftPaymentSchema,
  FeatureAnnouncementSchema: FeatureAnnouncementSchema,
  IdealMerchantTransactionSchema: IdealMerchantTransactionSchema,
  InvoiceSchema: InvoiceSchema,
  SchedulePaymentSchema: SchedulePaymentSchema,
  SchedulePaymentBatchSchema: SchedulePaymentBatchSchema,
  ScheduleInstanceSchema: ScheduleInstanceSchema,
  BankSwitchServiceNetherlandsIncomingPaymentSchema:
    BankSwitchServiceNetherlandsIncomingPaymentSchema,
  PaymentSchema: PaymentSchema,
  PaymentBatchSchema: PaymentBatchSchema,
  RequestResponseSchema: RequestResponseSchema,
  ShareInviteMonetaryAccountInquirySchema: ShareInviteMonetaryAccountInquirySchema,
  ShareInviteMonetaryAccountResponseSchema: ShareInviteMonetaryAccountResponseSchema,
  SofortMerchantTransactionSchema: SofortMerchantTransactionSchema,
  TransferwiseTransferSchema: TransferwiseTransferSchema,
  AmountSchema: AmountSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  LabelCardSchema: LabelCardSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  MasterCardActionRefundSchema: MasterCardActionRefundSchema,
  CashbackPayoutItemSchema: CashbackPayoutItemSchema,
  PointMutationSchema: PointMutationSchema,
  UserBlocklistMasterCardMerchantSchema: UserBlocklistMasterCardMerchantSchema,
  MasterCardActionReportSchema: MasterCardActionReportSchema,
  CompanyEmployeeCardReceiptSchema: CompanyEmployeeCardReceiptSchema,
  BunqIdSchema: BunqIdSchema,
  LabelUserSchema: LabelUserSchema,
  AddressSchema: AddressSchema,
  GeolocationSchema: GeolocationSchema,
  WhitelistResultSchema: WhitelistResultSchema,
  CurrencyConversionSchema: CurrencyConversionSchema,
  EventSchema: {
    'id?': ['number.integer', '@', 'The id of the event.'],
    'created?': ['string', '@', "The timestamp of the event's creation."],
    'updated?': ['string', '@', "The timestamp of the event's last update."],
    'action?': ['string', '@', 'The performed action. Can be: CREATE or UPDATE.'],
    'user_id?': [
      'string',
      '@',
      'The id of the user the event applied to (if it was a user event).',
    ],
    'monetary_account_id?': [
      'string',
      '@',
      'The id of the monetary account the event applied to (if it was a monetary account event).',
    ],
    'object?': [
      'EventObjectSchema',
      '@',
      'The details of the external object the event was created for.',
    ],
    'status?': [
      'string',
      '@',
      'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
    ],
    'object_data_at_event?': [
      'EventObjectSchema',
      '@',
      'Fields of the external model which we have stored so we know what they were at the time of the event.',
    ],
    'is_event_latest_for_object?': [
      'boolean',
      '@',
      'Indicator whether this is the latest event for the object.',
    ],
    'is_event_reassignable?': [
      'boolean',
      '@',
      'Indicator whether this is event can be reassigned to another Monetary Account.',
    ],
  },
  MasterCardActionSchema: {
    'id?': ['number.integer', '@', 'The id of the MastercardAction.'],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the monetary account this action links to.',
    ],
    'card_id?': ['number.integer', '@', 'The id of the card this action links to.'],
    'amount_local?': ['AmountSchema', '@', 'The amount of the transaction in local currency.'],
    'amount_converted?': ['AmountSchema', '@', 'The amount of the transaction in local currency.'],
    'amount_billing?': [
      'AmountSchema',
      '@',
      "The amount of the transaction in the monetary account's currency.",
    ],
    'amount_original_local?': ['AmountSchema', '@', 'The original amount in local currency.'],
    'amount_original_billing?': [
      'AmountSchema',
      '@',
      "The original amount in the monetary account's currency.",
    ],
    'amount_fee?': [
      'AmountSchema',
      '@',
      'The fee amount as charged by the merchant, if applicable.',
    ],
    'card_authorisation_id_response?': [
      'string',
      '@',
      'The response code by which authorised transaction can be identified as authorised by bunq.',
    ],
    'decision?': [
      'string',
      '@',
      'Why the transaction was denied, if it was denied, or just ALLOWED.',
    ],
    'payment_status?': [
      'string',
      '@',
      'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
    ],
    'decision_description?': [
      'string',
      '@',
      'Empty if allowed, otherwise a textual explanation of why it was denied.',
    ],
    'decision_description_translated?': [
      'string',
      '@',
      "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
    ],
    'decision_together_url?': [
      'string',
      '@',
      'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
    ],
    'description?': ['string', '@', 'The description for this transaction to display.'],
    'authorisation_status?': ['string', '@', 'The status in the authorisation process.'],
    'authorisation_type?': [
      'string',
      '@',
      'The type of transaction that was delivered using the card.',
    ],
    'pan_entry_mode_user?': [
      'string',
      '@',
      "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
    ],
    'settlement_status?': ['string', '@', 'The setlement status in the authorisation process.'],
    'clearing_status?': [
      'string',
      '@',
      "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
    ],
    'maturity_date?': ['string', '@', 'The maturity date.'],
    'city?': [
      'string',
      '@',
      'The city where the message originates from as announced by the terminal.',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The monetary account label of the account that this action is created for.',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The monetary account label of the counterparty.',
    ],
    'label_card?': ['LabelCardSchema', '@', 'The label of the card.'],
    'merchant_id?': ['string', '@', 'The identification string of the merchant.'],
    'token_status?': [
      'string',
      '@',
      'If this is a tokenisation action, this shows the status of the token.',
    ],
    'reservation_expiry_time?': [
      'string',
      '@',
      'If this is a reservation, the moment the reservation will expire.',
    ],
    'clearing_expiry_time?': [
      'string',
      '@',
      'The time when the processing of the clearing is expired, refunding the authorisation.',
    ],
    'applied_limit?': [
      'string',
      '@',
      'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
    ],
    'secure_code_id?': [
      'number.integer',
      '@',
      'The secure code id for this mastercard action or null.',
    ],
    'wallet_provider_id?': [
      'string',
      '@',
      'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
    ],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'card_tokenization_event?': [
      'EventSchema',
      '@',
      'The cardTokenization event awaiting acceptance by the user',
    ],
    'all_mastercard_action_refund?': [
      'MasterCardActionRefundSchema[]',
      '@',
      'A reference to the Refunds if they exist.',
    ],
    'pos_card_presence?': ['string', '@', 'The Card Presence type of the POS.'],
    'pos_card_holder_presence?': ['string', '@', 'The Card Holder Presence type of the POS.'],
    'eligible_whitelist_id?': ['number.integer', '@', 'The whitelist id for this action or null.'],
    'cashback_payout_item?': [
      'CashbackPayoutItemSchema',
      '@',
      'The cashback payout item for this action or null',
    ],
    'point_mutation?': ['PointMutationSchema', '@', 'The point mutation for this action or null'],
    'blacklist?': [
      'UserBlocklistMasterCardMerchantSchema',
      '@',
      'DEPRECATED. The blacklist enabled for the merchant of this transaction',
    ],
    'blocklist?': [
      'UserBlocklistMasterCardMerchantSchema',
      '@',
      'The blocklist enabled for the merchant of this transaction',
    ],
    'additional_authentication_status?': [
      'string',
      '@',
      'The status of the additional authentication performed (3ds) by the user for this transaction.',
    ],
    'pin_status?': ['string', '@', 'Status checking the provided PIN.'],
    'mastercard_action_report?': [
      'MasterCardActionReportSchema',
      '@',
      'The report for this transaction',
    ],
    'merchant_category_code?': ['string', '@', 'The MCC provided.'],
    'company_employee_card_receipt?': [
      'CompanyEmployeeCardReceiptSchema',
      '@',
      'The receipt the company employee has to provide for this transaction.',
    ],
  },
  RequestReferenceSplitTheBillAnchorObjectSchema: {
    'BillingInvoice?': ['InvoiceSchema', '@', ''],
    'DraftPayment?': ['DraftPaymentSchema', '@', ''],
    'MasterCardAction?': ['MasterCardActionSchema', '@', ''],
    'Payment?': ['PaymentSchema', '@', ''],
    'PaymentBatch?': ['PaymentBatchSchema', '@', ''],
    'RequestResponse?': ['RequestResponseSchema', '@', ''],
    'ScheduleInstance?': ['ScheduleInstanceSchema', '@', ''],
    'WhitelistResult?': ['WhitelistResultSchema', '@', ''],
    'TransferwisePayment?': ['TransferwiseTransferSchema', '@', ''],
    'CurrencyConversion?': ['CurrencyConversionSchema', '@', ''],
  },
  RequestInquirySchema: {
    'amount_inquired?': ['AmountSchema', '@', 'The requested amount.'],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
    ],
    'description?': ['string', '@', 'The description of the inquiry.'],
    'attachment?': ['BunqIdSchema[]', '@', 'The attachments attached to the payment.'],
    'merchant_reference?': [
      'string',
      '@',
      "The client's custom reference that was attached to the request and the mutation.",
    ],
    'status?': ['string', '@', 'The status of the request.'],
    'minimum_age?': [
      'number.integer',
      '@',
      'The minimum age the user accepting the RequestInquiry must have.',
    ],
    'require_address?': ['string', '@', 'Whether or not an address must be provided on accept.'],
    'want_tip?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
    ],
    'allow_amount_lower?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
    ],
    'allow_amount_higher?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
    ],
    allow_bunqme: ['boolean', '@', 'Whether or not sending a bunq.me request is allowed.'],
    'redirect_url?': [
      'string',
      '@',
      'The URL which the user is sent to after accepting or rejecting the Request.',
    ],
    'event_id?': [
      'number.integer',
      '@',
      "The ID of the associated event if the request was made using 'split the bill'.",
    ],
    'id?': ['number.integer', '@', 'The id of the created RequestInquiry.'],
    'created?': ['string', '@', "The timestamp of the payment request's creation."],
    'updated?': ['string', '@', "The timestamp of the payment request's last update."],
    'time_responded?': [
      'string',
      '@',
      'The timestamp of when the payment request was responded to.',
    ],
    'time_expiry?': ['string', '@', 'The timestamp of when the payment request expired.'],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the monetary account the request response applies to.',
    ],
    'amount_responded?': ['AmountSchema', '@', 'The responded amount.'],
    'user_alias_created?': [
      'LabelUserSchema',
      '@',
      "The label that's displayed to the counterparty with the mutation. Includes user.",
    ],
    'user_alias_revoked?': [
      'LabelUserSchema',
      '@',
      "The label that's displayed to the counterparty with the mutation. Includes user.",
    ],
    'batch_id?': ['number.integer', '@', 'The id of the batch if the request was part of a batch.'],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the scheduled job if the request was scheduled.',
    ],
    'bunqme_share_url?': ['string', '@', 'The url that points to the bunq.me request.'],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'The shipping address provided by the accepting user if an address was requested.',
    ],
    'address_billing?': [
      'AddressSchema',
      '@',
      'The billing address provided by the accepting user if an address was requested.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The geolocation where the payment was done.'],
    'reference_split_the_bill?': [
      'RequestReferenceSplitTheBillAnchorObjectSchema',
      '@',
      'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
    ],
  },
  RequestInquiryBatchSchema: {
    'request_inquiries?': ['RequestInquirySchema[]', '@', 'The list of requests that were made.'],
    'status?': ['string', '@', 'The status of the request.'],
    'total_amount_inquired?': [
      'AmountSchema',
      '@',
      'The total amount originally inquired for this batch.',
    ],
    'event_id?': [
      'number.integer',
      '@',
      "The ID of the associated event if the request batch was made using 'split the bill'.",
    ],
    'reference_split_the_bill?': [
      'RequestReferenceSplitTheBillAnchorObjectSchema',
      '@',
      'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
    ],
  },
  EventObjectSchema: {
    'BunqMeTab?': ['BunqMeTabSchema', '@', ''],
    'BunqMeTabResultResponse?': ['BunqMeTabResultResponseSchema', '@', ''],
    'BunqMeFundraiserResult?': ['BunqMeFundraiserResultSchema', '@', ''],
    'Card?': ['CardSchema', '@', ''],
    'CardDebit?': ['CardDebitSchema', '@', ''],
    'DraftPayment?': ['DraftPaymentSchema', '@', ''],
    'FeatureAnnouncement?': ['FeatureAnnouncementSchema', '@', ''],
    'IdealMerchantTransaction?': ['IdealMerchantTransactionSchema', '@', ''],
    'Invoice?': ['InvoiceSchema', '@', ''],
    'ScheduledPayment?': ['SchedulePaymentSchema', '@', ''],
    'ScheduledPaymentBatch?': ['SchedulePaymentBatchSchema', '@', ''],
    'ScheduledInstance?': ['ScheduleInstanceSchema', '@', ''],
    'MasterCardAction?': ['MasterCardActionSchema', '@', ''],
    'BankSwitchServiceNetherlandsIncomingPayment?': [
      'BankSwitchServiceNetherlandsIncomingPaymentSchema',
      '@',
      '',
    ],
    'Payment?': ['PaymentSchema', '@', ''],
    'PaymentBatch?': ['PaymentBatchSchema', '@', ''],
    'RequestInquiryBatch?': ['RequestInquiryBatchSchema', '@', ''],
    'RequestInquiry?': ['RequestInquirySchema', '@', ''],
    'RequestResponse?': ['RequestResponseSchema', '@', ''],
    'ShareInviteBankInquiry?': ['ShareInviteMonetaryAccountInquirySchema', '@', ''],
    'ShareInviteBankResponse?': ['ShareInviteMonetaryAccountResponseSchema', '@', ''],
    'SofortMerchantTransaction?': ['SofortMerchantTransactionSchema', '@', ''],
    'TransferwisePayment?': ['TransferwiseTransferSchema', '@', ''],
  },
}).export().MasterCardActionSchema

export type MasterCardActionSchema = typeof MasterCardActionSchema.infer

export const RequestInquiryBatchSchema = scope({
  BunqMeTabSchema: BunqMeTabSchema,
  BunqMeTabResultResponseSchema: BunqMeTabResultResponseSchema,
  BunqMeFundraiserResultSchema: BunqMeFundraiserResultSchema,
  CardSchema: CardSchema,
  CardDebitSchema: CardDebitSchema,
  DraftPaymentSchema: DraftPaymentSchema,
  FeatureAnnouncementSchema: FeatureAnnouncementSchema,
  IdealMerchantTransactionSchema: IdealMerchantTransactionSchema,
  InvoiceSchema: InvoiceSchema,
  SchedulePaymentSchema: SchedulePaymentSchema,
  SchedulePaymentBatchSchema: SchedulePaymentBatchSchema,
  ScheduleInstanceSchema: ScheduleInstanceSchema,
  BankSwitchServiceNetherlandsIncomingPaymentSchema:
    BankSwitchServiceNetherlandsIncomingPaymentSchema,
  PaymentSchema: PaymentSchema,
  PaymentBatchSchema: PaymentBatchSchema,
  RequestResponseSchema: RequestResponseSchema,
  ShareInviteMonetaryAccountInquirySchema: ShareInviteMonetaryAccountInquirySchema,
  ShareInviteMonetaryAccountResponseSchema: ShareInviteMonetaryAccountResponseSchema,
  SofortMerchantTransactionSchema: SofortMerchantTransactionSchema,
  TransferwiseTransferSchema: TransferwiseTransferSchema,
  AmountSchema: AmountSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  LabelCardSchema: LabelCardSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  MasterCardActionRefundSchema: MasterCardActionRefundSchema,
  CashbackPayoutItemSchema: CashbackPayoutItemSchema,
  PointMutationSchema: PointMutationSchema,
  UserBlocklistMasterCardMerchantSchema: UserBlocklistMasterCardMerchantSchema,
  MasterCardActionReportSchema: MasterCardActionReportSchema,
  CompanyEmployeeCardReceiptSchema: CompanyEmployeeCardReceiptSchema,
  BunqIdSchema: BunqIdSchema,
  LabelUserSchema: LabelUserSchema,
  AddressSchema: AddressSchema,
  GeolocationSchema: GeolocationSchema,
  WhitelistResultSchema: WhitelistResultSchema,
  CurrencyConversionSchema: CurrencyConversionSchema,
  EventSchema: {
    'id?': ['number.integer', '@', 'The id of the event.'],
    'created?': ['string', '@', "The timestamp of the event's creation."],
    'updated?': ['string', '@', "The timestamp of the event's last update."],
    'action?': ['string', '@', 'The performed action. Can be: CREATE or UPDATE.'],
    'user_id?': [
      'string',
      '@',
      'The id of the user the event applied to (if it was a user event).',
    ],
    'monetary_account_id?': [
      'string',
      '@',
      'The id of the monetary account the event applied to (if it was a monetary account event).',
    ],
    'object?': [
      'EventObjectSchema',
      '@',
      'The details of the external object the event was created for.',
    ],
    'status?': [
      'string',
      '@',
      'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
    ],
    'object_data_at_event?': [
      'EventObjectSchema',
      '@',
      'Fields of the external model which we have stored so we know what they were at the time of the event.',
    ],
    'is_event_latest_for_object?': [
      'boolean',
      '@',
      'Indicator whether this is the latest event for the object.',
    ],
    'is_event_reassignable?': [
      'boolean',
      '@',
      'Indicator whether this is event can be reassigned to another Monetary Account.',
    ],
  },
  MasterCardActionSchema: {
    'id?': ['number.integer', '@', 'The id of the MastercardAction.'],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the monetary account this action links to.',
    ],
    'card_id?': ['number.integer', '@', 'The id of the card this action links to.'],
    'amount_local?': ['AmountSchema', '@', 'The amount of the transaction in local currency.'],
    'amount_converted?': ['AmountSchema', '@', 'The amount of the transaction in local currency.'],
    'amount_billing?': [
      'AmountSchema',
      '@',
      "The amount of the transaction in the monetary account's currency.",
    ],
    'amount_original_local?': ['AmountSchema', '@', 'The original amount in local currency.'],
    'amount_original_billing?': [
      'AmountSchema',
      '@',
      "The original amount in the monetary account's currency.",
    ],
    'amount_fee?': [
      'AmountSchema',
      '@',
      'The fee amount as charged by the merchant, if applicable.',
    ],
    'card_authorisation_id_response?': [
      'string',
      '@',
      'The response code by which authorised transaction can be identified as authorised by bunq.',
    ],
    'decision?': [
      'string',
      '@',
      'Why the transaction was denied, if it was denied, or just ALLOWED.',
    ],
    'payment_status?': [
      'string',
      '@',
      'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
    ],
    'decision_description?': [
      'string',
      '@',
      'Empty if allowed, otherwise a textual explanation of why it was denied.',
    ],
    'decision_description_translated?': [
      'string',
      '@',
      "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
    ],
    'decision_together_url?': [
      'string',
      '@',
      'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
    ],
    'description?': ['string', '@', 'The description for this transaction to display.'],
    'authorisation_status?': ['string', '@', 'The status in the authorisation process.'],
    'authorisation_type?': [
      'string',
      '@',
      'The type of transaction that was delivered using the card.',
    ],
    'pan_entry_mode_user?': [
      'string',
      '@',
      "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
    ],
    'settlement_status?': ['string', '@', 'The setlement status in the authorisation process.'],
    'clearing_status?': [
      'string',
      '@',
      "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
    ],
    'maturity_date?': ['string', '@', 'The maturity date.'],
    'city?': [
      'string',
      '@',
      'The city where the message originates from as announced by the terminal.',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The monetary account label of the account that this action is created for.',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The monetary account label of the counterparty.',
    ],
    'label_card?': ['LabelCardSchema', '@', 'The label of the card.'],
    'merchant_id?': ['string', '@', 'The identification string of the merchant.'],
    'token_status?': [
      'string',
      '@',
      'If this is a tokenisation action, this shows the status of the token.',
    ],
    'reservation_expiry_time?': [
      'string',
      '@',
      'If this is a reservation, the moment the reservation will expire.',
    ],
    'clearing_expiry_time?': [
      'string',
      '@',
      'The time when the processing of the clearing is expired, refunding the authorisation.',
    ],
    'applied_limit?': [
      'string',
      '@',
      'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
    ],
    'secure_code_id?': [
      'number.integer',
      '@',
      'The secure code id for this mastercard action or null.',
    ],
    'wallet_provider_id?': [
      'string',
      '@',
      'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
    ],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'card_tokenization_event?': [
      'EventSchema',
      '@',
      'The cardTokenization event awaiting acceptance by the user',
    ],
    'all_mastercard_action_refund?': [
      'MasterCardActionRefundSchema[]',
      '@',
      'A reference to the Refunds if they exist.',
    ],
    'pos_card_presence?': ['string', '@', 'The Card Presence type of the POS.'],
    'pos_card_holder_presence?': ['string', '@', 'The Card Holder Presence type of the POS.'],
    'eligible_whitelist_id?': ['number.integer', '@', 'The whitelist id for this action or null.'],
    'cashback_payout_item?': [
      'CashbackPayoutItemSchema',
      '@',
      'The cashback payout item for this action or null',
    ],
    'point_mutation?': ['PointMutationSchema', '@', 'The point mutation for this action or null'],
    'blacklist?': [
      'UserBlocklistMasterCardMerchantSchema',
      '@',
      'DEPRECATED. The blacklist enabled for the merchant of this transaction',
    ],
    'blocklist?': [
      'UserBlocklistMasterCardMerchantSchema',
      '@',
      'The blocklist enabled for the merchant of this transaction',
    ],
    'additional_authentication_status?': [
      'string',
      '@',
      'The status of the additional authentication performed (3ds) by the user for this transaction.',
    ],
    'pin_status?': ['string', '@', 'Status checking the provided PIN.'],
    'mastercard_action_report?': [
      'MasterCardActionReportSchema',
      '@',
      'The report for this transaction',
    ],
    'merchant_category_code?': ['string', '@', 'The MCC provided.'],
    'company_employee_card_receipt?': [
      'CompanyEmployeeCardReceiptSchema',
      '@',
      'The receipt the company employee has to provide for this transaction.',
    ],
  },
  RequestReferenceSplitTheBillAnchorObjectSchema: {
    'BillingInvoice?': ['InvoiceSchema', '@', ''],
    'DraftPayment?': ['DraftPaymentSchema', '@', ''],
    'MasterCardAction?': ['MasterCardActionSchema', '@', ''],
    'Payment?': ['PaymentSchema', '@', ''],
    'PaymentBatch?': ['PaymentBatchSchema', '@', ''],
    'RequestResponse?': ['RequestResponseSchema', '@', ''],
    'ScheduleInstance?': ['ScheduleInstanceSchema', '@', ''],
    'WhitelistResult?': ['WhitelistResultSchema', '@', ''],
    'TransferwisePayment?': ['TransferwiseTransferSchema', '@', ''],
    'CurrencyConversion?': ['CurrencyConversionSchema', '@', ''],
  },
  RequestInquirySchema: {
    'amount_inquired?': ['AmountSchema', '@', 'The requested amount.'],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
    ],
    'description?': ['string', '@', 'The description of the inquiry.'],
    'attachment?': ['BunqIdSchema[]', '@', 'The attachments attached to the payment.'],
    'merchant_reference?': [
      'string',
      '@',
      "The client's custom reference that was attached to the request and the mutation.",
    ],
    'status?': ['string', '@', 'The status of the request.'],
    'minimum_age?': [
      'number.integer',
      '@',
      'The minimum age the user accepting the RequestInquiry must have.',
    ],
    'require_address?': ['string', '@', 'Whether or not an address must be provided on accept.'],
    'want_tip?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
    ],
    'allow_amount_lower?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
    ],
    'allow_amount_higher?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
    ],
    allow_bunqme: ['boolean', '@', 'Whether or not sending a bunq.me request is allowed.'],
    'redirect_url?': [
      'string',
      '@',
      'The URL which the user is sent to after accepting or rejecting the Request.',
    ],
    'event_id?': [
      'number.integer',
      '@',
      "The ID of the associated event if the request was made using 'split the bill'.",
    ],
    'id?': ['number.integer', '@', 'The id of the created RequestInquiry.'],
    'created?': ['string', '@', "The timestamp of the payment request's creation."],
    'updated?': ['string', '@', "The timestamp of the payment request's last update."],
    'time_responded?': [
      'string',
      '@',
      'The timestamp of when the payment request was responded to.',
    ],
    'time_expiry?': ['string', '@', 'The timestamp of when the payment request expired.'],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the monetary account the request response applies to.',
    ],
    'amount_responded?': ['AmountSchema', '@', 'The responded amount.'],
    'user_alias_created?': [
      'LabelUserSchema',
      '@',
      "The label that's displayed to the counterparty with the mutation. Includes user.",
    ],
    'user_alias_revoked?': [
      'LabelUserSchema',
      '@',
      "The label that's displayed to the counterparty with the mutation. Includes user.",
    ],
    'batch_id?': ['number.integer', '@', 'The id of the batch if the request was part of a batch.'],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the scheduled job if the request was scheduled.',
    ],
    'bunqme_share_url?': ['string', '@', 'The url that points to the bunq.me request.'],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'The shipping address provided by the accepting user if an address was requested.',
    ],
    'address_billing?': [
      'AddressSchema',
      '@',
      'The billing address provided by the accepting user if an address was requested.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The geolocation where the payment was done.'],
    'reference_split_the_bill?': [
      'RequestReferenceSplitTheBillAnchorObjectSchema',
      '@',
      'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
    ],
  },
  RequestInquiryBatchSchema: {
    'request_inquiries?': ['RequestInquirySchema[]', '@', 'The list of requests that were made.'],
    'status?': ['string', '@', 'The status of the request.'],
    'total_amount_inquired?': [
      'AmountSchema',
      '@',
      'The total amount originally inquired for this batch.',
    ],
    'event_id?': [
      'number.integer',
      '@',
      "The ID of the associated event if the request batch was made using 'split the bill'.",
    ],
    'reference_split_the_bill?': [
      'RequestReferenceSplitTheBillAnchorObjectSchema',
      '@',
      'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
    ],
  },
  EventObjectSchema: {
    'BunqMeTab?': ['BunqMeTabSchema', '@', ''],
    'BunqMeTabResultResponse?': ['BunqMeTabResultResponseSchema', '@', ''],
    'BunqMeFundraiserResult?': ['BunqMeFundraiserResultSchema', '@', ''],
    'Card?': ['CardSchema', '@', ''],
    'CardDebit?': ['CardDebitSchema', '@', ''],
    'DraftPayment?': ['DraftPaymentSchema', '@', ''],
    'FeatureAnnouncement?': ['FeatureAnnouncementSchema', '@', ''],
    'IdealMerchantTransaction?': ['IdealMerchantTransactionSchema', '@', ''],
    'Invoice?': ['InvoiceSchema', '@', ''],
    'ScheduledPayment?': ['SchedulePaymentSchema', '@', ''],
    'ScheduledPaymentBatch?': ['SchedulePaymentBatchSchema', '@', ''],
    'ScheduledInstance?': ['ScheduleInstanceSchema', '@', ''],
    'MasterCardAction?': ['MasterCardActionSchema', '@', ''],
    'BankSwitchServiceNetherlandsIncomingPayment?': [
      'BankSwitchServiceNetherlandsIncomingPaymentSchema',
      '@',
      '',
    ],
    'Payment?': ['PaymentSchema', '@', ''],
    'PaymentBatch?': ['PaymentBatchSchema', '@', ''],
    'RequestInquiryBatch?': ['RequestInquiryBatchSchema', '@', ''],
    'RequestInquiry?': ['RequestInquirySchema', '@', ''],
    'RequestResponse?': ['RequestResponseSchema', '@', ''],
    'ShareInviteBankInquiry?': ['ShareInviteMonetaryAccountInquirySchema', '@', ''],
    'ShareInviteBankResponse?': ['ShareInviteMonetaryAccountResponseSchema', '@', ''],
    'SofortMerchantTransaction?': ['SofortMerchantTransactionSchema', '@', ''],
    'TransferwisePayment?': ['TransferwiseTransferSchema', '@', ''],
  },
}).export().RequestInquiryBatchSchema

export type RequestInquiryBatchSchema = typeof RequestInquiryBatchSchema.infer

export const RequestInquirySchema = scope({
  BunqMeTabSchema: BunqMeTabSchema,
  BunqMeTabResultResponseSchema: BunqMeTabResultResponseSchema,
  BunqMeFundraiserResultSchema: BunqMeFundraiserResultSchema,
  CardSchema: CardSchema,
  CardDebitSchema: CardDebitSchema,
  DraftPaymentSchema: DraftPaymentSchema,
  FeatureAnnouncementSchema: FeatureAnnouncementSchema,
  IdealMerchantTransactionSchema: IdealMerchantTransactionSchema,
  InvoiceSchema: InvoiceSchema,
  SchedulePaymentSchema: SchedulePaymentSchema,
  SchedulePaymentBatchSchema: SchedulePaymentBatchSchema,
  ScheduleInstanceSchema: ScheduleInstanceSchema,
  BankSwitchServiceNetherlandsIncomingPaymentSchema:
    BankSwitchServiceNetherlandsIncomingPaymentSchema,
  PaymentSchema: PaymentSchema,
  PaymentBatchSchema: PaymentBatchSchema,
  RequestResponseSchema: RequestResponseSchema,
  ShareInviteMonetaryAccountInquirySchema: ShareInviteMonetaryAccountInquirySchema,
  ShareInviteMonetaryAccountResponseSchema: ShareInviteMonetaryAccountResponseSchema,
  SofortMerchantTransactionSchema: SofortMerchantTransactionSchema,
  TransferwiseTransferSchema: TransferwiseTransferSchema,
  AmountSchema: AmountSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  LabelCardSchema: LabelCardSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  MasterCardActionRefundSchema: MasterCardActionRefundSchema,
  CashbackPayoutItemSchema: CashbackPayoutItemSchema,
  PointMutationSchema: PointMutationSchema,
  UserBlocklistMasterCardMerchantSchema: UserBlocklistMasterCardMerchantSchema,
  MasterCardActionReportSchema: MasterCardActionReportSchema,
  CompanyEmployeeCardReceiptSchema: CompanyEmployeeCardReceiptSchema,
  BunqIdSchema: BunqIdSchema,
  LabelUserSchema: LabelUserSchema,
  AddressSchema: AddressSchema,
  GeolocationSchema: GeolocationSchema,
  WhitelistResultSchema: WhitelistResultSchema,
  CurrencyConversionSchema: CurrencyConversionSchema,
  EventSchema: {
    'id?': ['number.integer', '@', 'The id of the event.'],
    'created?': ['string', '@', "The timestamp of the event's creation."],
    'updated?': ['string', '@', "The timestamp of the event's last update."],
    'action?': ['string', '@', 'The performed action. Can be: CREATE or UPDATE.'],
    'user_id?': [
      'string',
      '@',
      'The id of the user the event applied to (if it was a user event).',
    ],
    'monetary_account_id?': [
      'string',
      '@',
      'The id of the monetary account the event applied to (if it was a monetary account event).',
    ],
    'object?': [
      'EventObjectSchema',
      '@',
      'The details of the external object the event was created for.',
    ],
    'status?': [
      'string',
      '@',
      'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
    ],
    'object_data_at_event?': [
      'EventObjectSchema',
      '@',
      'Fields of the external model which we have stored so we know what they were at the time of the event.',
    ],
    'is_event_latest_for_object?': [
      'boolean',
      '@',
      'Indicator whether this is the latest event for the object.',
    ],
    'is_event_reassignable?': [
      'boolean',
      '@',
      'Indicator whether this is event can be reassigned to another Monetary Account.',
    ],
  },
  MasterCardActionSchema: {
    'id?': ['number.integer', '@', 'The id of the MastercardAction.'],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the monetary account this action links to.',
    ],
    'card_id?': ['number.integer', '@', 'The id of the card this action links to.'],
    'amount_local?': ['AmountSchema', '@', 'The amount of the transaction in local currency.'],
    'amount_converted?': ['AmountSchema', '@', 'The amount of the transaction in local currency.'],
    'amount_billing?': [
      'AmountSchema',
      '@',
      "The amount of the transaction in the monetary account's currency.",
    ],
    'amount_original_local?': ['AmountSchema', '@', 'The original amount in local currency.'],
    'amount_original_billing?': [
      'AmountSchema',
      '@',
      "The original amount in the monetary account's currency.",
    ],
    'amount_fee?': [
      'AmountSchema',
      '@',
      'The fee amount as charged by the merchant, if applicable.',
    ],
    'card_authorisation_id_response?': [
      'string',
      '@',
      'The response code by which authorised transaction can be identified as authorised by bunq.',
    ],
    'decision?': [
      'string',
      '@',
      'Why the transaction was denied, if it was denied, or just ALLOWED.',
    ],
    'payment_status?': [
      'string',
      '@',
      'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
    ],
    'decision_description?': [
      'string',
      '@',
      'Empty if allowed, otherwise a textual explanation of why it was denied.',
    ],
    'decision_description_translated?': [
      'string',
      '@',
      "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
    ],
    'decision_together_url?': [
      'string',
      '@',
      'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
    ],
    'description?': ['string', '@', 'The description for this transaction to display.'],
    'authorisation_status?': ['string', '@', 'The status in the authorisation process.'],
    'authorisation_type?': [
      'string',
      '@',
      'The type of transaction that was delivered using the card.',
    ],
    'pan_entry_mode_user?': [
      'string',
      '@',
      "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
    ],
    'settlement_status?': ['string', '@', 'The setlement status in the authorisation process.'],
    'clearing_status?': [
      'string',
      '@',
      "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
    ],
    'maturity_date?': ['string', '@', 'The maturity date.'],
    'city?': [
      'string',
      '@',
      'The city where the message originates from as announced by the terminal.',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The monetary account label of the account that this action is created for.',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The monetary account label of the counterparty.',
    ],
    'label_card?': ['LabelCardSchema', '@', 'The label of the card.'],
    'merchant_id?': ['string', '@', 'The identification string of the merchant.'],
    'token_status?': [
      'string',
      '@',
      'If this is a tokenisation action, this shows the status of the token.',
    ],
    'reservation_expiry_time?': [
      'string',
      '@',
      'If this is a reservation, the moment the reservation will expire.',
    ],
    'clearing_expiry_time?': [
      'string',
      '@',
      'The time when the processing of the clearing is expired, refunding the authorisation.',
    ],
    'applied_limit?': [
      'string',
      '@',
      'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
    ],
    'secure_code_id?': [
      'number.integer',
      '@',
      'The secure code id for this mastercard action or null.',
    ],
    'wallet_provider_id?': [
      'string',
      '@',
      'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
    ],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'card_tokenization_event?': [
      'EventSchema',
      '@',
      'The cardTokenization event awaiting acceptance by the user',
    ],
    'all_mastercard_action_refund?': [
      'MasterCardActionRefundSchema[]',
      '@',
      'A reference to the Refunds if they exist.',
    ],
    'pos_card_presence?': ['string', '@', 'The Card Presence type of the POS.'],
    'pos_card_holder_presence?': ['string', '@', 'The Card Holder Presence type of the POS.'],
    'eligible_whitelist_id?': ['number.integer', '@', 'The whitelist id for this action or null.'],
    'cashback_payout_item?': [
      'CashbackPayoutItemSchema',
      '@',
      'The cashback payout item for this action or null',
    ],
    'point_mutation?': ['PointMutationSchema', '@', 'The point mutation for this action or null'],
    'blacklist?': [
      'UserBlocklistMasterCardMerchantSchema',
      '@',
      'DEPRECATED. The blacklist enabled for the merchant of this transaction',
    ],
    'blocklist?': [
      'UserBlocklistMasterCardMerchantSchema',
      '@',
      'The blocklist enabled for the merchant of this transaction',
    ],
    'additional_authentication_status?': [
      'string',
      '@',
      'The status of the additional authentication performed (3ds) by the user for this transaction.',
    ],
    'pin_status?': ['string', '@', 'Status checking the provided PIN.'],
    'mastercard_action_report?': [
      'MasterCardActionReportSchema',
      '@',
      'The report for this transaction',
    ],
    'merchant_category_code?': ['string', '@', 'The MCC provided.'],
    'company_employee_card_receipt?': [
      'CompanyEmployeeCardReceiptSchema',
      '@',
      'The receipt the company employee has to provide for this transaction.',
    ],
  },
  RequestReferenceSplitTheBillAnchorObjectSchema: {
    'BillingInvoice?': ['InvoiceSchema', '@', ''],
    'DraftPayment?': ['DraftPaymentSchema', '@', ''],
    'MasterCardAction?': ['MasterCardActionSchema', '@', ''],
    'Payment?': ['PaymentSchema', '@', ''],
    'PaymentBatch?': ['PaymentBatchSchema', '@', ''],
    'RequestResponse?': ['RequestResponseSchema', '@', ''],
    'ScheduleInstance?': ['ScheduleInstanceSchema', '@', ''],
    'WhitelistResult?': ['WhitelistResultSchema', '@', ''],
    'TransferwisePayment?': ['TransferwiseTransferSchema', '@', ''],
    'CurrencyConversion?': ['CurrencyConversionSchema', '@', ''],
  },
  RequestInquirySchema: {
    'amount_inquired?': ['AmountSchema', '@', 'The requested amount.'],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
    ],
    'description?': ['string', '@', 'The description of the inquiry.'],
    'attachment?': ['BunqIdSchema[]', '@', 'The attachments attached to the payment.'],
    'merchant_reference?': [
      'string',
      '@',
      "The client's custom reference that was attached to the request and the mutation.",
    ],
    'status?': ['string', '@', 'The status of the request.'],
    'minimum_age?': [
      'number.integer',
      '@',
      'The minimum age the user accepting the RequestInquiry must have.',
    ],
    'require_address?': ['string', '@', 'Whether or not an address must be provided on accept.'],
    'want_tip?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
    ],
    'allow_amount_lower?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
    ],
    'allow_amount_higher?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
    ],
    allow_bunqme: ['boolean', '@', 'Whether or not sending a bunq.me request is allowed.'],
    'redirect_url?': [
      'string',
      '@',
      'The URL which the user is sent to after accepting or rejecting the Request.',
    ],
    'event_id?': [
      'number.integer',
      '@',
      "The ID of the associated event if the request was made using 'split the bill'.",
    ],
    'id?': ['number.integer', '@', 'The id of the created RequestInquiry.'],
    'created?': ['string', '@', "The timestamp of the payment request's creation."],
    'updated?': ['string', '@', "The timestamp of the payment request's last update."],
    'time_responded?': [
      'string',
      '@',
      'The timestamp of when the payment request was responded to.',
    ],
    'time_expiry?': ['string', '@', 'The timestamp of when the payment request expired.'],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the monetary account the request response applies to.',
    ],
    'amount_responded?': ['AmountSchema', '@', 'The responded amount.'],
    'user_alias_created?': [
      'LabelUserSchema',
      '@',
      "The label that's displayed to the counterparty with the mutation. Includes user.",
    ],
    'user_alias_revoked?': [
      'LabelUserSchema',
      '@',
      "The label that's displayed to the counterparty with the mutation. Includes user.",
    ],
    'batch_id?': ['number.integer', '@', 'The id of the batch if the request was part of a batch.'],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the scheduled job if the request was scheduled.',
    ],
    'bunqme_share_url?': ['string', '@', 'The url that points to the bunq.me request.'],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'The shipping address provided by the accepting user if an address was requested.',
    ],
    'address_billing?': [
      'AddressSchema',
      '@',
      'The billing address provided by the accepting user if an address was requested.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The geolocation where the payment was done.'],
    'reference_split_the_bill?': [
      'RequestReferenceSplitTheBillAnchorObjectSchema',
      '@',
      'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
    ],
  },
  RequestInquiryBatchSchema: {
    'request_inquiries?': ['RequestInquirySchema[]', '@', 'The list of requests that were made.'],
    'status?': ['string', '@', 'The status of the request.'],
    'total_amount_inquired?': [
      'AmountSchema',
      '@',
      'The total amount originally inquired for this batch.',
    ],
    'event_id?': [
      'number.integer',
      '@',
      "The ID of the associated event if the request batch was made using 'split the bill'.",
    ],
    'reference_split_the_bill?': [
      'RequestReferenceSplitTheBillAnchorObjectSchema',
      '@',
      'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
    ],
  },
  EventObjectSchema: {
    'BunqMeTab?': ['BunqMeTabSchema', '@', ''],
    'BunqMeTabResultResponse?': ['BunqMeTabResultResponseSchema', '@', ''],
    'BunqMeFundraiserResult?': ['BunqMeFundraiserResultSchema', '@', ''],
    'Card?': ['CardSchema', '@', ''],
    'CardDebit?': ['CardDebitSchema', '@', ''],
    'DraftPayment?': ['DraftPaymentSchema', '@', ''],
    'FeatureAnnouncement?': ['FeatureAnnouncementSchema', '@', ''],
    'IdealMerchantTransaction?': ['IdealMerchantTransactionSchema', '@', ''],
    'Invoice?': ['InvoiceSchema', '@', ''],
    'ScheduledPayment?': ['SchedulePaymentSchema', '@', ''],
    'ScheduledPaymentBatch?': ['SchedulePaymentBatchSchema', '@', ''],
    'ScheduledInstance?': ['ScheduleInstanceSchema', '@', ''],
    'MasterCardAction?': ['MasterCardActionSchema', '@', ''],
    'BankSwitchServiceNetherlandsIncomingPayment?': [
      'BankSwitchServiceNetherlandsIncomingPaymentSchema',
      '@',
      '',
    ],
    'Payment?': ['PaymentSchema', '@', ''],
    'PaymentBatch?': ['PaymentBatchSchema', '@', ''],
    'RequestInquiryBatch?': ['RequestInquiryBatchSchema', '@', ''],
    'RequestInquiry?': ['RequestInquirySchema', '@', ''],
    'RequestResponse?': ['RequestResponseSchema', '@', ''],
    'ShareInviteBankInquiry?': ['ShareInviteMonetaryAccountInquirySchema', '@', ''],
    'ShareInviteBankResponse?': ['ShareInviteMonetaryAccountResponseSchema', '@', ''],
    'SofortMerchantTransaction?': ['SofortMerchantTransactionSchema', '@', ''],
    'TransferwisePayment?': ['TransferwiseTransferSchema', '@', ''],
  },
}).export().RequestInquirySchema

export type RequestInquirySchema = typeof RequestInquirySchema.infer

export const RequestReferenceSplitTheBillAnchorObjectSchema = scope({
  BunqMeTabSchema: BunqMeTabSchema,
  BunqMeTabResultResponseSchema: BunqMeTabResultResponseSchema,
  BunqMeFundraiserResultSchema: BunqMeFundraiserResultSchema,
  CardSchema: CardSchema,
  CardDebitSchema: CardDebitSchema,
  DraftPaymentSchema: DraftPaymentSchema,
  FeatureAnnouncementSchema: FeatureAnnouncementSchema,
  IdealMerchantTransactionSchema: IdealMerchantTransactionSchema,
  InvoiceSchema: InvoiceSchema,
  SchedulePaymentSchema: SchedulePaymentSchema,
  SchedulePaymentBatchSchema: SchedulePaymentBatchSchema,
  ScheduleInstanceSchema: ScheduleInstanceSchema,
  BankSwitchServiceNetherlandsIncomingPaymentSchema:
    BankSwitchServiceNetherlandsIncomingPaymentSchema,
  PaymentSchema: PaymentSchema,
  PaymentBatchSchema: PaymentBatchSchema,
  RequestResponseSchema: RequestResponseSchema,
  ShareInviteMonetaryAccountInquirySchema: ShareInviteMonetaryAccountInquirySchema,
  ShareInviteMonetaryAccountResponseSchema: ShareInviteMonetaryAccountResponseSchema,
  SofortMerchantTransactionSchema: SofortMerchantTransactionSchema,
  TransferwiseTransferSchema: TransferwiseTransferSchema,
  AmountSchema: AmountSchema,
  LabelMonetaryAccountSchema: LabelMonetaryAccountSchema,
  LabelCardSchema: LabelCardSchema,
  RequestInquiryReferenceSchema: RequestInquiryReferenceSchema,
  MasterCardActionRefundSchema: MasterCardActionRefundSchema,
  CashbackPayoutItemSchema: CashbackPayoutItemSchema,
  PointMutationSchema: PointMutationSchema,
  UserBlocklistMasterCardMerchantSchema: UserBlocklistMasterCardMerchantSchema,
  MasterCardActionReportSchema: MasterCardActionReportSchema,
  CompanyEmployeeCardReceiptSchema: CompanyEmployeeCardReceiptSchema,
  BunqIdSchema: BunqIdSchema,
  LabelUserSchema: LabelUserSchema,
  AddressSchema: AddressSchema,
  GeolocationSchema: GeolocationSchema,
  WhitelistResultSchema: WhitelistResultSchema,
  CurrencyConversionSchema: CurrencyConversionSchema,
  EventSchema: {
    'id?': ['number.integer', '@', 'The id of the event.'],
    'created?': ['string', '@', "The timestamp of the event's creation."],
    'updated?': ['string', '@', "The timestamp of the event's last update."],
    'action?': ['string', '@', 'The performed action. Can be: CREATE or UPDATE.'],
    'user_id?': [
      'string',
      '@',
      'The id of the user the event applied to (if it was a user event).',
    ],
    'monetary_account_id?': [
      'string',
      '@',
      'The id of the monetary account the event applied to (if it was a monetary account event).',
    ],
    'object?': [
      'EventObjectSchema',
      '@',
      'The details of the external object the event was created for.',
    ],
    'status?': [
      'string',
      '@',
      'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
    ],
    'object_data_at_event?': [
      'EventObjectSchema',
      '@',
      'Fields of the external model which we have stored so we know what they were at the time of the event.',
    ],
    'is_event_latest_for_object?': [
      'boolean',
      '@',
      'Indicator whether this is the latest event for the object.',
    ],
    'is_event_reassignable?': [
      'boolean',
      '@',
      'Indicator whether this is event can be reassigned to another Monetary Account.',
    ],
  },
  MasterCardActionSchema: {
    'id?': ['number.integer', '@', 'The id of the MastercardAction.'],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the monetary account this action links to.',
    ],
    'card_id?': ['number.integer', '@', 'The id of the card this action links to.'],
    'amount_local?': ['AmountSchema', '@', 'The amount of the transaction in local currency.'],
    'amount_converted?': ['AmountSchema', '@', 'The amount of the transaction in local currency.'],
    'amount_billing?': [
      'AmountSchema',
      '@',
      "The amount of the transaction in the monetary account's currency.",
    ],
    'amount_original_local?': ['AmountSchema', '@', 'The original amount in local currency.'],
    'amount_original_billing?': [
      'AmountSchema',
      '@',
      "The original amount in the monetary account's currency.",
    ],
    'amount_fee?': [
      'AmountSchema',
      '@',
      'The fee amount as charged by the merchant, if applicable.',
    ],
    'card_authorisation_id_response?': [
      'string',
      '@',
      'The response code by which authorised transaction can be identified as authorised by bunq.',
    ],
    'decision?': [
      'string',
      '@',
      'Why the transaction was denied, if it was denied, or just ALLOWED.',
    ],
    'payment_status?': [
      'string',
      '@',
      'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
    ],
    'decision_description?': [
      'string',
      '@',
      'Empty if allowed, otherwise a textual explanation of why it was denied.',
    ],
    'decision_description_translated?': [
      'string',
      '@',
      "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
    ],
    'decision_together_url?': [
      'string',
      '@',
      'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
    ],
    'description?': ['string', '@', 'The description for this transaction to display.'],
    'authorisation_status?': ['string', '@', 'The status in the authorisation process.'],
    'authorisation_type?': [
      'string',
      '@',
      'The type of transaction that was delivered using the card.',
    ],
    'pan_entry_mode_user?': [
      'string',
      '@',
      "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
    ],
    'settlement_status?': ['string', '@', 'The setlement status in the authorisation process.'],
    'clearing_status?': [
      'string',
      '@',
      "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
    ],
    'maturity_date?': ['string', '@', 'The maturity date.'],
    'city?': [
      'string',
      '@',
      'The city where the message originates from as announced by the terminal.',
    ],
    'alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The monetary account label of the account that this action is created for.',
    ],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The monetary account label of the counterparty.',
    ],
    'label_card?': ['LabelCardSchema', '@', 'The label of the card.'],
    'merchant_id?': ['string', '@', 'The identification string of the merchant.'],
    'token_status?': [
      'string',
      '@',
      'If this is a tokenisation action, this shows the status of the token.',
    ],
    'reservation_expiry_time?': [
      'string',
      '@',
      'If this is a reservation, the moment the reservation will expire.',
    ],
    'clearing_expiry_time?': [
      'string',
      '@',
      'The time when the processing of the clearing is expired, refunding the authorisation.',
    ],
    'applied_limit?': [
      'string',
      '@',
      'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
    ],
    'secure_code_id?': [
      'number.integer',
      '@',
      'The secure code id for this mastercard action or null.',
    ],
    'wallet_provider_id?': [
      'string',
      '@',
      'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
    ],
    'request_reference_split_the_bill?': [
      'RequestInquiryReferenceSchema[]',
      '@',
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ],
    'card_tokenization_event?': [
      'EventSchema',
      '@',
      'The cardTokenization event awaiting acceptance by the user',
    ],
    'all_mastercard_action_refund?': [
      'MasterCardActionRefundSchema[]',
      '@',
      'A reference to the Refunds if they exist.',
    ],
    'pos_card_presence?': ['string', '@', 'The Card Presence type of the POS.'],
    'pos_card_holder_presence?': ['string', '@', 'The Card Holder Presence type of the POS.'],
    'eligible_whitelist_id?': ['number.integer', '@', 'The whitelist id for this action or null.'],
    'cashback_payout_item?': [
      'CashbackPayoutItemSchema',
      '@',
      'The cashback payout item for this action or null',
    ],
    'point_mutation?': ['PointMutationSchema', '@', 'The point mutation for this action or null'],
    'blacklist?': [
      'UserBlocklistMasterCardMerchantSchema',
      '@',
      'DEPRECATED. The blacklist enabled for the merchant of this transaction',
    ],
    'blocklist?': [
      'UserBlocklistMasterCardMerchantSchema',
      '@',
      'The blocklist enabled for the merchant of this transaction',
    ],
    'additional_authentication_status?': [
      'string',
      '@',
      'The status of the additional authentication performed (3ds) by the user for this transaction.',
    ],
    'pin_status?': ['string', '@', 'Status checking the provided PIN.'],
    'mastercard_action_report?': [
      'MasterCardActionReportSchema',
      '@',
      'The report for this transaction',
    ],
    'merchant_category_code?': ['string', '@', 'The MCC provided.'],
    'company_employee_card_receipt?': [
      'CompanyEmployeeCardReceiptSchema',
      '@',
      'The receipt the company employee has to provide for this transaction.',
    ],
  },
  RequestReferenceSplitTheBillAnchorObjectSchema: {
    'BillingInvoice?': ['InvoiceSchema', '@', ''],
    'DraftPayment?': ['DraftPaymentSchema', '@', ''],
    'MasterCardAction?': ['MasterCardActionSchema', '@', ''],
    'Payment?': ['PaymentSchema', '@', ''],
    'PaymentBatch?': ['PaymentBatchSchema', '@', ''],
    'RequestResponse?': ['RequestResponseSchema', '@', ''],
    'ScheduleInstance?': ['ScheduleInstanceSchema', '@', ''],
    'WhitelistResult?': ['WhitelistResultSchema', '@', ''],
    'TransferwisePayment?': ['TransferwiseTransferSchema', '@', ''],
    'CurrencyConversion?': ['CurrencyConversionSchema', '@', ''],
  },
  RequestInquirySchema: {
    'amount_inquired?': ['AmountSchema', '@', 'The requested amount.'],
    'counterparty_alias?': [
      'LabelMonetaryAccountSchema',
      '@',
      'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
    ],
    'description?': ['string', '@', 'The description of the inquiry.'],
    'attachment?': ['BunqIdSchema[]', '@', 'The attachments attached to the payment.'],
    'merchant_reference?': [
      'string',
      '@',
      "The client's custom reference that was attached to the request and the mutation.",
    ],
    'status?': ['string', '@', 'The status of the request.'],
    'minimum_age?': [
      'number.integer',
      '@',
      'The minimum age the user accepting the RequestInquiry must have.',
    ],
    'require_address?': ['string', '@', 'Whether or not an address must be provided on accept.'],
    'want_tip?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
    ],
    'allow_amount_lower?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
    ],
    'allow_amount_higher?': [
      'boolean',
      '@',
      '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
    ],
    allow_bunqme: ['boolean', '@', 'Whether or not sending a bunq.me request is allowed.'],
    'redirect_url?': [
      'string',
      '@',
      'The URL which the user is sent to after accepting or rejecting the Request.',
    ],
    'event_id?': [
      'number.integer',
      '@',
      "The ID of the associated event if the request was made using 'split the bill'.",
    ],
    'id?': ['number.integer', '@', 'The id of the created RequestInquiry.'],
    'created?': ['string', '@', "The timestamp of the payment request's creation."],
    'updated?': ['string', '@', "The timestamp of the payment request's last update."],
    'time_responded?': [
      'string',
      '@',
      'The timestamp of when the payment request was responded to.',
    ],
    'time_expiry?': ['string', '@', 'The timestamp of when the payment request expired.'],
    'monetary_account_id?': [
      'number.integer',
      '@',
      'The id of the monetary account the request response applies to.',
    ],
    'amount_responded?': ['AmountSchema', '@', 'The responded amount.'],
    'user_alias_created?': [
      'LabelUserSchema',
      '@',
      "The label that's displayed to the counterparty with the mutation. Includes user.",
    ],
    'user_alias_revoked?': [
      'LabelUserSchema',
      '@',
      "The label that's displayed to the counterparty with the mutation. Includes user.",
    ],
    'batch_id?': ['number.integer', '@', 'The id of the batch if the request was part of a batch.'],
    'scheduled_id?': [
      'number.integer',
      '@',
      'The id of the scheduled job if the request was scheduled.',
    ],
    'bunqme_share_url?': ['string', '@', 'The url that points to the bunq.me request.'],
    'address_shipping?': [
      'AddressSchema',
      '@',
      'The shipping address provided by the accepting user if an address was requested.',
    ],
    'address_billing?': [
      'AddressSchema',
      '@',
      'The billing address provided by the accepting user if an address was requested.',
    ],
    'geolocation?': ['GeolocationSchema', '@', 'The geolocation where the payment was done.'],
    'reference_split_the_bill?': [
      'RequestReferenceSplitTheBillAnchorObjectSchema',
      '@',
      'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
    ],
  },
  RequestInquiryBatchSchema: {
    'request_inquiries?': ['RequestInquirySchema[]', '@', 'The list of requests that were made.'],
    'status?': ['string', '@', 'The status of the request.'],
    'total_amount_inquired?': [
      'AmountSchema',
      '@',
      'The total amount originally inquired for this batch.',
    ],
    'event_id?': [
      'number.integer',
      '@',
      "The ID of the associated event if the request batch was made using 'split the bill'.",
    ],
    'reference_split_the_bill?': [
      'RequestReferenceSplitTheBillAnchorObjectSchema',
      '@',
      'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
    ],
  },
  EventObjectSchema: {
    'BunqMeTab?': ['BunqMeTabSchema', '@', ''],
    'BunqMeTabResultResponse?': ['BunqMeTabResultResponseSchema', '@', ''],
    'BunqMeFundraiserResult?': ['BunqMeFundraiserResultSchema', '@', ''],
    'Card?': ['CardSchema', '@', ''],
    'CardDebit?': ['CardDebitSchema', '@', ''],
    'DraftPayment?': ['DraftPaymentSchema', '@', ''],
    'FeatureAnnouncement?': ['FeatureAnnouncementSchema', '@', ''],
    'IdealMerchantTransaction?': ['IdealMerchantTransactionSchema', '@', ''],
    'Invoice?': ['InvoiceSchema', '@', ''],
    'ScheduledPayment?': ['SchedulePaymentSchema', '@', ''],
    'ScheduledPaymentBatch?': ['SchedulePaymentBatchSchema', '@', ''],
    'ScheduledInstance?': ['ScheduleInstanceSchema', '@', ''],
    'MasterCardAction?': ['MasterCardActionSchema', '@', ''],
    'BankSwitchServiceNetherlandsIncomingPayment?': [
      'BankSwitchServiceNetherlandsIncomingPaymentSchema',
      '@',
      '',
    ],
    'Payment?': ['PaymentSchema', '@', ''],
    'PaymentBatch?': ['PaymentBatchSchema', '@', ''],
    'RequestInquiryBatch?': ['RequestInquiryBatchSchema', '@', ''],
    'RequestInquiry?': ['RequestInquirySchema', '@', ''],
    'RequestResponse?': ['RequestResponseSchema', '@', ''],
    'ShareInviteBankInquiry?': ['ShareInviteMonetaryAccountInquirySchema', '@', ''],
    'ShareInviteBankResponse?': ['ShareInviteMonetaryAccountResponseSchema', '@', ''],
    'SofortMerchantTransaction?': ['SofortMerchantTransactionSchema', '@', ''],
    'TransferwisePayment?': ['TransferwiseTransferSchema', '@', ''],
  },
}).export().RequestReferenceSplitTheBillAnchorObjectSchema

export type RequestReferenceSplitTheBillAnchorObjectSchema =
  typeof RequestReferenceSplitTheBillAnchorObjectSchema.infer

export const EventListingSchema = type({
  'id?': type('number.integer').describe('The id of the event.'),
  'created?': type('string').describe("The timestamp of the event's creation."),
  'updated?': type('string').describe("The timestamp of the event's last update."),
  'action?': type('string').describe('The performed action. Can be: CREATE or UPDATE.'),
  'user_id?': type('string').describe(
    'The id of the user the event applied to (if it was a user event).',
  ),
  'monetary_account_id?': type('string').describe(
    'The id of the monetary account the event applied to (if it was a monetary account event).',
  ),
  'object?': EventObjectSchema.describe(
    'The details of the external object the event was created for.',
  ),
  'status?': type('string').describe(
    'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
  ),
})

export type EventListingSchema = typeof EventListingSchema.infer

export const EventReadSchema = type({
  'id?': type('number.integer').describe('The id of the event.'),
  'created?': type('string').describe("The timestamp of the event's creation."),
  'updated?': type('string').describe("The timestamp of the event's last update."),
  'action?': type('string').describe('The performed action. Can be: CREATE or UPDATE.'),
  'user_id?': type('string').describe(
    'The id of the user the event applied to (if it was a user event).',
  ),
  'monetary_account_id?': type('string').describe(
    'The id of the monetary account the event applied to (if it was a monetary account event).',
  ),
  'object?': EventObjectSchema.describe(
    'The details of the external object the event was created for.',
  ),
  'status?': type('string').describe(
    'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
  ),
})

export type EventReadSchema = typeof EventReadSchema.infer

export const ExportAnnualOverviewSchema = type({
  year: type('number.integer').describe('The year for which the overview is.'),
})

export type ExportAnnualOverviewSchema = typeof ExportAnnualOverviewSchema.infer

export const ExportAnnualOverviewContentListingSchema = type({})

export type ExportAnnualOverviewContentListingSchema =
  typeof ExportAnnualOverviewContentListingSchema.infer

export const ExportAnnualOverviewCreateSchema = type({
  'id?': type('number.integer').describe('The id of the annual overview as created on the server.'),
})

export type ExportAnnualOverviewCreateSchema = typeof ExportAnnualOverviewCreateSchema.infer

export const ExportAnnualOverviewDeleteSchema = type({})

export type ExportAnnualOverviewDeleteSchema = typeof ExportAnnualOverviewDeleteSchema.infer

export const ExportAnnualOverviewListingSchema = type({
  'id?': type('number.integer').describe('The id of the annual overview as created on the server.'),
  'created?': type('string').describe("The timestamp of the annual overview 's creation."),
  'updated?': type('string').describe("The timestamp of the annual overview 's last update."),
  'year?': type('number.integer').describe('The year for which the overview is.'),
  'alias_user?': LabelUserSchema.describe('The user to which this annual overview belongs.'),
})

export type ExportAnnualOverviewListingSchema = typeof ExportAnnualOverviewListingSchema.infer

export const ExportAnnualOverviewReadSchema = type({
  'id?': type('number.integer').describe('The id of the annual overview as created on the server.'),
  'created?': type('string').describe("The timestamp of the annual overview 's creation."),
  'updated?': type('string').describe("The timestamp of the annual overview 's last update."),
  'year?': type('number.integer').describe('The year for which the overview is.'),
  'alias_user?': LabelUserSchema.describe('The user to which this annual overview belongs.'),
})

export type ExportAnnualOverviewReadSchema = typeof ExportAnnualOverviewReadSchema.infer

export const ExportRibSchema = type({})

export type ExportRibSchema = typeof ExportRibSchema.infer

export const ExportRibContentListingSchema = type({})

export type ExportRibContentListingSchema = typeof ExportRibContentListingSchema.infer

export const ExportRibCreateSchema = type({
  'id?': type('number.integer').describe('The id of the rib as created on the server.'),
})

export type ExportRibCreateSchema = typeof ExportRibCreateSchema.infer

export const ExportRibDeleteSchema = type({})

export type ExportRibDeleteSchema = typeof ExportRibDeleteSchema.infer

export const ExportRibListingSchema = type({
  'id?': type('number.integer').describe('The id of the rib as created on the server.'),
  'created?': type('string').describe("The timestamp of the RIB's creation."),
  'updated?': type('string').describe("The timestamp of the RIB's last update."),
})

export type ExportRibListingSchema = typeof ExportRibListingSchema.infer

export const ExportRibReadSchema = type({
  'id?': type('number.integer').describe('The id of the rib as created on the server.'),
  'created?': type('string').describe("The timestamp of the RIB's creation."),
  'updated?': type('string').describe("The timestamp of the RIB's last update."),
})

export type ExportRibReadSchema = typeof ExportRibReadSchema.infer

export const ExportStatementSchema = type({
  statement_format: type('string').describe(
    'The format type of statement. Allowed values: MT940, CSV, PDF.',
  ),
  date_start: type('string').describe('The start date for making statements.'),
  date_end: type('string').describe('The end date for making statements.'),
  'regional_format?': type('string').describe(
    'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
  ),
  'include_attachment?': type('boolean').describe(
    'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
  ),
})

export type ExportStatementSchema = typeof ExportStatementSchema.infer

export const ExportStatementCardContentListingSchema = type({})

export type ExportStatementCardContentListingSchema =
  typeof ExportStatementCardContentListingSchema.infer

export const ExportStatementCardCsvSchema = type({
  date_start: type('string').describe('The start date for making statements.'),
  date_end: type('string').describe('The end date for making statements.'),
  regional_format: type('string').describe(
    'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
  ),
})

export type ExportStatementCardCsvSchema = typeof ExportStatementCardCsvSchema.infer

export const ExportStatementCardCsvCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ExportStatementCardCsvCreateSchema = typeof ExportStatementCardCsvCreateSchema.infer

export const ExportStatementCardCsvDeleteSchema = type({})

export type ExportStatementCardCsvDeleteSchema = typeof ExportStatementCardCsvDeleteSchema.infer

export const ExportStatementCardCsvListingSchema = type({
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'status?': type('string').describe('The status of the export.'),
  'regional_format?': type('string').describe('The regional format of a CSV statement.'),
  'card_id?': type('number.integer').describe('The card for which this statement was created.'),
})

export type ExportStatementCardCsvListingSchema = typeof ExportStatementCardCsvListingSchema.infer

export const ExportStatementCardCsvReadSchema = type({
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'status?': type('string').describe('The status of the export.'),
  'regional_format?': type('string').describe('The regional format of a CSV statement.'),
  'card_id?': type('number.integer').describe('The card for which this statement was created.'),
})

export type ExportStatementCardCsvReadSchema = typeof ExportStatementCardCsvReadSchema.infer

export const ExportStatementCardListingSchema = type({
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'status?': type('string').describe('The status of the export.'),
  'regional_format?': type('string').describe('The regional format of a CSV statement.'),
  'card_id?': type('number.integer').describe('The card for which this statement was created.'),
})

export type ExportStatementCardListingSchema = typeof ExportStatementCardListingSchema.infer

export const ExportStatementCardPdfSchema = type({
  date_start: type('string').describe('The start date for making statements.'),
  date_end: type('string').describe('The end date for making statements.'),
})

export type ExportStatementCardPdfSchema = typeof ExportStatementCardPdfSchema.infer

export const ExportStatementCardPdfCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ExportStatementCardPdfCreateSchema = typeof ExportStatementCardPdfCreateSchema.infer

export const ExportStatementCardPdfDeleteSchema = type({})

export type ExportStatementCardPdfDeleteSchema = typeof ExportStatementCardPdfDeleteSchema.infer

export const ExportStatementCardPdfListingSchema = type({
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'status?': type('string').describe('The status of the export.'),
  'card_id?': type('number.integer').describe('The card for which this statement was created.'),
})

export type ExportStatementCardPdfListingSchema = typeof ExportStatementCardPdfListingSchema.infer

export const ExportStatementCardPdfReadSchema = type({
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'status?': type('string').describe('The status of the export.'),
  'card_id?': type('number.integer').describe('The card for which this statement was created.'),
})

export type ExportStatementCardPdfReadSchema = typeof ExportStatementCardPdfReadSchema.infer

export const ExportStatementCardReadSchema = type({
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'status?': type('string').describe('The status of the export.'),
  'regional_format?': type('string').describe('The regional format of a CSV statement.'),
  'card_id?': type('number.integer').describe('The card for which this statement was created.'),
})

export type ExportStatementCardReadSchema = typeof ExportStatementCardReadSchema.infer

export const ExportStatementContentListingSchema = type({})

export type ExportStatementContentListingSchema = typeof ExportStatementContentListingSchema.infer

export const ExportStatementCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ExportStatementCreateSchema = typeof ExportStatementCreateSchema.infer

export const ExportStatementDeleteSchema = type({})

export type ExportStatementDeleteSchema = typeof ExportStatementDeleteSchema.infer

export const ExportStatementListingSchema = type({
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'status?': type('string').describe('The status of the export.'),
  'statement_number?': type('number.integer').describe(
    'MT940 Statement number. Unique per monetary account.',
  ),
  'statement_format?': type('string').describe('The format of statement.'),
  'regional_format?': type('string').describe('The regional format of a CSV statement.'),
  'alias_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The monetary account for which this statement was created.',
  ),
})

export type ExportStatementListingSchema = typeof ExportStatementListingSchema.infer

export const ExportStatementPaymentSchema = type({})

export type ExportStatementPaymentSchema = typeof ExportStatementPaymentSchema.infer

export const ExportStatementPaymentContentListingSchema = type({})

export type ExportStatementPaymentContentListingSchema =
  typeof ExportStatementPaymentContentListingSchema.infer

export const ExportStatementPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ExportStatementPaymentCreateSchema = typeof ExportStatementPaymentCreateSchema.infer

export const ExportStatementPaymentReadSchema = type({
  'id?': type('number.integer').describe('The id of the single payment statement model.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
  'status?': type('string').describe('The status of the export.'),
})

export type ExportStatementPaymentReadSchema = typeof ExportStatementPaymentReadSchema.infer

export const ExportStatementReadSchema = type({
  'id?': type('number.integer').describe('The id of the customer statement model.'),
  'created?': type('string').describe("The timestamp of the statement model's creation."),
  'updated?': type('string').describe("The timestamp of the statement model's last update."),
  'date_start?': type('string').describe('The date from when this statement shows transactions.'),
  'date_end?': type('string').describe('The date until which statement shows transactions.'),
  'status?': type('string').describe('The status of the export.'),
  'statement_number?': type('number.integer').describe(
    'MT940 Statement number. Unique per monetary account.',
  ),
  'statement_format?': type('string').describe('The format of statement.'),
  'regional_format?': type('string').describe('The regional format of a CSV statement.'),
  'alias_monetary_account?': LabelMonetaryAccountSchema.describe(
    'The monetary account for which this statement was created.',
  ),
})

export type ExportStatementReadSchema = typeof ExportStatementReadSchema.infer

export const FeatureAnnouncementReadSchema = type({
  'avatar?': AvatarSchema.describe('The Avatar of the event overview.'),
  'title?': type('string').describe('The event overview title of the feature display'),
  'sub_title?': type('string').describe('The event overview subtitle of the feature display'),
  'type?': type('string').describe(
    'The type of the feature announcement so apps can override with their own stuff if desired',
  ),
})

export type FeatureAnnouncementReadSchema = typeof FeatureAnnouncementReadSchema.infer

export const HealthCheckResultEntrySchema = type({
  'type?': type('string').describe('The type of HealthCheckResultEntry.'),
  'status?': type('string').describe('The status of the HealthCheckResultEntry'),
})

export type HealthCheckResultEntrySchema = typeof HealthCheckResultEntrySchema.infer

export const HealthCheckResultSchema = type({
  'status?': type('string').describe('The result status of the health check.'),
  'allEntry?': type(HealthCheckResultEntrySchema)
    .array()
    .describe('The entries on which the current status is based.'),
})

export type HealthCheckResultSchema = typeof HealthCheckResultSchema.infer

export const HealthCheckListingSchema = type({
  'HealthResult?': HealthCheckResultSchema.describe(''),
})

export type HealthCheckListingSchema = typeof HealthCheckListingSchema.infer

export const IdealMerchantTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type IdealMerchantTransactionCreateSchema = typeof IdealMerchantTransactionCreateSchema.infer

export const IdealMerchantTransactionListingSchema = type({
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this ideal merchant transaction links to.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account to add money to.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account the money comes from.',
  ),
  'amount_guaranteed?': AmountSchema.describe(
    'In case of a successful transaction, the amount of money that will be transferred.',
  ),
  'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
  'expiration?': type('string').describe('When the transaction will expire.'),
  'issuer?': type('string').describe('The BIC of the issuer.'),
  'issuer_name?': type('string').describe('The Name of the issuer.'),
  'issuer_authentication_url?': type('string').describe('The URL to visit to '),
  'purchase_identifier?': type('string').describe("The 'purchase ID' of the iDEAL transaction."),
  'status?': type('string').describe('The status of the transaction.'),
  'status_timestamp?': type('string').describe('When the status was last updated.'),
  'transaction_identifier?': type('string').describe(
    "The 'transaction ID' of the iDEAL transaction.",
  ),
})

export type IdealMerchantTransactionListingSchema =
  typeof IdealMerchantTransactionListingSchema.infer

export const IdealMerchantTransactionReadSchema = type({
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this ideal merchant transaction links to.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account to add money to.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account the money comes from.',
  ),
  'amount_guaranteed?': AmountSchema.describe(
    'In case of a successful transaction, the amount of money that will be transferred.',
  ),
  'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
  'expiration?': type('string').describe('When the transaction will expire.'),
  'issuer?': type('string').describe('The BIC of the issuer.'),
  'issuer_name?': type('string').describe('The Name of the issuer.'),
  'issuer_authentication_url?': type('string').describe('The URL to visit to '),
  'purchase_identifier?': type('string').describe("The 'purchase ID' of the iDEAL transaction."),
  'status?': type('string').describe('The status of the transaction.'),
  'status_timestamp?': type('string').describe('When the status was last updated.'),
  'transaction_identifier?': type('string').describe(
    "The 'transaction ID' of the iDEAL transaction.",
  ),
})

export type IdealMerchantTransactionReadSchema = typeof IdealMerchantTransactionReadSchema.infer

export const InsightEventListingSchema = type({
  'id?': type('number.integer').describe('The id of the event.'),
  'created?': type('string').describe("The timestamp of the event's creation."),
  'updated?': type('string').describe("The timestamp of the event's last update."),
  'action?': type('string').describe('The performed action. Can be: CREATE or UPDATE.'),
  'user_id?': type('string').describe(
    'The id of the user the event applied to (if it was a user event).',
  ),
  'monetary_account_id?': type('string').describe(
    'The id of the monetary account the event applied to (if it was a monetary account event).',
  ),
  'object?': EventObjectSchema.describe(
    'The details of the external object the event was created for.',
  ),
  'status?': type('string').describe(
    'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
  ),
})

export type InsightEventListingSchema = typeof InsightEventListingSchema.infer

export const InsightListingSchema = type({
  'category?': type('string').describe('The category.'),
  'category_translated?': type('string').describe('The translated category.'),
  'category_color?': type('string').describe('The color of the category.'),
  'category_icon?': type('string').describe('The icon of the category.'),
  'amount_total?': AmountSchema.describe('The total amount of the transactions in the category.'),
  'number_of_transactions?': type('number.integer').describe(
    'The number of the transactions in the category.',
  ),
})

export type InsightListingSchema = typeof InsightListingSchema.infer

export const InsightPreferenceDateListingSchema = type({
  'day_of_month?': type('number.integer').describe(
    'The day of month at which budgeting/insights should start.',
  ),
})

export type InsightPreferenceDateListingSchema = typeof InsightPreferenceDateListingSchema.infer

export const InstallationSchema = type({
  client_public_key: type('string').describe(
    'Your public key. This is the public part of the key pair that you are going to use to create value of the "X-Bunq-Client-Signature" header for all future API calls.',
  ),
})

export type InstallationSchema = typeof InstallationSchema.infer

export const InstallationTokenSchema = type({
  'id?': type('number.integer').describe('The id of the Token.'),
  'created?': type('string').describe("The timestamp of the Token's creation."),
  'updated?': type('string').describe("The timestamp of the Token's last update."),
  'token?': type('string').describe(
    'The installation token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for the creation of a DeviceServer and SessionServer.',
  ),
})

export type InstallationTokenSchema = typeof InstallationTokenSchema.infer

export const InstallationServerPublicKeySchema = type({
  'server_public_key?': type('string').describe(
    'The server\'s public key for this Installation. You should use this key to verify the "X-Bunq-Server-Signature" header for each response from the server.',
  ),
})

export type InstallationServerPublicKeySchema = typeof InstallationServerPublicKeySchema.infer

export const InstallationCreateSchema = type({
  'Id?': BunqIdSchema.describe('The Id object of the created Installation'),
  'Token?': InstallationTokenSchema.describe('The Token object of this Installation.'),
  'ServerPublicKey?': InstallationServerPublicKeySchema.describe(
    'The ServerPublicKey object of the created Installation',
  ),
})

export type InstallationCreateSchema = typeof InstallationCreateSchema.infer

export const InstallationListingSchema = type({
  'id?': type('number.integer').describe(
    "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
  ),
})

export type InstallationListingSchema = typeof InstallationListingSchema.infer

export const InstallationReadSchema = type({
  'id?': type('number.integer').describe(
    "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
  ),
})

export type InstallationReadSchema = typeof InstallationReadSchema.infer

export const InstallationServerPublicKeyListingSchema = type({
  'server_public_key?': type('string').describe("The server's public key for this Installation."),
})

export type InstallationServerPublicKeyListingSchema =
  typeof InstallationServerPublicKeyListingSchema.infer

export const InvoiceByUserListingSchema = type({
  'id?': type('number.integer').describe('The id of the invoice object.'),
  'created?': type('string').describe("The timestamp of the invoice object's creation."),
  'updated?': type('string').describe("The timestamp of the invoice object's last update."),
  'invoice_date?': type('string').describe('The invoice date.'),
  'invoice_number?': type('string').describe('The invoice number.'),
  'status?': type('string').describe('The invoice status.'),
  'group?': type(InvoiceItemGroupSchema).array().describe('The invoice item groups.'),
  'total_vat_inclusive?': AmountSchema.describe('The total discounted item price including VAT.'),
  'total_vat_exclusive?': AmountSchema.describe('The total discounted item price excluding VAT.'),
  'total_vat?': AmountSchema.describe('The VAT on the total discounted item price.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label that's displayed to the counterparty with the invoice. Includes user.",
  ),
  'address?': AddressSchema.describe("The customer's address."),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The label of the counterparty of the invoice. Includes user.',
  ),
  'counterparty_address?': AddressSchema.describe("The company's address."),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'vat_number?': type('string').describe("The company's chamber of commerce number."),
})

export type InvoiceByUserListingSchema = typeof InvoiceByUserListingSchema.infer

export const InvoiceByUserReadSchema = type({
  'id?': type('number.integer').describe('The id of the invoice object.'),
  'created?': type('string').describe("The timestamp of the invoice object's creation."),
  'updated?': type('string').describe("The timestamp of the invoice object's last update."),
  'invoice_date?': type('string').describe('The invoice date.'),
  'invoice_number?': type('string').describe('The invoice number.'),
  'status?': type('string').describe('The invoice status.'),
  'group?': type(InvoiceItemGroupSchema).array().describe('The invoice item groups.'),
  'total_vat_inclusive?': AmountSchema.describe('The total discounted item price including VAT.'),
  'total_vat_exclusive?': AmountSchema.describe('The total discounted item price excluding VAT.'),
  'total_vat?': AmountSchema.describe('The VAT on the total discounted item price.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label that's displayed to the counterparty with the invoice. Includes user.",
  ),
  'address?': AddressSchema.describe("The customer's address."),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The label of the counterparty of the invoice. Includes user.',
  ),
  'counterparty_address?': AddressSchema.describe("The company's address."),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'vat_number?': type('string').describe("The company's chamber of commerce number."),
})

export type InvoiceByUserReadSchema = typeof InvoiceByUserReadSchema.infer

export const InvoiceExportPdfSchema = type({})

export type InvoiceExportPdfSchema = typeof InvoiceExportPdfSchema.infer

export const InvoiceExportPdfContentListingSchema = type({})

export type InvoiceExportPdfContentListingSchema = typeof InvoiceExportPdfContentListingSchema.infer

export const InvoiceExportPdfCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type InvoiceExportPdfCreateSchema = typeof InvoiceExportPdfCreateSchema.infer

export const InvoiceExportPdfDeleteSchema = type({})

export type InvoiceExportPdfDeleteSchema = typeof InvoiceExportPdfDeleteSchema.infer

export const InvoiceExportPdfReadSchema = type({
  'id?': type('number.integer').describe('The id of the invoice export model.'),
  'created?': type('string').describe("The timestamp of the invoice export's creation."),
  'updated?': type('string').describe("The timestamp of the invoice export's last update."),
  'status?': type('string').describe('The status of the invoice export.'),
})

export type InvoiceExportPdfReadSchema = typeof InvoiceExportPdfReadSchema.infer

export const InvoiceExportPdfUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type InvoiceExportPdfUpdateSchema = typeof InvoiceExportPdfUpdateSchema.infer

export const InvoiceListingSchema = type({
  'id?': type('number.integer').describe('The id of the invoice object.'),
  'created?': type('string').describe("The timestamp of the invoice object's creation."),
  'updated?': type('string').describe("The timestamp of the invoice object's last update."),
  'invoice_date?': type('string').describe('The invoice date.'),
  'invoice_number?': type('string').describe('The invoice number.'),
  'status?': type('string').describe('The invoice status.'),
  'category?': type('string').describe('The category to display to the user.'),
  'group?': type(InvoiceItemGroupSchema).array().describe('The invoice item groups.'),
  'total_vat_inclusive?': AmountSchema.describe('The total discounted item price including VAT.'),
  'total_vat_exclusive?': AmountSchema.describe('The total discounted item price excluding VAT.'),
  'total_vat?': AmountSchema.describe('The VAT on the total discounted item price.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label that's displayed to the counterparty with the invoice. Includes user.",
  ),
  'address?': AddressSchema.describe("The customer's address."),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The label of the counterparty of the invoice. Includes user.',
  ),
  'counterparty_address?': AddressSchema.describe("The company's address."),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'vat_number?': type('string').describe("The company's chamber of commerce number."),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
})

export type InvoiceListingSchema = typeof InvoiceListingSchema.infer

export const InvoiceReadSchema = type({
  'id?': type('number.integer').describe('The id of the invoice object.'),
  'created?': type('string').describe("The timestamp of the invoice object's creation."),
  'updated?': type('string').describe("The timestamp of the invoice object's last update."),
  'invoice_date?': type('string').describe('The invoice date.'),
  'invoice_number?': type('string').describe('The invoice number.'),
  'status?': type('string').describe('The invoice status.'),
  'category?': type('string').describe('The category to display to the user.'),
  'group?': type(InvoiceItemGroupSchema).array().describe('The invoice item groups.'),
  'total_vat_inclusive?': AmountSchema.describe('The total discounted item price including VAT.'),
  'total_vat_exclusive?': AmountSchema.describe('The total discounted item price excluding VAT.'),
  'total_vat?': AmountSchema.describe('The VAT on the total discounted item price.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label that's displayed to the counterparty with the invoice. Includes user.",
  ),
  'address?': AddressSchema.describe("The customer's address."),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The label of the counterparty of the invoice. Includes user.',
  ),
  'counterparty_address?': AddressSchema.describe("The company's address."),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'vat_number?': type('string').describe("The company's chamber of commerce number."),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
})

export type InvoiceReadSchema = typeof InvoiceReadSchema.infer

export const MasterCardActionListingSchema = type({
  'id?': type('number.integer').describe('The id of the MastercardAction.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this action links to.',
  ),
  'card_id?': type('number.integer').describe('The id of the card this action links to.'),
  'amount_local?': AmountSchema.describe('The amount of the transaction in local currency.'),
  'amount_converted?': AmountSchema.describe('The amount of the transaction in local currency.'),
  'amount_billing?': AmountSchema.describe(
    "The amount of the transaction in the monetary account's currency.",
  ),
  'amount_original_local?': AmountSchema.describe('The original amount in local currency.'),
  'amount_original_billing?': AmountSchema.describe(
    "The original amount in the monetary account's currency.",
  ),
  'amount_fee?': AmountSchema.describe('The fee amount as charged by the merchant, if applicable.'),
  'card_authorisation_id_response?': type('string').describe(
    'The response code by which authorised transaction can be identified as authorised by bunq.',
  ),
  'decision?': type('string').describe(
    'Why the transaction was denied, if it was denied, or just ALLOWED.',
  ),
  'payment_status?': type('string').describe(
    'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
  ),
  'decision_description?': type('string').describe(
    'Empty if allowed, otherwise a textual explanation of why it was denied.',
  ),
  'decision_description_translated?': type('string').describe(
    "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
  ),
  'decision_together_url?': type('string').describe(
    'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
  ),
  'description?': type('string').describe('The description for this transaction to display.'),
  'authorisation_status?': type('string').describe('The status in the authorisation process.'),
  'authorisation_type?': type('string').describe(
    'The type of transaction that was delivered using the card.',
  ),
  'pan_entry_mode_user?': type('string').describe(
    "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
  ),
  'settlement_status?': type('string').describe(
    'The setlement status in the authorisation process.',
  ),
  'clearing_status?': type('string').describe(
    "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
  ),
  'maturity_date?': type('string').describe('The maturity date.'),
  'city?': type('string').describe(
    'The city where the message originates from as announced by the terminal.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the account that this action is created for.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the counterparty.',
  ),
  'label_card?': LabelCardSchema.describe('The label of the card.'),
  'merchant_id?': type('string').describe('The identification string of the merchant.'),
  'token_status?': type('string').describe(
    'If this is a tokenisation action, this shows the status of the token.',
  ),
  'reservation_expiry_time?': type('string').describe(
    'If this is a reservation, the moment the reservation will expire.',
  ),
  'clearing_expiry_time?': type('string').describe(
    'The time when the processing of the clearing is expired, refunding the authorisation.',
  ),
  'applied_limit?': type('string').describe(
    'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
  ),
  'secure_code_id?': type('number.integer').describe(
    'The secure code id for this mastercard action or null.',
  ),
  'wallet_provider_id?': type('string').describe(
    'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'card_tokenization_event?': EventSchema.describe(
    'The cardTokenization event awaiting acceptance by the user',
  ),
  'all_mastercard_action_refund?': type(MasterCardActionRefundSchema)
    .array()
    .describe('A reference to the Refunds if they exist.'),
  'pos_card_presence?': type('string').describe('The Card Presence type of the POS.'),
  'pos_card_holder_presence?': type('string').describe('The Card Holder Presence type of the POS.'),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
  'cashback_payout_item?': CashbackPayoutItemSchema.describe(
    'The cashback payout item for this action or null',
  ),
  'point_mutation?': PointMutationSchema.describe('The point mutation for this action or null'),
  'blacklist?': UserBlocklistMasterCardMerchantSchema.describe(
    'DEPRECATED. The blacklist enabled for the merchant of this transaction',
  ),
  'blocklist?': UserBlocklistMasterCardMerchantSchema.describe(
    'The blocklist enabled for the merchant of this transaction',
  ),
  'additional_authentication_status?': type('string').describe(
    'The status of the additional authentication performed (3ds) by the user for this transaction.',
  ),
  'pin_status?': type('string').describe('Status checking the provided PIN.'),
  'mastercard_action_report?': MasterCardActionReportSchema.describe(
    'The report for this transaction',
  ),
  'merchant_category_code?': type('string').describe('The MCC provided.'),
  'company_employee_card_receipt?': CompanyEmployeeCardReceiptSchema.describe(
    'The receipt the company employee has to provide for this transaction.',
  ),
})

export type MasterCardActionListingSchema = typeof MasterCardActionListingSchema.infer

export const MasterCardActionReadSchema = type({
  'id?': type('number.integer').describe('The id of the MastercardAction.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this action links to.',
  ),
  'card_id?': type('number.integer').describe('The id of the card this action links to.'),
  'amount_local?': AmountSchema.describe('The amount of the transaction in local currency.'),
  'amount_converted?': AmountSchema.describe('The amount of the transaction in local currency.'),
  'amount_billing?': AmountSchema.describe(
    "The amount of the transaction in the monetary account's currency.",
  ),
  'amount_original_local?': AmountSchema.describe('The original amount in local currency.'),
  'amount_original_billing?': AmountSchema.describe(
    "The original amount in the monetary account's currency.",
  ),
  'amount_fee?': AmountSchema.describe('The fee amount as charged by the merchant, if applicable.'),
  'card_authorisation_id_response?': type('string').describe(
    'The response code by which authorised transaction can be identified as authorised by bunq.',
  ),
  'decision?': type('string').describe(
    'Why the transaction was denied, if it was denied, or just ALLOWED.',
  ),
  'payment_status?': type('string').describe(
    'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
  ),
  'decision_description?': type('string').describe(
    'Empty if allowed, otherwise a textual explanation of why it was denied.',
  ),
  'decision_description_translated?': type('string').describe(
    "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
  ),
  'decision_together_url?': type('string').describe(
    'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
  ),
  'description?': type('string').describe('The description for this transaction to display.'),
  'authorisation_status?': type('string').describe('The status in the authorisation process.'),
  'authorisation_type?': type('string').describe(
    'The type of transaction that was delivered using the card.',
  ),
  'pan_entry_mode_user?': type('string').describe(
    "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
  ),
  'settlement_status?': type('string').describe(
    'The setlement status in the authorisation process.',
  ),
  'clearing_status?': type('string').describe(
    "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
  ),
  'maturity_date?': type('string').describe('The maturity date.'),
  'city?': type('string').describe(
    'The city where the message originates from as announced by the terminal.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the account that this action is created for.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the counterparty.',
  ),
  'label_card?': LabelCardSchema.describe('The label of the card.'),
  'merchant_id?': type('string').describe('The identification string of the merchant.'),
  'token_status?': type('string').describe(
    'If this is a tokenisation action, this shows the status of the token.',
  ),
  'reservation_expiry_time?': type('string').describe(
    'If this is a reservation, the moment the reservation will expire.',
  ),
  'clearing_expiry_time?': type('string').describe(
    'The time when the processing of the clearing is expired, refunding the authorisation.',
  ),
  'applied_limit?': type('string').describe(
    'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
  ),
  'secure_code_id?': type('number.integer').describe(
    'The secure code id for this mastercard action or null.',
  ),
  'wallet_provider_id?': type('string').describe(
    'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'card_tokenization_event?': EventSchema.describe(
    'The cardTokenization event awaiting acceptance by the user',
  ),
  'all_mastercard_action_refund?': type(MasterCardActionRefundSchema)
    .array()
    .describe('A reference to the Refunds if they exist.'),
  'pos_card_presence?': type('string').describe('The Card Presence type of the POS.'),
  'pos_card_holder_presence?': type('string').describe('The Card Holder Presence type of the POS.'),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
  'cashback_payout_item?': CashbackPayoutItemSchema.describe(
    'The cashback payout item for this action or null',
  ),
  'point_mutation?': PointMutationSchema.describe('The point mutation for this action or null'),
  'blacklist?': UserBlocklistMasterCardMerchantSchema.describe(
    'DEPRECATED. The blacklist enabled for the merchant of this transaction',
  ),
  'blocklist?': UserBlocklistMasterCardMerchantSchema.describe(
    'The blocklist enabled for the merchant of this transaction',
  ),
  'additional_authentication_status?': type('string').describe(
    'The status of the additional authentication performed (3ds) by the user for this transaction.',
  ),
  'pin_status?': type('string').describe('Status checking the provided PIN.'),
  'mastercard_action_report?': MasterCardActionReportSchema.describe(
    'The report for this transaction',
  ),
  'merchant_category_code?': type('string').describe('The MCC provided.'),
  'company_employee_card_receipt?': CompanyEmployeeCardReceiptSchema.describe(
    'The receipt the company employee has to provide for this transaction.',
  ),
})

export type MasterCardActionReadSchema = typeof MasterCardActionReadSchema.infer

export const MasterCardIdentityCheckChallengeRequestUserSchema = type({
  status: type('string').describe(
    'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
  ),
})

export type MasterCardIdentityCheckChallengeRequestUserSchema =
  typeof MasterCardIdentityCheckChallengeRequestUserSchema.infer

export const MasterCardIdentityCheckChallengeRequestUserReadSchema = type({
  'amount?': type('string').describe('The transaction amount.'),
  'expiry_time?': type('string').describe('When the identity check expires.'),
  'description?': type('string').describe(
    'The description of the purchase. NULL if no description is given.',
  ),
  'status?': type('string').describe(
    'The status of the secure code. Can be PENDING, ACCEPTED, REJECTED, EXPIRED.',
  ),
  'decision_description?': type('string').describe('Textual explanation of the decision.'),
  'decision_description_translated?': type('string').describe(
    "Textual explanation of the decision in user's language.",
  ),
  'url_merchant_app?': type('string').describe(
    'The return url for the merchant app after the challenge is accepted or rejected.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account label of the counterparty.',
  ),
  'event_id?': type('number.integer').describe(
    'The ID of the latest event for the identity check.',
  ),
  'card_id?': type('number.integer').describe(
    'The ID of the card used for the authentication request of the identity check.',
  ),
})

export type MasterCardIdentityCheckChallengeRequestUserReadSchema =
  typeof MasterCardIdentityCheckChallengeRequestUserReadSchema.infer

export const MasterCardIdentityCheckChallengeRequestUserUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MasterCardIdentityCheckChallengeRequestUserUpdateSchema =
  typeof MasterCardIdentityCheckChallengeRequestUserUpdateSchema.infer

export const MasterCardPaymentListingSchema = type({})

export type MasterCardPaymentListingSchema = typeof MasterCardPaymentListingSchema.infer

export const MonetaryAccountBankCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountBankCreateSchema = typeof MonetaryAccountBankCreateSchema.infer

export const MonetaryAccountBankListingSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountBank.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountBank's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountBank's last update."),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountBank.'),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
  ),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountBank.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountBank.'),
  'public_uuid?': type('string').describe("The MonetaryAccountBank's public UUID."),
  'status?': type('string').describe(
    'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountBank.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountBank.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
})

export type MonetaryAccountBankListingSchema = typeof MonetaryAccountBankListingSchema.infer

export const MonetaryAccountBankReadSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountBank.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountBank's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountBank's last update."),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountBank.'),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountBank. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
  ),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountBank can be 'in the red'.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountBank.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountBank.'),
  'public_uuid?': type('string').describe("The MonetaryAccountBank's public UUID."),
  'status?': type('string').describe(
    'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountBank.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountBank.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
})

export type MonetaryAccountBankReadSchema = typeof MonetaryAccountBankReadSchema.infer

export const MonetaryAccountBankUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountBankUpdateSchema = typeof MonetaryAccountBankUpdateSchema.infer

export const MonetaryAccountCardListingSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountCard.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountCard's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountCard's last update."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
  ),
  'daily_limit?': AmountSchema.describe(
    'The daily spending limit Amount of the MonetaryAccountCard.',
  ),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountCard can be 'in the red'.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountCard.',
  ),
  'balance_real?': AmountSchema.describe(
    'The current real balance Amount of the MonetaryAccountCard.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountCard.'),
  'public_uuid?': type('string').describe("The MonetaryAccountCard's public UUID."),
  'status?': type('string').describe('The status of the MonetaryAccountCard.'),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountCard.',
  ),
})

export type MonetaryAccountCardListingSchema = typeof MonetaryAccountCardListingSchema.infer

export const MonetaryAccountCardReadSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountCard.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountCard's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountCard's last update."),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
  ),
  'daily_limit?': AmountSchema.describe(
    'The daily spending limit Amount of the MonetaryAccountCard.',
  ),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountCard can be 'in the red'.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountCard.',
  ),
  'balance_real?': AmountSchema.describe(
    'The current real balance Amount of the MonetaryAccountCard.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountCard.'),
  'public_uuid?': type('string').describe("The MonetaryAccountCard's public UUID."),
  'status?': type('string').describe('The status of the MonetaryAccountCard.'),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountCard.',
  ),
})

export type MonetaryAccountCardReadSchema = typeof MonetaryAccountCardReadSchema.infer

export const MonetaryAccountCardUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountCardUpdateSchema = typeof MonetaryAccountCardUpdateSchema.infer

export const MonetaryAccountExternalCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountExternalCreateSchema = typeof MonetaryAccountExternalCreateSchema.infer

export const MonetaryAccountExternalListingSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountExternal.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountExternal's creation."),
  'updated?': type('string').describe(
    "The timestamp of the MonetaryAccountExternal's last update.",
  ),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountExternal.'),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
  ),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountExternal.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountExternal.'),
  'public_uuid?': type('string').describe("The MonetaryAccountExternal's public UUID."),
  'status?': type('string').describe(
    'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountExternal.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountExternal.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'service?': type('string').describe(
    'The external service the Monetary Account is connected with.',
  ),
  'open_banking_account?': OpenBankingAccountSchema.describe(
    'The open banking account for information about the external account.',
  ),
})

export type MonetaryAccountExternalListingSchema = typeof MonetaryAccountExternalListingSchema.infer

export const MonetaryAccountExternalReadSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountExternal.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountExternal's creation."),
  'updated?': type('string').describe(
    "The timestamp of the MonetaryAccountExternal's last update.",
  ),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountExternal.'),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountExternal. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
  ),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountExternal can be 'in the red'.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountExternal.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountExternal.'),
  'public_uuid?': type('string').describe("The MonetaryAccountExternal's public UUID."),
  'status?': type('string').describe(
    'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountExternal.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountExternal.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'service?': type('string').describe(
    'The external service the Monetary Account is connected with.',
  ),
  'open_banking_account?': OpenBankingAccountSchema.describe(
    'The open banking account for information about the external account.',
  ),
})

export type MonetaryAccountExternalReadSchema = typeof MonetaryAccountExternalReadSchema.infer

export const MonetaryAccountExternalSavingsCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountExternalSavingsCreateSchema =
  typeof MonetaryAccountExternalSavingsCreateSchema.infer

export const MonetaryAccountExternalSavingsListingSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountExternalSavings.'),
  'created?': type('string').describe(
    "The timestamp of the MonetaryAccountExternalSavings's creation.",
  ),
  'updated?': type('string').describe(
    "The timestamp of the MonetaryAccountExternalSavings's last update.",
  ),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountExternalSavings.'),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountExternalSavings.',
  ),
  'alias?': type(PointerSchema)
    .array()
    .describe('The Aliases for the MonetaryAccountExternalSavings.'),
  'public_uuid?': type('string').describe("The MonetaryAccountExternalSavings's public UUID."),
  'status?': type('string').describe(
    'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountExternalSavings.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe(
    'The settings of the MonetaryAccountExternalSavings.',
  ),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'savings_goal?': AmountSchema.describe(
    'The Savings Goal set for this MonetaryAccountExternalSavings.',
  ),
  'savings_goal_progress?': type('number.integer').describe(
    'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
  ),
  'number_of_payment_remaining?': type('string').describe(
    'The number of payments that can be made from this savings account',
  ),
})

export type MonetaryAccountExternalSavingsListingSchema =
  typeof MonetaryAccountExternalSavingsListingSchema.infer

export const MonetaryAccountExternalSavingsReadSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountExternalSavings.'),
  'created?': type('string').describe(
    "The timestamp of the MonetaryAccountExternalSavings's creation.",
  ),
  'updated?': type('string').describe(
    "The timestamp of the MonetaryAccountExternalSavings's last update.",
  ),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountExternalSavings.'),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountExternalSavings.',
  ),
  'alias?': type(PointerSchema)
    .array()
    .describe('The Aliases for the MonetaryAccountExternalSavings.'),
  'public_uuid?': type('string').describe("The MonetaryAccountExternalSavings's public UUID."),
  'status?': type('string').describe(
    'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
  ),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountExternalSavings.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'display_name?': type('string').describe(
    'The legal name of the user / company using this monetary account.',
  ),
  'setting?': MonetaryAccountSettingSchema.describe(
    'The settings of the MonetaryAccountExternalSavings.',
  ),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
  'savings_goal?': AmountSchema.describe(
    'The Savings Goal set for this MonetaryAccountExternalSavings.',
  ),
  'savings_goal_progress?': type('number.integer').describe(
    'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
  ),
  'number_of_payment_remaining?': type('string').describe(
    'The number of payments that can be made from this savings account',
  ),
})

export type MonetaryAccountExternalSavingsReadSchema =
  typeof MonetaryAccountExternalSavingsReadSchema.infer

export const MonetaryAccountExternalSavingsUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountExternalSavingsUpdateSchema =
  typeof MonetaryAccountExternalSavingsUpdateSchema.infer

export const MonetaryAccountExternalUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountExternalUpdateSchema = typeof MonetaryAccountExternalUpdateSchema.infer

export const MonetaryAccountJointCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountJointCreateSchema = typeof MonetaryAccountJointCreateSchema.infer

export const MonetaryAccountJointListingSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountJoint.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountJoint's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountJoint's last update."),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountJoint.'),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
  ),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountJoint.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountJoint.'),
  'public_uuid?': type('string').describe("The MonetaryAccountJoint's public UUID."),
  'status?': type('string').describe(
    'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
  ),
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountJoint.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountJoint.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
})

export type MonetaryAccountJointListingSchema = typeof MonetaryAccountJointListingSchema.infer

export const MonetaryAccountJointReadSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountJoint.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountJoint's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountJoint's last update."),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountJoint.'),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountJoint. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
  ),
  'overdraft_limit?': AmountSchema.describe(
    "The maximum Amount the MonetaryAccountJoint can be 'in the red'.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountJoint.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountJoint.'),
  'public_uuid?': type('string').describe("The MonetaryAccountJoint's public UUID."),
  'status?': type('string').describe(
    'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
  ),
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountJoint.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountJoint.'),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
})

export type MonetaryAccountJointReadSchema = typeof MonetaryAccountJointReadSchema.infer

export const MonetaryAccountJointUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountJointUpdateSchema = typeof MonetaryAccountJointUpdateSchema.infer

export const MonetaryAccountListingSchema = type({
  'MonetaryAccountLight?': MonetaryAccountLightSchema.describe(''),
  'MonetaryAccountBank?': MonetaryAccountBankSchema.describe(''),
  'MonetaryAccountExternal?': MonetaryAccountExternalSchema.describe(''),
  'MonetaryAccountInvestment?': MonetaryAccountInvestmentSchema.describe(''),
  'MonetaryAccountJoint?': MonetaryAccountJointSchema.describe(''),
  'MonetaryAccountSavings?': MonetaryAccountSavingsSchema.describe(''),
  'MonetaryAccountSwitchService?': MonetaryAccountSwitchServiceSchema.describe(''),
  'MonetaryAccountExternalSavings?': MonetaryAccountExternalSavingsSchema.describe(''),
  'MonetaryAccountCard?': MonetaryAccountCardSchema.describe(''),
})

export type MonetaryAccountListingSchema = typeof MonetaryAccountListingSchema.infer

export const MonetaryAccountReadSchema = type({
  'MonetaryAccountLight?': MonetaryAccountLightSchema.describe(''),
  'MonetaryAccountBank?': MonetaryAccountBankSchema.describe(''),
  'MonetaryAccountExternal?': MonetaryAccountExternalSchema.describe(''),
  'MonetaryAccountInvestment?': MonetaryAccountInvestmentSchema.describe(''),
  'MonetaryAccountJoint?': MonetaryAccountJointSchema.describe(''),
  'MonetaryAccountSavings?': MonetaryAccountSavingsSchema.describe(''),
  'MonetaryAccountSwitchService?': MonetaryAccountSwitchServiceSchema.describe(''),
  'MonetaryAccountExternalSavings?': MonetaryAccountExternalSavingsSchema.describe(''),
  'MonetaryAccountCard?': MonetaryAccountCardSchema.describe(''),
})

export type MonetaryAccountReadSchema = typeof MonetaryAccountReadSchema.infer

export const MonetaryAccountSavingsCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountSavingsCreateSchema = typeof MonetaryAccountSavingsCreateSchema.infer

export const MonetaryAccountSavingsListingSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountSavings.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountSavings's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountSavings's last update."),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountSavings.'),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountSavings.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountSavings.'),
  'public_uuid?': type('string').describe("The MonetaryAccountSavings's public UUID."),
  'status?': type('string').describe(
    'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
  ),
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountSavings.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountSavings.'),
  'savings_goal?': AmountSchema.describe('The Savings Goal set for this MonetaryAccountSavings.'),
  'savings_goal_progress?': type('number.integer').describe(
    'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
  ),
  'number_of_payment_remaining?': type('string').describe(
    'The number of payments that can be made from this savings account',
  ),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
})

export type MonetaryAccountSavingsListingSchema = typeof MonetaryAccountSavingsListingSchema.infer

export const MonetaryAccountSavingsReadSchema = type({
  'id?': type('number.integer').describe('The id of the MonetaryAccountSavings.'),
  'created?': type('string').describe("The timestamp of the MonetaryAccountSavings's creation."),
  'updated?': type('string').describe("The timestamp of the MonetaryAccountSavings's last update."),
  'avatar?': AvatarSchema.describe('The Avatar of the MonetaryAccountSavings.'),
  'currency?': type('string').describe(
    'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
  ),
  'description?': type('string').describe(
    "The description of the MonetaryAccountSavings. Defaults to 'bunq account'.",
  ),
  'daily_limit?': AmountSchema.describe(
    "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
  ),
  'balance?': AmountSchema.describe(
    'The current available balance Amount of the MonetaryAccountSavings.',
  ),
  'alias?': type(PointerSchema).array().describe('The Aliases for the MonetaryAccountSavings.'),
  'public_uuid?': type('string').describe("The MonetaryAccountSavings's public UUID."),
  'status?': type('string').describe(
    'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
  ),
  'sub_status?': type('string').describe(
    'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
  ),
  'reason?': type('string').describe(
    'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
  ),
  'reason_description?': type('string').describe(
    'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
  ),
  'all_co_owner?': type(CoOwnerSchema)
    .array()
    .describe('The users the account will be joint with.'),
  'user_id?': type('number.integer').describe(
    'The id of the User who owns the MonetaryAccountSavings.',
  ),
  'monetary_account_profile?': MonetaryAccountProfileSchema.describe('The profile of the account.'),
  'setting?': MonetaryAccountSettingSchema.describe('The settings of the MonetaryAccountSavings.'),
  'savings_goal?': AmountSchema.describe('The Savings Goal set for this MonetaryAccountSavings.'),
  'savings_goal_progress?': type('number.integer').describe(
    'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
  ),
  'number_of_payment_remaining?': type('string').describe(
    'The number of payments that can be made from this savings account',
  ),
  'all_auto_save_id?': type(BunqIdSchema).array().describe('The ids of the AutoSave.'),
})

export type MonetaryAccountSavingsReadSchema = typeof MonetaryAccountSavingsReadSchema.infer

export const MonetaryAccountSavingsUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type MonetaryAccountSavingsUpdateSchema = typeof MonetaryAccountSavingsUpdateSchema.infer

export const NoteAttachmentAdyenCardTransactionSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentAdyenCardTransactionSchema =
  typeof NoteAttachmentAdyenCardTransactionSchema.infer

export const NoteAttachmentAdyenCardTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentAdyenCardTransactionCreateSchema =
  typeof NoteAttachmentAdyenCardTransactionCreateSchema.infer

export const NoteAttachmentAdyenCardTransactionDeleteSchema = type({})

export type NoteAttachmentAdyenCardTransactionDeleteSchema =
  typeof NoteAttachmentAdyenCardTransactionDeleteSchema.infer

export const NoteAttachmentAdyenCardTransactionListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentAdyenCardTransactionListingSchema =
  typeof NoteAttachmentAdyenCardTransactionListingSchema.infer

export const NoteAttachmentAdyenCardTransactionReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentAdyenCardTransactionReadSchema =
  typeof NoteAttachmentAdyenCardTransactionReadSchema.infer

export const NoteAttachmentAdyenCardTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentAdyenCardTransactionUpdateSchema =
  typeof NoteAttachmentAdyenCardTransactionUpdateSchema.infer

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema =
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema.infer

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema =
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema.infer

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = type({})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema =
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema.infer

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema =
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema.infer

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema =
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema.infer

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema =
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema.infer

export const NoteAttachmentBunqMeFundraiserResultSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentBunqMeFundraiserResultSchema =
  typeof NoteAttachmentBunqMeFundraiserResultSchema.infer

export const NoteAttachmentBunqMeFundraiserResultCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentBunqMeFundraiserResultCreateSchema =
  typeof NoteAttachmentBunqMeFundraiserResultCreateSchema.infer

export const NoteAttachmentBunqMeFundraiserResultDeleteSchema = type({})

export type NoteAttachmentBunqMeFundraiserResultDeleteSchema =
  typeof NoteAttachmentBunqMeFundraiserResultDeleteSchema.infer

export const NoteAttachmentBunqMeFundraiserResultListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentBunqMeFundraiserResultListingSchema =
  typeof NoteAttachmentBunqMeFundraiserResultListingSchema.infer

export const NoteAttachmentBunqMeFundraiserResultReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentBunqMeFundraiserResultReadSchema =
  typeof NoteAttachmentBunqMeFundraiserResultReadSchema.infer

export const NoteAttachmentBunqMeFundraiserResultUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentBunqMeFundraiserResultUpdateSchema =
  typeof NoteAttachmentBunqMeFundraiserResultUpdateSchema.infer

export const NoteAttachmentDraftPaymentSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentDraftPaymentSchema = typeof NoteAttachmentDraftPaymentSchema.infer

export const NoteAttachmentDraftPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentDraftPaymentCreateSchema =
  typeof NoteAttachmentDraftPaymentCreateSchema.infer

export const NoteAttachmentDraftPaymentDeleteSchema = type({})

export type NoteAttachmentDraftPaymentDeleteSchema =
  typeof NoteAttachmentDraftPaymentDeleteSchema.infer

export const NoteAttachmentDraftPaymentListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentDraftPaymentListingSchema =
  typeof NoteAttachmentDraftPaymentListingSchema.infer

export const NoteAttachmentDraftPaymentReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentDraftPaymentReadSchema = typeof NoteAttachmentDraftPaymentReadSchema.infer

export const NoteAttachmentDraftPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentDraftPaymentUpdateSchema =
  typeof NoteAttachmentDraftPaymentUpdateSchema.infer

export const NoteAttachmentIdealMerchantTransactionSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentIdealMerchantTransactionSchema =
  typeof NoteAttachmentIdealMerchantTransactionSchema.infer

export const NoteAttachmentIdealMerchantTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentIdealMerchantTransactionCreateSchema =
  typeof NoteAttachmentIdealMerchantTransactionCreateSchema.infer

export const NoteAttachmentIdealMerchantTransactionDeleteSchema = type({})

export type NoteAttachmentIdealMerchantTransactionDeleteSchema =
  typeof NoteAttachmentIdealMerchantTransactionDeleteSchema.infer

export const NoteAttachmentIdealMerchantTransactionListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentIdealMerchantTransactionListingSchema =
  typeof NoteAttachmentIdealMerchantTransactionListingSchema.infer

export const NoteAttachmentIdealMerchantTransactionReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentIdealMerchantTransactionReadSchema =
  typeof NoteAttachmentIdealMerchantTransactionReadSchema.infer

export const NoteAttachmentIdealMerchantTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentIdealMerchantTransactionUpdateSchema =
  typeof NoteAttachmentIdealMerchantTransactionUpdateSchema.infer

export const NoteAttachmentMasterCardActionSchema = type({
  description: type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentMasterCardActionSchema = typeof NoteAttachmentMasterCardActionSchema.infer

export const NoteAttachmentMasterCardActionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentMasterCardActionCreateSchema =
  typeof NoteAttachmentMasterCardActionCreateSchema.infer

export const NoteAttachmentMasterCardActionDeleteSchema = type({})

export type NoteAttachmentMasterCardActionDeleteSchema =
  typeof NoteAttachmentMasterCardActionDeleteSchema.infer

export const NoteAttachmentMasterCardActionListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentMasterCardActionListingSchema =
  typeof NoteAttachmentMasterCardActionListingSchema.infer

export const NoteAttachmentMasterCardActionReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentMasterCardActionReadSchema =
  typeof NoteAttachmentMasterCardActionReadSchema.infer

export const NoteAttachmentMasterCardActionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentMasterCardActionUpdateSchema =
  typeof NoteAttachmentMasterCardActionUpdateSchema.infer

export const NoteAttachmentOpenBankingMerchantTransactionSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentOpenBankingMerchantTransactionSchema =
  typeof NoteAttachmentOpenBankingMerchantTransactionSchema.infer

export const NoteAttachmentOpenBankingMerchantTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentOpenBankingMerchantTransactionCreateSchema =
  typeof NoteAttachmentOpenBankingMerchantTransactionCreateSchema.infer

export const NoteAttachmentOpenBankingMerchantTransactionDeleteSchema = type({})

export type NoteAttachmentOpenBankingMerchantTransactionDeleteSchema =
  typeof NoteAttachmentOpenBankingMerchantTransactionDeleteSchema.infer

export const NoteAttachmentOpenBankingMerchantTransactionListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentOpenBankingMerchantTransactionListingSchema =
  typeof NoteAttachmentOpenBankingMerchantTransactionListingSchema.infer

export const NoteAttachmentOpenBankingMerchantTransactionReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentOpenBankingMerchantTransactionReadSchema =
  typeof NoteAttachmentOpenBankingMerchantTransactionReadSchema.infer

export const NoteAttachmentOpenBankingMerchantTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentOpenBankingMerchantTransactionUpdateSchema =
  typeof NoteAttachmentOpenBankingMerchantTransactionUpdateSchema.infer

export const NoteAttachmentPaymentSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentPaymentSchema = typeof NoteAttachmentPaymentSchema.infer

export const NoteAttachmentPaymentBatchSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentPaymentBatchSchema = typeof NoteAttachmentPaymentBatchSchema.infer

export const NoteAttachmentPaymentBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentPaymentBatchCreateSchema =
  typeof NoteAttachmentPaymentBatchCreateSchema.infer

export const NoteAttachmentPaymentBatchDeleteSchema = type({})

export type NoteAttachmentPaymentBatchDeleteSchema =
  typeof NoteAttachmentPaymentBatchDeleteSchema.infer

export const NoteAttachmentPaymentBatchListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentPaymentBatchListingSchema =
  typeof NoteAttachmentPaymentBatchListingSchema.infer

export const NoteAttachmentPaymentBatchReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentPaymentBatchReadSchema = typeof NoteAttachmentPaymentBatchReadSchema.infer

export const NoteAttachmentPaymentBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentPaymentBatchUpdateSchema =
  typeof NoteAttachmentPaymentBatchUpdateSchema.infer

export const NoteAttachmentPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentPaymentCreateSchema = typeof NoteAttachmentPaymentCreateSchema.infer

export const NoteAttachmentPaymentDelayedSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentPaymentDelayedSchema = typeof NoteAttachmentPaymentDelayedSchema.infer

export const NoteAttachmentPaymentDelayedCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentPaymentDelayedCreateSchema =
  typeof NoteAttachmentPaymentDelayedCreateSchema.infer

export const NoteAttachmentPaymentDelayedDeleteSchema = type({})

export type NoteAttachmentPaymentDelayedDeleteSchema =
  typeof NoteAttachmentPaymentDelayedDeleteSchema.infer

export const NoteAttachmentPaymentDelayedListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentPaymentDelayedListingSchema =
  typeof NoteAttachmentPaymentDelayedListingSchema.infer

export const NoteAttachmentPaymentDelayedReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentPaymentDelayedReadSchema =
  typeof NoteAttachmentPaymentDelayedReadSchema.infer

export const NoteAttachmentPaymentDelayedUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentPaymentDelayedUpdateSchema =
  typeof NoteAttachmentPaymentDelayedUpdateSchema.infer

export const NoteAttachmentPaymentDeleteSchema = type({})

export type NoteAttachmentPaymentDeleteSchema = typeof NoteAttachmentPaymentDeleteSchema.infer

export const NoteAttachmentPaymentListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentPaymentListingSchema = typeof NoteAttachmentPaymentListingSchema.infer

export const NoteAttachmentPaymentReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentPaymentReadSchema = typeof NoteAttachmentPaymentReadSchema.infer

export const NoteAttachmentPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentPaymentUpdateSchema = typeof NoteAttachmentPaymentUpdateSchema.infer

export const NoteAttachmentRequestInquirySchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentRequestInquirySchema = typeof NoteAttachmentRequestInquirySchema.infer

export const NoteAttachmentRequestInquiryBatchSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentRequestInquiryBatchSchema =
  typeof NoteAttachmentRequestInquiryBatchSchema.infer

export const NoteAttachmentRequestInquiryBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentRequestInquiryBatchCreateSchema =
  typeof NoteAttachmentRequestInquiryBatchCreateSchema.infer

export const NoteAttachmentRequestInquiryBatchDeleteSchema = type({})

export type NoteAttachmentRequestInquiryBatchDeleteSchema =
  typeof NoteAttachmentRequestInquiryBatchDeleteSchema.infer

export const NoteAttachmentRequestInquiryBatchListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentRequestInquiryBatchListingSchema =
  typeof NoteAttachmentRequestInquiryBatchListingSchema.infer

export const NoteAttachmentRequestInquiryBatchReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentRequestInquiryBatchReadSchema =
  typeof NoteAttachmentRequestInquiryBatchReadSchema.infer

export const NoteAttachmentRequestInquiryBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentRequestInquiryBatchUpdateSchema =
  typeof NoteAttachmentRequestInquiryBatchUpdateSchema.infer

export const NoteAttachmentRequestInquiryCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentRequestInquiryCreateSchema =
  typeof NoteAttachmentRequestInquiryCreateSchema.infer

export const NoteAttachmentRequestInquiryDeleteSchema = type({})

export type NoteAttachmentRequestInquiryDeleteSchema =
  typeof NoteAttachmentRequestInquiryDeleteSchema.infer

export const NoteAttachmentRequestInquiryListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentRequestInquiryListingSchema =
  typeof NoteAttachmentRequestInquiryListingSchema.infer

export const NoteAttachmentRequestInquiryReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentRequestInquiryReadSchema =
  typeof NoteAttachmentRequestInquiryReadSchema.infer

export const NoteAttachmentRequestInquiryUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentRequestInquiryUpdateSchema =
  typeof NoteAttachmentRequestInquiryUpdateSchema.infer

export const NoteAttachmentRequestResponseSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentRequestResponseSchema = typeof NoteAttachmentRequestResponseSchema.infer

export const NoteAttachmentRequestResponseCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentRequestResponseCreateSchema =
  typeof NoteAttachmentRequestResponseCreateSchema.infer

export const NoteAttachmentRequestResponseDeleteSchema = type({})

export type NoteAttachmentRequestResponseDeleteSchema =
  typeof NoteAttachmentRequestResponseDeleteSchema.infer

export const NoteAttachmentRequestResponseListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentRequestResponseListingSchema =
  typeof NoteAttachmentRequestResponseListingSchema.infer

export const NoteAttachmentRequestResponseReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentRequestResponseReadSchema =
  typeof NoteAttachmentRequestResponseReadSchema.infer

export const NoteAttachmentRequestResponseUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentRequestResponseUpdateSchema =
  typeof NoteAttachmentRequestResponseUpdateSchema.infer

export const NoteAttachmentScheduleInstanceSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentScheduleInstanceSchema = typeof NoteAttachmentScheduleInstanceSchema.infer

export const NoteAttachmentScheduleInstanceCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentScheduleInstanceCreateSchema =
  typeof NoteAttachmentScheduleInstanceCreateSchema.infer

export const NoteAttachmentScheduleInstanceDeleteSchema = type({})

export type NoteAttachmentScheduleInstanceDeleteSchema =
  typeof NoteAttachmentScheduleInstanceDeleteSchema.infer

export const NoteAttachmentScheduleInstanceListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentScheduleInstanceListingSchema =
  typeof NoteAttachmentScheduleInstanceListingSchema.infer

export const NoteAttachmentScheduleInstanceReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentScheduleInstanceReadSchema =
  typeof NoteAttachmentScheduleInstanceReadSchema.infer

export const NoteAttachmentScheduleInstanceUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentScheduleInstanceUpdateSchema =
  typeof NoteAttachmentScheduleInstanceUpdateSchema.infer

export const NoteAttachmentSchedulePaymentSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentSchedulePaymentSchema = typeof NoteAttachmentSchedulePaymentSchema.infer

export const NoteAttachmentSchedulePaymentBatchSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentSchedulePaymentBatchSchema =
  typeof NoteAttachmentSchedulePaymentBatchSchema.infer

export const NoteAttachmentSchedulePaymentBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentSchedulePaymentBatchCreateSchema =
  typeof NoteAttachmentSchedulePaymentBatchCreateSchema.infer

export const NoteAttachmentSchedulePaymentBatchDeleteSchema = type({})

export type NoteAttachmentSchedulePaymentBatchDeleteSchema =
  typeof NoteAttachmentSchedulePaymentBatchDeleteSchema.infer

export const NoteAttachmentSchedulePaymentBatchListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentSchedulePaymentBatchListingSchema =
  typeof NoteAttachmentSchedulePaymentBatchListingSchema.infer

export const NoteAttachmentSchedulePaymentBatchReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentSchedulePaymentBatchReadSchema =
  typeof NoteAttachmentSchedulePaymentBatchReadSchema.infer

export const NoteAttachmentSchedulePaymentBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentSchedulePaymentBatchUpdateSchema =
  typeof NoteAttachmentSchedulePaymentBatchUpdateSchema.infer

export const NoteAttachmentSchedulePaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentSchedulePaymentCreateSchema =
  typeof NoteAttachmentSchedulePaymentCreateSchema.infer

export const NoteAttachmentSchedulePaymentDeleteSchema = type({})

export type NoteAttachmentSchedulePaymentDeleteSchema =
  typeof NoteAttachmentSchedulePaymentDeleteSchema.infer

export const NoteAttachmentSchedulePaymentListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentSchedulePaymentListingSchema =
  typeof NoteAttachmentSchedulePaymentListingSchema.infer

export const NoteAttachmentSchedulePaymentReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentSchedulePaymentReadSchema =
  typeof NoteAttachmentSchedulePaymentReadSchema.infer

export const NoteAttachmentSchedulePaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentSchedulePaymentUpdateSchema =
  typeof NoteAttachmentSchedulePaymentUpdateSchema.infer

export const NoteAttachmentScheduleRequestSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentScheduleRequestSchema = typeof NoteAttachmentScheduleRequestSchema.infer

export const NoteAttachmentScheduleRequestBatchSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentScheduleRequestBatchSchema =
  typeof NoteAttachmentScheduleRequestBatchSchema.infer

export const NoteAttachmentScheduleRequestBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentScheduleRequestBatchCreateSchema =
  typeof NoteAttachmentScheduleRequestBatchCreateSchema.infer

export const NoteAttachmentScheduleRequestBatchDeleteSchema = type({})

export type NoteAttachmentScheduleRequestBatchDeleteSchema =
  typeof NoteAttachmentScheduleRequestBatchDeleteSchema.infer

export const NoteAttachmentScheduleRequestBatchListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentScheduleRequestBatchListingSchema =
  typeof NoteAttachmentScheduleRequestBatchListingSchema.infer

export const NoteAttachmentScheduleRequestBatchReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentScheduleRequestBatchReadSchema =
  typeof NoteAttachmentScheduleRequestBatchReadSchema.infer

export const NoteAttachmentScheduleRequestBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentScheduleRequestBatchUpdateSchema =
  typeof NoteAttachmentScheduleRequestBatchUpdateSchema.infer

export const NoteAttachmentScheduleRequestCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentScheduleRequestCreateSchema =
  typeof NoteAttachmentScheduleRequestCreateSchema.infer

export const NoteAttachmentScheduleRequestDeleteSchema = type({})

export type NoteAttachmentScheduleRequestDeleteSchema =
  typeof NoteAttachmentScheduleRequestDeleteSchema.infer

export const NoteAttachmentScheduleRequestListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentScheduleRequestListingSchema =
  typeof NoteAttachmentScheduleRequestListingSchema.infer

export const NoteAttachmentScheduleRequestReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentScheduleRequestReadSchema =
  typeof NoteAttachmentScheduleRequestReadSchema.infer

export const NoteAttachmentScheduleRequestUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentScheduleRequestUpdateSchema =
  typeof NoteAttachmentScheduleRequestUpdateSchema.infer

export const NoteAttachmentSofortMerchantTransactionSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentSofortMerchantTransactionSchema =
  typeof NoteAttachmentSofortMerchantTransactionSchema.infer

export const NoteAttachmentSofortMerchantTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentSofortMerchantTransactionCreateSchema =
  typeof NoteAttachmentSofortMerchantTransactionCreateSchema.infer

export const NoteAttachmentSofortMerchantTransactionDeleteSchema = type({})

export type NoteAttachmentSofortMerchantTransactionDeleteSchema =
  typeof NoteAttachmentSofortMerchantTransactionDeleteSchema.infer

export const NoteAttachmentSofortMerchantTransactionListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentSofortMerchantTransactionListingSchema =
  typeof NoteAttachmentSofortMerchantTransactionListingSchema.infer

export const NoteAttachmentSofortMerchantTransactionReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentSofortMerchantTransactionReadSchema =
  typeof NoteAttachmentSofortMerchantTransactionReadSchema.infer

export const NoteAttachmentSofortMerchantTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentSofortMerchantTransactionUpdateSchema =
  typeof NoteAttachmentSofortMerchantTransactionUpdateSchema.infer

export const NoteAttachmentWhitelistResultSchema = type({
  'description?': type('string').describe('Optional description of the attachment.'),
  attachment_id: type('number.integer').describe(
    'The reference to the uploaded file to attach to this note.',
  ),
})

export type NoteAttachmentWhitelistResultSchema = typeof NoteAttachmentWhitelistResultSchema.infer

export const NoteAttachmentWhitelistResultCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentWhitelistResultCreateSchema =
  typeof NoteAttachmentWhitelistResultCreateSchema.infer

export const NoteAttachmentWhitelistResultDeleteSchema = type({})

export type NoteAttachmentWhitelistResultDeleteSchema =
  typeof NoteAttachmentWhitelistResultDeleteSchema.infer

export const NoteAttachmentWhitelistResultListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentWhitelistResultListingSchema =
  typeof NoteAttachmentWhitelistResultListingSchema.infer

export const NoteAttachmentWhitelistResultReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'description?': type('string').describe('Optional description of the attachment.'),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The attachment attached to the note.'),
})

export type NoteAttachmentWhitelistResultReadSchema =
  typeof NoteAttachmentWhitelistResultReadSchema.infer

export const NoteAttachmentWhitelistResultUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteAttachmentWhitelistResultUpdateSchema =
  typeof NoteAttachmentWhitelistResultUpdateSchema.infer

export const NoteTextAdyenCardTransactionSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextAdyenCardTransactionSchema = typeof NoteTextAdyenCardTransactionSchema.infer

export const NoteTextAdyenCardTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextAdyenCardTransactionCreateSchema =
  typeof NoteTextAdyenCardTransactionCreateSchema.infer

export const NoteTextAdyenCardTransactionDeleteSchema = type({})

export type NoteTextAdyenCardTransactionDeleteSchema =
  typeof NoteTextAdyenCardTransactionDeleteSchema.infer

export const NoteTextAdyenCardTransactionListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextAdyenCardTransactionListingSchema =
  typeof NoteTextAdyenCardTransactionListingSchema.infer

export const NoteTextAdyenCardTransactionReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextAdyenCardTransactionReadSchema =
  typeof NoteTextAdyenCardTransactionReadSchema.infer

export const NoteTextAdyenCardTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextAdyenCardTransactionUpdateSchema =
  typeof NoteTextAdyenCardTransactionUpdateSchema.infer

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema =
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema.infer

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema =
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema.infer

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = type({})

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema =
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema.infer

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema =
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema.infer

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema =
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema.infer

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema =
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema.infer

export const NoteTextBunqMeFundraiserResultSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextBunqMeFundraiserResultSchema = typeof NoteTextBunqMeFundraiserResultSchema.infer

export const NoteTextBunqMeFundraiserResultCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextBunqMeFundraiserResultCreateSchema =
  typeof NoteTextBunqMeFundraiserResultCreateSchema.infer

export const NoteTextBunqMeFundraiserResultDeleteSchema = type({})

export type NoteTextBunqMeFundraiserResultDeleteSchema =
  typeof NoteTextBunqMeFundraiserResultDeleteSchema.infer

export const NoteTextBunqMeFundraiserResultListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextBunqMeFundraiserResultListingSchema =
  typeof NoteTextBunqMeFundraiserResultListingSchema.infer

export const NoteTextBunqMeFundraiserResultReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextBunqMeFundraiserResultReadSchema =
  typeof NoteTextBunqMeFundraiserResultReadSchema.infer

export const NoteTextBunqMeFundraiserResultUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextBunqMeFundraiserResultUpdateSchema =
  typeof NoteTextBunqMeFundraiserResultUpdateSchema.infer

export const NoteTextDraftPaymentSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextDraftPaymentSchema = typeof NoteTextDraftPaymentSchema.infer

export const NoteTextDraftPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextDraftPaymentCreateSchema = typeof NoteTextDraftPaymentCreateSchema.infer

export const NoteTextDraftPaymentDeleteSchema = type({})

export type NoteTextDraftPaymentDeleteSchema = typeof NoteTextDraftPaymentDeleteSchema.infer

export const NoteTextDraftPaymentListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextDraftPaymentListingSchema = typeof NoteTextDraftPaymentListingSchema.infer

export const NoteTextDraftPaymentReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextDraftPaymentReadSchema = typeof NoteTextDraftPaymentReadSchema.infer

export const NoteTextDraftPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextDraftPaymentUpdateSchema = typeof NoteTextDraftPaymentUpdateSchema.infer

export const NoteTextIdealMerchantTransactionSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextIdealMerchantTransactionSchema =
  typeof NoteTextIdealMerchantTransactionSchema.infer

export const NoteTextIdealMerchantTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextIdealMerchantTransactionCreateSchema =
  typeof NoteTextIdealMerchantTransactionCreateSchema.infer

export const NoteTextIdealMerchantTransactionDeleteSchema = type({})

export type NoteTextIdealMerchantTransactionDeleteSchema =
  typeof NoteTextIdealMerchantTransactionDeleteSchema.infer

export const NoteTextIdealMerchantTransactionListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextIdealMerchantTransactionListingSchema =
  typeof NoteTextIdealMerchantTransactionListingSchema.infer

export const NoteTextIdealMerchantTransactionReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextIdealMerchantTransactionReadSchema =
  typeof NoteTextIdealMerchantTransactionReadSchema.infer

export const NoteTextIdealMerchantTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextIdealMerchantTransactionUpdateSchema =
  typeof NoteTextIdealMerchantTransactionUpdateSchema.infer

export const NoteTextMasterCardActionSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextMasterCardActionSchema = typeof NoteTextMasterCardActionSchema.infer

export const NoteTextMasterCardActionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextMasterCardActionCreateSchema = typeof NoteTextMasterCardActionCreateSchema.infer

export const NoteTextMasterCardActionDeleteSchema = type({})

export type NoteTextMasterCardActionDeleteSchema = typeof NoteTextMasterCardActionDeleteSchema.infer

export const NoteTextMasterCardActionListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextMasterCardActionListingSchema =
  typeof NoteTextMasterCardActionListingSchema.infer

export const NoteTextMasterCardActionReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextMasterCardActionReadSchema = typeof NoteTextMasterCardActionReadSchema.infer

export const NoteTextMasterCardActionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextMasterCardActionUpdateSchema = typeof NoteTextMasterCardActionUpdateSchema.infer

export const NoteTextOpenBankingMerchantTransactionSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextOpenBankingMerchantTransactionSchema =
  typeof NoteTextOpenBankingMerchantTransactionSchema.infer

export const NoteTextOpenBankingMerchantTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextOpenBankingMerchantTransactionCreateSchema =
  typeof NoteTextOpenBankingMerchantTransactionCreateSchema.infer

export const NoteTextOpenBankingMerchantTransactionDeleteSchema = type({})

export type NoteTextOpenBankingMerchantTransactionDeleteSchema =
  typeof NoteTextOpenBankingMerchantTransactionDeleteSchema.infer

export const NoteTextOpenBankingMerchantTransactionListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextOpenBankingMerchantTransactionListingSchema =
  typeof NoteTextOpenBankingMerchantTransactionListingSchema.infer

export const NoteTextOpenBankingMerchantTransactionReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextOpenBankingMerchantTransactionReadSchema =
  typeof NoteTextOpenBankingMerchantTransactionReadSchema.infer

export const NoteTextOpenBankingMerchantTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextOpenBankingMerchantTransactionUpdateSchema =
  typeof NoteTextOpenBankingMerchantTransactionUpdateSchema.infer

export const NoteTextPaymentSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextPaymentSchema = typeof NoteTextPaymentSchema.infer

export const NoteTextPaymentBatchSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextPaymentBatchSchema = typeof NoteTextPaymentBatchSchema.infer

export const NoteTextPaymentBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextPaymentBatchCreateSchema = typeof NoteTextPaymentBatchCreateSchema.infer

export const NoteTextPaymentBatchDeleteSchema = type({})

export type NoteTextPaymentBatchDeleteSchema = typeof NoteTextPaymentBatchDeleteSchema.infer

export const NoteTextPaymentBatchListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextPaymentBatchListingSchema = typeof NoteTextPaymentBatchListingSchema.infer

export const NoteTextPaymentBatchReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextPaymentBatchReadSchema = typeof NoteTextPaymentBatchReadSchema.infer

export const NoteTextPaymentBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextPaymentBatchUpdateSchema = typeof NoteTextPaymentBatchUpdateSchema.infer

export const NoteTextPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextPaymentCreateSchema = typeof NoteTextPaymentCreateSchema.infer

export const NoteTextPaymentDelayedSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextPaymentDelayedSchema = typeof NoteTextPaymentDelayedSchema.infer

export const NoteTextPaymentDelayedCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextPaymentDelayedCreateSchema = typeof NoteTextPaymentDelayedCreateSchema.infer

export const NoteTextPaymentDelayedDeleteSchema = type({})

export type NoteTextPaymentDelayedDeleteSchema = typeof NoteTextPaymentDelayedDeleteSchema.infer

export const NoteTextPaymentDelayedListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextPaymentDelayedListingSchema = typeof NoteTextPaymentDelayedListingSchema.infer

export const NoteTextPaymentDelayedReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextPaymentDelayedReadSchema = typeof NoteTextPaymentDelayedReadSchema.infer

export const NoteTextPaymentDelayedUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextPaymentDelayedUpdateSchema = typeof NoteTextPaymentDelayedUpdateSchema.infer

export const NoteTextPaymentDeleteSchema = type({})

export type NoteTextPaymentDeleteSchema = typeof NoteTextPaymentDeleteSchema.infer

export const NoteTextPaymentListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextPaymentListingSchema = typeof NoteTextPaymentListingSchema.infer

export const NoteTextPaymentReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextPaymentReadSchema = typeof NoteTextPaymentReadSchema.infer

export const NoteTextPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextPaymentUpdateSchema = typeof NoteTextPaymentUpdateSchema.infer

export const NoteTextRequestInquirySchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextRequestInquirySchema = typeof NoteTextRequestInquirySchema.infer

export const NoteTextRequestInquiryBatchSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextRequestInquiryBatchSchema = typeof NoteTextRequestInquiryBatchSchema.infer

export const NoteTextRequestInquiryBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextRequestInquiryBatchCreateSchema =
  typeof NoteTextRequestInquiryBatchCreateSchema.infer

export const NoteTextRequestInquiryBatchDeleteSchema = type({})

export type NoteTextRequestInquiryBatchDeleteSchema =
  typeof NoteTextRequestInquiryBatchDeleteSchema.infer

export const NoteTextRequestInquiryBatchListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextRequestInquiryBatchListingSchema =
  typeof NoteTextRequestInquiryBatchListingSchema.infer

export const NoteTextRequestInquiryBatchReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextRequestInquiryBatchReadSchema =
  typeof NoteTextRequestInquiryBatchReadSchema.infer

export const NoteTextRequestInquiryBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextRequestInquiryBatchUpdateSchema =
  typeof NoteTextRequestInquiryBatchUpdateSchema.infer

export const NoteTextRequestInquiryCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextRequestInquiryCreateSchema = typeof NoteTextRequestInquiryCreateSchema.infer

export const NoteTextRequestInquiryDeleteSchema = type({})

export type NoteTextRequestInquiryDeleteSchema = typeof NoteTextRequestInquiryDeleteSchema.infer

export const NoteTextRequestInquiryListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextRequestInquiryListingSchema = typeof NoteTextRequestInquiryListingSchema.infer

export const NoteTextRequestInquiryReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextRequestInquiryReadSchema = typeof NoteTextRequestInquiryReadSchema.infer

export const NoteTextRequestInquiryUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextRequestInquiryUpdateSchema = typeof NoteTextRequestInquiryUpdateSchema.infer

export const NoteTextRequestResponseSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextRequestResponseSchema = typeof NoteTextRequestResponseSchema.infer

export const NoteTextRequestResponseCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextRequestResponseCreateSchema = typeof NoteTextRequestResponseCreateSchema.infer

export const NoteTextRequestResponseDeleteSchema = type({})

export type NoteTextRequestResponseDeleteSchema = typeof NoteTextRequestResponseDeleteSchema.infer

export const NoteTextRequestResponseListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextRequestResponseListingSchema = typeof NoteTextRequestResponseListingSchema.infer

export const NoteTextRequestResponseReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextRequestResponseReadSchema = typeof NoteTextRequestResponseReadSchema.infer

export const NoteTextRequestResponseUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextRequestResponseUpdateSchema = typeof NoteTextRequestResponseUpdateSchema.infer

export const NoteTextScheduleInstanceSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextScheduleInstanceSchema = typeof NoteTextScheduleInstanceSchema.infer

export const NoteTextScheduleInstanceCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextScheduleInstanceCreateSchema = typeof NoteTextScheduleInstanceCreateSchema.infer

export const NoteTextScheduleInstanceDeleteSchema = type({})

export type NoteTextScheduleInstanceDeleteSchema = typeof NoteTextScheduleInstanceDeleteSchema.infer

export const NoteTextScheduleInstanceListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextScheduleInstanceListingSchema =
  typeof NoteTextScheduleInstanceListingSchema.infer

export const NoteTextScheduleInstanceReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextScheduleInstanceReadSchema = typeof NoteTextScheduleInstanceReadSchema.infer

export const NoteTextScheduleInstanceUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextScheduleInstanceUpdateSchema = typeof NoteTextScheduleInstanceUpdateSchema.infer

export const NoteTextSchedulePaymentSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextSchedulePaymentSchema = typeof NoteTextSchedulePaymentSchema.infer

export const NoteTextSchedulePaymentBatchSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextSchedulePaymentBatchSchema = typeof NoteTextSchedulePaymentBatchSchema.infer

export const NoteTextSchedulePaymentBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextSchedulePaymentBatchCreateSchema =
  typeof NoteTextSchedulePaymentBatchCreateSchema.infer

export const NoteTextSchedulePaymentBatchDeleteSchema = type({})

export type NoteTextSchedulePaymentBatchDeleteSchema =
  typeof NoteTextSchedulePaymentBatchDeleteSchema.infer

export const NoteTextSchedulePaymentBatchListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextSchedulePaymentBatchListingSchema =
  typeof NoteTextSchedulePaymentBatchListingSchema.infer

export const NoteTextSchedulePaymentBatchReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextSchedulePaymentBatchReadSchema =
  typeof NoteTextSchedulePaymentBatchReadSchema.infer

export const NoteTextSchedulePaymentBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextSchedulePaymentBatchUpdateSchema =
  typeof NoteTextSchedulePaymentBatchUpdateSchema.infer

export const NoteTextSchedulePaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextSchedulePaymentCreateSchema = typeof NoteTextSchedulePaymentCreateSchema.infer

export const NoteTextSchedulePaymentDeleteSchema = type({})

export type NoteTextSchedulePaymentDeleteSchema = typeof NoteTextSchedulePaymentDeleteSchema.infer

export const NoteTextSchedulePaymentListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextSchedulePaymentListingSchema = typeof NoteTextSchedulePaymentListingSchema.infer

export const NoteTextSchedulePaymentReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextSchedulePaymentReadSchema = typeof NoteTextSchedulePaymentReadSchema.infer

export const NoteTextSchedulePaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextSchedulePaymentUpdateSchema = typeof NoteTextSchedulePaymentUpdateSchema.infer

export const NoteTextScheduleRequestSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextScheduleRequestSchema = typeof NoteTextScheduleRequestSchema.infer

export const NoteTextScheduleRequestBatchSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextScheduleRequestBatchSchema = typeof NoteTextScheduleRequestBatchSchema.infer

export const NoteTextScheduleRequestBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextScheduleRequestBatchCreateSchema =
  typeof NoteTextScheduleRequestBatchCreateSchema.infer

export const NoteTextScheduleRequestBatchDeleteSchema = type({})

export type NoteTextScheduleRequestBatchDeleteSchema =
  typeof NoteTextScheduleRequestBatchDeleteSchema.infer

export const NoteTextScheduleRequestBatchListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextScheduleRequestBatchListingSchema =
  typeof NoteTextScheduleRequestBatchListingSchema.infer

export const NoteTextScheduleRequestBatchReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextScheduleRequestBatchReadSchema =
  typeof NoteTextScheduleRequestBatchReadSchema.infer

export const NoteTextScheduleRequestBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextScheduleRequestBatchUpdateSchema =
  typeof NoteTextScheduleRequestBatchUpdateSchema.infer

export const NoteTextScheduleRequestCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextScheduleRequestCreateSchema = typeof NoteTextScheduleRequestCreateSchema.infer

export const NoteTextScheduleRequestDeleteSchema = type({})

export type NoteTextScheduleRequestDeleteSchema = typeof NoteTextScheduleRequestDeleteSchema.infer

export const NoteTextScheduleRequestListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextScheduleRequestListingSchema = typeof NoteTextScheduleRequestListingSchema.infer

export const NoteTextScheduleRequestReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextScheduleRequestReadSchema = typeof NoteTextScheduleRequestReadSchema.infer

export const NoteTextScheduleRequestUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextScheduleRequestUpdateSchema = typeof NoteTextScheduleRequestUpdateSchema.infer

export const NoteTextSofortMerchantTransactionSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextSofortMerchantTransactionSchema =
  typeof NoteTextSofortMerchantTransactionSchema.infer

export const NoteTextSofortMerchantTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextSofortMerchantTransactionCreateSchema =
  typeof NoteTextSofortMerchantTransactionCreateSchema.infer

export const NoteTextSofortMerchantTransactionDeleteSchema = type({})

export type NoteTextSofortMerchantTransactionDeleteSchema =
  typeof NoteTextSofortMerchantTransactionDeleteSchema.infer

export const NoteTextSofortMerchantTransactionListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextSofortMerchantTransactionListingSchema =
  typeof NoteTextSofortMerchantTransactionListingSchema.infer

export const NoteTextSofortMerchantTransactionReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextSofortMerchantTransactionReadSchema =
  typeof NoteTextSofortMerchantTransactionReadSchema.infer

export const NoteTextSofortMerchantTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextSofortMerchantTransactionUpdateSchema =
  typeof NoteTextSofortMerchantTransactionUpdateSchema.infer

export const NoteTextWhitelistResultSchema = type({
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextWhitelistResultSchema = typeof NoteTextWhitelistResultSchema.infer

export const NoteTextWhitelistResultCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextWhitelistResultCreateSchema = typeof NoteTextWhitelistResultCreateSchema.infer

export const NoteTextWhitelistResultDeleteSchema = type({})

export type NoteTextWhitelistResultDeleteSchema = typeof NoteTextWhitelistResultDeleteSchema.infer

export const NoteTextWhitelistResultListingSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextWhitelistResultListingSchema = typeof NoteTextWhitelistResultListingSchema.infer

export const NoteTextWhitelistResultReadSchema = type({
  'id?': type('number.integer').describe('The id of the note.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'label_user_creator?': LabelUserSchema.describe('The label of the user who created this note.'),
  'content?': type('string').describe('The content of the note.'),
})

export type NoteTextWhitelistResultReadSchema = typeof NoteTextWhitelistResultReadSchema.infer

export const NoteTextWhitelistResultUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NoteTextWhitelistResultUpdateSchema = typeof NoteTextWhitelistResultUpdateSchema.infer

export const NotificationFilterEmailSchema = scope({
  NotificationFilterEmailSchema: {
    'notification_filters?': [
      'NotificationFilterEmailSchema[]',
      '@',
      'The types of notifications that will result in a email notification for this user.',
    ],
  },
}).export().NotificationFilterEmailSchema

export type NotificationFilterEmailSchema = typeof NotificationFilterEmailSchema.infer

export const NotificationFilterEmailCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NotificationFilterEmailCreateSchema = typeof NotificationFilterEmailCreateSchema.infer

export const NotificationFilterEmailListingSchema = type({
  'notification_filters?': type(NotificationFilterEmailSchema)
    .array()
    .describe('The types of notifications that will result in a email notification for this user.'),
})

export type NotificationFilterEmailListingSchema = typeof NotificationFilterEmailListingSchema.infer

export const NotificationFilterFailureSchema = type({
  notification_filter_failed_ids: type('string').describe('The IDs to retry.'),
})

export type NotificationFilterFailureSchema = typeof NotificationFilterFailureSchema.infer

export const NotificationFilterFailureCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NotificationFilterFailureCreateSchema =
  typeof NotificationFilterFailureCreateSchema.infer

export const NotificationFilterFailureListingSchema = type({
  'notification_filters?': type(NotificationFilterSchema)
    .array()
    .describe('The types of notifications that will result in a url notification for this user.'),
  'category?': type('string').describe('The category of the failed notification.'),
  'event_type?': type('string').describe('The event type of the failed notification.'),
  'object_id?': type('number.integer').describe(
    'The object id used to generate the body of the notification.',
  ),
  'exception_message?': type('string').describe(
    'The exception bunq encountered when processing the callback.',
  ),
  'response_code?': type('number.integer').describe(
    'The response code (or null) received from the endpoint.',
  ),
})

export type NotificationFilterFailureListingSchema =
  typeof NotificationFilterFailureListingSchema.infer

export const NotificationFilterPushSchema = scope({
  NotificationFilterPushSchema: {
    'notification_filters?': [
      'NotificationFilterPushSchema[]',
      '@',
      'The types of notifications that will result in a push notification for this user.',
    ],
  },
}).export().NotificationFilterPushSchema

export type NotificationFilterPushSchema = typeof NotificationFilterPushSchema.infer

export const NotificationFilterPushCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NotificationFilterPushCreateSchema = typeof NotificationFilterPushCreateSchema.infer

export const NotificationFilterPushListingSchema = type({
  'notification_filters?': type(NotificationFilterPushSchema)
    .array()
    .describe('The types of notifications that will result in a push notification for this user.'),
})

export type NotificationFilterPushListingSchema = typeof NotificationFilterPushListingSchema.infer

export const NotificationFilterUrlSchema = scope({
  NotificationFilterUrlSchema: {
    'notification_filters?': [
      'NotificationFilterUrlSchema[]',
      '@',
      'The types of notifications that will result in a url notification for this user.',
    ],
  },
}).export().NotificationFilterUrlSchema

export type NotificationFilterUrlSchema = typeof NotificationFilterUrlSchema.infer

export const NotificationFilterUrlCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NotificationFilterUrlCreateSchema = typeof NotificationFilterUrlCreateSchema.infer

export const NotificationFilterUrlListingSchema = type({
  'notification_filters?': type(NotificationFilterUrlSchema)
    .array()
    .describe('The types of notifications that will result in a url notification for this user.'),
})

export type NotificationFilterUrlListingSchema = typeof NotificationFilterUrlListingSchema.infer

export const NotificationFilterUrlMonetaryAccountSchema = type({
  'notification_filters?': type(NotificationFilterUrlSchema)
    .array()
    .describe(
      'The types of notifications that will result in a url notification for this monetary account.',
    ),
})

export type NotificationFilterUrlMonetaryAccountSchema =
  typeof NotificationFilterUrlMonetaryAccountSchema.infer

export const NotificationFilterUrlMonetaryAccountCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type NotificationFilterUrlMonetaryAccountCreateSchema =
  typeof NotificationFilterUrlMonetaryAccountCreateSchema.infer

export const NotificationFilterUrlMonetaryAccountListingSchema = type({
  'notification_filters?': type(NotificationFilterUrlSchema)
    .array()
    .describe(
      'The types of notifications that will result in a url notification for this monetary account.',
    ),
})

export type NotificationFilterUrlMonetaryAccountListingSchema =
  typeof NotificationFilterUrlMonetaryAccountListingSchema.infer

export const OauthCallbackUrlSchema = type({
  url: type('string').describe('The URL for this callback.'),
})

export type OauthCallbackUrlSchema = typeof OauthCallbackUrlSchema.infer

export const OauthCallbackUrlCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type OauthCallbackUrlCreateSchema = typeof OauthCallbackUrlCreateSchema.infer

export const OauthCallbackUrlDeleteSchema = type({})

export type OauthCallbackUrlDeleteSchema = typeof OauthCallbackUrlDeleteSchema.infer

export const OauthCallbackUrlListingSchema = type({
  'url?': type('string').describe('The URL for this callback.'),
})

export type OauthCallbackUrlListingSchema = typeof OauthCallbackUrlListingSchema.infer

export const OauthCallbackUrlReadSchema = type({
  'url?': type('string').describe('The URL for this callback.'),
})

export type OauthCallbackUrlReadSchema = typeof OauthCallbackUrlReadSchema.infer

export const OauthCallbackUrlUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type OauthCallbackUrlUpdateSchema = typeof OauthCallbackUrlUpdateSchema.infer

export const OauthClientSchema = type({
  'status?': type('string').describe('The status of the Oauth Client, can be ACTIVE or CANCELLED.'),
})

export type OauthClientSchema = typeof OauthClientSchema.infer

export const OauthClientCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type OauthClientCreateSchema = typeof OauthClientCreateSchema.infer

export const OauthClientListingSchema = type({
  'id?': type('number.integer').describe('Id of the client.'),
  'status?': type('string').describe(
    'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
  ),
  'display_name?': type('string').describe('The display name of this Oauth Client'),
  'client_id?': type('string').describe('The Client ID associated with this Oauth Client'),
  'secret?': type('string').describe('Secret associated with this Oauth Client'),
  'callback_url?': type(OauthCallbackUrlSchema)
    .array()
    .describe('The callback URLs which are bound to this Oauth Client'),
})

export type OauthClientListingSchema = typeof OauthClientListingSchema.infer

export const OauthClientReadSchema = type({
  'id?': type('number.integer').describe('Id of the client.'),
  'status?': type('string').describe(
    'The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.',
  ),
  'display_name?': type('string').describe('The display name of this Oauth Client'),
  'client_id?': type('string').describe('The Client ID associated with this Oauth Client'),
  'secret?': type('string').describe('Secret associated with this Oauth Client'),
  'callback_url?': type(OauthCallbackUrlSchema)
    .array()
    .describe('The callback URLs which are bound to this Oauth Client'),
})

export type OauthClientReadSchema = typeof OauthClientReadSchema.infer

export const OauthClientUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type OauthClientUpdateSchema = typeof OauthClientUpdateSchema.infer

export const PaymentAutoAllocateDefinitionSchema = type({
  type: type('string').describe('The type of definition.'),
  'counterparty_alias?': PointerSchema.describe(
    'The alias of the party we are allocating the money to.',
  ),
  'description?': type('string').describe('The description for the payment.'),
  'amount?': AmountSchema.describe('The amount to allocate.'),
  'fraction?': type('number.integer').describe(
    "The percentage of the triggering payment's amount to allocate.",
  ),
  'id?': type('number.integer').describe('The id of the PaymentAutoAllocateDefinition.'),
  'created?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateDefinition was created.',
  ),
  'updated?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateDefinition was last updated.',
  ),
})

export type PaymentAutoAllocateDefinitionSchema = typeof PaymentAutoAllocateDefinitionSchema.infer

export const PaymentAutoAllocateSchema = type({
  payment_id: type('number.integer').describe(
    'The payment that should be used to define the triggers for the payment auto allocate.',
  ),
  type: type('string').describe('Whether a payment should be sorted ONCE or RECURRING.'),
  definition: type(PaymentAutoAllocateDefinitionSchema)
    .array()
    .describe('The definition of how the money should be allocated.'),
})

export type PaymentAutoAllocateSchema = typeof PaymentAutoAllocateSchema.infer

export const PaymentAutoAllocateCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentAutoAllocateCreateSchema = typeof PaymentAutoAllocateCreateSchema.infer

export const PaymentAutoAllocateDefinitionListingSchema = type({
  'id?': type('number.integer').describe('The id of the PaymentAutoAllocateDefinition.'),
  'created?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateDefinition was created.',
  ),
  'updated?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateDefinition was last updated.',
  ),
  'counterparty_alias?': PointerSchema.describe(
    'The alias of the party we are allocating the money to.',
  ),
  'description?': type('string').describe('The description for the payment.'),
  'amount?': AmountSchema.describe('The amount to allocate.'),
  'fraction?': type('number.integer').describe(
    "The percentage of the triggering payment's amount to allocate.",
  ),
})

export type PaymentAutoAllocateDefinitionListingSchema =
  typeof PaymentAutoAllocateDefinitionListingSchema.infer

export const PaymentAutoAllocateDeleteSchema = type({})

export type PaymentAutoAllocateDeleteSchema = typeof PaymentAutoAllocateDeleteSchema.infer

export const PaymentAutoAllocateInstanceListingSchema = type({
  'id?': type('number.integer').describe('The id of the PaymentAutoAllocateInstance.'),
  'created?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateInstance was created.',
  ),
  'updated?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateInstance was last updated.',
  ),
  'payment_auto_allocate_id?': type('number.integer').describe(
    'The ID of the payment auto allocate this instance belongs to.',
  ),
  'status?': type('string').describe(
    'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
  ),
  'error_message?': type(ErrorSchema)
    .array()
    .describe('The error message, if the payment auto allocating failed.'),
  'payment_batch?': PaymentBatchSchema.describe('The payment batch allocating all the payments.'),
  'payment_id?': type('number.integer').describe(
    'The ID of the payment that triggered the allocating of the payments.',
  ),
  'all_ginmon_transaction_order?': type(GinmonTransactionSchema)
    .array()
    .describe('All Ginmon transaction orders executed with this instance.'),
})

export type PaymentAutoAllocateInstanceListingSchema =
  typeof PaymentAutoAllocateInstanceListingSchema.infer

export const PaymentAutoAllocateInstanceReadSchema = type({
  'id?': type('number.integer').describe('The id of the PaymentAutoAllocateInstance.'),
  'created?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateInstance was created.',
  ),
  'updated?': type('string').describe(
    'The timestamp when the PaymentAutoAllocateInstance was last updated.',
  ),
  'payment_auto_allocate_id?': type('number.integer').describe(
    'The ID of the payment auto allocate this instance belongs to.',
  ),
  'status?': type('string').describe(
    'The status of the payment auto allocate instance. SUCCEEDED or FAILED.',
  ),
  'error_message?': type(ErrorSchema)
    .array()
    .describe('The error message, if the payment auto allocating failed.'),
  'payment_batch?': PaymentBatchSchema.describe('The payment batch allocating all the payments.'),
  'payment_id?': type('number.integer').describe(
    'The ID of the payment that triggered the allocating of the payments.',
  ),
  'all_ginmon_transaction_order?': type(GinmonTransactionSchema)
    .array()
    .describe('All Ginmon transaction orders executed with this instance.'),
})

export type PaymentAutoAllocateInstanceReadSchema =
  typeof PaymentAutoAllocateInstanceReadSchema.infer

export const PaymentAutoAllocateListingSchema = type({
  'id?': type('number.integer').describe('The id of the PaymentAutoAllocate.'),
  'created?': type('string').describe('The timestamp when the PaymentAutoAllocate was created.'),
  'updated?': type('string').describe(
    'The timestamp when the PaymentAutoAllocate was last updated.',
  ),
  'type?': type('string').describe('The type.'),
  'status?': type('string').describe('The status.'),
  'trigger_amount?': AmountSchema.describe(
    'The amount on which this payment auto allocate will be triggered.',
  ),
  'payment?': PaymentSchema.describe(
    'DEPRECATED: superseded by `payment_original` and `payment_latest`',
  ),
  'payment_original?': PaymentSchema.describe(
    'The payment that was used to define the triggers for this payment auto allocate.',
  ),
  'payment_latest?': PaymentSchema.describe(
    'The latest payment allocated using this payment auto allocate.',
  ),
})

export type PaymentAutoAllocateListingSchema = typeof PaymentAutoAllocateListingSchema.infer

export const PaymentAutoAllocateReadSchema = type({
  'id?': type('number.integer').describe('The id of the PaymentAutoAllocate.'),
  'created?': type('string').describe('The timestamp when the PaymentAutoAllocate was created.'),
  'updated?': type('string').describe(
    'The timestamp when the PaymentAutoAllocate was last updated.',
  ),
  'type?': type('string').describe('The type.'),
  'status?': type('string').describe('The status.'),
  'trigger_amount?': AmountSchema.describe(
    'The amount on which this payment auto allocate will be triggered.',
  ),
  'payment?': PaymentSchema.describe(
    'DEPRECATED: superseded by `payment_original` and `payment_latest`',
  ),
  'payment_original?': PaymentSchema.describe(
    'The payment that was used to define the triggers for this payment auto allocate.',
  ),
  'payment_latest?': PaymentSchema.describe(
    'The latest payment allocated using this payment auto allocate.',
  ),
})

export type PaymentAutoAllocateReadSchema = typeof PaymentAutoAllocateReadSchema.infer

export const PaymentAutoAllocateUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentAutoAllocateUpdateSchema = typeof PaymentAutoAllocateUpdateSchema.infer

export const PaymentAutoAllocateUserListingSchema = type({
  'PaymentAutoAllocate?': PaymentAutoAllocateSchema.describe(''),
})

export type PaymentAutoAllocateUserListingSchema = typeof PaymentAutoAllocateUserListingSchema.infer

export const PaymentBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentBatchCreateSchema = typeof PaymentBatchCreateSchema.infer

export const PaymentBatchListingSchema = type({
  'payments?': PaymentBatchAnchoredPaymentSchema.describe('The list of mutations that were made.'),
})

export type PaymentBatchListingSchema = typeof PaymentBatchListingSchema.infer

export const PaymentBatchReadSchema = type({
  'payments?': PaymentBatchAnchoredPaymentSchema.describe('The list of mutations that were made.'),
})

export type PaymentBatchReadSchema = typeof PaymentBatchReadSchema.infer

export const PaymentBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentBatchUpdateSchema = typeof PaymentBatchUpdateSchema.infer

export const PaymentCreateSchema = type({
  'id?': type('number.integer').describe('The id of the created Payment.'),
})

export type PaymentCreateSchema = typeof PaymentCreateSchema.infer

export const PaymentListingSchema = type({
  'id?': type('number.integer').describe('The id of the created Payment.'),
  'created?': type('string').describe('The timestamp when the Payment was done.'),
  'updated?': type('string').describe(
    'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
  ),
  'amount?': AmountSchema.describe(
    'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
  ),
  'description?': type('string').describe(
    'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
  ),
  'type?': type('string').describe(
    'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
  ),
  'sub_type?': type('string').describe(
    'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
  ),
  'payment_arrival_expected?': PaymentArrivalExpectedSchema.describe(
    'Information about the expected arrival of the payment.',
  ),
  'bunqto_status?': type('string').describe('The status of the bunq.to payment.'),
  'bunqto_sub_status?': type('string').describe('The sub status of the bunq.to payment.'),
  'bunqto_share_url?': type('string').describe('The status of the bunq.to payment.'),
  'bunqto_expiry?': type('string').describe('When bunq.to payment is about to expire.'),
  'bunqto_time_responded?': type('string').describe(
    'The timestamp of when the bunq.to payment was responded to.',
  ),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The Attachments attached to the Payment.'),
  'merchant_reference?': type('string').describe(
    'Optional data included with the Payment specific to the merchant.',
  ),
  'batch_id?': type('number.integer').describe(
    'The id of the PaymentBatch if this Payment was part of one.',
  ),
  'scheduled_id?': type('number.integer').describe(
    'The id of the JobScheduled if the Payment was scheduled.',
  ),
  'address_shipping?': AddressSchema.describe(
    'A shipping Address provided with the Payment, currently unused.',
  ),
  'address_billing?': AddressSchema.describe(
    'A billing Address provided with the Payment, currently unused.',
  ),
  'geolocation?': GeolocationSchema.describe('The Geolocation where the Payment was done from.'),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'balance_after_mutation?': AmountSchema.describe(
    'The new balance of the monetary account after the mutation.',
  ),
  'payment_auto_allocate_instance?': PaymentAutoAllocateInstanceSchema.describe(
    'A reference to the PaymentAutoAllocateInstance if it exists.',
  ),
  'payment_suspended_outgoing?': PaymentSuspendedOutgoingSchema.describe(
    'A reference to the PaymentSuspendedOutgoing if it exists.',
  ),
  'payment_fee?': PaymentFeeSchema.describe('Incurred fee for the payment.'),
})

export type PaymentListingSchema = typeof PaymentListingSchema.infer

export const PaymentReadSchema = type({
  'id?': type('number.integer').describe('The id of the created Payment.'),
  'created?': type('string').describe('The timestamp when the Payment was done.'),
  'updated?': type('string').describe(
    'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
  ),
  'amount?': AmountSchema.describe(
    'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
  ),
  'description?': type('string').describe(
    'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
  ),
  'type?': type('string').describe(
    'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
  ),
  'sub_type?': type('string').describe(
    'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
  ),
  'payment_arrival_expected?': PaymentArrivalExpectedSchema.describe(
    'Information about the expected arrival of the payment.',
  ),
  'bunqto_status?': type('string').describe('The status of the bunq.to payment.'),
  'bunqto_sub_status?': type('string').describe('The sub status of the bunq.to payment.'),
  'bunqto_share_url?': type('string').describe('The status of the bunq.to payment.'),
  'bunqto_expiry?': type('string').describe('When bunq.to payment is about to expire.'),
  'bunqto_time_responded?': type('string').describe(
    'The timestamp of when the bunq.to payment was responded to.',
  ),
  'attachment?': type(AttachmentMonetaryAccountPaymentSchema)
    .array()
    .describe('The Attachments attached to the Payment.'),
  'merchant_reference?': type('string').describe(
    'Optional data included with the Payment specific to the merchant.',
  ),
  'batch_id?': type('number.integer').describe(
    'The id of the PaymentBatch if this Payment was part of one.',
  ),
  'scheduled_id?': type('number.integer').describe(
    'The id of the JobScheduled if the Payment was scheduled.',
  ),
  'address_shipping?': AddressSchema.describe(
    'A shipping Address provided with the Payment, currently unused.',
  ),
  'address_billing?': AddressSchema.describe(
    'A billing Address provided with the Payment, currently unused.',
  ),
  'geolocation?': GeolocationSchema.describe('The Geolocation where the Payment was done from.'),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'balance_after_mutation?': AmountSchema.describe(
    'The new balance of the monetary account after the mutation.',
  ),
  'payment_auto_allocate_instance?': PaymentAutoAllocateInstanceSchema.describe(
    'A reference to the PaymentAutoAllocateInstance if it exists.',
  ),
  'payment_suspended_outgoing?': PaymentSuspendedOutgoingSchema.describe(
    'A reference to the PaymentSuspendedOutgoing if it exists.',
  ),
  'payment_fee?': PaymentFeeSchema.describe('Incurred fee for the payment.'),
})

export type PaymentReadSchema = typeof PaymentReadSchema.infer

export const PaymentServiceProviderCredentialSchema = type({
  client_payment_service_provider_certificate: type('string').describe(
    'Payment Services Directive 2 compatible QSEAL certificate',
  ),
  client_payment_service_provider_certificate_chain: type('string').describe(
    'Intermediate and root certificate belonging to the provided certificate.',
  ),
  client_public_key_signature: type('string').describe(
    'The Base64 encoded signature of the public key provided during installation and with the installation token appended as a nonce. Signed with the private key belonging to the QSEAL certificate.',
  ),
})

export type PaymentServiceProviderCredentialSchema =
  typeof PaymentServiceProviderCredentialSchema.infer

export const PaymentServiceProviderCredentialCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentServiceProviderCredentialCreateSchema =
  typeof PaymentServiceProviderCredentialCreateSchema.infer

export const PermittedDeviceSchema = type({
  'description?': type('string').describe(
    'The description of the device that may use the credential.',
  ),
  'ip?': type('string').describe('The IP address of the device that may use the credential.'),
})

export type PermittedDeviceSchema = typeof PermittedDeviceSchema.infer

export const PaymentServiceProviderCredentialReadSchema = type({
  'id?': type('number.integer').describe('The id of the credential.'),
  'created?': type('string').describe("The timestamp of the credential object's creation."),
  'updated?': type('string').describe("The timestamp of the credential object's last update."),
  'status?': type('string').describe('The status of the credential.'),
  'expiry_time?': type('string').describe(
    'When the status is PENDING_FIRST_USE: when the credential expires.',
  ),
  'token_value?': type('string').describe(
    'When the status is PENDING_FIRST_USE: the value of the token.',
  ),
  'permitted_device?': PermittedDeviceSchema.describe(
    'When the status is ACTIVE: the details of the device that may use the credential.',
  ),
})

export type PaymentServiceProviderCredentialReadSchema =
  typeof PaymentServiceProviderCredentialReadSchema.infer

export const PaymentServiceProviderDraftPaymentSchema = type({
  sender_iban: type('string').describe('The IBAN of the sender.'),
  'sender_name?': type('string').describe('The name of the sender.'),
  counterparty_iban: type('string').describe('The IBAN of the counterparty.'),
  counterparty_name: type('string').describe('The name of the counterparty.'),
  description: type('string').describe('Description of the payment.'),
  amount: AmountSchema.describe('The Amount to transfer with the Payment. Must be bigger than 0.'),
  'status?': type('string').describe(
    'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
  ),
})

export type PaymentServiceProviderDraftPaymentSchema =
  typeof PaymentServiceProviderDraftPaymentSchema.infer

export const PaymentServiceProviderDraftPaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentServiceProviderDraftPaymentCreateSchema =
  typeof PaymentServiceProviderDraftPaymentCreateSchema.infer

export const PaymentServiceProviderDraftPaymentListingSchema = type({
  'sender_iban?': type('string').describe('The sender IBAN.'),
  'receiver_iban?': type('string').describe('The sender IBAN.'),
  'amount?': AmountSchema.describe('The amount of the draft payment'),
  'status?': type('string').describe('The status of the draft payment'),
})

export type PaymentServiceProviderDraftPaymentListingSchema =
  typeof PaymentServiceProviderDraftPaymentListingSchema.infer

export const PaymentServiceProviderDraftPaymentReadSchema = type({
  'sender_iban?': type('string').describe('The sender IBAN.'),
  'receiver_iban?': type('string').describe('The sender IBAN.'),
  'amount?': AmountSchema.describe('The amount of the draft payment'),
  'status?': type('string').describe('The status of the draft payment'),
})

export type PaymentServiceProviderDraftPaymentReadSchema =
  typeof PaymentServiceProviderDraftPaymentReadSchema.infer

export const PaymentServiceProviderDraftPaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentServiceProviderDraftPaymentUpdateSchema =
  typeof PaymentServiceProviderDraftPaymentUpdateSchema.infer

export const PaymentServiceProviderIssuerTransactionSchema = type({
  counterparty_alias: PointerSchema.describe(
    'The counter party this transaction should be sent to.',
  ),
  amount: AmountSchema.describe('The money amount of this transaction'),
  description: type('string').describe(
    'The description of this transaction, to be shown to the user and to the counter party.',
  ),
  url_redirect: type('string').describe(
    'The url to which the user should be redirected once the transaction is accepted or rejected.',
  ),
  'time_expiry?': type('string').describe(
    'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
  ),
  'status?': type('string').describe(
    'The status of the transaction. Can only be used for cancelling the transaction.',
  ),
})

export type PaymentServiceProviderIssuerTransactionSchema =
  typeof PaymentServiceProviderIssuerTransactionSchema.infer

export const PaymentServiceProviderIssuerTransactionCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentServiceProviderIssuerTransactionCreateSchema =
  typeof PaymentServiceProviderIssuerTransactionCreateSchema.infer

export const PaymentServiceProviderIssuerTransactionListingSchema = type({
  'id?': type('number.integer').describe('The id of this transaction.'),
  'created?': type('string').describe('The time this transaction was created.'),
  'updated?': type('string').describe('The time this transaction was last updated.'),
  'public_uuid?': type('string').describe('The public uuid used to identify this transaction.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The counter party this transaction should be sent to.',
  ),
  'amount?': AmountSchema.describe('The money amount of this transaction'),
  'description?': type('string').describe(
    'The description of this transaction, to be shown to the user and to the counter party.',
  ),
  'url_redirect?': type('string').describe(
    'The url to which the user should be redirected once the transaction is accepted or rejected.',
  ),
  'time_expiry?': type('string').describe(
    'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
  ),
  'status?': type('string').describe(
    'The status of the transaction. Can only be used for cancelling the transaction.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account this transaction is made from.',
  ),
})

export type PaymentServiceProviderIssuerTransactionListingSchema =
  typeof PaymentServiceProviderIssuerTransactionListingSchema.infer

export const PaymentServiceProviderIssuerTransactionReadSchema = type({
  'id?': type('number.integer').describe('The id of this transaction.'),
  'created?': type('string').describe('The time this transaction was created.'),
  'updated?': type('string').describe('The time this transaction was last updated.'),
  'public_uuid?': type('string').describe('The public uuid used to identify this transaction.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The counter party this transaction should be sent to.',
  ),
  'amount?': AmountSchema.describe('The money amount of this transaction'),
  'description?': type('string').describe(
    'The description of this transaction, to be shown to the user and to the counter party.',
  ),
  'url_redirect?': type('string').describe(
    'The url to which the user should be redirected once the transaction is accepted or rejected.',
  ),
  'time_expiry?': type('string').describe(
    'The (optional) expiration time of the transaction. Defaults to 10 minutes.',
  ),
  'status?': type('string').describe(
    'The status of the transaction. Can only be used for cancelling the transaction.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account this transaction is made from.',
  ),
})

export type PaymentServiceProviderIssuerTransactionReadSchema =
  typeof PaymentServiceProviderIssuerTransactionReadSchema.infer

export const PaymentServiceProviderIssuerTransactionUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PaymentServiceProviderIssuerTransactionUpdateSchema =
  typeof PaymentServiceProviderIssuerTransactionUpdateSchema.infer

export const PermittedIpSchema = type({
  ip: type('string').describe('The IP address.'),
  'status?': type('string').describe(
    'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
  ),
})

export type PermittedIpSchema = typeof PermittedIpSchema.infer

export const PermittedIpCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PermittedIpCreateSchema = typeof PermittedIpCreateSchema.infer

export const PermittedIpListingSchema = type({
  'ip?': type('string').describe('The IP address.'),
  'status?': type('string').describe(
    'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
  ),
})

export type PermittedIpListingSchema = typeof PermittedIpListingSchema.infer

export const PermittedIpReadSchema = type({
  'ip?': type('string').describe('The IP address.'),
  'status?': type('string').describe(
    'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
  ),
})

export type PermittedIpReadSchema = typeof PermittedIpReadSchema.infer

export const PermittedIpUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type PermittedIpUpdateSchema = typeof PermittedIpUpdateSchema.infer

export const RequestInquiryBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type RequestInquiryBatchCreateSchema = typeof RequestInquiryBatchCreateSchema.infer

export const RequestInquiryBatchListingSchema = type({
  'request_inquiries?': type(RequestInquirySchema)
    .array()
    .describe('The list of requests that were made.'),
  'total_amount_inquired?': AmountSchema.describe(
    'The total amount originally inquired for this batch.',
  ),
  'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
    'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
  ),
})

export type RequestInquiryBatchListingSchema = typeof RequestInquiryBatchListingSchema.infer

export const RequestInquiryBatchReadSchema = type({
  'request_inquiries?': type(RequestInquirySchema)
    .array()
    .describe('The list of requests that were made.'),
  'total_amount_inquired?': AmountSchema.describe(
    'The total amount originally inquired for this batch.',
  ),
  'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
    'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
  ),
})

export type RequestInquiryBatchReadSchema = typeof RequestInquiryBatchReadSchema.infer

export const RequestInquiryBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type RequestInquiryBatchUpdateSchema = typeof RequestInquiryBatchUpdateSchema.infer

export const RequestInquiryCreateSchema = type({
  'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
})

export type RequestInquiryCreateSchema = typeof RequestInquiryCreateSchema.infer

export const RequestInquiryListingSchema = type({
  'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
  'created?': type('string').describe("The timestamp of the payment request's creation."),
  'updated?': type('string').describe("The timestamp of the payment request's last update."),
  'time_responded?': type('string').describe(
    'The timestamp of when the payment request was responded to.',
  ),
  'time_expiry?': type('string').describe('The timestamp of when the payment request expired.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the request response applies to.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested amount.'),
  'amount_responded?': AmountSchema.describe('The responded amount.'),
  'user_alias_created?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
  'user_alias_revoked?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
  ),
  'description?': type('string').describe('The description of the inquiry.'),
  'merchant_reference?': type('string').describe(
    "The client's custom reference that was attached to the request and the mutation.",
  ),
  'attachment?': type(BunqIdSchema).array().describe('The attachments attached to the payment.'),
  'status?': type('string').describe('The status of the request.'),
  'batch_id?': type('number.integer').describe(
    'The id of the batch if the request was part of a batch.',
  ),
  'scheduled_id?': type('number.integer').describe(
    'The id of the scheduled job if the request was scheduled.',
  ),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestInquiry must have.',
  ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'bunqme_share_url?': type('string').describe('The url that points to the bunq.me request.'),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'geolocation?': GeolocationSchema.describe('The geolocation where the payment was done.'),
  'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
    'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
  ),
})

export type RequestInquiryListingSchema = typeof RequestInquiryListingSchema.infer

export const RequestInquiryReadSchema = type({
  'id?': type('number.integer').describe('The id of the created RequestInquiry.'),
  'created?': type('string').describe("The timestamp of the payment request's creation."),
  'updated?': type('string').describe("The timestamp of the payment request's last update."),
  'time_responded?': type('string').describe(
    'The timestamp of when the payment request was responded to.',
  ),
  'time_expiry?': type('string').describe('The timestamp of when the payment request expired.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the request response applies to.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested amount.'),
  'amount_responded?': AmountSchema.describe('The responded amount.'),
  'user_alias_created?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
  'user_alias_revoked?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
  ),
  'description?': type('string').describe('The description of the inquiry.'),
  'merchant_reference?': type('string').describe(
    "The client's custom reference that was attached to the request and the mutation.",
  ),
  'attachment?': type(BunqIdSchema).array().describe('The attachments attached to the payment.'),
  'status?': type('string').describe('The status of the request.'),
  'batch_id?': type('number.integer').describe(
    'The id of the batch if the request was part of a batch.',
  ),
  'scheduled_id?': type('number.integer').describe(
    'The id of the scheduled job if the request was scheduled.',
  ),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestInquiry must have.',
  ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'bunqme_share_url?': type('string').describe('The url that points to the bunq.me request.'),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'geolocation?': GeolocationSchema.describe('The geolocation where the payment was done.'),
  'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
    'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
  ),
})

export type RequestInquiryReadSchema = typeof RequestInquiryReadSchema.infer

export const RequestInquiryUpdateSchema = type({
  'id?': type('number.integer').describe('The id of the payment request.'),
  'created?': type('string').describe("The timestamp of the payment request's creation."),
  'updated?': type('string').describe("The timestamp of the payment request's last update."),
  'time_responded?': type('string').describe(
    'The timestamp of when the payment request was responded to.',
  ),
  'time_expiry?': type('string').describe('The timestamp of when the payment request expired.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the request response applies to.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested amount.'),
  'amount_responded?': AmountSchema.describe('The responded amount.'),
  'user_alias_created?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
  'user_alias_revoked?': LabelUserSchema.describe(
    "The label that's displayed to the counterparty with the mutation. Includes user.",
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
  ),
  'description?': type('string').describe('The description of the inquiry.'),
  'merchant_reference?': type('string').describe(
    "The client's custom reference that was attached to the request and the mutation.",
  ),
  'attachment?': type(BunqIdSchema).array().describe('The attachments attached to the payment.'),
  'status?': type('string').describe('The status of the request.'),
  'batch_id?': type('number.integer').describe(
    'The id of the batch if the request was part of a batch.',
  ),
  'scheduled_id?': type('number.integer').describe(
    'The id of the scheduled job if the request was scheduled.',
  ),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestInquiry must have.',
  ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'geolocation?': GeolocationSchema.describe('The geolocation where the payment was done.'),
  'reference_split_the_bill?': RequestReferenceSplitTheBillAnchorObjectSchema.describe(
    'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
  ),
})

export type RequestInquiryUpdateSchema = typeof RequestInquiryUpdateSchema.infer

export const RequestResponseListingSchema = type({
  'id?': type('number.integer').describe('The id of the Request Response.'),
  'created?': type('string').describe('The timestamp when the Request Response was created.'),
  'updated?': type('string').describe(
    'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
  ),
  'time_responded?': type('string').describe(
    'The timestamp of when the RequestResponse was responded to.',
  ),
  'time_expiry?': type('string').describe(
    'The timestamp of when the RequestResponse expired or will expire.',
  ),
  'time_refund_requested?': type('string').describe(
    'The timestamp of when a refund request for the RequestResponse was claimed.',
  ),
  'time_refunded?': type('string').describe(
    'The timestamp of when the RequestResponse was refunded.',
  ),
  'user_refund_requested?': LabelUserSchema.describe(
    'The label of the user that requested the refund.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the RequestResponse was received on.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested Amount.'),
  'amount_responded?': AmountSchema.describe('The Amount the RequestResponse was accepted with.'),
  'status?': type('string').describe(
    'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
  ),
  'description?': type('string').describe(
    'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
  ),
  'attachment?': type(AttachmentSchema)
    .array()
    .describe('The Attachments attached to the RequestResponse.'),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestResponse must have.',
  ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'geolocation?': GeolocationSchema.describe(
    'The Geolocation where the RequestResponse was created.',
  ),
  'type?': type('string').describe(
    'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
  ),
  'sub_type?': type('string').describe(
    'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
  ),
  'mandate_identifier?': type('string').describe(
    'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
  ),
  'registration_action?': type('string').describe(
    'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
  ),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'event_id?': type('number.integer').describe('The ID of the latest event for the request.'),
  'monetary_account_preferred_id?': type('number.integer').describe(
    'The ID of the monetary account this user prefers to pay the request from.',
  ),
})

export type RequestResponseListingSchema = typeof RequestResponseListingSchema.infer

export const RequestResponseReadSchema = type({
  'id?': type('number.integer').describe('The id of the Request Response.'),
  'created?': type('string').describe('The timestamp when the Request Response was created.'),
  'updated?': type('string').describe(
    'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
  ),
  'time_responded?': type('string').describe(
    'The timestamp of when the RequestResponse was responded to.',
  ),
  'time_expiry?': type('string').describe(
    'The timestamp of when the RequestResponse expired or will expire.',
  ),
  'time_refund_requested?': type('string').describe(
    'The timestamp of when a refund request for the RequestResponse was claimed.',
  ),
  'time_refunded?': type('string').describe(
    'The timestamp of when the RequestResponse was refunded.',
  ),
  'user_refund_requested?': LabelUserSchema.describe(
    'The label of the user that requested the refund.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the RequestResponse was received on.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested Amount.'),
  'amount_responded?': AmountSchema.describe('The Amount the RequestResponse was accepted with.'),
  'status?': type('string').describe(
    'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
  ),
  'description?': type('string').describe(
    'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
  ),
  'attachment?': type(AttachmentSchema)
    .array()
    .describe('The Attachments attached to the RequestResponse.'),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestResponse must have.',
  ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'geolocation?': GeolocationSchema.describe(
    'The Geolocation where the RequestResponse was created.',
  ),
  'type?': type('string').describe(
    'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
  ),
  'sub_type?': type('string').describe(
    'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
  ),
  'mandate_identifier?': type('string').describe(
    'The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.',
  ),
  'registration_action?': type('string').describe(
    'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
  ),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
  'event_id?': type('number.integer').describe('The ID of the latest event for the request.'),
  'monetary_account_preferred_id?': type('number.integer').describe(
    'The ID of the monetary account this user prefers to pay the request from.',
  ),
})

export type RequestResponseReadSchema = typeof RequestResponseReadSchema.infer

export const RequestResponseUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type RequestResponseUpdateSchema = typeof RequestResponseUpdateSchema.infer

export const SandboxUserCompanySchema = type({})

export type SandboxUserCompanySchema = typeof SandboxUserCompanySchema.infer

export const SandboxUserCompanyCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type SandboxUserCompanyCreateSchema = typeof SandboxUserCompanyCreateSchema.infer

export const SandboxUserPersonSchema = type({})

export type SandboxUserPersonSchema = typeof SandboxUserPersonSchema.infer

export const SandboxUserPersonCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type SandboxUserPersonCreateSchema = typeof SandboxUserPersonCreateSchema.infer

export const ScheduleInstanceListingSchema = type({
  'state?': type('string').describe(
    'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
  ),
  'time_start?': type('string').describe('The schedule start time (UTC).'),
  'time_end?': type('string').describe('The schedule end time (UTC).'),
  'error_message?': type(ErrorSchema)
    .array()
    .describe('The message when the scheduled instance has run and failed due to user error.'),
  'scheduled_object?': ScheduleAnchorObjectSchema.describe(
    'The scheduled object. (Payment, PaymentBatch)',
  ),
  'result_object?': ScheduleInstanceAnchorObjectSchema.describe(
    'The result object of this schedule instance. (Payment, PaymentBatch)',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
})

export type ScheduleInstanceListingSchema = typeof ScheduleInstanceListingSchema.infer

export const ScheduleInstanceReadSchema = type({
  'state?': type('string').describe(
    'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
  ),
  'time_start?': type('string').describe('The schedule start time (UTC).'),
  'time_end?': type('string').describe('The schedule end time (UTC).'),
  'error_message?': type(ErrorSchema)
    .array()
    .describe('The message when the scheduled instance has run and failed due to user error.'),
  'scheduled_object?': ScheduleAnchorObjectSchema.describe(
    'The scheduled object. (Payment, PaymentBatch)',
  ),
  'result_object?': ScheduleInstanceAnchorObjectSchema.describe(
    'The result object of this schedule instance. (Payment, PaymentBatch)',
  ),
  'request_reference_split_the_bill?': type(RequestInquiryReferenceSchema)
    .array()
    .describe(
      'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
    ),
})

export type ScheduleInstanceReadSchema = typeof ScheduleInstanceReadSchema.infer

export const ScheduleInstanceUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ScheduleInstanceUpdateSchema = typeof ScheduleInstanceUpdateSchema.infer

export const ScheduleListingSchema = type({
  'time_start?': type('string').describe('The schedule start time (UTC).'),
  'time_end?': type('string').describe('The schedule end time (UTC).'),
  'recurrence_unit?': type('string').describe(
    'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
  ),
  'recurrence_size?': type('number.integer').describe(
    'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
  ),
  'status?': type('string').describe('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
  'object?': ScheduleAnchorObjectSchema.describe('The scheduled object. (Payment, PaymentBatch)'),
})

export type ScheduleListingSchema = typeof ScheduleListingSchema.infer

export const SchedulePaymentBatchCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type SchedulePaymentBatchCreateSchema = typeof SchedulePaymentBatchCreateSchema.infer

export const SchedulePaymentBatchDeleteSchema = type({})

export type SchedulePaymentBatchDeleteSchema = typeof SchedulePaymentBatchDeleteSchema.infer

export const SchedulePaymentBatchReadSchema = type({
  'payments?': type(SchedulePaymentEntrySchema).array().describe('The payment details.'),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
})

export type SchedulePaymentBatchReadSchema = typeof SchedulePaymentBatchReadSchema.infer

export const SchedulePaymentBatchUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type SchedulePaymentBatchUpdateSchema = typeof SchedulePaymentBatchUpdateSchema.infer

export const SchedulePaymentCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type SchedulePaymentCreateSchema = typeof SchedulePaymentCreateSchema.infer

export const SchedulePaymentDeleteSchema = type({})

export type SchedulePaymentDeleteSchema = typeof SchedulePaymentDeleteSchema.infer

export const SchedulePaymentListingSchema = type({
  'payment?': SchedulePaymentEntrySchema.describe('The payment details.'),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
  'status?': type('string').describe('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
  'purpose?': type('string').describe('The schedule purpose.'),
})

export type SchedulePaymentListingSchema = typeof SchedulePaymentListingSchema.infer

export const SchedulePaymentReadSchema = type({
  'payment?': SchedulePaymentEntrySchema.describe('The payment details.'),
  'schedule?': ScheduleSchema.describe('The schedule details.'),
  'status?': type('string').describe('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
  'purpose?': type('string').describe('The schedule purpose.'),
})

export type SchedulePaymentReadSchema = typeof SchedulePaymentReadSchema.infer

export const SchedulePaymentUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type SchedulePaymentUpdateSchema = typeof SchedulePaymentUpdateSchema.infer

export const ScheduleReadSchema = type({
  'time_start?': type('string').describe('The schedule start time (UTC).'),
  'time_end?': type('string').describe('The schedule end time (UTC).'),
  'recurrence_unit?': type('string').describe(
    'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
  ),
  'recurrence_size?': type('number.integer').describe(
    'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
  ),
  'status?': type('string').describe('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
  'object?': ScheduleAnchorObjectSchema.describe('The scheduled object. (Payment, PaymentBatch)'),
})

export type ScheduleReadSchema = typeof ScheduleReadSchema.infer

export const ScheduleUserListingSchema = type({})

export type ScheduleUserListingSchema = typeof ScheduleUserListingSchema.infer

export const ServerErrorSchema = type({})

export type ServerErrorSchema = typeof ServerErrorSchema.infer

export const ServerErrorCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ServerErrorCreateSchema = typeof ServerErrorCreateSchema.infer

export const SessionDeleteSchema = type({})

export type SessionDeleteSchema = typeof SessionDeleteSchema.infer

export const SessionServerSchema = type({
  secret: type('string').describe(
    'The API key of the user you want to login. If your API key has not been used before, it will be bound to the ip address of this DeviceServer.',
  ),
})

export type SessionServerSchema = typeof SessionServerSchema.infer

export const SessionServerTokenSchema = type({
  'id?': type('number.integer').describe('The id of the Token.'),
  'token?': type('string').describe(
    'The Session token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for each API call that requires a Session (only the creation of a Installation and DeviceServer don\'t require a Session).',
  ),
})

export type SessionServerTokenSchema = typeof SessionServerTokenSchema.infer

export const UserPersonSchema = type({
  'subscription_type?': type('string').describe('The subscription type the user should start on.'),
  'first_name?': type('string').describe("The person's first name."),
  'middle_name?': type('string').describe("The person's middle name."),
  'last_name?': type('string').describe("The person's last name."),
  'public_nick_name?': type('string').describe('The public nick name for the person.'),
  'address_main?': AddressSchema.describe("The person's main address."),
  'address_postal?': AddressSchema.describe("The person's postal address."),
  'avatar_uuid?': type('string').describe("The public UUID of the user's avatar."),
  'tax_resident?': type(TaxResidentSchema)
    .array()
    .describe("The user's tax residence numbers for different countries."),
  'document_type?': type('string').describe(
    'The type of identification document the person registered with.',
  ),
  'document_number?': type('string').describe(
    'The identification document number the person registered with.',
  ),
  'document_country_of_issuance?': type('string').describe(
    'The country which issued the identification document the person registered with.',
  ),
  'document_front_attachment_id?': type('number.integer').describe(
    'The reference to the uploaded picture/scan of the front side of the identification document.',
  ),
  'document_back_attachment_id?': type('number.integer').describe(
    'The reference to the uploaded picture/scan of the back side of the identification document.',
  ),
  'date_of_birth?': type('string').describe(
    "The person's date of birth. Accepts ISO8601 date formats.",
  ),
  'nationality?': type('string').describe(
    "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
  ),
  'all_nationality?': type('string[]').describe("All of the person's nationalities."),
  'language?': type('string').describe(
    "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'region?': type('string').describe(
    "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'gender?': type('string').describe("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
  'status?': type('string').describe(
    'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
  ),
  'sub_status?': type('string').describe(
    'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
  ),
  'legal_guardian_alias?': PointerSchema.describe(
    'The legal guardian of the user. Required for minors.',
  ),
  'session_timeout?': type('number.integer').describe(
    'The setting for the session timeout of the user in seconds.',
  ),
  'daily_limit_without_confirmation_login?': AmountSchema.describe(
    'The amount the user can pay in the session without asking for credentials.',
  ),
  'display_name?': type('string').describe('The display name for the person.'),
  'signup_track_type?': type('string').describe('The type of signup track the user is following.'),
  'id?': type('number.integer').describe('The id of the modified person object.'),
  'created?': type('string').describe("The timestamp of the person object's creation."),
  'updated?': type('string').describe("The timestamp of the person object's last update."),
  'public_uuid?': type('string').describe("The person's public UUID."),
  'legal_name?': type('string').describe("The person's legal name."),
  'alias?': type(PointerSchema).array().describe('The aliases of the user.'),
  'address_shipping?': AddressSchema.describe("The person's shipping address."),
  'place_of_birth?': type('string').describe("The person's place of birth."),
  'country_of_birth?': type('string').describe(
    "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
  ),
  'avatar?': AvatarSchema.describe("The user's avatar."),
  'version_terms_of_service?': type('string').describe(
    'The version of the terms of service accepted by the user.',
  ),
  'notification_filters?': type(NotificationFilterSchema)
    .array()
    .describe(
      'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
    ),
  'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
})

export type UserPersonSchema = typeof UserPersonSchema.infer

export const UserPaymentServiceProviderSchema = type({
  'id?': type('number.integer').describe('The id of the user.'),
  'created?': type('string').describe("The timestamp of the user object's creation."),
  'updated?': type('string').describe("The timestamp of the user object's last update."),
  'certificate_distinguished_name?': type('string').describe(
    'The distinguished name from the certificate used to identify this user.',
  ),
  'alias?': type(PointerSchema).array().describe('The aliases of the user.'),
  'avatar?': AvatarSchema.describe("The user's avatar."),
  'status?': type('string').describe(
    'The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.',
  ),
  'sub_status?': type('string').describe('The user sub-status. Can be: NONE'),
  'public_uuid?': type('string').describe("The providers's public UUID."),
  'display_name?': type('string').describe('The display name for the provider.'),
  'public_nick_name?': type('string').describe('The public nick name for the provider.'),
  'language?': type('string').describe(
    "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
  ),
  'region?': type('string').describe(
    "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
  ),
  'session_timeout?': type('number.integer').describe(
    'The setting for the session timeout of the user in seconds.',
  ),
})

export type UserPaymentServiceProviderSchema = typeof UserPaymentServiceProviderSchema.infer

export const UserApiKeyAnchoredUserSchema = type({
  'UserPerson?': UserPersonSchema.describe(''),
  'UserCompany?': UserCompanySchema.describe(''),
  'UserPaymentServiceProvider?': UserPaymentServiceProviderSchema.describe(''),
})

export type UserApiKeyAnchoredUserSchema = typeof UserApiKeyAnchoredUserSchema.infer

export const UserApiKeySchema = type({
  'id?': type('number.integer').describe('The id of the user.'),
  'created?': type('string').describe("The timestamp of the user object's creation."),
  'updated?': type('string').describe("The timestamp of the user object's last update."),
  'requested_by_user?': UserApiKeyAnchoredUserSchema.describe('The user who requested access.'),
  'granted_by_user?': UserApiKeyAnchoredUserSchema.describe('The user who granted access.'),
})

export type UserApiKeySchema = typeof UserApiKeySchema.infer

export const SessionServerCreateSchema = type({
  'Id?': BunqIdSchema.describe('The Id object of the created Session.'),
  'Token?': SessionServerTokenSchema.describe('The token object of this Session.'),
  'UserCompany?': UserCompanySchema.describe(
    'The UserCompany object that is logged in with this Session.',
  ),
  'UserPerson?': UserPersonSchema.describe(
    'The UserPerson object that is logged in with this Session.',
  ),
  'UserApiKey?': UserApiKeySchema.describe(
    'The UserApiKey object that is logged in with this Session.',
  ),
  'UserPaymentServiceProvider?': UserPaymentServiceProviderSchema.describe(
    'The UserPaymentServiceProvider object that is logged in with this Session.',
  ),
})

export type SessionServerCreateSchema = typeof SessionServerCreateSchema.infer

export const ShareInviteMonetaryAccountInquiryCreateSchema = type({
  'id?': type('number.integer').describe('The id of the newly created share invite.'),
})

export type ShareInviteMonetaryAccountInquiryCreateSchema =
  typeof ShareInviteMonetaryAccountInquiryCreateSchema.infer

export const ShareInviteMonetaryAccountInquiryListingSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label of the monetary account that's being shared.",
  ),
  'user_alias_created?': LabelUserSchema.describe('The user who created the share.'),
  'user_alias_revoked?': LabelUserSchema.describe('The user who revoked the share.'),
  'counter_user_alias?': LabelUserSchema.describe('The label of the user to share with.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the share applies to.',
  ),
  'status?': type('string').describe('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
  'access_type?': type('string').describe('Type of access that is in place.'),
  'relationship?': type('string').describe(
    'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
  ),
  'id?': type('number.integer').describe('The id of the newly created share invite.'),
})

export type ShareInviteMonetaryAccountInquiryListingSchema =
  typeof ShareInviteMonetaryAccountInquiryListingSchema.infer

export const ShareInviteMonetaryAccountInquiryReadSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    "The label of the monetary account that's being shared.",
  ),
  'user_alias_created?': LabelUserSchema.describe('The user who created the share.'),
  'user_alias_revoked?': LabelUserSchema.describe('The user who revoked the share.'),
  'counter_user_alias?': LabelUserSchema.describe('The label of the user to share with.'),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the share applies to.',
  ),
  'status?': type('string').describe('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
  'access_type?': type('string').describe('Type of access that is in place.'),
  'relationship?': type('string').describe(
    'The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc',
  ),
  'id?': type('number.integer').describe('The id of the newly created share invite.'),
})

export type ShareInviteMonetaryAccountInquiryReadSchema =
  typeof ShareInviteMonetaryAccountInquiryReadSchema.infer

export const ShareInviteMonetaryAccountInquiryUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ShareInviteMonetaryAccountInquiryUpdateSchema =
  typeof ShareInviteMonetaryAccountInquiryUpdateSchema.infer

export const ShareInviteMonetaryAccountResponseListingSchema = type({
  'id?': type('number.integer').describe('The id of the ShareInviteBankResponse.'),
  'created?': type('string').describe('The timestamp of the ShareInviteBankResponse creation.'),
  'updated?': type('string').describe('The timestamp of the ShareInviteBankResponse last update.'),
  'counter_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account and user who created the share.',
  ),
  'user_alias_cancelled?': LabelUserSchema.describe(
    'The user who cancelled the share if it has been revoked or rejected.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
  ),
  'draft_share_invite_bank_id?': type('number.integer').describe(
    'The id of the draft share invite bank.',
  ),
  'share_detail?': ShareDetailSchema.describe('The share details.'),
  'access_type?': type('string').describe(
    'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
  ),
  'status?': type('string').describe('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
  'relation_user?': RelationUserSchema.describe('All of the relation users towards this MA.'),
  'share_type?': type('string').describe('The share type, either STANDARD or MUTUAL.'),
  'start_date?': type('string').describe('The start date of this share.'),
  'end_date?': type('string').describe('The expiration date of this share.'),
  'description?': type('string').describe(
    'The description of this share. It is basically the monetary account description.',
  ),
})

export type ShareInviteMonetaryAccountResponseListingSchema =
  typeof ShareInviteMonetaryAccountResponseListingSchema.infer

export const ShareInviteMonetaryAccountResponseReadSchema = type({
  'id?': type('number.integer').describe('The id of the ShareInviteBankResponse.'),
  'created?': type('string').describe('The timestamp of the ShareInviteBankResponse creation.'),
  'updated?': type('string').describe('The timestamp of the ShareInviteBankResponse last update.'),
  'counter_alias?': LabelMonetaryAccountSchema.describe(
    'The monetary account and user who created the share.',
  ),
  'user_alias_cancelled?': LabelUserSchema.describe(
    'The user who cancelled the share if it has been revoked or rejected.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
  ),
  'draft_share_invite_bank_id?': type('number.integer').describe(
    'The id of the draft share invite bank.',
  ),
  'share_detail?': ShareDetailSchema.describe('The share details.'),
  'access_type?': type('string').describe(
    'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
  ),
  'status?': type('string').describe('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
  'relation_user?': RelationUserSchema.describe('All of the relation users towards this MA.'),
  'share_type?': type('string').describe('The share type, either STANDARD or MUTUAL.'),
  'start_date?': type('string').describe('The start date of this share.'),
  'end_date?': type('string').describe('The expiration date of this share.'),
  'description?': type('string').describe(
    'The description of this share. It is basically the monetary account description.',
  ),
})

export type ShareInviteMonetaryAccountResponseReadSchema =
  typeof ShareInviteMonetaryAccountResponseReadSchema.infer

export const ShareInviteMonetaryAccountResponseUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type ShareInviteMonetaryAccountResponseUpdateSchema =
  typeof ShareInviteMonetaryAccountResponseUpdateSchema.infer

export const SofortMerchantTransactionListingSchema = type({
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this sofort merchant transaction links to.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account to add money to.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account the money comes from.',
  ),
  'amount_guaranteed?': AmountSchema.describe(
    'In case of a successful transaction, the amount of money that will be transferred.',
  ),
  'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
  'issuer?': type('string').describe('The BIC of the issuer.'),
  'issuer_authentication_url?': type('string').describe('The URL to visit to '),
  'status?': type('string').describe('The status of the transaction.'),
  'error_message?': type(ErrorSchema).array().describe('The error message of the transaction.'),
  'transaction_identifier?': type('string').describe(
    "The 'transaction ID' of the Sofort transaction.",
  ),
})

export type SofortMerchantTransactionListingSchema =
  typeof SofortMerchantTransactionListingSchema.infer

export const SofortMerchantTransactionReadSchema = type({
  'monetary_account_id?': type('number.integer').describe(
    'The id of the monetary account this sofort merchant transaction links to.',
  ),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account to add money to.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The alias of the monetary account the money comes from.',
  ),
  'amount_guaranteed?': AmountSchema.describe(
    'In case of a successful transaction, the amount of money that will be transferred.',
  ),
  'amount_requested?': AmountSchema.describe('The requested amount of money to add.'),
  'issuer?': type('string').describe('The BIC of the issuer.'),
  'issuer_authentication_url?': type('string').describe('The URL to visit to '),
  'status?': type('string').describe('The status of the transaction.'),
  'error_message?': type(ErrorSchema).array().describe('The error message of the transaction.'),
  'transaction_identifier?': type('string').describe(
    "The 'transaction ID' of the Sofort transaction.",
  ),
})

export type SofortMerchantTransactionReadSchema = typeof SofortMerchantTransactionReadSchema.infer

export const TokenQrRequestIdealSchema = type({
  token: type('string').describe('The token passed from a site or read from a QR code.'),
})

export type TokenQrRequestIdealSchema = typeof TokenQrRequestIdealSchema.infer

export const TokenQrRequestIdealCreateSchema = type({
  'id?': type('number.integer').describe('The id of the RequestResponse.'),
  'time_responded?': type('string').describe(
    'The timestamp of when the RequestResponse was responded to.',
  ),
  'time_expiry?': type('string').describe(
    'The timestamp of when the RequestResponse expired or will expire.',
  ),
  'monetary_account_id?': type('number.integer').describe(
    'The id of the MonetaryAccount the RequestResponse was received on.',
  ),
  'amount_inquired?': AmountSchema.describe('The requested Amount.'),
  'amount_responded?': AmountSchema.describe('The Amount the RequestResponse was accepted with.'),
  'alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
  ),
  'description?': type('string').describe(
    'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
  ),
  'attachment?': type(AttachmentSchema)
    .array()
    .describe('The Attachments attached to the RequestResponse.'),
  'status?': type('string').describe(
    'The status of the created RequestResponse. Can only be PENDING.',
  ),
  'minimum_age?': type('number.integer').describe(
    'The minimum age the user accepting the RequestResponse must have.',
  ),
  'require_address?': type('string').describe(
    'Whether or not an address must be provided on accept.',
  ),
  'address_shipping?': AddressSchema.describe(
    'The shipping address provided by the accepting user if an address was requested.',
  ),
  'address_billing?': AddressSchema.describe(
    'The billing address provided by the accepting user if an address was requested.',
  ),
  'geolocation?': GeolocationSchema.describe(
    'The Geolocation where the RequestResponse was created.',
  ),
  'redirect_url?': type('string').describe(
    'The URL which the user is sent to after accepting or rejecting the Request.',
  ),
  'type?': type('string').describe('The type of the RequestResponse. Can be only be IDEAL.'),
  'sub_type?': type('string').describe('The subtype of the RequestResponse. Can be only be NONE.'),
  'eligible_whitelist_id?': type('number.integer').describe(
    'The whitelist id for this action or null.',
  ),
})

export type TokenQrRequestIdealCreateSchema = typeof TokenQrRequestIdealCreateSchema.infer

export const TokenQrRequestSofortSchema = type({
  token: type('string').describe('The token passed from a site or read from a QR code.'),
})

export type TokenQrRequestSofortSchema = typeof TokenQrRequestSofortSchema.infer

export const TokenQrRequestSofortCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TokenQrRequestSofortCreateSchema = typeof TokenQrRequestSofortCreateSchema.infer

export const TransferwiseRequirementFieldGroupValidationAsyncParamsSchema = type({
  'key?': type('string').describe('The parameter key.'),
  'parameter_name?': type('string').describe('The parameter label.'),
  'required?': type('boolean').describe('Shows whether the parameter is required or not.'),
})

export type TransferwiseRequirementFieldGroupValidationAsyncParamsSchema =
  typeof TransferwiseRequirementFieldGroupValidationAsyncParamsSchema.infer

export const TransferwiseRequirementFieldGroupValidationAsyncSchema = type({
  'url?': type('string').describe('The url to be used to validate user input.'),
  'params?': TransferwiseRequirementFieldGroupValidationAsyncParamsSchema.describe(
    'The parameters to send when validating user input.',
  ),
})

export type TransferwiseRequirementFieldGroupValidationAsyncSchema =
  typeof TransferwiseRequirementFieldGroupValidationAsyncSchema.infer

export const TransferwiseRequirementFieldGroupValuesAllowedSchema = type({
  'key?': type('string').describe('The key.'),
  'name?': type('string').describe('The label.'),
})

export type TransferwiseRequirementFieldGroupValuesAllowedSchema =
  typeof TransferwiseRequirementFieldGroupValuesAllowedSchema.infer

export const TransferwiseRequirementFieldGroupSchema = type({
  'key?': type('string').describe('The key of the field. This is the value to send as input.'),
  'type?': type('string').describe('The field\'s input type: "text", "select" or "radio".'),
  'name?': type('string').describe('The field name.'),
  'refresh_requirements_on_change?': type('boolean').describe(
    'Indicates that any changes in this field affect the requirements, if this field is changed, the requirements endpoint must be called again to recheck if there are any additional requirements.',
  ),
  'required?': type('boolean').describe('Whether or not the field is required.'),
  'display_format?': type('string').describe('Formatting mask to guide user input.'),
  'example?': type('string').describe('An example value for this field.'),
  'min_length?': type('string').describe("The minimum length of the field's value."),
  'max_length?': type('string').describe("The maximum length of the field's value."),
  'validation_regexp?': type('string').describe(
    'A regular expression which may be used to validate the user input.',
  ),
  'validation_async?': TransferwiseRequirementFieldGroupValidationAsyncSchema.describe(
    'Details of an endpoint which may be used to validate the user input.',
  ),
  'values_allowed?': TransferwiseRequirementFieldGroupValuesAllowedSchema.describe(
    'Shows which values are allowed for fields of type "select" or "radio".',
  ),
})

export type TransferwiseRequirementFieldGroupSchema =
  typeof TransferwiseRequirementFieldGroupSchema.infer

export const TransferwiseRequirementFieldSchema = type({
  key: type('string').describe('The name of the required field.'),
  value: type('string').describe('The value of the required field.'),
  'name?': type('string').describe('The descriptive label of the field.'),
  'group?': TransferwiseRequirementFieldGroupSchema.describe('The field group.'),
})

export type TransferwiseRequirementFieldSchema = typeof TransferwiseRequirementFieldSchema.infer

export const TransferwiseAccountQuoteSchema = type({
  'country?': type('string').describe('The country of the receiving account.'),
  name_account_holder: type('string').describe('The name of the account holder.'),
  type: type('string').describe(
    'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
  ),
  'detail?': type(TransferwiseRequirementFieldSchema)
    .array()
    .describe(
      'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
    ),
})

export type TransferwiseAccountQuoteSchema = typeof TransferwiseAccountQuoteSchema.infer

export const TransferwiseAccountQuoteCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseAccountQuoteCreateSchema = typeof TransferwiseAccountQuoteCreateSchema.infer

export const TransferwiseAccountQuoteDeleteSchema = type({})

export type TransferwiseAccountQuoteDeleteSchema = typeof TransferwiseAccountQuoteDeleteSchema.infer

export const TransferwiseAccountQuoteListingSchema = type({
  'account_id?': type('string').describe("Transferwise's id of the account."),
  'currency?': type('string').describe('The currency the account.'),
  'country?': type('string').describe('The country of the account.'),
  'name_account_holder?': type('string').describe('The name of the account holder.'),
  'account_number?': type('string').describe('The account number.'),
  'bank_code?': type('string').describe('The bank code.'),
})

export type TransferwiseAccountQuoteListingSchema =
  typeof TransferwiseAccountQuoteListingSchema.infer

export const TransferwiseAccountQuoteReadSchema = type({
  'account_id?': type('string').describe("Transferwise's id of the account."),
  'currency?': type('string').describe('The currency the account.'),
  'country?': type('string').describe('The country of the account.'),
  'name_account_holder?': type('string').describe('The name of the account holder.'),
  'account_number?': type('string').describe('The account number.'),
  'bank_code?': type('string').describe('The bank code.'),
})

export type TransferwiseAccountQuoteReadSchema = typeof TransferwiseAccountQuoteReadSchema.infer

export const TransferwiseAccountRequirementSchema = type({
  'country?': type('string').describe('The country of the receiving account.'),
  name_account_holder: type('string').describe('The name of the account holder.'),
  type: type('string').describe(
    'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
  ),
  'detail?': type(TransferwiseRequirementFieldSchema)
    .array()
    .describe(
      'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
    ),
})

export type TransferwiseAccountRequirementSchema = typeof TransferwiseAccountRequirementSchema.infer

export const TransferwiseAccountRequirementCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseAccountRequirementCreateSchema =
  typeof TransferwiseAccountRequirementCreateSchema.infer

export const TransferwiseAccountRequirementListingSchema = type({
  'type?': type('string').describe('A possible recipient account type.'),
  'label?': type('string').describe(
    'The label of the possible recipient account type to show to the user.',
  ),
  'fields?': type(TransferwiseRequirementFieldSchema)
    .array()
    .describe('The fields which the user needs to fill.'),
})

export type TransferwiseAccountRequirementListingSchema =
  typeof TransferwiseAccountRequirementListingSchema.infer

export const TransferwiseCurrencyListingSchema = type({
  'currency?': type('string').describe('The currency code.'),
  'name?': type('string').describe('The currency name.'),
  'country?': type('string').describe('The country code associated with the currency.'),
})

export type TransferwiseCurrencyListingSchema = typeof TransferwiseCurrencyListingSchema.infer

export const TransferwiseQuoteCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseQuoteCreateSchema = typeof TransferwiseQuoteCreateSchema.infer

export const TransferwiseQuoteReadSchema = type({
  'id?': type('number.integer').describe('The id of the quote.'),
  'created?': type('string').describe("The timestamp of the quote's creation."),
  'updated?': type('string').describe("The timestamp of the quote's last update."),
  'time_expiry?': type('string').describe('The expiration timestamp of the quote.'),
  'quote_id?': type('string').describe('The quote id Transferwise needs.'),
  'amount_source?': AmountSchema.describe('The source amount.'),
  'amount_target?': AmountSchema.describe('The target amount.'),
  'amount_fee?': AmountSchema.describe('The fee amount.'),
  'rate?': type('string').describe('The rate.'),
  'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
})

export type TransferwiseQuoteReadSchema = typeof TransferwiseQuoteReadSchema.infer

export const TransferwiseQuoteTemporarySchema = type({
  currency_source: type('string').describe('The source currency.'),
  currency_target: type('string').describe('The target currency.'),
  'amount_source?': AmountSchema.describe(
    'The source amount. Required if target amount is left empty.',
  ),
  'amount_target?': AmountSchema.describe(
    'The target amount. Required if source amount is left empty.',
  ),
})

export type TransferwiseQuoteTemporarySchema = typeof TransferwiseQuoteTemporarySchema.infer

export const TransferwiseQuoteTemporaryCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseQuoteTemporaryCreateSchema =
  typeof TransferwiseQuoteTemporaryCreateSchema.infer

export const TransferwiseQuoteTemporaryReadSchema = type({
  'id?': type('number.integer').describe('The id of the quote.'),
  'created?': type('string').describe("The timestamp of the note's creation."),
  'updated?': type('string').describe("The timestamp of the note's last update."),
  'time_expiry?': type('string').describe(
    'The expiration timestamp of the quote. Will always be null for temporary quotes.',
  ),
  'quote_id?': type('string').describe(
    'The quote id Transferwise needs. Will always be null for temporary quotes.',
  ),
  'amount_source?': AmountSchema.describe('The source amount.'),
  'amount_target?': AmountSchema.describe('The target amount.'),
  'rate?': type('string').describe('The rate.'),
})

export type TransferwiseQuoteTemporaryReadSchema = typeof TransferwiseQuoteTemporaryReadSchema.infer

export const TransferwiseTransferCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseTransferCreateSchema = typeof TransferwiseTransferCreateSchema.infer

export const TransferwiseTransferListingSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
  ),
  'status?': type('string').describe('The status.'),
  'sub_status?': type('string').describe('The subStatus.'),
  'status_transferwise?': type('string').describe('The status as Transferwise reports it.'),
  'status_transferwise_issue?': type('string').describe(
    'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
  ),
  'amount_source?': AmountSchema.describe('The source amount.'),
  'amount_target?': AmountSchema.describe('The target amount.'),
  'rate?': type('string').describe('The rate of the payment.'),
  'reference?': type('string').describe('The reference of the payment.'),
  'pay_in_reference?': type('string').describe('The Pay-In reference of the payment.'),
  'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
  'quote?': TransferwiseQuoteSchema.describe('The quote details used to created the payment.'),
})

export type TransferwiseTransferListingSchema = typeof TransferwiseTransferListingSchema.infer

export const TransferwiseTransferReadSchema = type({
  'alias?': LabelMonetaryAccountSchema.describe(
    "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
  ),
  'status?': type('string').describe('The status.'),
  'sub_status?': type('string').describe('The subStatus.'),
  'status_transferwise?': type('string').describe('The status as Transferwise reports it.'),
  'status_transferwise_issue?': type('string').describe(
    'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
  ),
  'amount_source?': AmountSchema.describe('The source amount.'),
  'amount_target?': AmountSchema.describe('The target amount.'),
  'rate?': type('string').describe('The rate of the payment.'),
  'reference?': type('string').describe('The reference of the payment.'),
  'pay_in_reference?': type('string').describe('The Pay-In reference of the payment.'),
  'time_delivery_estimate?': type('string').describe('The estimated delivery time.'),
  'quote?': TransferwiseQuoteSchema.describe('The quote details used to created the payment.'),
})

export type TransferwiseTransferReadSchema = typeof TransferwiseTransferReadSchema.infer

export const TransferwiseTransferRequirementSchema = type({
  recipient_id: type('string').describe('The id of the target account.'),
  'detail?': type(TransferwiseRequirementFieldSchema)
    .array()
    .describe(
      'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
    ),
})

export type TransferwiseTransferRequirementSchema =
  typeof TransferwiseTransferRequirementSchema.infer

export const TransferwiseTransferRequirementCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseTransferRequirementCreateSchema =
  typeof TransferwiseTransferRequirementCreateSchema.infer

export const TransferwiseUserSchema = type({
  'oauth_code?': type('string').describe(
    "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
  ),
})

export type TransferwiseUserSchema = typeof TransferwiseUserSchema.infer

export const TransferwiseUserCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type TransferwiseUserCreateSchema = typeof TransferwiseUserCreateSchema.infer

export const TransferwiseUserListingSchema = type({
  'id?': type('number.integer').describe('The id of the TransferwiseUser.'),
  'created?': type('string').describe("The timestamp of the TransferwiseUser's creation."),
  'updated?': type('string').describe("The timestamp of the TransferwiseUser's last update."),
  'name?': type('string').describe('The name the user is registered with at TransferWise.'),
  'email?': type('string').describe('The email the user is registered with at TransferWise.'),
  'source?': type('string').describe('The source of the user at TransferWise.'),
})

export type TransferwiseUserListingSchema = typeof TransferwiseUserListingSchema.infer

export const TreeProgressListingSchema = type({
  'number_of_tree?': type('number.integer').describe(
    'The number of trees this user and all users have planted.',
  ),
  'progress_tree_next?': type('number.integer').describe('The progress towards the next tree.'),
  'url_invite_profile?': type('string').describe('URL of the invite profile.'),
  'label_user?': LabelUserSchema.describe('The label of the user the progress belongs to.'),
})

export type TreeProgressListingSchema = typeof TreeProgressListingSchema.infer

export const UserCompanyNameListingSchema = type({
  'name_array?': type('string[]').describe('All known (trade) names for a user company.'),
})

export type UserCompanyNameListingSchema = typeof UserCompanyNameListingSchema.infer

export const UserCompanyReadSchema = type({
  'id?': type('number.integer').describe('The id of the modified company.'),
  'created?': type('string').describe("The timestamp of the company object's creation."),
  'updated?': type('string').describe("The timestamp of the company object's last update."),
  'public_uuid?': type('string').describe("The company's public UUID."),
  'name?': type('string').describe('The company name.'),
  'display_name?': type('string').describe("The company's display name."),
  'public_nick_name?': type('string').describe("The company's public nick name."),
  'alias?': type(PointerSchema).array().describe('The aliases of the account.'),
  'chamber_of_commerce_number?': type('string').describe(
    "The company's chamber of commerce number.",
  ),
  'legal_form?': type('string').describe("The company's legal form."),
  'type_of_business_entity?': type('string').describe('The type of business entity.'),
  'sector_of_industry?': type('string').describe('The sector of industry.'),
  'counter_bank_iban?': type('string').describe(
    "The company's other bank account IBAN, through which we verify it.",
  ),
  'avatar?': AvatarSchema.describe("The company's avatar."),
  'address_main?': AddressSchema.describe("The company's main address."),
  'address_postal?': AddressSchema.describe("The company's postal address."),
  'address_shipping?': AddressSchema.describe("The company's shipping address."),
  'version_terms_of_service?': type('string').describe(
    'The version of the terms of service accepted by the user.',
  ),
  'directors?': type(LabelUserSchema)
    .array()
    .describe("The existing bunq aliases for the company's directors."),
  'language?': type('string').describe(
    "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'country?': type('string').describe('The country as an ISO 3166-1 alpha-2 country code.'),
  'region?': type('string').describe(
    "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'ubo?': type(UboSchema)
    .array()
    .describe(
      "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
    ),
  'status?': type('string').describe('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
  'sub_status?': type('string').describe(
    'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
  ),
  'session_timeout?': type('number.integer').describe(
    'The setting for the session timeout of the company in seconds.',
  ),
  'daily_limit_without_confirmation_login?': AmountSchema.describe(
    'The amount the company can pay in the session without asking for credentials.',
  ),
  'notification_filters?': type(NotificationFilterSchema)
    .array()
    .describe(
      'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
    ),
  'customer?': CustomerSchema.describe('The customer profile of the company.'),
  'customer_limit?': CustomerLimitSchema.describe('The customer limits of the company.'),
  'billing_contract?': type(BillingContractSubscriptionSchema)
    .array()
    .describe('The subscription of the company.'),
  'deny_reason?': type('string').describe('The user deny reason.'),
  'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
  'tax_resident?': type(TaxResidentSchema)
    .array()
    .describe("The user's tax residence numbers for different countries."),
})

export type UserCompanyReadSchema = typeof UserCompanyReadSchema.infer

export const UserCompanyUpdateSchema = type({
  'id?': type('number.integer').describe('The id of the modified company.'),
})

export type UserCompanyUpdateSchema = typeof UserCompanyUpdateSchema.infer

export const UserCredentialPasswordIpListingSchema = type({
  'id?': type('number.integer').describe('The id of the credential.'),
  'created?': type('string').describe("The timestamp of the credential object's creation."),
  'updated?': type('string').describe("The timestamp of the credential object's last update."),
  'status?': type('string').describe('The status of the credential.'),
  'expiry_time?': type('string').describe(
    'When the status is PENDING_FIRST_USE: when the credential expires.',
  ),
  'token_value?': type('string').describe(
    'When the status is PENDING_FIRST_USE: the value of the token.',
  ),
  'permitted_device?': PermittedDeviceSchema.describe(
    'When the status is ACTIVE: the details of the device that may use the credential.',
  ),
})

export type UserCredentialPasswordIpListingSchema =
  typeof UserCredentialPasswordIpListingSchema.infer

export const UserCredentialPasswordIpReadSchema = type({
  'id?': type('number.integer').describe('The id of the credential.'),
  'created?': type('string').describe("The timestamp of the credential object's creation."),
  'updated?': type('string').describe("The timestamp of the credential object's last update."),
  'status?': type('string').describe('The status of the credential.'),
  'expiry_time?': type('string').describe(
    'When the status is PENDING_FIRST_USE: when the credential expires.',
  ),
  'token_value?': type('string').describe(
    'When the status is PENDING_FIRST_USE: the value of the token.',
  ),
  'permitted_device?': PermittedDeviceSchema.describe(
    'When the status is ACTIVE: the details of the device that may use the credential.',
  ),
})

export type UserCredentialPasswordIpReadSchema = typeof UserCredentialPasswordIpReadSchema.infer

export const UserLegalNameListingSchema = type({
  'legal_names?': type('string[]').describe('All legal names that can be used by the user'),
})

export type UserLegalNameListingSchema = typeof UserLegalNameListingSchema.infer

export const UserListingSchema = type({
  'UserPerson?': UserPersonSchema.describe(''),
  'UserCompany?': UserCompanySchema.describe(''),
  'UserApiKey?': UserApiKeySchema.describe(''),
  'UserPaymentServiceProvider?': UserPaymentServiceProviderSchema.describe(''),
})

export type UserListingSchema = typeof UserListingSchema.infer

export const UserPaymentServiceProviderReadSchema = type({
  'id?': type('number.integer').describe('The id of the user.'),
  'created?': type('string').describe("The timestamp of the user object's creation."),
  'updated?': type('string').describe("The timestamp of the user object's last update."),
  'certificate_distinguished_name?': type('string').describe(
    'The distinguished name from the certificate used to identify this user.',
  ),
  'alias?': type(PointerSchema).array().describe('The aliases of the user.'),
  'avatar?': AvatarSchema.describe("The user's avatar."),
  'status?': type('string').describe(
    'The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.',
  ),
  'sub_status?': type('string').describe('The user sub-status. Can be: NONE'),
  'public_uuid?': type('string').describe("The providers's public UUID."),
  'display_name?': type('string').describe('The display name for the provider.'),
  'public_nick_name?': type('string').describe('The public nick name for the provider.'),
  'language?': type('string').describe(
    "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
  ),
  'region?': type('string').describe(
    "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
  ),
  'session_timeout?': type('number.integer').describe(
    'The setting for the session timeout of the user in seconds.',
  ),
})

export type UserPaymentServiceProviderReadSchema = typeof UserPaymentServiceProviderReadSchema.infer

export const UserPersonReadSchema = type({
  'id?': type('number.integer').describe('The id of the modified person object.'),
  'created?': type('string').describe("The timestamp of the person object's creation."),
  'updated?': type('string').describe("The timestamp of the person object's last update."),
  'public_uuid?': type('string').describe("The person's public UUID."),
  'first_name?': type('string').describe("The person's first name."),
  'middle_name?': type('string').describe("The person's middle name."),
  'last_name?': type('string').describe("The person's last name."),
  'legal_name?': type('string').describe("The person's legal name."),
  'display_name?': type('string').describe('The display name for the person.'),
  'public_nick_name?': type('string').describe('The public nick name for the person.'),
  'alias?': type(PointerSchema).array().describe('The aliases of the user.'),
  'tax_resident?': type(TaxResidentSchema)
    .array()
    .describe("The user's tax residence numbers for different countries."),
  'address_main?': AddressSchema.describe("The person's main address."),
  'address_postal?': AddressSchema.describe("The person's postal address."),
  'address_shipping?': AddressSchema.describe("The person's shipping address."),
  'date_of_birth?': type('string').describe(
    "The person's date of birth. Accepts ISO8601 date formats.",
  ),
  'place_of_birth?': type('string').describe("The person's place of birth."),
  'country_of_birth?': type('string').describe(
    "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
  ),
  'nationality?': type('string').describe(
    "The person's nationality. Formatted as a SO 3166-1 alpha-2 country code.",
  ),
  'all_nationality?': type('string[]').describe("All of the person's nationalities."),
  'language?': type('string').describe(
    "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'region?': type('string').describe(
    "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
  ),
  'gender?': type('string').describe("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
  'avatar?': AvatarSchema.describe("The user's avatar."),
  'version_terms_of_service?': type('string').describe(
    'The version of the terms of service accepted by the user.',
  ),
  'status?': type('string').describe(
    'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
  ),
  'sub_status?': type('string').describe(
    'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
  ),
  'session_timeout?': type('number.integer').describe(
    'The setting for the session timeout of the user in seconds.',
  ),
  'daily_limit_without_confirmation_login?': AmountSchema.describe(
    'The amount the user can pay in the session without asking for credentials.',
  ),
  'notification_filters?': type(NotificationFilterSchema)
    .array()
    .describe(
      'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
    ),
  'relations?': type(RelationUserSchema).array().describe('The relations for this user.'),
})

export type UserPersonReadSchema = typeof UserPersonReadSchema.infer

export const UserPersonUpdateSchema = type({
  'id?': type('number.integer').describe('The id of the modified person object.'),
})

export type UserPersonUpdateSchema = typeof UserPersonUpdateSchema.infer

export const UserReadSchema = type({
  'UserPerson?': UserPersonSchema.describe(''),
  'UserCompany?': UserCompanySchema.describe(''),
  'UserApiKey?': UserApiKeySchema.describe(''),
  'UserPaymentServiceProvider?': UserPaymentServiceProviderSchema.describe(''),
})

export type UserReadSchema = typeof UserReadSchema.infer

export const WhitelistSddListingSchema = type({
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'status?': type('string').describe('The status of the whitelist.'),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'mandate_identifier?': type('string').describe('The mandate ID provided by the counterparty.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
})

export type WhitelistSddListingSchema = typeof WhitelistSddListingSchema.infer

export const WhitelistSddMonetaryAccountPayingListingSchema = type({
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'status?': type('string').describe('The status of the whitelist.'),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'mandate_identifier?': type('string').describe('The mandate ID provided by the counterparty.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
})

export type WhitelistSddMonetaryAccountPayingListingSchema =
  typeof WhitelistSddMonetaryAccountPayingListingSchema.infer

export const WhitelistSddMonetaryAccountPayingReadSchema = type({
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'status?': type('string').describe('The status of the whitelist.'),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'mandate_identifier?': type('string').describe('The mandate ID provided by the counterparty.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
})

export type WhitelistSddMonetaryAccountPayingReadSchema =
  typeof WhitelistSddMonetaryAccountPayingReadSchema.infer

export const WhitelistSddOneOffSchema = type({
  monetary_account_paying_id: type('number.integer').describe(
    'ID of the monetary account of which you want to pay from.',
  ),
  request_id: type('number.integer').describe(
    'ID of the request for which you want to whitelist the originating SDD.',
  ),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
  ),
  'maximum_amount_per_payment?': AmountSchema.describe(
    'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
  ),
  'routing_type?': type('string').describe(
    'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
  ),
})

export type WhitelistSddOneOffSchema = typeof WhitelistSddOneOffSchema.infer

export const WhitelistSddOneOffCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type WhitelistSddOneOffCreateSchema = typeof WhitelistSddOneOffCreateSchema.infer

export const WhitelistSddOneOffDeleteSchema = type({})

export type WhitelistSddOneOffDeleteSchema = typeof WhitelistSddOneOffDeleteSchema.infer

export const WhitelistSddOneOffListingSchema = type({
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'status?': type('string').describe('The status of the whitelist.'),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'maximum_amount_per_payment?': AmountSchema.describe(
    'The maximum amount per payment that can be deducted from the target account.',
  ),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
  'routing_type?': type('string').describe('The type of routing for this whitelist.'),
})

export type WhitelistSddOneOffListingSchema = typeof WhitelistSddOneOffListingSchema.infer

export const WhitelistSddOneOffReadSchema = type({
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'status?': type('string').describe('The status of the whitelist.'),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'maximum_amount_per_payment?': AmountSchema.describe(
    'The maximum amount per payment that can be deducted from the target account.',
  ),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
  'routing_type?': type('string').describe('The type of routing for this whitelist.'),
})

export type WhitelistSddOneOffReadSchema = typeof WhitelistSddOneOffReadSchema.infer

export const WhitelistSddOneOffUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type WhitelistSddOneOffUpdateSchema = typeof WhitelistSddOneOffUpdateSchema.infer

export const WhitelistSddReadSchema = type({
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'status?': type('string').describe('The status of the whitelist.'),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'mandate_identifier?': type('string').describe('The mandate ID provided by the counterparty.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
})

export type WhitelistSddReadSchema = typeof WhitelistSddReadSchema.infer

export const WhitelistSddRecurringSchema = type({
  monetary_account_paying_id: type('number.integer').describe(
    'ID of the monetary account of which you want to pay from.',
  ),
  request_id: type('number.integer').describe(
    'ID of the request for which you want to whitelist the originating SDD.',
  ),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
  ),
  'maximum_amount_per_payment?': AmountSchema.describe(
    'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
  ),
  'routing_type?': type('string').describe(
    'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
  ),
})

export type WhitelistSddRecurringSchema = typeof WhitelistSddRecurringSchema.infer

export const WhitelistSddRecurringCreateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type WhitelistSddRecurringCreateSchema = typeof WhitelistSddRecurringCreateSchema.infer

export const WhitelistSddRecurringDeleteSchema = type({})

export type WhitelistSddRecurringDeleteSchema = typeof WhitelistSddRecurringDeleteSchema.infer

export const WhitelistSddRecurringListingSchema = type({
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'status?': type('string').describe('The status of the whitelist.'),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'mandate_identifier?': type('string').describe('The mandate ID provided by the counterparty.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'maximum_amount_per_payment?': AmountSchema.describe(
    'The maximum amount per payment that can be deducted from the target account.',
  ),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
  'routing_type?': type('string').describe('The type of routing for this whitelist.'),
})

export type WhitelistSddRecurringListingSchema = typeof WhitelistSddRecurringListingSchema.infer

export const WhitelistSddRecurringReadSchema = type({
  'id?': type('number.integer').describe('The ID of the whitelist entry.'),
  'monetary_account_incoming_id?': type('number.integer').describe(
    "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
  ),
  'monetary_account_paying_id?': type('number.integer').describe(
    'The account from which payments will be deducted when a transaction is matched with this whitelist.',
  ),
  'type?': type('string').describe('The type of the SDD whitelist, can be CORE or B2B.'),
  'status?': type('string').describe('The status of the whitelist.'),
  'credit_scheme_identifier?': type('string').describe(
    'The credit scheme ID provided by the counterparty.',
  ),
  'mandate_identifier?': type('string').describe('The mandate ID provided by the counterparty.'),
  'counterparty_alias?': LabelMonetaryAccountSchema.describe(
    'The account to which payments will be paid.',
  ),
  'maximum_amount_per_month?': AmountSchema.describe(
    'The monthly maximum amount that can be deducted from the target account.',
  ),
  'maximum_amount_per_payment?': AmountSchema.describe(
    'The maximum amount per payment that can be deducted from the target account.',
  ),
  'user_alias_created?': LabelUserSchema.describe('The user who created the whitelist entry.'),
  'routing_type?': type('string').describe('The type of routing for this whitelist.'),
})

export type WhitelistSddRecurringReadSchema = typeof WhitelistSddRecurringReadSchema.infer

export const WhitelistSddRecurringUpdateSchema = type({
  'Id?': BunqIdSchema.describe('The id of the created item'),
})

export type WhitelistSddRecurringUpdateSchema = typeof WhitelistSddRecurringUpdateSchema.infer
