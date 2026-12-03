import * as v from 'valibot'

export const AttachmentMasterCardActionRefundSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the attached Attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type AttachmentMasterCardActionRefundSchema = v.InferOutput<
  typeof AttachmentMasterCardActionRefundSchema
>

export const AdditionalInformationSchema = v.partial(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The category of the refund, required for chargeback.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description('The reason to refund, required for chargeback.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    comment: v.pipe(
      v.string(),
      v.description('Comment about the refund.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMasterCardActionRefundSchema),
      v.description('The Attachments to attach to the refund request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    terms_and_conditions: v.pipe(
      v.string(),
      v.description('Proof that the user acknowledged the terms and conditions for chargebacks.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AdditionalInformationSchema = v.InferOutput<typeof AdditionalInformationSchema>

export const AdditionalTransactionInformationCategorySchema = v.partial(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Who created this category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('Whether this category is active. Only relevant for user-defined categories.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    order: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The sort order of the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description_translated: v.pipe(
      v.string(),
      v.description('The translation of the description of the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    color: v.pipe(
      v.string(),
      v.description('The color of the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    icon: v.pipe(
      v.string(),
      v.description('The icon of the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AdditionalTransactionInformationCategorySchema = v.InferOutput<
  typeof AdditionalTransactionInformationCategorySchema
>

export const AdditionalTransactionInformationCategoryListingSchema = v.partial(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('Who created this category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('Whether this category is active. Only relevant for user-defined categories.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    order: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The sort order of the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description_translated: v.pipe(
      v.string(),
      v.description('The translation of the description of the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    color: v.pipe(
      v.string(),
      v.description('The color of the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    icon: v.pipe(
      v.string(),
      v.description('The icon of the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AdditionalTransactionInformationCategoryListingSchema = v.InferOutput<
  typeof AdditionalTransactionInformationCategoryListingSchema
>

export const AdditionalTransactionInformationCategoryUserDefinedSchema = v.object({
  category: v.optional(
    v.pipe(
      v.string(),
      v.description('The category.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  status: v.pipe(
    v.string(),
    v.description('Whether this category is active. Only relevant for user-defined categories.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('The description of the category.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  color: v.optional(
    v.pipe(
      v.string(),
      v.description('The color of the category.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  icon: v.optional(
    v.pipe(
      v.string(),
      v.description('The icon of the category.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type AdditionalTransactionInformationCategoryUserDefinedSchema = v.InferOutput<
  typeof AdditionalTransactionInformationCategoryUserDefinedSchema
>

export const BunqIdSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('An integer ID of an object. Unique per object type.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type BunqIdSchema = v.InferOutput<typeof BunqIdSchema>

export const AdditionalTransactionInformationCategoryUserDefinedCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AdditionalTransactionInformationCategoryUserDefinedCreateSchema = v.InferOutput<
  typeof AdditionalTransactionInformationCategoryUserDefinedCreateSchema
>

export const AddressSchema = v.partial(
  v.object({
    street: v.pipe(
      v.string(),
      v.description('The street.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    house_number: v.pipe(
      v.string(),
      v.description('The house number.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    po_box: v.pipe(
      v.string(),
      v.description('The PO box.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    postal_code: v.pipe(
      v.string(),
      v.description('The postal code.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    city: v.pipe(
      v.string(),
      v.description('The city.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    country: v.pipe(
      v.string(),
      v.description('The country as an ISO 3166-1 alpha-2 country code.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    extra: v.pipe(
      v.string(),
      v.description('The apartment, building or other extra information for addresses.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    mailbox_name: v.pipe(
      v.string(),
      v.description('The name on the mailbox (only used for Postal and Shipping addresses).'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    province: v.pipe(
      v.string(),
      v.description('The province according to local standard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    is_user_address_updated: v.pipe(
      v.boolean(),
      v.description('To show whether user created or updated her address for app event listing.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AddressSchema = v.InferOutput<typeof AddressSchema>

export const AmountSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('The amount formatted to two decimal places.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency of the amount. It is an ISO 4217 formatted currency code.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type AmountSchema = v.InferOutput<typeof AmountSchema>

export const AttachmentUrlSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('The file type of attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL where the attachment can be downloaded.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AttachmentUrlSchema = v.InferOutput<typeof AttachmentUrlSchema>

export const AttachmentSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('The description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content_type: v.pipe(
      v.string(),
      v.description("The content type of the attachment's file."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    urls: v.pipe(
      v.array(AttachmentUrlSchema),
      v.description('The URLs where the file can be downloaded.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AttachmentSchema = v.InferOutput<typeof AttachmentSchema>

export const AttachmentConversationContentListingSchema = v.object({})

export type AttachmentConversationContentListingSchema = v.InferOutput<
  typeof AttachmentConversationContentListingSchema
>

export const AttachmentMonetaryAccountSchema = v.object({})

export type AttachmentMonetaryAccountSchema = v.InferOutput<typeof AttachmentMonetaryAccountSchema>

export const AttachmentMonetaryAccountContentListingSchema = v.object({})

export type AttachmentMonetaryAccountContentListingSchema = v.InferOutput<
  typeof AttachmentMonetaryAccountContentListingSchema
>

export const AttachmentMonetaryAccountCreateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the attachment created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AttachmentMonetaryAccountCreateSchema = v.InferOutput<
  typeof AttachmentMonetaryAccountCreateSchema
>

export const AttachmentMonetaryAccountPaymentSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the attached Attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccount this Attachment is attached from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AttachmentMonetaryAccountPaymentSchema = v.InferOutput<
  typeof AttachmentMonetaryAccountPaymentSchema
>

export const AttachmentPublicSchema = v.object({})

export type AttachmentPublicSchema = v.InferOutput<typeof AttachmentPublicSchema>

export const AttachmentPublicContentListingSchema = v.object({})

export type AttachmentPublicContentListingSchema = v.InferOutput<
  typeof AttachmentPublicContentListingSchema
>

export const AttachmentPublicCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AttachmentPublicCreateSchema = v.InferOutput<typeof AttachmentPublicCreateSchema>

export const AttachmentPublicReadSchema = v.partial(
  v.object({
    uuid: v.pipe(
      v.string(),
      v.description('The UUID of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the attachment's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the attachment's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      AttachmentSchema,
      v.description('The attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AttachmentPublicReadSchema = v.InferOutput<typeof AttachmentPublicReadSchema>

export const AttachmentUserContentListingSchema = v.object({})

export type AttachmentUserContentListingSchema = v.InferOutput<
  typeof AttachmentUserContentListingSchema
>

export const AttachmentUserReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the attachment's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the attachment's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      AttachmentSchema,
      v.description('The attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AttachmentUserReadSchema = v.InferOutput<typeof AttachmentUserReadSchema>

export const ImageSchema = v.partial(
  v.object({
    attachment_public_uuid: v.pipe(
      v.string(),
      v.description('The public UUID of the public attachment containing the image.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content_type: v.pipe(
      v.string(),
      v.description('The content-type as a MIME filetype.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    height: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The image height in pixels.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The image width in pixels.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ImageSchema = v.InferOutput<typeof ImageSchema>

export const AvatarSchema = v.partial(
  v.object({
    uuid: v.pipe(
      v.string(),
      v.description('The public UUID of the avatar.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    anchor_uuid: v.pipe(
      v.string(),
      v.description('The public UUID of object this avatar is anchored to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    image: v.pipe(
      v.array(ImageSchema),
      v.description('The actual image information of this avatar.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    style: v.pipe(
      v.string(),
      v.description('The style (if applicable) for this Avatar.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AvatarSchema = v.InferOutput<typeof AvatarSchema>

export const AvatarCreateSchema = v.partial(
  v.object({
    uuid: v.pipe(
      v.string(),
      v.description('The UUID of the created avatar.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AvatarCreateSchema = v.InferOutput<typeof AvatarCreateSchema>

export const AvatarReadSchema = v.partial(
  v.object({
    uuid: v.pipe(
      v.string(),
      v.description('The UUID of the created avatar.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    image: v.pipe(
      v.array(ImageSchema),
      v.description('The content type of the image.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type AvatarReadSchema = v.InferOutput<typeof AvatarReadSchema>

export const LabelUserSchema = v.partial(
  v.object({
    uuid: v.pipe(
      v.string(),
      v.description('The public UUID of the label-user.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The name to be displayed for this user, as it was given on the request.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    country: v.pipe(
      v.string(),
      v.description('The country of the user. 000 stands for "unknown"'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The current avatar of the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_nick_name: v.pipe(
      v.string(),
      v.description('The current nickname of the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type LabelUserSchema = v.InferOutput<typeof LabelUserSchema>

export const PointerSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('The alias type, can be: EMAIL|PHONE_NUMBER|IBAN.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The alias value.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The alias name.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    service: v.pipe(
      v.string(),
      v.description('The pointer service. Only required for external counterparties.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
)

export type PointerSchema = v.InferOutput<typeof PointerSchema>

export const LabelMonetaryAccountSchema = v.partial(
  v.object({
    iban: v.pipe(
      v.string(),
      v.description('The IBAN of the monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The name to display with this monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The avatar of the monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user: v.pipe(
      LabelUserSchema,
      v.description('The user this monetary account belongs to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    country: v.pipe(
      v.string(),
      v.description('The country of the user. Formatted as a ISO 3166-1 alpha-2 country code.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunq_me: v.pipe(
      PointerSchema,
      v.description('Bunq.me pointer with type and value.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    is_light: v.pipe(
      v.boolean(),
      v.description('Whether or not the monetary account is light.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    swift_bic: v.pipe(
      v.string(),
      v.description('The BIC used for a SWIFT payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    swift_account_number: v.pipe(
      v.string(),
      v.description('The account number used for a SWIFT payment. May or may not be an IBAN.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    transferwise_account_number: v.pipe(
      v.string(),
      v.description(
        'The account number used for a Transferwise payment. May or may not be an IBAN.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    transferwise_bank_code: v.pipe(
      v.string(),
      v.description('The bank code used for a Transferwise payment. May or may not be a BIC.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_category_code: v.pipe(
      v.string(),
      v.description('The merchant category code.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type LabelMonetaryAccountSchema = v.InferOutput<typeof LabelMonetaryAccountSchema>

export const BankSwitchServiceNetherlandsIncomingSchema = v.partial(
  v.object({
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the monetary of this switch service.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description("The IBAN alias that's displayed for this switch service."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the switch service.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    user_alias: v.pipe(
      LabelUserSchema,
      v.description('The label of the user creator of this switch service.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description('The sub status of the switch service.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_start_desired: v.pipe(
      v.string(),
      v.description('The timestamp when the switch service desired to be start.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_start_actual: v.pipe(
      v.string(),
      v.description('The timestamp when the switch service actually starts.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_end: v.pipe(
      v.string(),
      v.description('The timestamp when the switch service ends.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      AttachmentSchema,
      v.description('Reference to the bank transfer form for this switch-service.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rejection_reason: v.pipe(
      v.string(),
      v.description('Rejection reason enum.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rejection_reason_description: v.pipe(
      v.string(),
      v.description('Rejection reason description to be shown to the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rejection_reason_description_translated: v.pipe(
      v.string(),
      v.description('Rejection reason description to be shown to the user, translated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rejection_reason_together_url: v.pipe(
      v.string(),
      v.description('Rejection reason together URL.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BankSwitchServiceNetherlandsIncomingSchema = v.InferOutput<
  typeof BankSwitchServiceNetherlandsIncomingSchema
>

export const PaymentArrivalExpectedSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('Indicates when we expect the payment to arrive.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time: v.pipe(
      v.string(),
      v.description('The time when the payment is expected to arrive.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentArrivalExpectedSchema = v.InferOutput<typeof PaymentArrivalExpectedSchema>

export const GeolocationSchema = v.partial(
  v.object({
    latitude: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The latitude for a geolocation restriction.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    longitude: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The longitude for a geolocation restriction.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    altitude: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The altitude for a geolocation restriction.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    radius: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The radius for a geolocation restriction.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type GeolocationSchema = v.InferOutput<typeof GeolocationSchema>

export const RequestInquiryReferenceSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('The type of request inquiry. Can be RequestInquiry or RequestInquiryBatch.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the request inquiry (batch).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestInquiryReferenceSchema = v.InferOutput<typeof RequestInquiryReferenceSchema>

export const ErrorSchema = v.array(
  v.partial(
    v.object({
      error_description: v.pipe(v.string(), v.description('The error description in English.')),
      error_description_translated: v.pipe(
        v.string(),
        v.description("The error description translated to the user's language."),
      ),
    }),
  ),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const GinmonTransactionSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status of the transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status_description: v.pipe(
      v.string(),
      v.description('The status of the transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status_description_translated: v.pipe(
      v.string(),
      v.description('The translated status of the transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_billing: v.pipe(
      AmountSchema,
      v.description('The final amount the user will pay or receive.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_billing_original: v.pipe(
      AmountSchema,
      v.description('The estimated amount the user will pay or receive.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    isin: v.pipe(
      v.string(),
      v.description('The ISIN of the security.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    external_identifier: v.pipe(
      v.string(),
      v.description('External identifier of this order at Ginmon.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user: v.pipe(
      LabelUserSchema,
      v.description('The label of the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_monetary_account: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_label_monetary_account: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the counter monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    event_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the event of transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type GinmonTransactionSchema = v.InferOutput<typeof GinmonTransactionSchema>

export const PaymentSuspendedOutgoingSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status of the payment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.string(),
      v.description('The ID of the monetary account the payment was sent from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_execution: v.pipe(
      v.string(),
      v.description('The time this payment should be executed.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentSuspendedOutgoingSchema = v.InferOutput<typeof PaymentSuspendedOutgoingSchema>

export const PaymentFeeSchema = v.partial(
  v.object({
    value: v.pipe(
      v.string(),
      v.description('The amount formatted to two decimal places.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency of the amount. It is an ISO 4217 formatted currency code.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    invoice_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the invoice related to possible payment fee.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentFeeSchema = v.InferOutput<typeof PaymentFeeSchema>

type PaymentType = {
  amount?: v.InferOutput<typeof AmountSchema> | undefined
  counterparty_alias?: v.InferOutput<typeof LabelMonetaryAccountSchema> | undefined
  description?: string | undefined
  attachment?: v.InferOutput<typeof AttachmentMonetaryAccountPaymentSchema>[] | undefined
  merchant_reference?: string | undefined
  allow_bunqto?: boolean | undefined
  id?: number | undefined
  created?: string | undefined
  updated?: string | undefined
  monetary_account_id?: number | undefined
  alias?: v.InferOutput<typeof LabelMonetaryAccountSchema> | undefined
  type?: string | undefined
  sub_type?: string | undefined
  payment_arrival_expected?: v.InferOutput<typeof PaymentArrivalExpectedSchema> | undefined
  bunqto_status?: string | undefined
  bunqto_sub_status?: string | undefined
  bunqto_share_url?: string | undefined
  bunqto_expiry?: string | undefined
  bunqto_time_responded?: string | undefined
  batch_id?: number | undefined
  scheduled_id?: number | undefined
  address_shipping?: v.InferOutput<typeof AddressSchema> | undefined
  address_billing?: v.InferOutput<typeof AddressSchema> | undefined
  geolocation?: v.InferOutput<typeof GeolocationSchema> | undefined
  request_reference_split_the_bill?:
    | v.InferOutput<typeof RequestInquiryReferenceSchema>[]
    | undefined
  balance_after_mutation?: v.InferOutput<typeof AmountSchema> | undefined
  payment_auto_allocate_instance?:
    | v.InferOutput<typeof PaymentAutoAllocateInstanceSchema>
    | undefined
  payment_suspended_outgoing?: v.InferOutput<typeof PaymentSuspendedOutgoingSchema> | undefined
  payment_fee?: v.InferOutput<typeof PaymentFeeSchema> | undefined
}

export const PaymentSchema: v.GenericSchema<PaymentType> = v.partial(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The Attachments attached to the Payment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    merchant_reference: v.pipe(
      v.string(),
      v.description('Optional data included with the Payment specific to the merchant.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    allow_bunqto: v.pipe(
      v.boolean(),
      v.description('Whether or not sending a bunq.to payment is allowed.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created Payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the Payment was done.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description(
        'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_type: v.pipe(
      v.string(),
      v.description(
        'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_arrival_expected: v.pipe(
      PaymentArrivalExpectedSchema,
      v.description('Information about the expected arrival of the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_status: v.pipe(
      v.string(),
      v.description('The status of the bunq.to payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_sub_status: v.pipe(
      v.string(),
      v.description('The sub status of the bunq.to payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_share_url: v.pipe(
      v.string(),
      v.description('The status of the bunq.to payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_expiry: v.pipe(
      v.string(),
      v.description('When bunq.to payment is about to expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_time_responded: v.pipe(
      v.string(),
      v.description('The timestamp of when the bunq.to payment was responded to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    batch_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the PaymentBatch if this Payment was part of one.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    scheduled_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the JobScheduled if the Payment was scheduled.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description('A shipping Address provided with the Payment, currently unused.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_billing: v.pipe(
      AddressSchema,
      v.description('A billing Address provided with the Payment, currently unused.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    geolocation: v.pipe(
      GeolocationSchema,
      v.description('The Geolocation where the Payment was done from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance_after_mutation: v.pipe(
      AmountSchema,
      v.description('The new balance of the monetary account after the mutation.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_auto_allocate_instance: v.pipe(
      v.lazy(() => PaymentAutoAllocateInstanceSchema),
      v.description('A reference to the PaymentAutoAllocateInstance if it exists.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_suspended_outgoing: v.pipe(
      PaymentSuspendedOutgoingSchema,
      v.description('A reference to the PaymentSuspendedOutgoing if it exists.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_fee: v.pipe(
      PaymentFeeSchema,
      v.description('Incurred fee for the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentSchema = v.InferOutput<typeof PaymentSchema>

type PaymentAutoAllocateInstanceType = {
  id?: number | undefined
  created?: string | undefined
  updated?: string | undefined
  payment_auto_allocate_id?: number | undefined
  status?: string | undefined
  error_message?: v.InferOutput<typeof ErrorSchema>[] | undefined
  payment_batch?: v.InferOutput<typeof PaymentBatchSchema> | undefined
  payment_id?: number | undefined
  all_ginmon_transaction_order?: v.InferOutput<typeof GinmonTransactionSchema>[] | undefined
}

export const PaymentAutoAllocateInstanceSchema: v.GenericSchema<PaymentAutoAllocateInstanceType> =
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The id of the PaymentAutoAllocateInstance.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      created: v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocateInstance was created.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      updated: v.pipe(
        v.string(),
        v.description('The timestamp when the PaymentAutoAllocateInstance was last updated.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_auto_allocate_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the payment auto allocate this instance belongs to.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      status: v.pipe(
        v.string(),
        v.description('The status of the payment auto allocate instance. SUCCEEDED or FAILED.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      error_message: v.pipe(
        v.array(ErrorSchema),
        v.description('The error message, if the payment auto allocating failed.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_batch: v.pipe(
        v.lazy(() => PaymentBatchSchema),
        v.description('The payment batch allocating all the payments.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      payment_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID of the payment that triggered the allocating of the payments.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      all_ginmon_transaction_order: v.pipe(
        v.array(GinmonTransactionSchema),
        v.description('All Ginmon transaction orders executed with this instance.'),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  )

export type PaymentAutoAllocateInstanceSchema = v.InferOutput<
  typeof PaymentAutoAllocateInstanceSchema
>

type PaymentBatchType = {
  payments?: v.InferOutput<typeof PaymentBatchAnchoredPaymentSchema> | undefined
}

export const PaymentBatchSchema: v.GenericSchema<PaymentBatchType> = v.partial(
  v.object({
    payments: v.pipe(
      v.lazy(() => PaymentBatchAnchoredPaymentSchema),
      v.description('The list of mutations that were made.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type PaymentBatchSchema = v.InferOutput<typeof PaymentBatchSchema>

type PaymentBatchAnchoredPaymentType = {
  Payment?: v.InferOutput<typeof PaymentSchema>[] | undefined
}

export const PaymentBatchAnchoredPaymentSchema: v.GenericSchema<PaymentBatchAnchoredPaymentType> =
  v.partial(
    v.object({
      Payment: v.pipe(
        v.array(v.lazy(() => PaymentSchema)),
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  )

export type PaymentBatchAnchoredPaymentSchema = v.InferOutput<
  typeof PaymentBatchAnchoredPaymentSchema
>

export const BankSwitchServiceNetherlandsIncomingPaymentSchema = v.partial(
  v.object({
    bank_switch_service: v.pipe(
      BankSwitchServiceNetherlandsIncomingSchema,
      v.description('The bank switch service details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment: v.pipe(
      PaymentSchema,
      v.description('The payment made using bank switch service.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BankSwitchServiceNetherlandsIncomingPaymentSchema = v.InferOutput<
  typeof BankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const BankSwitchServiceNetherlandsIncomingPaymentReadSchema = v.partial(
  v.object({
    bank_switch_service: v.pipe(
      BankSwitchServiceNetherlandsIncomingSchema,
      v.description('The bank switch service details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment: v.pipe(
      PaymentSchema,
      v.description('The payment made using bank switch service.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BankSwitchServiceNetherlandsIncomingPaymentReadSchema = v.InferOutput<
  typeof BankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const BillingContractSubscriptionSchema = v.partial(
  v.object({
    subscription_type: v.pipe(
      v.string(),
      v.description(
        'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the billing contract.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the billing contract was made.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp when the billing contract was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    contract_date_start: v.pipe(
      v.string(),
      v.description('The date from when the billing contract is valid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    contract_date_end: v.pipe(
      v.string(),
      v.description('The date until when the billing contract is valid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    contract_version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The version of the billing contract.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    subscription_type_downgrade: v.pipe(
      v.string(),
      v.description(
        'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The subscription status.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description('The subscription substatus.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BillingContractSubscriptionSchema = v.InferOutput<
  typeof BillingContractSubscriptionSchema
>

export const BillingContractSubscriptionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the billing contract.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the billing contract was made.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp when the billing contract was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    contract_date_start: v.pipe(
      v.string(),
      v.description('The date from when the billing contract is valid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    contract_date_end: v.pipe(
      v.string(),
      v.description('The date until when the billing contract is valid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    contract_version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The version of the billing contract.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    subscription_type: v.pipe(
      v.string(),
      v.description(
        'The subscription type of the user. Can be one of PERSON_SUPER_LIGHT_V1, PERSON_LIGHT_V1, PERSON_MORE_V1, PERSON_FREE_V1, PERSON_PREMIUM_V1, COMPANY_V1, or COMPANY_V2.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    subscription_type_downgrade: v.pipe(
      v.string(),
      v.description(
        'The subscription type the user will have after a subscription downgrade. Will be null if downgrading is not possible.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The subscription status.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description('The subscription substatus.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BillingContractSubscriptionListingSchema = v.InferOutput<
  typeof BillingContractSubscriptionListingSchema
>

export const BirdeeInvestmentPortfolioGoalSchema = v.partial(
  v.object({
    amount_target: v.pipe(
      AmountSchema,
      v.description('The investment goal amount.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    time_end: v.pipe(
      v.string(),
      v.description('The investment goal end time.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type BirdeeInvestmentPortfolioGoalSchema = v.InferOutput<
  typeof BirdeeInvestmentPortfolioGoalSchema
>

export const BirdeeInvestmentPortfolioBalanceSchema = v.partial(
  v.object({
    amount_available: v.pipe(
      AmountSchema,
      v.description('The current valuation of the portfolio, minus any amount pending withdrawal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_deposit_total: v.pipe(
      AmountSchema,
      v.description('The total amount deposited.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_withdrawal_total: v.pipe(
      AmountSchema,
      v.description('The total amount withdrawn.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_fee_total: v.pipe(
      AmountSchema,
      v.description('The total fee amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_profit: v.pipe(
      AmountSchema,
      v.description('The difference between the netto deposited amount and the current valuation.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_deposit_pending: v.pipe(
      AmountSchema,
      v.description("The amount that's sent to Birdee, but pending investment on the portfolio."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_withdrawal_pending: v.pipe(
      AmountSchema,
      v.description("The amount that's sent to Birdee, but pending withdrawal."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BirdeeInvestmentPortfolioBalanceSchema = v.InferOutput<
  typeof BirdeeInvestmentPortfolioBalanceSchema
>

export const BirdeePortfolioAllocationSchema = v.partial(
  v.object({
    instrument_currency: v.pipe(
      v.string(),
      v.description('Currency of the instrument.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    instrument_asset_class: v.pipe(
      v.string(),
      v.description('Asset Class of the instrument.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    instrument_asset_class_name: v.pipe(
      v.string(),
      v.description('Name of the asset class.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    instrument_isin: v.pipe(
      v.string(),
      v.description('ISIN code of the instrument.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    instrument_name: v.pipe(
      v.string(),
      v.description('Name of the instrument.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    instrument_region_name: v.pipe(
      v.string(),
      v.description('Name of the geographical region covered by the instrument'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    instrument_key_information_document_uri: v.pipe(
      v.string(),
      v.description('Key Information Document of the instrument.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    weight: v.pipe(
      v.string(),
      v.description('Weight of the financial instrument in the model portfolio.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    quantity: v.pipe(
      v.string(),
      v.description('Quantity of the financial instrument in the portfolio.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    price: v.pipe(
      v.string(),
      v.description('Unit price of the financial instrument.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount: v.pipe(
      v.string(),
      v.description('Monetary amount of the financial instrument in the portfolio.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BirdeePortfolioAllocationSchema = v.InferOutput<typeof BirdeePortfolioAllocationSchema>

export const BirdeeInvestmentPortfolioSchema = v.partial(
  v.object({
    risk_profile_type: v.pipe(
      v.string(),
      v.description('The type of risk profile associated with the portfolio.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    investment_theme: v.pipe(
      v.string(),
      v.description('The investment theme.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name associated with the investment portfolio.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    goal: v.pipe(
      BirdeeInvestmentPortfolioGoalSchema,
      v.description('The investment goal.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of the portfolio.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    number_of_strategy_change_annual_maximum: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of strategy changes in a year.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    number_of_strategy_change_annual_used: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum number of strategy changes used.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    external_identifier: v.pipe(
      v.string(),
      v.description('The external identifier of the portfolio.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      BirdeeInvestmentPortfolioBalanceSchema,
      v.description('The investment portfolio balance.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    allocations: v.pipe(
      v.array(BirdeePortfolioAllocationSchema),
      v.description('The allocations of the investment portfolio.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BirdeeInvestmentPortfolioSchema = v.InferOutput<typeof BirdeeInvestmentPortfolioSchema>

export const BunqMeMerchantAvailableSchema = v.partial(
  v.object({
    merchant_type: v.pipe(
      v.string(),
      v.description('A merchant type supported by bunq.me.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    available: v.pipe(
      v.boolean(),
      v.description('Whether or not the merchant is available for the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeMerchantAvailableSchema = v.InferOutput<typeof BunqMeMerchantAvailableSchema>

export const BunqMeFundraiserProfileSchema = v.partial(
  v.object({
    pointer: v.pipe(
      PointerSchema,
      v.description(
        'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    color: v.pipe(
      v.string(),
      v.description('The color chosen for the bunq.me fundraiser profile in hexadecimal format.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the bunq.me fundraiser profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      AttachmentPublicSchema,
      v.description('The attachment attached to the fundraiser profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    redirect_url: v.pipe(
      v.string(),
      v.description('The URL which the user is sent to when a payment is completed.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    invite_profile_name: v.pipe(
      v.string(),
      v.description('Provided if the user has enabled their invite link.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_available: v.pipe(
      v.array(BunqMeMerchantAvailableSchema),
      v.description('List of available merchants.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeFundraiserProfileSchema = v.InferOutput<typeof BunqMeFundraiserProfileSchema>

export const BunqMeFundraiserProfileUserListingSchema = v.partial(
  v.object({
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Id of the monetary account on which you want to receive bunq.me payments.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    owner_user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Id of the user owning the profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    color: v.pipe(
      v.string(),
      v.description('The color chosen for the bunq.me fundraiser profile in hexadecimal format.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the bunq.me fundraiser profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      AttachmentPublicSchema,
      v.description('The attachment used for the background of the bunq.me fundraiser profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pointer: v.pipe(
      PointerSchema,
      v.description(
        'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    redirect_url: v.pipe(
      v.string(),
      v.description('The URL which the user is sent to when a payment is completed.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeFundraiserProfileUserListingSchema = v.InferOutput<
  typeof BunqMeFundraiserProfileUserListingSchema
>

export const BunqMeFundraiserProfileUserReadSchema = v.partial(
  v.object({
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Id of the monetary account on which you want to receive bunq.me payments.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    owner_user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Id of the user owning the profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    color: v.pipe(
      v.string(),
      v.description('The color chosen for the bunq.me fundraiser profile in hexadecimal format.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me fundraiser profile.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccount that created the bunq.me fundraiser profile.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the bunq.me fundraiser profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      AttachmentPublicSchema,
      v.description('The attachment used for the background of the bunq.me fundraiser profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pointer: v.pipe(
      PointerSchema,
      v.description(
        'The pointer (url) which will be used to access the bunq.me fundraiser profile.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    redirect_url: v.pipe(
      v.string(),
      v.description('The URL which the user is sent to when a payment is completed.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the bunq.me fundraiser profile, can be ACTIVE or DEACTIVATED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeFundraiserProfileUserReadSchema = v.InferOutput<
  typeof BunqMeFundraiserProfileUserReadSchema
>

export const BunqMeFundraiserResultSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the bunq.me.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the bunq.me was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp when the bunq.me was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqme_fundraiser_profile: v.pipe(
      BunqMeFundraiserProfileSchema,
      v.description('The bunq.me fundraiser profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payments: v.pipe(
      v.array(PaymentSchema),
      v.description('The list of payments, paid to the bunq.me fundraiser profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeFundraiserResultSchema = v.InferOutput<typeof BunqMeFundraiserResultSchema>

export const BunqMeFundraiserResultReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the bunq.me.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the bunq.me was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp when the bunq.me was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqme_fundraiser_profile: v.pipe(
      BunqMeFundraiserProfileSchema,
      v.description('The bunq.me fundraiser profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payments: v.pipe(
      v.array(PaymentSchema),
      v.description('The list of payments, paid to the bunq.me fundraiser profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeFundraiserResultReadSchema = v.InferOutput<
  typeof BunqMeFundraiserResultReadSchema
>

export const BunqMeTabEntrySchema = v.partial(
  v.object({
    amount_inquired: v.pipe(
      AmountSchema,
      v.description('The requested Amount.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description for the bunq.me. Maximum 9000 characters.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    redirect_url: v.pipe(
      v.string(),
      v.description('The URL which the user is sent to when a payment is completed.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    uuid: v.pipe(
      v.string(),
      v.description('The uuid of the bunq.me.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_available: v.pipe(
      v.array(BunqMeMerchantAvailableSchema),
      v.description('List of available merchants.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    invite_profile_name: v.pipe(
      v.string(),
      v.description('Provided if the user has enabled their invite link.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeTabEntrySchema = v.InferOutput<typeof BunqMeTabEntrySchema>

export const BunqMeTabSchema = v.object({
  bunqme_tab_entry: v.pipe(
    BunqMeTabEntrySchema,
    v.description('The bunq.me entry containing the payment information.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The status of the bunq.me. Ignored in POST requests but can be used for cancelling the bunq.me by setting status as CANCELLED with a PUT request.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  event_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The ID of the related event if the bunqMeTab made by 'split' functionality."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type BunqMeTabSchema = v.InferOutput<typeof BunqMeTabSchema>

export const BunqMeTabCreateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created bunq.me.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeTabCreateSchema = v.InferOutput<typeof BunqMeTabCreateSchema>

export const BunqMeTabResultInquirySchema = v.partial(
  v.object({
    payment: v.pipe(
      PaymentSchema,
      v.description('The payment made for the Tab.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunq_me_tab_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Id of the bunq.me tab that this BunqMeTabResultInquiry belongs to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeTabResultInquirySchema = v.InferOutput<typeof BunqMeTabResultInquirySchema>

export const BunqMeTabListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created bunq.me.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the bunq.me was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp when the bunq.me was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('The timestamp of when the bunq.me expired or will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccount the bunq.me was sent from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the bunq.me Tab. Should be BUNQ_ME'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias_monetary_account: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqme_tab_share_url: v.pipe(
      v.string(),
      v.description('The url that points to the bunq.me page.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqme_tab_entry: v.pipe(
      BunqMeTabEntrySchema,
      v.description('The bunq.me entry containing the payment information.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqme_tab_entries: v.pipe(
      v.array(BunqMeTabEntrySchema),
      v.description('The bunq.me tab entries attached to this bunq.me Tab.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    result_inquiries: v.pipe(
      v.array(BunqMeTabResultInquirySchema),
      v.description('The list of bunq.me result Inquiries successfully made and paid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeTabListingSchema = v.InferOutput<typeof BunqMeTabListingSchema>

export const BunqMeTabReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created bunq.me.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the bunq.me was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp when the bunq.me was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('The timestamp of when the bunq.me expired or will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccount the bunq.me was sent from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the bunq.me. Can be WAITING_FOR_PAYMENT, CANCELLED or EXPIRED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the bunq.me Tab. Should be BUNQ_ME'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias_monetary_account: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the User and the MonetaryAccount that created the bunq.me link.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqme_tab_share_url: v.pipe(
      v.string(),
      v.description('The url that points to the bunq.me page.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqme_tab_entry: v.pipe(
      BunqMeTabEntrySchema,
      v.description('The bunq.me entry containing the payment information.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqme_tab_entries: v.pipe(
      v.array(BunqMeTabEntrySchema),
      v.description('The bunq.me tab entries attached to this bunq.me Tab.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    result_inquiries: v.pipe(
      v.array(BunqMeTabResultInquirySchema),
      v.description('The list of bunq.me result Inquiries successfully made and paid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeTabReadSchema = v.InferOutput<typeof BunqMeTabReadSchema>

export const BunqMeTabResultResponseSchema = v.partial(
  v.object({
    payment: v.pipe(
      PaymentSchema,
      v.description('The payment made for the bunq.me tab.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeTabResultResponseSchema = v.InferOutput<typeof BunqMeTabResultResponseSchema>

export const BunqMeTabResultResponseReadSchema = v.partial(
  v.object({
    payment: v.pipe(
      PaymentSchema,
      v.description('The payment made for the bunq.me tab.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeTabResultResponseReadSchema = v.InferOutput<
  typeof BunqMeTabResultResponseReadSchema
>

export const BunqMeTabUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type BunqMeTabUpdateSchema = v.InferOutput<typeof BunqMeTabUpdateSchema>

export const CardCountryPermissionSchema = v.partial(
  v.object({
    country: v.pipe(
      v.string(),
      v.description('The country to allow transactions in (e.g. NL, DE).'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    expiry_time: v.pipe(
      v.string(),
      v.description('Expiry time of this rule.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the card country permission entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardCountryPermissionSchema = v.InferOutput<typeof CardCountryPermissionSchema>

export const CardPinAssignmentSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('PIN type. Can be PRIMARY, SECONDARY or TERTIARY'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    routing_type: v.pipe(
      v.string(),
      v.description('Routing type.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    pin_code: v.pipe(
      v.string(),
      v.description('The 4 digit PIN to be assigned to this account.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the monetary account to assign to this pin for the card.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the card pin assignment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardPinAssignmentSchema = v.InferOutput<typeof CardPinAssignmentSchema>

export const CardPrimaryAccountNumberSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID for this Virtual PAN.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description for this PAN.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status for this PAN, only for Online Cards.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the monetary account to assign to this PAN, only for Online Cards.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    uuid: v.pipe(
      v.string(),
      v.description('The UUID for this Virtual PAN.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    four_digit: v.pipe(
      v.string(),
      v.description('The last four digits of the PAN.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the PAN.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardPrimaryAccountNumberSchema = v.InferOutput<typeof CardPrimaryAccountNumberSchema>

export const CardSchema = v.partial(
  v.object({
    pin_code: v.pipe(
      v.string(),
      v.description('The plaintext pin code. Requests require encryption to be enabled.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    activation_code: v.pipe(
      v.string(),
      v.description(
        'DEPRECATED: Activate a card by setting status to ACTIVE when the order_status is ACCEPTED_FOR_PRODUCTION.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    order_status: v.pipe(
      v.string(),
      v.description(
        'The order status to set for the card. Set to CARD_REQUEST_PENDING to get a virtual card produced.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    card_limit: v.pipe(
      AmountSchema,
      v.description('The spending limit for the card.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    card_limit_atm: v.pipe(
      AmountSchema,
      v.description('The ATM spending limit for the card.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    country_permission: v.pipe(
      v.array(CardCountryPermissionSchema),
      v.description('The countries for which to grant (temporary) permissions to use the card.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    pin_code_assignment: v.pipe(
      v.array(CardPinAssignmentSchema),
      v.description('Array of Types, PINs, account IDs assigned to the card.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    primary_account_numbers: v.pipe(
      v.array(CardPrimaryAccountNumberSchema),
      v.description('Array of PANs and their attributes.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    monetary_account_id_fallback: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    preferred_name_on_card: v.pipe(
      v.string(),
      v.description("The user's preferred name as it will be on the card."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    second_line: v.pipe(
      v.string(),
      v.description('The second line of text on the card'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    cancellation_reason: v.pipe(
      v.string(),
      v.description('The reason for card cancellation.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
)

export type CardSchema = v.InferOutput<typeof CardSchema>

export const CardBatchEntrySchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The ID of the card that needs to be updated.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN or CANCELLED, and can only be set to LOST/STOLEN/CANCELLED when order status is ACCEPTED_FOR_PRODUCTION/DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Can only be set to DEACTIVATED after initial activation, i.e. order_status is DELIVERED_TO_CUSTOMER/CARD_UPDATE_REQUESTED/CARD_UPDATE_SENT/CARD_UPDATE_ACCEPTED. Mind that all the possible choices (apart from ACTIVE and DEACTIVATED) are permanent and cannot be changed after.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  card_limit: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The spending limit for the card.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  card_limit_atm: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The ATM spending limit for the card.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  country_permission: v.optional(
    v.pipe(
      v.array(CardCountryPermissionSchema),
      v.description('The countries for which to grant (temporary) permissions to use the card.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  monetary_account_id_fallback: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type CardBatchEntrySchema = v.InferOutput<typeof CardBatchEntrySchema>

export const CardBatchSchema = v.object({
  cards: v.pipe(
    v.array(CardBatchEntrySchema),
    v.description('The cards that need to be updated.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type CardBatchSchema = v.InferOutput<typeof CardBatchSchema>

export const CardBatchCreateSchema = v.partial(
  v.object({
    updated_card_ids: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the cards that have been updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardBatchCreateSchema = v.InferOutput<typeof CardBatchCreateSchema>

export const CardBatchReplaceEntrySchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The ID of the card that needs to be replaced.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  name_on_card: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  pin_code_assignment: v.optional(
    v.pipe(
      v.array(CardPinAssignmentSchema),
      v.description('Array of Types, PINs, account IDs assigned to the card.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  second_line: v.optional(
    v.pipe(
      v.string(),
      v.description('The second line on the card.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type CardBatchReplaceEntrySchema = v.InferOutput<typeof CardBatchReplaceEntrySchema>

export const CardBatchReplaceSchema = v.object({
  cards: v.pipe(
    v.array(CardBatchReplaceEntrySchema),
    v.description('The cards that need to be replaced.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type CardBatchReplaceSchema = v.InferOutput<typeof CardBatchReplaceSchema>

export const CardBatchReplaceCreateSchema = v.partial(
  v.object({
    updated_card_ids: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the cards that have been replaced.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardBatchReplaceCreateSchema = v.InferOutput<typeof CardBatchReplaceCreateSchema>

export const CardCreditSchema = v.object({
  first_line: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The first line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  second_line: v.pipe(
    v.string(),
    v.description(
      'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  name_on_card: v.pipe(
    v.string(),
    v.description(
      "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  preferred_name_on_card: v.optional(
    v.pipe(
      v.string(),
      v.description("The user's preferred name that can be put on the card."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  alias: v.optional(
    v.pipe(
      PointerSchema,
      v.description(
        'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description('The type of card to order. Can be MASTERCARD.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  product_type: v.pipe(
    v.string(),
    v.description('The product type of the card to order.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  pin_code_assignment: v.optional(
    v.pipe(
      v.array(CardPinAssignmentSchema),
      v.description('Array of Types, PINs, account IDs assigned to the card.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  monetary_account_id_fallback: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  order_status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type CardCreditSchema = v.InferOutput<typeof CardCreditSchema>

export const CardCreditCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardCreditCreateSchema = v.InferOutput<typeof CardCreditCreateSchema>

export const CardDebitSchema = v.object({
  second_line: v.pipe(
    v.string(),
    v.description(
      'The second line of text on the card, used as name/description for it. It can contain at most 17 characters and it can be empty.',
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  name_on_card: v.pipe(
    v.string(),
    v.description(
      "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  preferred_name_on_card: v.optional(
    v.pipe(
      v.string(),
      v.description("The user's preferred name that can be put on the card."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  alias: v.optional(
    v.pipe(
      PointerSchema,
      v.description(
        'The pointer to the monetary account that will be connected at first with the card. Its IBAN code is also the one that will be printed on the card itself. The pointer must be of type IBAN.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  type: v.pipe(
    v.string(),
    v.description('The type of card to order. Can be MAESTRO or MASTERCARD.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  product_type: v.pipe(
    v.string(),
    v.description('The product type of the card to order.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  pin_code_assignment: v.optional(
    v.pipe(
      v.array(CardPinAssignmentSchema),
      v.description('Array of Types, PINs, account IDs assigned to the card.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  monetary_account_id_fallback: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  order_status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The order status of this card. Can be CARD_REQUEST_PENDING or VIRTUAL_DELIVERY.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type CardDebitSchema = v.InferOutput<typeof CardDebitSchema>

export const CardDebitCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardDebitCreateSchema = v.InferOutput<typeof CardDebitCreateSchema>

export const CardGeneratedCvc2Schema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('The type of generated cvc2. Can be STATIC or GENERATED.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type CardGeneratedCvc2Schema = v.InferOutput<typeof CardGeneratedCvc2Schema>

export const CardGeneratedCvc2CreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardGeneratedCvc2CreateSchema = v.InferOutput<typeof CardGeneratedCvc2CreateSchema>

export const CardGeneratedCvc2ListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the cvc code.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the cvc code's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the cvc code's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of generated cvc2. Can be STATIC or GENERATED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    cvc2: v.pipe(
      v.string(),
      v.description('The cvc2 code.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    expiry_time: v.pipe(
      v.string(),
      v.description('Expiry time of the cvc2.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardGeneratedCvc2ListingSchema = v.InferOutput<typeof CardGeneratedCvc2ListingSchema>

export const CardGeneratedCvc2ReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the cvc code.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the cvc code's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the cvc code's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of generated cvc2. Can be STATIC or GENERATED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    cvc2: v.pipe(
      v.string(),
      v.description('The cvc2 code.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the cvc2. Can be AVAILABLE, USED, EXPIRED, BLOCKED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    expiry_time: v.pipe(
      v.string(),
      v.description('Expiry time of the cvc2.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardGeneratedCvc2ReadSchema = v.InferOutput<typeof CardGeneratedCvc2ReadSchema>

export const CardGeneratedCvc2UpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardGeneratedCvc2UpdateSchema = v.InferOutput<typeof CardGeneratedCvc2UpdateSchema>

export const IssuerSchema = v.partial(
  v.object({
    bic: v.pipe(
      v.string(),
      v.description('The BIC code.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the bank.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type IssuerSchema = v.InferOutput<typeof IssuerSchema>

export const MonetaryAccountProfileFillSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status of the profile.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    balance_preferred: v.pipe(
      AmountSchema,
      v.description('The goal balance.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    balance_threshold_low: v.pipe(
      AmountSchema,
      v.description('The low threshold balance.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    issuer: v.pipe(
      IssuerSchema,
      v.description('The bank the fill is supposed to happen from, with BIC and bank name.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountProfileFillSchema = v.InferOutput<
  typeof MonetaryAccountProfileFillSchema
>

export const MonetaryAccountProfileDrainSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status of the profile.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    balance_preferred: v.pipe(
      AmountSchema,
      v.description('The goal balance.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    balance_threshold_high: v.pipe(
      AmountSchema,
      v.description('The high threshold balance.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    savings_account_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The savings monetary account.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountProfileDrainSchema = v.InferOutput<
  typeof MonetaryAccountProfileDrainSchema
>

export const MonetaryAccountProfileSchema = v.partial(
  v.object({
    profile_fill: v.pipe(
      MonetaryAccountProfileFillSchema,
      v.description('The profile settings for triggering the fill of a monetary account.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    profile_drain: v.pipe(
      MonetaryAccountProfileDrainSchema,
      v.description('The profile settings for moving excesses to a savings account'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountProfileSchema = v.InferOutput<typeof MonetaryAccountProfileSchema>

export const MonetaryAccountSettingSchema = v.partial(
  v.object({
    color: v.pipe(
      v.string(),
      v.description('The color chosen for the MonetaryAccount.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    icon: v.pipe(
      v.string(),
      v.description('The icon chosen for the MonetaryAccount.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    default_avatar_status: v.pipe(
      v.string(),
      v.description(
        'The status of the avatar. Can be either AVATAR_DEFAULT, AVATAR_CUSTOM or AVATAR_UNDETERMINED.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    restriction_chat: v.pipe(
      v.string(),
      v.description('The chat restriction. Possible values are ALLOW_INCOMING or BLOCK_INCOMING'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    sdd_expiration_action: v.pipe(
      v.string(),
      v.description(
        'The preference for this monetary account on whether to automatically accept or reject expiring SDDs.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountSettingSchema = v.InferOutput<typeof MonetaryAccountSettingSchema>

export const MonetaryAccountBudgetSchema = v.object({
  all_category: v.pipe(
    v.array(v.string()),
    v.description('DEPRECATED. The list of categories on which the user wants to set the budget.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  amount: v.pipe(
    AmountSchema,
    v.description('DEPRECATED. The amount for the budget.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  recurrence_type: v.pipe(
    v.string(),
    v.description('DEPRECATED. The recurrence type for the automatic top-up.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  monetary_account_source_funding_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      "DEPRECATED. The monetary account's ID from/to which the missing/exceeding funds will be transferred.",
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  payment_day_of_month: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('DEPRECATED. The day of the month for the automatic top-up.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type MonetaryAccountBudgetSchema = v.InferOutput<typeof MonetaryAccountBudgetSchema>

export const ShareDetailPaymentSchema = v.partial(
  v.object({
    make_payments: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the invited user will be able to make payments from the shared account.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    make_draft_payments: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the invited user will be able to make draft payments from the shared account.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    view_balance: v.pipe(
      v.boolean(),
      v.description('If set to true, the invited user will be able to view the account balance.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    view_old_events: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the invited user will be able to view events from before the share was active.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    view_new_events: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the invited user will be able to view events starting from the time the share became active.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type ShareDetailPaymentSchema = v.InferOutput<typeof ShareDetailPaymentSchema>

export const ShareDetailReadOnlySchema = v.partial(
  v.object({
    view_balance: v.pipe(
      v.boolean(),
      v.description('If set to true, the invited user will be able to view the account balance.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    view_old_events: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the invited user will be able to view events from before the share was active.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    view_new_events: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the invited user will be able to view events starting from the time the share became active.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type ShareDetailReadOnlySchema = v.InferOutput<typeof ShareDetailReadOnlySchema>

export const ShareDetailDraftPaymentSchema = v.partial(
  v.object({
    make_draft_payments: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the invited user will be able to make draft payments from the shared account.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    view_balance: v.pipe(
      v.boolean(),
      v.description('If set to true, the invited user will be able to view the account balance.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    view_old_events: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the invited user will be able to view events from before the share was active.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    view_new_events: v.pipe(
      v.boolean(),
      v.description(
        'If set to true, the invited user will be able to view events starting from the time the share became active.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type ShareDetailDraftPaymentSchema = v.InferOutput<typeof ShareDetailDraftPaymentSchema>

export const ShareDetailSchema = v.partial(
  v.object({
    payment: v.pipe(
      ShareDetailPaymentSchema,
      v.description(
        "The share details for a payment share. In the response 'payment' is replaced by 'ShareDetailPayment'.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    read_only: v.pipe(
      ShareDetailReadOnlySchema,
      v.description(
        "The share details for viewing a share. In the response 'read_only' is replaced by 'ShareDetailReadOnly'.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    draft_payment: v.pipe(
      ShareDetailDraftPaymentSchema,
      v.description(
        "The share details for a draft payment share. In the response 'draft_payment' is replaced by 'ShareDetailDraftPayment'.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type ShareDetailSchema = v.InferOutput<typeof ShareDetailSchema>

export const CompanyEmployeeSettingAdyenCardTransactionSchema = v.object({
  pointer_counter_user: v.pipe(
    PointerSchema,
    v.description('The pointer to the employee for which you want to create a card.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description('Whether the user is allowed to use Tap to Pay.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  monetary_account_payout_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The ID of the monetary account where Tap to Pay transactions should be paid out to.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
})

export type CompanyEmployeeSettingAdyenCardTransactionSchema = v.InferOutput<
  typeof CompanyEmployeeSettingAdyenCardTransactionSchema
>

export const CompanyEmployeeCardSchema = v.object({
  pointer_counter_user: v.pipe(
    PointerSchema,
    v.description('The pointer to the employee for which you want to create a card.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  pointer_monetary_account: v.pipe(
    PointerSchema,
    v.description(
      'The pointer to the monetary account that will be connected at first with the card.',
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  type: v.pipe(
    v.string(),
    v.description('The type of card to order.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  product_type: v.pipe(
    v.string(),
    v.description('The product type of the card to order.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  company_name_on_card: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the company that should be displayed on the card.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  employee_name_on_card: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the employee that should be displayed on the card.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  employee_preferred_name_on_card: v.optional(
    v.pipe(
      v.string(),
      v.description("The user's preferred name as it will be on the card."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  amount_limit_monthly: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The monthly spending limit for this employee on the card.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description('The status of the employee card.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  card: v.optional(
    v.pipe(
      CardSchema,
      v.description('The actual card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  amount_spent_monthly: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The monthly spend for this employee on the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  number_of_company_employee_card_receipt_pending: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of transactions that still need a receipt.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
})

export type CompanyEmployeeCardSchema = v.InferOutput<typeof CompanyEmployeeCardSchema>

export const RelationUserSchema = v.partial(
  v.object({
    user_id: v.pipe(
      v.string(),
      v.description("The user's ID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_user_id: v.pipe(
      v.string(),
      v.description("The counter user's ID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user: v.pipe(
      LabelUserSchema,
      v.description("The user's label."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_label_user: v.pipe(
      LabelUserSchema,
      v.description("The counter user's label."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    relationship: v.pipe(
      v.string(),
      v.description('The requested relation type.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description("The request's status, only for UPDATE."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_status: v.pipe(
      v.string(),
      v.description('The account status of a user'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_user_status: v.pipe(
      v.string(),
      v.description('The account status of a user'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    company_employee_setting_adyen_card_transaction: v.pipe(
      CompanyEmployeeSettingAdyenCardTransactionSchema,
      v.description('Tap to Pay settings for the company employee.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_company_employee_card: v.pipe(
      v.array(CompanyEmployeeCardSchema),
      v.description('Cards accessible by the company employee'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RelationUserSchema = v.InferOutput<typeof RelationUserSchema>

export const ShareInviteMonetaryAccountResponseSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    card_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The card to link to the shared monetary account. Used only if share_detail is ShareDetailCardPayment.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the ShareInviteBankResponse.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp of the ShareInviteBankResponse creation.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp of the ShareInviteBankResponse last update.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account and user who created the share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_cancelled: v.pipe(
      LabelUserSchema,
      v.description('The user who cancelled the share if it has been revoked or rejected.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    draft_share_invite_bank_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the draft share invite bank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    share_detail: v.pipe(
      ShareDetailSchema,
      v.description('The share details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    access_type: v.pipe(
      v.string(),
      v.description(
        'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    relation_user: v.pipe(
      RelationUserSchema,
      v.description('All of the relation users towards this MA.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    share_type: v.pipe(
      v.string(),
      v.description('The share type, either STANDARD or MUTUAL.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    start_date: v.pipe(
      v.string(),
      v.description('The start date of this share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    end_date: v.pipe(
      v.string(),
      v.description('The expiration date of this share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description of this share. It is basically the monetary account description.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ShareInviteMonetaryAccountResponseSchema = v.InferOutput<
  typeof ShareInviteMonetaryAccountResponseSchema
>

export const FulfillmentSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('Type of the information fulfillment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description('The reason why this fulfillment is requested.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason_translated: v.pipe(
      v.string(),
      v.description('The translated reason why this fulfillment is requested.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('Status of this fulfillment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_mandatory: v.pipe(
      v.string(),
      v.description('Time when the information fulfillment becomes mandatory.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The user id this fulfillment is required for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_status_allowed: v.pipe(
      v.array(v.string()),
      v.description('The allowed statusses for this fulfillment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type FulfillmentSchema = v.InferOutput<typeof FulfillmentSchema>

export const CoOwnerSchema = v.partial(
  v.object({
    alias: v.pipe(
      LabelUserSchema,
      v.description('The Alias of the co-owner.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('Can be: ACCEPTED, REJECTED, PENDING or REVOKED'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CoOwnerSchema = v.InferOutput<typeof CoOwnerSchema>

export const CoOwnerInviteResponseSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description(
        "The status of the invite. Can be PENDING, REVOKED (the user deletes the share inquiry before it's accepted) or ACCEPTED",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account and user who get the invite for the joint account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account and user who created the joint account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the monetaryAccount'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_type: v.pipe(
      v.string(),
      v.description('The extension type of the monetaryAccount'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    freeze_status: v.pipe(
      v.string(),
      v.description('The freeze_status of the invite.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_freeze_user: v.pipe(
      LabelUserSchema,
      v.description('The label of the user that froze the coowner invite (if frozen).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_co_owner: v.pipe(
      v.array(CoOwnerSchema),
      v.description('The users the account will be joint with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CoOwnerInviteResponseSchema = v.InferOutput<typeof CoOwnerInviteResponseSchema>

export const OpenBankingProviderBankSchema = v.partial(
  v.object({
    account_information_service_status: v.pipe(
      v.string(),
      v.description('Whether we support Open Banking budgeting using the bank provider.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    payment_information_service_status: v.pipe(
      v.string(),
      v.description('Whether we support top ups using the bank provider.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the bank provider.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    aiia_provider_id: v.pipe(
      v.string(),
      v.description('The external identifier for this bank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    country: v.pipe(
      v.string(),
      v.description('Country of provider'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_payment_method_allowed_sepa: v.pipe(
      v.array(v.string()),
      v.description('All payment methods allowed for Sepa payments.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_payment_method_allowed_domestic: v.pipe(
      v.array(v.string()),
      v.description('All payment methods allowed for Domestic payments.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    audience_business_status: v.pipe(
      v.boolean(),
      v.description('Whether business banking is supported by the provider.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    audience_private_status: v.pipe(
      v.boolean(),
      v.description('Whether personal banking is supported by the provider.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The avatar of the bank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type OpenBankingProviderBankSchema = v.InferOutput<typeof OpenBankingProviderBankSchema>

export const OpenBankingAccountSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status of this account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    iban: v.pipe(
      v.string(),
      v.description('The iban of this account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_synced_last: v.pipe(
      v.string(),
      v.description(
        'The timestamp of the last time the account was synced with our open banking partner.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    provider_bank: v.pipe(
      OpenBankingProviderBankSchema,
      v.description('The bank provider the account comes from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance_booked: v.pipe(
      AmountSchema,
      v.description('The booked balance of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance_available: v.pipe(
      AmountSchema,
      v.description('The available balance of the account, if provided by the other bank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type OpenBankingAccountSchema = v.InferOutput<typeof OpenBankingAccountSchema>

export const MonetaryAccountLightSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountLight as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountLight. Defaults to 'bunq account'."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountLight. Defaults to 1000 EUR. Currency must match the MonetaryAccountLight's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    avatar_uuid: v.pipe(
      v.string(),
      v.description('The UUID of the Avatar of the MonetaryAccountLight.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountLight. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountLight providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountLight.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountLight.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountLight's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountLight's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountLight.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountLight.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountLight.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountLight's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountLight.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance_maximum: v.pipe(
      AmountSchema,
      v.description('The maximum balance Amount of the MonetaryAccountLight.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    budget_month_used: v.pipe(
      AmountSchema,
      v.description('The amount of the monthly budget used.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    budget_month_maximum: v.pipe(
      AmountSchema,
      v.description('The total amount of the monthly budget.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    budget_year_used: v.pipe(
      AmountSchema,
      v.description('The amount of the yearly budget used.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    budget_year_maximum: v.pipe(
      AmountSchema,
      v.description('The total amount of the yearly budget.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    budget_withdrawal_year_used: v.pipe(
      AmountSchema,
      v.description('The amount of the yearly withdrawal budget used.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    budget_withdrawal_year_maximum: v.pipe(
      AmountSchema,
      v.description('The total amount of the yearly withdrawal budget.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountLightSchema = v.InferOutput<typeof MonetaryAccountLightSchema>

export const MonetaryAccountBankSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountBank. Defaults to 'bunq account'."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    avatar_uuid: v.pipe(
      v.string(),
      v.description('The UUID of the Avatar of the MonetaryAccountBank.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The legal name of the user / company using this monetary account.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountBank.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    country_iban: v.pipe(
      v.string(),
      v.description('The country of the monetary account IBAN.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountBank's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountBank's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    overdraft_limit: v.pipe(
      AmountSchema,
      v.description("The maximum Amount the MonetaryAccountBank can be 'in the red'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountBank's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountBankSchema = v.InferOutput<typeof MonetaryAccountBankSchema>

export const MonetaryAccountExternalSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    service: v.pipe(
      v.string(),
      v.description('The external service the Monetary Account is connected with.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountExternal. Defaults to 'bunq account'."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    avatar_uuid: v.pipe(
      v.string(),
      v.description('The UUID of the Avatar of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The legal name of the user / company using this monetary account.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountExternal's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountExternal's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    overdraft_limit: v.pipe(
      AmountSchema,
      v.description("The maximum Amount the MonetaryAccountExternal can be 'in the red'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountExternal's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    open_banking_account: v.pipe(
      OpenBankingAccountSchema,
      v.description('The open banking account for information about the external account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountExternalSchema = v.InferOutput<typeof MonetaryAccountExternalSchema>

export const MonetaryAccountInvestmentSchema = v.object({
  currency: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountInvestment as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  provider: v.pipe(
    v.string(),
    v.description('The provider of the investment service.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The description of the MonetaryAccountInvestment. Defaults to 'bunq account'.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  daily_limit: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountInvestment. Defaults to 1000 EUR. Currency must match the MonetaryAccountInvestment's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  avatar_uuid: v.optional(
    v.pipe(
      v.string(),
      v.description('The UUID of the Avatar of the MonetaryAccountInvestment.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountInvestment. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  sub_status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountInvestment providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  reason: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountInvestment, can only be OTHER.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  reason_description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountInvestment. Can be any user provided message.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  display_name: v.optional(
    v.pipe(
      v.string(),
      v.description('The legal name of the user / company using this monetary account.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  setting: v.optional(
    v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountInvestment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  birdee_investment_portfolio: v.optional(
    v.pipe(
      BirdeeInvestmentPortfolioSchema,
      v.description('The Birdee investment portfolio.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  monetary_account_deposit_initial_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the MA to be used for the initial deposit to the investment account.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  amount_deposit_initial: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The amount to be transferred to the investment account as the initial deposit.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountInvestment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  created: v.optional(
    v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountInvestment's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  updated: v.optional(
    v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountInvestment's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  avatar: v.optional(
    v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountInvestment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  balance: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountInvestment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  alias: v.optional(
    v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountInvestment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  public_uuid: v.optional(
    v.pipe(
      v.string(),
      v.description("The MonetaryAccountInvestment's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountInvestment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  monetary_account_profile: v.optional(
    v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  all_auto_save_id: v.optional(
    v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
})

export type MonetaryAccountInvestmentSchema = v.InferOutput<typeof MonetaryAccountInvestmentSchema>

export const MonetaryAccountJointSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountJoint. Defaults to 'bunq account'."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    overdraft_limit: v.pipe(
      AmountSchema,
      v.description("The maximum Amount the MonetaryAccountJoint can be 'in the red'."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountJoint.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    avatar_uuid: v.pipe(
      v.string(),
      v.description('The UUID of the Avatar of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    all_co_owner: v.pipe(
      v.array(CoOwnerSchema),
      v.description('The users the account will be joint with.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountJoint's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountJoint's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountJoint's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountJointSchema = v.InferOutput<typeof MonetaryAccountJointSchema>

export const MonetaryAccountSavingsSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountSavings. Defaults to 'bunq account'."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    avatar_uuid: v.pipe(
      v.string(),
      v.description('The UUID of the Avatar of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    all_co_owner: v.pipe(
      v.array(CoOwnerSchema),
      v.description('The users the account will be joint with.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    savings_goal: v.pipe(
      AmountSchema,
      v.description('The Savings Goal set for this MonetaryAccountSavings.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountSavings's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountSavings's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountSavings's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    savings_goal_progress: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    number_of_payment_remaining: v.pipe(
      v.string(),
      v.description('The number of payments that can be made from this savings account'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountSavingsSchema = v.InferOutput<typeof MonetaryAccountSavingsSchema>

export const MonetaryAccountSwitchServiceSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the monetary account's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description for the bank account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description('The sub-status of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountSwitchServiceSchema = v.InferOutput<
  typeof MonetaryAccountSwitchServiceSchema
>

export const MonetaryAccountExternalSavingsSchema = v.object({
  currency: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  service: v.pipe(
    v.string(),
    v.description('The service the MonetaryAccountExternalSavings is connected with.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  daily_limit: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  avatar_uuid: v.optional(
    v.pipe(
      v.string(),
      v.description('The UUID of the Avatar of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  sub_status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  reason: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  reason_description: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  display_name: v.optional(
    v.pipe(
      v.string(),
      v.description('The legal name of the user / company using this monetary account.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  setting: v.optional(
    v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  savings_goal: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The Savings Goal set for this MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  created: v.optional(
    v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountExternalSavings's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  updated: v.optional(
    v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountExternalSavings's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  avatar: v.optional(
    v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  balance: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  alias: v.optional(
    v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  public_uuid: v.optional(
    v.pipe(
      v.string(),
      v.description("The MonetaryAccountExternalSavings's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  user_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  monetary_account_profile: v.optional(
    v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  all_auto_save_id: v.optional(
    v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  savings_goal_progress: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  number_of_payment_remaining: v.optional(
    v.pipe(
      v.string(),
      v.description('The number of payments that can be made from this savings account'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
})

export type MonetaryAccountExternalSavingsSchema = v.InferOutput<
  typeof MonetaryAccountExternalSavingsSchema
>

export const MonetaryAccountCardSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountCard's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountCard's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description('The daily spending limit Amount of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    overdraft_limit: v.pipe(
      AmountSchema,
      v.description("The maximum Amount the MonetaryAccountCard can be 'in the red'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance_real: v.pipe(
      AmountSchema,
      v.description('The current real balance Amount of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountCard's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountCardSchema = v.InferOutput<typeof MonetaryAccountCardSchema>

export const MonetaryAccountSchema = v.partial(
  v.object({
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The aliases for the MonetaryAccount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance amount of the MonetaryAccount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      v.array(MonetaryAccountProfileSchema),
      v.description('The profiles of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    budget: v.pipe(
      v.array(MonetaryAccountBudgetSchema),
      v.description('The budgets of the MonetaryAccount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description('The reason for voluntarily cancelling (closing) the MonetaryAccount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccount. Can be any user provided message.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    share: v.pipe(
      ShareInviteMonetaryAccountResponseSchema,
      v.description(
        'The ShareInviteBankResponse when the MonetaryAccount is accessed by the User via a share/connect.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    fulfillments: v.pipe(
      v.array(FulfillmentSchema),
      v.description('The fulfillments for this MonetaryAccount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    relation_user: v.pipe(
      RelationUserSchema,
      v.description(
        'The RelationUser when the MonetaryAccount is accessed by the User via a share/connect.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_co_owner: v.pipe(
      v.array(CoOwnerSchema),
      v.description('The users the account will be joint with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    co_owner_invite: v.pipe(
      CoOwnerInviteResponseSchema,
      v.description(
        'The CoOwnerInvite when the MonetaryAccount is accessed by the User via a CoOwnerInvite.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    open_banking_account: v.pipe(
      OpenBankingAccountSchema,
      v.description('The open banking account for information about the external account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    birdee_investment_portfolio: v.pipe(
      BirdeeInvestmentPortfolioSchema,
      v.description('The Birdee investment portfolio.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountLight: v.pipe(
      MonetaryAccountLightSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountBank: v.pipe(
      MonetaryAccountBankSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountExternal: v.pipe(
      MonetaryAccountExternalSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountInvestment: v.pipe(
      MonetaryAccountInvestmentSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountJoint: v.pipe(
      MonetaryAccountJointSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountSavings: v.pipe(
      MonetaryAccountSavingsSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountSwitchService: v.pipe(
      MonetaryAccountSwitchServiceSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountExternalSavings: v.pipe(
      MonetaryAccountExternalSavingsSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountCard: v.pipe(
      MonetaryAccountCardSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountSchema = v.InferOutput<typeof MonetaryAccountSchema>

export const CardReplacementSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status of the CardReplacement.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    address_main: v.pipe(
      AddressSchema,
      v.description("The user's main address."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    address_postal: v.pipe(
      AddressSchema,
      v.description("The user's postal address."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    card_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The original card that belongs to the CardReplacement.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_new_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The new card that replaces the original card in the CardReplacement.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardReplacementSchema = v.InferOutput<typeof CardReplacementSchema>

export const CardListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the card's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the card's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description('The public UUID of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('DEPRECATED. ID of the user who is owner of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_owner_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the user who is owner of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_holder_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the user who is holder of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the card. Can be MAESTRO, MASTERCARD.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_type: v.pipe(
      v.string(),
      v.description('The sub-type of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    product_type: v.pipe(
      v.string(),
      v.description('The product type of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    product_sub_type: v.pipe(
      v.string(),
      v.description('The product sub-type of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    first_line: v.pipe(
      v.string(),
      v.description('The first line of text on the card'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    second_line: v.pipe(
      v.string(),
      v.description('The second line of text on the card'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description('The sub-status of the card. Can be NONE or REPLACED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    order_status: v.pipe(
      v.string(),
      v.description(
        'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    expiry_date: v.pipe(
      v.string(),
      v.description('Expiry date of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    name_on_card: v.pipe(
      v.string(),
      v.description("The user's name on the card."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    preferred_name_on_card: v.pipe(
      v.string(),
      v.description("The user's preferred name on the card."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    primary_account_numbers: v.pipe(
      v.array(CardPrimaryAccountNumberSchema),
      v.description('Array of PANs and their attributes.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_account_reference: v.pipe(
      v.string(),
      v.description('The payment account reference number associated with the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_limit: v.pipe(
      AmountSchema,
      v.description('The spending limit for the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_limit_atm: v.pipe(
      AmountSchema,
      v.description('The ATM spending limit for the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    country_permission: v.pipe(
      v.array(CardCountryPermissionSchema),
      v.description('The countries for which to grant (temporary) permissions to use the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_monetary_account_ordered: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The monetary account this card was ordered on and the label user that owns the card.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_monetary_account_current: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The monetary account that this card is currently linked to and the label user viewing it.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account: v.pipe(
      MonetaryAccountSchema,
      v.description('Current monetary account (only for prepaid credit cards).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pin_code_assignment: v.pipe(
      v.array(CardPinAssignmentSchema),
      v.description('Array of Types, PINs, account IDs assigned to the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id_fallback: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        'The country that is domestic to the card. Defaults to country of residence of user.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_shipment_tracking_url: v.pipe(
      v.string(),
      v.description('A tracking link provided by our shipment provider.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    is_card_eligible_for_free_replacement: v.pipe(
      v.boolean(),
      v.description('Whether this card is eligible for a free replacement.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_replacement: v.pipe(
      CardReplacementSchema,
      v.description('The card replacement for this card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_generated_cvc2: v.pipe(
      CardGeneratedCvc2Schema,
      v.description('The generated CVC2 code for this card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    is_limited_edition: v.pipe(
      v.boolean(),
      v.description('Whether this card is a limited edition metal card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_metal_member_since_date: v.pipe(
      v.string(),
      v.description('The date for the member since field on the black metal card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    company_employee_card: v.pipe(
      CompanyEmployeeCardSchema,
      v.description('Details of this card belonging to a company, if applicable.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardListingSchema = v.InferOutput<typeof CardListingSchema>

export const CardNameListingSchema = v.partial(
  v.object({
    possible_card_name_array: v.pipe(
      v.array(v.string()),
      v.description(
        "All possible variations (of suitable length) of user's legal name for the debit card.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardNameListingSchema = v.InferOutput<typeof CardNameListingSchema>

export const CardReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the card's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the card's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description('The public UUID of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('DEPRECATED. ID of the user who is owner of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_owner_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the user who is owner of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_holder_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the user who is holder of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the card. Can be MAESTRO, MASTERCARD.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_type: v.pipe(
      v.string(),
      v.description('The sub-type of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    product_type: v.pipe(
      v.string(),
      v.description('The product type of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    product_sub_type: v.pipe(
      v.string(),
      v.description('The product sub-type of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    first_line: v.pipe(
      v.string(),
      v.description('The first line of text on the card'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    second_line: v.pipe(
      v.string(),
      v.description('The second line of text on the card'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status to set for the card. Can be ACTIVE, DEACTIVATED, LOST, STOLEN, CANCELLED, EXPIRED or PIN_TRIES_EXCEEDED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description('The sub-status of the card. Can be NONE or REPLACED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    order_status: v.pipe(
      v.string(),
      v.description(
        'The order status of the card. Can be NEW_CARD_REQUEST_RECEIVED, CARD_REQUEST_PENDING, SENT_FOR_PRODUCTION, ACCEPTED_FOR_PRODUCTION, DELIVERED_TO_CUSTOMER, CARD_UPDATE_REQUESTED, CARD_UPDATE_PENDING, CARD_UPDATE_SENT, CARD_UPDATE_ACCEPTED, VIRTUAL_DELIVERY, NEW_CARD_REQUEST_PENDING_USER_APPROVAL, SENT_FOR_DELIVERY or NEW_CARD_REQUEST_CANCELLED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    expiry_date: v.pipe(
      v.string(),
      v.description('Expiry date of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    name_on_card: v.pipe(
      v.string(),
      v.description("The user's name on the card."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    preferred_name_on_card: v.pipe(
      v.string(),
      v.description("The user's preferred name on the card."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    primary_account_numbers: v.pipe(
      v.array(CardPrimaryAccountNumberSchema),
      v.description('Array of PANs and their attributes.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_account_reference: v.pipe(
      v.string(),
      v.description('The payment account reference number associated with the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_limit: v.pipe(
      AmountSchema,
      v.description('The spending limit for the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_limit_atm: v.pipe(
      AmountSchema,
      v.description('The ATM spending limit for the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    country_permission: v.pipe(
      v.array(CardCountryPermissionSchema),
      v.description('The countries for which to grant (temporary) permissions to use the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_monetary_account_ordered: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The monetary account this card was ordered on and the label user that owns the card.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_monetary_account_current: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The monetary account that this card is currently linked to and the label user viewing it.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account: v.pipe(
      MonetaryAccountSchema,
      v.description('Current monetary account (only for prepaid credit cards).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pin_code_assignment: v.pipe(
      v.array(CardPinAssignmentSchema),
      v.description('Array of Types, PINs, account IDs assigned to the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id_fallback: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'ID of the MA to be used as fallback for this card if insufficient balance. Fallback account is removed if not supplied.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    country: v.pipe(
      v.string(),
      v.description(
        'The country that is domestic to the card. Defaults to country of residence of user.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_shipment_tracking_url: v.pipe(
      v.string(),
      v.description('A tracking link provided by our shipment provider.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    is_card_eligible_for_free_replacement: v.pipe(
      v.boolean(),
      v.description('Whether this card is eligible for a free replacement.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_replacement: v.pipe(
      CardReplacementSchema,
      v.description('The card replacement for this card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_generated_cvc2: v.pipe(
      CardGeneratedCvc2Schema,
      v.description('The generated CVC2 code for this card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    is_limited_edition: v.pipe(
      v.boolean(),
      v.description('Whether this card is a limited edition metal card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_metal_member_since_date: v.pipe(
      v.string(),
      v.description('The date for the member since field on the black metal card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    company_employee_card: v.pipe(
      CompanyEmployeeCardSchema,
      v.description('Details of this card belonging to a company, if applicable.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardReadSchema = v.InferOutput<typeof CardReadSchema>

export const CardReplaceSchema = v.partial(
  v.object({
    name_on_card: v.pipe(
      v.string(),
      v.description(
        "The user's name as it will be on the card. Check 'card-name' for the available card names for a user.",
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    preferred_name_on_card: v.pipe(
      v.string(),
      v.description("The user's preferred name that can be put on the card."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    pin_code_assignment: v.pipe(
      v.array(CardPinAssignmentSchema),
      v.description('Array of Types, PINs, account IDs assigned to the card.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    second_line: v.pipe(
      v.string(),
      v.description('The second line on the card.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
)

export type CardReplaceSchema = v.InferOutput<typeof CardReplaceSchema>

export const CardReplaceCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardReplaceCreateSchema = v.InferOutput<typeof CardReplaceCreateSchema>

export const CardUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CardUpdateSchema = v.InferOutput<typeof CardUpdateSchema>

export const PartnerPromotionCashbackSchema = v.partial(
  v.object({
    public_uuid: v.pipe(
      v.string(),
      v.description('The public UUID of the cashback promotion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the cashback promotion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    promotion_code: v.pipe(
      v.string(),
      v.description(
        'The promotion code used in signup to indicate the partner that referred the user.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_cashback_per_transaction_maximum: v.pipe(
      AmountSchema,
      v.description(
        'The amount of cashback per transaction, will not be higher than the amount of the transaction.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    number_of_transaction_maximum: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The maximum number of transactions that can be made.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_transaction_minimum: v.pipe(
      AmountSchema,
      v.description('The minimum amount of a transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    url_together: v.pipe(
      v.string(),
      v.description('The URL to the Together page with FAQs about this promotion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    deeplink: v.pipe(
      v.string(),
      v.description('The deeplink to the cashback promotion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    partner_name: v.pipe(
      v.string(),
      v.description('The name of the partner.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    partner_avatar: v.pipe(
      AvatarSchema,
      v.description('The avatar of the partner.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    promotion_title_short: v.pipe(
      v.array(v.string()),
      v.description('The short title of the promotion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    promotion_title_long: v.pipe(
      v.array(v.string()),
      v.description('The long title of the promotion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    promotion_description: v.pipe(
      v.array(v.string()),
      v.description('The description of the promotion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PartnerPromotionCashbackSchema = v.InferOutput<typeof PartnerPromotionCashbackSchema>

export const UserPartnerPromotionCashbackSchema = v.object({
  promotion_code: v.pipe(
    v.string(),
    v.description(
      'The promotion code used in signup to indicate the partner that referred the user.',
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description('The status of the user partner promotion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  number_of_transaction_remaining: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of transactions that are still eligible for this promotion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  partner_promotion: v.optional(
    v.pipe(
      PartnerPromotionCashbackSchema,
      v.description('The promotion that the user signed up with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
})

export type UserPartnerPromotionCashbackSchema = v.InferOutput<
  typeof UserPartnerPromotionCashbackSchema
>

export const CashbackPayoutItemSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status of the cashback payout item.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('The amount of cashback earned.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rate_applied: v.pipe(
      v.string(),
      v.description('The cashback rate.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    transaction_category: v.pipe(
      AdditionalTransactionInformationCategorySchema,
      v.description('The transaction category that this cashback is for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_partner_promotion: v.pipe(
      UserPartnerPromotionCashbackSchema,
      v.description('The partner promotion that this cashback is for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CashbackPayoutItemSchema = v.InferOutput<typeof CashbackPayoutItemSchema>

export const CertificateSchema = v.partial(
  v.object({
    certificate: v.pipe(
      v.string(),
      v.description('A single certificate in the chain in .PEM format.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type CertificateSchema = v.InferOutput<typeof CertificateSchema>

export const CertificatePinnedSchema = v.object({
  certificate_chain: v.pipe(
    v.array(CertificateSchema),
    v.description('The certificate chain in .PEM format.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
})

export type CertificatePinnedSchema = v.InferOutput<typeof CertificatePinnedSchema>

export const CertificatePinnedCreateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id generated for the pinned certificate chain.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CertificatePinnedCreateSchema = v.InferOutput<typeof CertificatePinnedCreateSchema>

export const CertificatePinnedDeleteSchema = v.object({})

export type CertificatePinnedDeleteSchema = v.InferOutput<typeof CertificatePinnedDeleteSchema>

export const CertificatePinnedListingSchema = v.partial(
  v.object({
    certificate_chain: v.pipe(
      v.string(),
      v.description(
        'The certificate chain in .PEM format. Certificates are glued with newline characters.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id generated for the pinned certificate chain.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CertificatePinnedListingSchema = v.InferOutput<typeof CertificatePinnedListingSchema>

export const CertificatePinnedReadSchema = v.partial(
  v.object({
    certificate_chain: v.pipe(
      v.string(),
      v.description(
        'The certificate chain in .PEM format. Certificates are glued with newline characters.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id generated for the pinned certificate chain.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CertificatePinnedReadSchema = v.InferOutput<typeof CertificatePinnedReadSchema>

export const UboSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the ultimate beneficiary owner.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    date_of_birth: v.pipe(
      v.string(),
      v.description('The date of birth of the ultimate beneficiary owner.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    nationality: v.pipe(
      v.string(),
      v.description('The nationality of the ultimate beneficiary owner.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type UboSchema = v.InferOutput<typeof UboSchema>

export const CompanyVatNumberSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('The VAT identification number type.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    country: v.pipe(
      v.string(),
      v.description('The country of the VAT identification number.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    value: v.pipe(
      v.string(),
      v.description('The VAT identification number number.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type CompanyVatNumberSchema = v.InferOutput<typeof CompanyVatNumberSchema>

export const CompanySchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('The company name.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  address_main: v.pipe(
    AddressSchema,
    v.description("The company's main address."),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  address_postal: v.pipe(
    AddressSchema,
    v.description("The company's postal address."),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  country: v.pipe(
    v.string(),
    v.description('The country where the company is registered.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  ubo: v.optional(
    v.pipe(
      v.array(UboSchema),
      v.description(
        "The names and birth dates of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  chamber_of_commerce_number: v.optional(
    v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  legal_form: v.pipe(
    v.string(),
    v.description("The company's legal form."),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  subscription_type: v.pipe(
    v.string(),
    v.description('The subscription type for the company.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  avatar_uuid: v.optional(
    v.pipe(
      v.string(),
      v.description("The public UUID of the company's avatar."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  vat_number: v.optional(
    v.pipe(
      CompanyVatNumberSchema,
      v.description('DEPRECATED All the vat numbers of the company'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  vat_numbers: v.optional(
    v.pipe(
      v.array(CompanyVatNumberSchema),
      v.description('All the vat numbers of the company'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  signup_track_type: v.optional(
    v.pipe(
      v.string(),
      v.description('The type of signup track the user is following.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type CompanySchema = v.InferOutput<typeof CompanySchema>

export const CompanyCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CompanyCreateSchema = v.InferOutput<typeof CompanyCreateSchema>

export const CompanyEmployeeCardReceiptSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status of the receipt.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type CompanyEmployeeCardReceiptSchema = v.InferOutput<
  typeof CompanyEmployeeCardReceiptSchema
>

export const NotificationFilterSchema = v.partial(
  v.object({
    notification_delivery_method: v.pipe(
      v.string(),
      v.description(
        'The delivery method via which notifications that match this notification filter will be delivered. Possible choices are PUSH for delivery via push notification and URL for delivery via URL callback.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    notification_target: v.pipe(
      v.string(),
      v.description(
        'The target of notifications that match this notification filter. For URL notification filters this is the URL to which the callback will be made. For PUSH notifications filters this should always be null.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    category: v.pipe(
      v.string(),
      v.description(
        'The notification category that will match this notification filter. Possible choices are BILLING, CARD_TRANSACTION_FAILED, CARD_TRANSACTION_SUCCESSFUL, CHAT, DRAFT_PAYMENT, IDEAL, SOFORT, MONETARY_ACCOUNT_PROFILE, MUTATION, PAYMENT, PROMOTION, REQUEST, SCHEDULE_RESULT, SCHEDULE_STATUS, SHARE, SUPPORT, TAB_RESULT, USER_APPROVAL.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterSchema = v.InferOutput<typeof NotificationFilterSchema>

export const CustomerSchema = v.partial(
  v.object({
    billing_account_id: v.pipe(
      v.string(),
      v.description("The primary billing account account's id."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    invoice_notification_preference: v.pipe(
      v.string(),
      v.description('The preferred notification type for invoices.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the customer.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the customer object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the customer object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CustomerSchema = v.InferOutput<typeof CustomerSchema>

export const CustomerLimitSchema = v.partial(
  v.object({
    limit_monetary_account: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The limit of monetary accounts.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_monetary_account_remaining: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The amount of additional monetary accounts you can create.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_card_debit_maestro: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The limit of Maestro cards.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_card_debit_mastercard: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The limit of MasterCard cards.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_card_debit_wildcard: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_card_wildcard: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The limit of wildcards, e.g. Maestro or MasterCard cards.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_card_replacement: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The limit of free replacement cards.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_amount_monthly: v.pipe(
      AmountSchema,
      v.description('The maximum amount a user is allowed to spend in a month.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    spent_amount_monthly: v.pipe(
      AmountSchema,
      v.description('The amount the user has spent in the last month.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CustomerLimitSchema = v.InferOutput<typeof CustomerLimitSchema>

export const TaxResidentSchema = v.partial(
  v.object({
    country: v.pipe(
      v.string(),
      v.description('The country of the tax number.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    tax_number: v.pipe(
      v.string(),
      v.description('The tax number.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the tax number. Either CONFIRMED or UNCONFIRMED.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the tax resident.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TaxResidentSchema = v.InferOutput<typeof TaxResidentSchema>

export const UserCompanySchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The company name.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    public_nick_name: v.pipe(
      v.string(),
      v.description("The company's public nick name."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    avatar_uuid: v.pipe(
      v.string(),
      v.description("The public UUID of the company's avatar."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    address_main: v.pipe(
      AddressSchema,
      v.description("The company's main address."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    address_postal: v.pipe(
      AddressSchema,
      v.description("The company's postal address."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    region: v.pipe(
      v.string(),
      v.description(
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    country: v.pipe(
      v.string(),
      v.description('The country as an ISO 3166-1 alpha-2 country code.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    ubo: v.pipe(
      v.array(UboSchema),
      v.description(
        "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    chamber_of_commerce_number: v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    legal_form: v.pipe(
      v.string(),
      v.description("The company's legal form."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    session_timeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The setting for the session timeout of the company in seconds.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    daily_limit_without_confirmation_login: v.pipe(
      AmountSchema,
      v.description(
        'The amount the company can pay in the session without asking for credentials.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the modified company.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the company object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the company object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The company's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description("The company's display name."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The aliases of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type_of_business_entity: v.pipe(
      v.string(),
      v.description('The type of business entity.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sector_of_industry: v.pipe(
      v.string(),
      v.description('The sector of industry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_bank_iban: v.pipe(
      v.string(),
      v.description("The company's other bank account IBAN, through which we verify it."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description("The company's avatar."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description("The company's shipping address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    version_terms_of_service: v.pipe(
      v.string(),
      v.description('The version of the terms of service accepted by the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    directors: v.pipe(
      v.array(LabelUserSchema),
      v.description("The existing bunq aliases for the company's directors."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    notification_filters: v.pipe(
      v.array(NotificationFilterSchema),
      v.description(
        'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    customer: v.pipe(
      CustomerSchema,
      v.description('The customer profile of the company.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    customer_limit: v.pipe(
      CustomerLimitSchema,
      v.description('The customer limits of the company.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    billing_contract: v.pipe(
      v.array(BillingContractSubscriptionSchema),
      v.description('The subscription of the company.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    deny_reason: v.pipe(
      v.string(),
      v.description('The user deny reason.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    relations: v.pipe(
      v.array(RelationUserSchema),
      v.description('The relations for this user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    tax_resident: v.pipe(
      v.array(TaxResidentSchema),
      v.description("The user's tax residence numbers for different countries."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserCompanySchema = v.InferOutput<typeof UserCompanySchema>

export const CompanyListingSchema = v.partial(
  v.object({
    UserCompany: v.pipe(
      UserCompanySchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CompanyListingSchema = v.InferOutput<typeof CompanyListingSchema>

export const CompanyReadSchema = v.partial(
  v.object({
    UserCompany: v.pipe(
      UserCompanySchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CompanyReadSchema = v.InferOutput<typeof CompanyReadSchema>

export const CompanyUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CompanyUpdateSchema = v.InferOutput<typeof CompanyUpdateSchema>

export const ConfirmationOfFundsSchema = v.object({
  pointer_iban: v.pipe(
    PointerSchema,
    v.description("The pointer (IBAN) of the account we're querying."),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  amount: v.pipe(
    AmountSchema,
    v.description('The amount we want to check for.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type ConfirmationOfFundsSchema = v.InferOutput<typeof ConfirmationOfFundsSchema>

export const ConfirmationOfFundsCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ConfirmationOfFundsCreateSchema = v.InferOutput<typeof ConfirmationOfFundsCreateSchema>

export const CurrencyCloudBeneficiarySchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('The name of the beneficiary.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  country: v.pipe(
    v.string(),
    v.description('The country of the beneficiary.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  currency: v.pipe(
    v.string(),
    v.description('The currency of the beneficiary.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  payment_type: v.pipe(
    v.string(),
    v.description('The payment type this requirement is for.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  legal_entity_type: v.pipe(
    v.string(),
    v.description('The legal entity type of the beneficiary.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  all_field: v.pipe(
    v.array(v.string()),
    v.description(
      'All fields that were required by CurrencyCloud. Obtained through the CurrencyCloudBeneficiaryRequirement listing.',
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type CurrencyCloudBeneficiarySchema = v.InferOutput<typeof CurrencyCloudBeneficiarySchema>

export const CurrencyCloudBeneficiaryCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CurrencyCloudBeneficiaryCreateSchema = v.InferOutput<
  typeof CurrencyCloudBeneficiaryCreateSchema
>

export const CurrencyCloudBeneficiaryListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp of the beneficiaries creation.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp of the beneficiaries last update.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the beneficiary.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    account_number: v.pipe(
      v.string(),
      v.description('The account number to display for the beneficiary.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency of the beneficiary.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    external_identifier: v.pipe(
      v.string(),
      v.description('The external identifier of the beneficiary.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CurrencyCloudBeneficiaryListingSchema = v.InferOutput<
  typeof CurrencyCloudBeneficiaryListingSchema
>

export const CurrencyCloudBeneficiaryReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp of the beneficiaries creation.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp of the beneficiaries last update.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the beneficiary.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    account_number: v.pipe(
      v.string(),
      v.description('The account number to display for the beneficiary.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency of the beneficiary.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    external_identifier: v.pipe(
      v.string(),
      v.description('The external identifier of the beneficiary.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CurrencyCloudBeneficiaryReadSchema = v.InferOutput<
  typeof CurrencyCloudBeneficiaryReadSchema
>

export const CurrencyCloudBeneficiaryRequirementFieldSchema = v.partial(
  v.object({
    label: v.pipe(
      v.string(),
      v.description('The label to display for the field.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the field.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    validation_expression: v.pipe(
      v.string(),
      v.description('The expression to validate field input.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    input_type: v.pipe(
      v.string(),
      v.description('The type of data to input. Determines the keyboard to display.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CurrencyCloudBeneficiaryRequirementFieldSchema = v.InferOutput<
  typeof CurrencyCloudBeneficiaryRequirementFieldSchema
>

export const CurrencyCloudBeneficiaryRequirementListingSchema = v.partial(
  v.object({
    payment_type: v.pipe(
      v.string(),
      v.description('The payment type this requirement is for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    legal_entity_type: v.pipe(
      v.string(),
      v.description('The entity type this requirement is for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_field: v.pipe(
      v.array(CurrencyCloudBeneficiaryRequirementFieldSchema),
      v.description('The fields that are required.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CurrencyCloudBeneficiaryRequirementListingSchema = v.InferOutput<
  typeof CurrencyCloudBeneficiaryRequirementListingSchema
>

export const CurrencyCloudPaymentQuoteSchema = v.object({
  pointers: v.pipe(
    v.array(PointerSchema),
    v.description('The points we want to know the fees for.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type CurrencyCloudPaymentQuoteSchema = v.InferOutput<typeof CurrencyCloudPaymentQuoteSchema>

export const CurrencyCloudPaymentQuoteCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CurrencyCloudPaymentQuoteCreateSchema = v.InferOutput<
  typeof CurrencyCloudPaymentQuoteCreateSchema
>

export const CurrencyConversionSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the conversion's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the conversion's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_delivery_expected: v.pipe(
      v.string(),
      v.description('The expected delivery date of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rate: v.pipe(
      v.string(),
      v.description('The rate of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('The amount of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_amount: v.pipe(
      AmountSchema,
      v.description('The amount of the counter conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    group_uuid: v.pipe(
      v.string(),
      v.description('The group uuid of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of this conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    order_type: v.pipe(
      v.string(),
      v.description('The order type, buying or selling.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_monetary_account: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_label_monetary_account: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the counter monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment: v.pipe(
      PaymentSchema,
      v.description('The payment associated with this conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CurrencyConversionSchema = v.InferOutput<typeof CurrencyConversionSchema>

export const CurrencyConversionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the conversion's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the conversion's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_delivery_expected: v.pipe(
      v.string(),
      v.description('The expected delivery date of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rate: v.pipe(
      v.string(),
      v.description('The rate of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('The amount of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_amount: v.pipe(
      AmountSchema,
      v.description('The amount of the counter conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    group_uuid: v.pipe(
      v.string(),
      v.description('The group uuid of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of this conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    order_type: v.pipe(
      v.string(),
      v.description('The order type, buying or selling.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_monetary_account: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_label_monetary_account: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the counter monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment: v.pipe(
      PaymentSchema,
      v.description('The payment associated with this conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CurrencyConversionListingSchema = v.InferOutput<typeof CurrencyConversionListingSchema>

export const CurrencyConversionQuoteSchema = v.object({
  amount: v.pipe(
    AmountSchema,
    v.description('The amount to convert.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  currency_source: v.pipe(
    v.string(),
    v.description('The currency we are converting.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  currency_target: v.pipe(
    v.string(),
    v.description('The currency we are converting towards.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  order_type: v.pipe(
    v.string(),
    v.description('The type of the quote, SELL or BUY.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  counterparty_alias: v.pipe(
    PointerSchema,
    v.description('The Alias of the party we are transferring the money to.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description('The status of the quote.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
})

export type CurrencyConversionQuoteSchema = v.InferOutput<typeof CurrencyConversionQuoteSchema>

export const CurrencyConversionQuoteCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CurrencyConversionQuoteCreateSchema = v.InferOutput<
  typeof CurrencyConversionQuoteCreateSchema
>

export const CurrencyConversionQuoteReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the quote.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the quote's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the quote's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the quote.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_source: v.pipe(
      AmountSchema,
      v.description('The amount to convert.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_target: v.pipe(
      AmountSchema,
      v.description('The amount to convert to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rate: v.pipe(
      v.string(),
      v.description('The conversion rate.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('Timestamp for when this quote expires and the user should request a new one.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CurrencyConversionQuoteReadSchema = v.InferOutput<
  typeof CurrencyConversionQuoteReadSchema
>

export const CurrencyConversionQuoteUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CurrencyConversionQuoteUpdateSchema = v.InferOutput<
  typeof CurrencyConversionQuoteUpdateSchema
>

export const CurrencyConversionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the conversion's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the conversion's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_delivery_expected: v.pipe(
      v.string(),
      v.description('The expected delivery date of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rate: v.pipe(
      v.string(),
      v.description('The rate of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('The amount of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_amount: v.pipe(
      AmountSchema,
      v.description('The amount of the counter conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    group_uuid: v.pipe(
      v.string(),
      v.description('The group uuid of the conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of this conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    order_type: v.pipe(
      v.string(),
      v.description('The order type, buying or selling.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_monetary_account: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_label_monetary_account: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the counter monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment: v.pipe(
      PaymentSchema,
      v.description('The payment associated with this conversion.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CurrencyConversionReadSchema = v.InferOutput<typeof CurrencyConversionReadSchema>

export const CustomerLimitListingSchema = v.partial(
  v.object({
    limit_monetary_account: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The limit of monetary accounts.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_monetary_account_remaining: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The amount of additional monetary accounts you can create.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_card_debit_maestro: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The limit of Maestro cards.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_card_debit_mastercard: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The limit of MasterCard cards.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_card_debit_wildcard: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('DEPRECTATED: The limit of wildcards, e.g. Maestro or MasterCard cards.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_card_wildcard: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The limit of wildcards, e.g. Maestro or MasterCard cards.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_card_replacement: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The limit of free replacement cards.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    limit_amount_monthly: v.pipe(
      AmountSchema,
      v.description('The maximum amount a user is allowed to spend in a month.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    spent_amount_monthly: v.pipe(
      AmountSchema,
      v.description('The amount the user has spent in the last month.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type CustomerLimitListingSchema = v.InferOutput<typeof CustomerLimitListingSchema>

export const DeviceServerSchema = v.object({
  description: v.pipe(
    v.string(),
    v.description(
      'The description of the DeviceServer. This is only for your own reference when reading the DeviceServer again.',
    ),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  secret: v.pipe(
    v.string(),
    v.description('The API key. You can request an API key in the bunq app.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  permitted_ips: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'An array of IPs (v4 or v6) this DeviceServer will be able to do calls from. These will be linked to the API key.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type DeviceServerSchema = v.InferOutput<typeof DeviceServerSchema>

export const DeviceListingSchema = v.partial(
  v.object({
    DeviceServer: v.pipe(
      DeviceServerSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type DeviceListingSchema = v.InferOutput<typeof DeviceListingSchema>

export const DeviceReadSchema = v.partial(
  v.object({
    DeviceServer: v.pipe(
      DeviceServerSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type DeviceReadSchema = v.InferOutput<typeof DeviceReadSchema>

export const DeviceServerCreateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the DeviceServer as created on the server.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type DeviceServerCreateSchema = v.InferOutput<typeof DeviceServerCreateSchema>

export const DeviceServerListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the DeviceServer as created on the server.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the DeviceServer's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the DeviceServer's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the DeviceServer.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    ip: v.pipe(
      v.string(),
      v.description('The ip address which was used to create the DeviceServer.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type DeviceServerListingSchema = v.InferOutput<typeof DeviceServerListingSchema>

export const DeviceServerReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the DeviceServer as created on the server.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the DeviceServer's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the DeviceServer's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the DeviceServer.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    ip: v.pipe(
      v.string(),
      v.description('The ip address which was used to create the DeviceServer.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the DeviceServer. Can be ACTIVE, BLOCKED, NEEDS_CONFIRMATION or OBSOLETE.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type DeviceServerReadSchema = v.InferOutput<typeof DeviceServerReadSchema>

export const DraftPaymentEntrySchema = v.partial(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description('The amount of the payment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the DraftPayment.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description for the DraftPayment. Maximum 140 characters for DraftPayments to external IBANs, 9000 characters for DraftPayments to only other bunq MonetaryAccounts.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    merchant_reference: v.pipe(
      v.string(),
      v.description('Optional data to be included with the Payment specific to the merchant.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The Attachments attached to the DraftPayment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the draft payment entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the DraftPayment.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the draft payment entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type DraftPaymentEntrySchema = v.InferOutput<typeof DraftPaymentEntrySchema>

export const ScheduleAnchorObjectSchema = v.partial(
  v.object({
    Payment: v.pipe(
      PaymentSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    PaymentBatch: v.pipe(
      PaymentBatchSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ScheduleAnchorObjectSchema = v.InferOutput<typeof ScheduleAnchorObjectSchema>

export const ScheduleSchema = v.partial(
  v.object({
    time_start: v.pipe(
      v.string(),
      v.description('The schedule start time (UTC).'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    time_end: v.pipe(
      v.string(),
      v.description('The schedule end time (UTC).'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    recurrence_unit: v.pipe(
      v.string(),
      v.description(
        'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    recurrence_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    object: v.pipe(
      ScheduleAnchorObjectSchema,
      v.description('The scheduled object. (Payment, PaymentBatch)'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ScheduleSchema = v.InferOutput<typeof ScheduleSchema>

export const DraftPaymentSchema = v.object({
  status: v.optional(
    v.pipe(
      v.string(),
      v.description('The status of the DraftPayment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  entries: v.pipe(
    v.array(DraftPaymentEntrySchema),
    v.description(
      'The list of entries in the DraftPayment. Each entry will result in a payment when the DraftPayment is accepted.',
    ),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  previous_updated_timestamp: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The last updated_timestamp that you received for this DraftPayment. This needs to be provided to prevent race conditions.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  number_of_required_accepts: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The number of accepts that are required for the draft payment to receive status ACCEPTED. Currently only 1 is valid.',
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  schedule: v.optional(
    v.pipe(
      ScheduleSchema,
      v.description('The schedule details when creating or updating a scheduled payment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
})

export type DraftPaymentSchema = v.InferOutput<typeof DraftPaymentSchema>

export const DraftPaymentAnchorObjectSchema = v.partial(
  v.object({
    Payment: v.pipe(
      PaymentSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    PaymentBatch: v.pipe(
      PaymentBatchSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type DraftPaymentAnchorObjectSchema = v.InferOutput<typeof DraftPaymentAnchorObjectSchema>

export const DraftPaymentCreateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created DrafPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type DraftPaymentCreateSchema = v.InferOutput<typeof DraftPaymentCreateSchema>

export const DraftPaymentResponseSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status with which was responded.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The user that responded to the DraftPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type DraftPaymentResponseSchema = v.InferOutput<typeof DraftPaymentResponseSchema>

export const DraftPaymentListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created DrafPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccount the DraftPayment applies to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The label of the User who created the DraftPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    responses: v.pipe(
      v.array(DraftPaymentResponseSchema),
      v.description('All responses to this draft payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the DraftPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the DraftPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    entries: v.pipe(
      v.array(DraftPaymentEntrySchema),
      v.description('The entries in the DraftPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    object: v.pipe(
      DraftPaymentAnchorObjectSchema,
      v.description(
        'The Payment or PaymentBatch. This will only be present after the DraftPayment has been accepted.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    schedule: v.pipe(
      ScheduleSchema,
      v.description('The schedule details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type DraftPaymentListingSchema = v.InferOutput<typeof DraftPaymentListingSchema>

export const DraftPaymentReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created DrafPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccount the DraftPayment applies to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The label of the User who created the DraftPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    responses: v.pipe(
      v.array(DraftPaymentResponseSchema),
      v.description('All responses to this draft payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the DraftPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the DraftPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    entries: v.pipe(
      v.array(DraftPaymentEntrySchema),
      v.description('The entries in the DraftPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    object: v.pipe(
      DraftPaymentAnchorObjectSchema,
      v.description(
        'The Payment or PaymentBatch. This will only be present after the DraftPayment has been accepted.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    schedule: v.pipe(
      ScheduleSchema,
      v.description('The schedule details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type DraftPaymentReadSchema = v.InferOutput<typeof DraftPaymentReadSchema>

export const DraftPaymentUpdateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created DrafPayment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type DraftPaymentUpdateSchema = v.InferOutput<typeof DraftPaymentUpdateSchema>

export const FeatureAnnouncementSchema = v.partial(
  v.object({
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the event overview.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The event overview title of the feature display'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_title: v.pipe(
      v.string(),
      v.description('The event overview subtitle of the feature display'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of the feature announcement so apps can override with their own stuff if desired',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type FeatureAnnouncementSchema = v.InferOutput<typeof FeatureAnnouncementSchema>

export const IdealMerchantTransactionSchema = v.partial(
  v.object({
    amount_requested: v.pipe(
      AmountSchema,
      v.description('The requested amount of money to add.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    issuer: v.pipe(
      v.string(),
      v.description('The BIC of the issuer.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account this ideal merchant transaction links to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The alias of the monetary account to add money to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The alias of the monetary account the money comes from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_guaranteed: v.pipe(
      AmountSchema,
      v.description(
        'In case of a successful transaction, the amount of money that will be transferred.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    expiration: v.pipe(
      v.string(),
      v.description('When the transaction will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer_name: v.pipe(
      v.string(),
      v.description('The Name of the issuer.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer_authentication_url: v.pipe(
      v.string(),
      v.description('The URL to visit to '),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    purchase_identifier: v.pipe(
      v.string(),
      v.description("The 'purchase ID' of the iDEAL transaction."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status_timestamp: v.pipe(
      v.string(),
      v.description('When the status was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    transaction_identifier: v.pipe(
      v.string(),
      v.description("The 'transaction ID' of the iDEAL transaction."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type IdealMerchantTransactionSchema = v.InferOutput<typeof IdealMerchantTransactionSchema>

export const InvoiceItemSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the invoice item.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    billing_date: v.pipe(
      v.string(),
      v.description('The billing date of the item.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type_description: v.pipe(
      v.string(),
      v.description('The price description.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type_description_translated: v.pipe(
      v.string(),
      v.description('The translated price description.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    unit_vat_exclusive: v.pipe(
      AmountSchema,
      v.description('The unit item price excluding VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    unit_vat_inclusive: v.pipe(
      AmountSchema,
      v.description('The unit item price including VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    vat: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The VAT tax fraction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    quantity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of items priced.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat_exclusive: v.pipe(
      AmountSchema,
      v.description('The item price excluding VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat_inclusive: v.pipe(
      AmountSchema,
      v.description('The item price including VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InvoiceItemSchema = v.InferOutput<typeof InvoiceItemSchema>

export const InvoiceItemGroupSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('The type of the invoice item group.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type_description: v.pipe(
      v.string(),
      v.description('The description of the type of the invoice item group.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type_description_translated: v.pipe(
      v.string(),
      v.description('The translated description of the type of the invoice item group.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    instance_description: v.pipe(
      v.string(),
      v.description('The identifier of the invoice item group.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    product_vat_exclusive: v.pipe(
      AmountSchema,
      v.description('The unit item price excluding VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    product_vat_inclusive: v.pipe(
      AmountSchema,
      v.description('The unit item price including VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    item: v.pipe(
      v.array(InvoiceItemSchema),
      v.description('The invoice items in the group.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InvoiceItemGroupSchema = v.InferOutput<typeof InvoiceItemGroupSchema>

export const InvoiceSchema = v.object({
  status: v.optional(
    v.pipe(
      v.string(),
      v.description('The invoice status.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  description: v.pipe(
    v.string(),
    v.description('The description provided by the admin.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  external_url: v.pipe(
    v.string(),
    v.description('The external url provided by the admin.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the invoice object.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  created: v.optional(
    v.pipe(
      v.string(),
      v.description("The timestamp of the invoice object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  updated: v.optional(
    v.pipe(
      v.string(),
      v.description("The timestamp of the invoice object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  invoice_date: v.optional(
    v.pipe(
      v.string(),
      v.description('The invoice date.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  invoice_number: v.optional(
    v.pipe(
      v.string(),
      v.description('The invoice number.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  category: v.optional(
    v.pipe(
      v.string(),
      v.description('The category to display to the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  group: v.optional(
    v.pipe(
      v.array(InvoiceItemGroupSchema),
      v.description('The invoice item groups.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  total_vat_inclusive: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The total discounted item price including VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  total_vat_exclusive: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The total discounted item price excluding VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  total_vat: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The VAT on the total discounted item price.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  alias: v.optional(
    v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  address: v.optional(
    v.pipe(
      AddressSchema,
      v.description("The customer's address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  counterparty_alias: v.optional(
    v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the counterparty of the invoice. Includes user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  counterparty_address: v.optional(
    v.pipe(
      AddressSchema,
      v.description("The company's address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  chamber_of_commerce_number: v.optional(
    v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  vat_number: v.optional(
    v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  request_reference_split_the_bill: v.optional(
    v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
})

export type InvoiceSchema = v.InferOutput<typeof InvoiceSchema>

export const SchedulePaymentEntrySchema = v.partial(
  v.object({
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The Attachments attached to the Payment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    merchant_reference: v.pipe(
      v.string(),
      v.description('Optional data included with the Payment specific to the merchant.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    allow_bunqto: v.pipe(
      v.boolean(),
      v.description('Whether or not sending a bunq.to payment is allowed.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SchedulePaymentEntrySchema = v.InferOutput<typeof SchedulePaymentEntrySchema>

export const SchedulePaymentSchema = v.partial(
  v.object({
    payment: v.pipe(
      SchedulePaymentEntrySchema,
      v.description('The payment details.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    schedule: v.pipe(
      ScheduleSchema,
      v.description('The schedule details.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    purpose: v.pipe(
      v.string(),
      v.description('The schedule purpose.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SchedulePaymentSchema = v.InferOutput<typeof SchedulePaymentSchema>

export const SchedulePaymentBatchSchema = v.partial(
  v.object({
    payments: v.pipe(
      v.array(SchedulePaymentEntrySchema),
      v.description('The payment details.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    schedule: v.pipe(
      ScheduleSchema,
      v.description('The schedule details.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type SchedulePaymentBatchSchema = v.InferOutput<typeof SchedulePaymentBatchSchema>

export const ScheduleInstanceAnchorObjectSchema = v.partial(
  v.object({
    Payment: v.pipe(
      PaymentSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    PaymentBatch: v.pipe(
      PaymentBatchSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ScheduleInstanceAnchorObjectSchema = v.InferOutput<
  typeof ScheduleInstanceAnchorObjectSchema
>

export const ScheduleInstanceSchema = v.partial(
  v.object({
    state: v.pipe(
      v.string(),
      v.description(
        'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    time_start: v.pipe(
      v.string(),
      v.description('The schedule start time (UTC).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_end: v.pipe(
      v.string(),
      v.description('The schedule end time (UTC).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    error_message: v.pipe(
      v.array(ErrorSchema),
      v.description(
        'The message when the scheduled instance has run and failed due to user error.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    scheduled_object: v.pipe(
      ScheduleAnchorObjectSchema,
      v.description('The scheduled object. (Payment, PaymentBatch)'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    result_object: v.pipe(
      ScheduleInstanceAnchorObjectSchema,
      v.description('The result object of this schedule instance. (Payment, PaymentBatch)'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ScheduleInstanceSchema = v.InferOutput<typeof ScheduleInstanceSchema>

export const LabelCardSchema = v.partial(
  v.object({
    uuid: v.pipe(
      v.string(),
      v.description('The public UUID.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    second_line: v.pipe(
      v.string(),
      v.description('The second line on the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    expiry_date: v.pipe(
      v.string(),
      v.description('The date this card will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user: v.pipe(
      LabelUserSchema,
      v.description('The owner of this card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type LabelCardSchema = v.InferOutput<typeof LabelCardSchema>

export const MasterCardActionReferenceSchema = v.partial(
  v.object({
    event_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the event.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MasterCardActionReferenceSchema = v.InferOutput<typeof MasterCardActionReferenceSchema>

export const MasterCardActionRefundSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('Type of this refund. Can de REFUND or CHARGEBACK'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    sub_type: v.pipe(
      v.string(),
      v.description(
        'The sub type of this refund indicating whether the chargeback will be FULL or PARTIAL.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('The amount to refund.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    category: v.pipe(
      v.string(),
      v.description('The category of the refund, required for chargeback.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason of the refund. Can be REFUND_EXPIRED_TRANSACTION, REFUND_REQUESTED, REFUND_MERCHANT, REFUND_CHARGEBACK.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    comment: v.pipe(
      v.string(),
      v.description('Comment about the refund.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMasterCardActionRefundSchema),
      v.description('The Attachments to attach to the refund request.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    terms_and_conditions: v.pipe(
      v.string(),
      v.description('Proof that the user acknowledged the terms and conditions for chargebacks.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the refund.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the refund's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the refund's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the refunded mastercard action. Can be AUTO_APPROVED, AUTO_APPROVED_WAITING_FOR_EXPIRY, PENDING_APPROVAL, APPROVED, REFUNDED, DENIED or FAILED',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reference_mastercard_action_event: v.pipe(
      v.array(MasterCardActionReferenceSchema),
      v.description('The reference to the object this refund applies to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mastercard_action_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of mastercard action being refunded.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account label of the account that this action is created for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account label of the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description for this transaction to display.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_card: v.pipe(
      LabelCardSchema,
      v.description('The label of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_refund: v.pipe(
      v.string(),
      v.description('The time the refund will take place.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    additional_information: v.pipe(
      AdditionalInformationSchema,
      v.description('All additional information provided by the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status_description: v.pipe(
      v.string(),
      v.description("Description of the refund's current status."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status_description_translated: v.pipe(
      v.string(),
      v.description("Description of the refund's current status, translated in user's language."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status_together_url: v.pipe(
      v.string(),
      v.description("Together topic concerning the refund's current status."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MasterCardActionRefundSchema = v.InferOutput<typeof MasterCardActionRefundSchema>

export const PointMutationSchema = v.partial(
  v.object({
    number_of_point: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of points earned.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PointMutationSchema = v.InferOutput<typeof PointMutationSchema>

export const UserBlocklistMasterCardMerchantSchema = v.partial(
  v.object({
    merchant_name: v.pipe(
      v.string(),
      v.description('The name of the merchant.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    merchant_id: v.pipe(
      v.string(),
      v.description('The blocklisted merchant.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    merchant_identifier: v.pipe(
      v.string(),
      v.description('Identifier of the merchant we are blocklisting.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    mastercard_merchant_id: v.pipe(
      v.string(),
      v.description('The blocklisted merchant.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    external_merchant_id: v.pipe(
      v.string(),
      v.description('Externally provided merchant identification.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the blocklist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the the blocklist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_hash: v.pipe(
      v.string(),
      v.description('Hash of the merchant we are blocklisting.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_avatar: v.pipe(
      AvatarSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserBlocklistMasterCardMerchantSchema = v.InferOutput<
  typeof UserBlocklistMasterCardMerchantSchema
>

export const MasterCardActionReportSchema = v.partial(
  v.object({
    mastercard_action_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of mastercard action being reported.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The id of mastercard action being reported.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The id of mastercard action being reported.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    merchant_id: v.pipe(
      v.string(),
      v.description('The reported merchant.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_name: v.pipe(
      v.string(),
      v.description('The name of the merchant.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account label of the merchant.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MasterCardActionReportSchema = v.InferOutput<typeof MasterCardActionReportSchema>

export const RequestResponseSchema = v.partial(
  v.object({
    amount_responded: v.pipe(
      AmountSchema,
      v.description('The Amount the RequestResponse was accepted with.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description(
        'The shipping address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    address_billing: v.pipe(
      AddressSchema,
      v.description(
        'The billing address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    currency_conversion_quote_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When the request is accepted on a monetary account with a different currency, a quote is expected to convert.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the Request Response.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the Request Response was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description(
        'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_responded: v.pipe(
      v.string(),
      v.description('The timestamp of when the RequestResponse was responded to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('The timestamp of when the RequestResponse expired or will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_refund_requested: v.pipe(
      v.string(),
      v.description('The timestamp of when a refund request for the RequestResponse was claimed.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_refunded: v.pipe(
      v.string(),
      v.description('The timestamp of when the RequestResponse was refunded.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_refund_requested: v.pipe(
      LabelUserSchema,
      v.description('The label of the user that requested the refund.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccount the RequestResponse was received on.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_inquired: v.pipe(
      AmountSchema,
      v.description('The requested Amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentSchema),
      v.description('The Attachments attached to the RequestResponse.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    minimum_age: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The minimum age the user accepting the RequestResponse must have.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    require_address: v.pipe(
      v.string(),
      v.description('Whether or not an address must be provided on accept.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    geolocation: v.pipe(
      GeolocationSchema,
      v.description('The Geolocation where the RequestResponse was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_type: v.pipe(
      v.string(),
      v.description(
        'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    redirect_url: v.pipe(
      v.string(),
      v.description('The URL which the user is sent to after accepting or rejecting the Request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    credit_scheme_identifier: v.pipe(
      v.string(),
      v.description(
        'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mandate_identifier: v.pipe(
      v.string(),
      v.description('The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    registration_action: v.pipe(
      v.string(),
      v.description(
        'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    eligible_whitelist_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The whitelist id for this action or null.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    event_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the latest event for the request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_preferred_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the monetary account this user prefers to pay the request from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestResponseSchema = v.InferOutput<typeof RequestResponseSchema>

export const WhitelistSchema = v.object({})

export type WhitelistSchema = v.InferOutput<typeof WhitelistSchema>

export const WhitelistResultViewAnchoredObjectSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    requestResponse: v.pipe(
      RequestResponseSchema,
      v.description('The RequestResponse object'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    draftPayment: v.pipe(
      DraftPaymentSchema,
      v.description('The DraftPayment object'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistResultViewAnchoredObjectSchema = v.InferOutput<
  typeof WhitelistResultViewAnchoredObjectSchema
>

export const WhitelistResultSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_paying_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the WhitelistResult.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description('The subStatus of the WhitelistResult.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    error_message: v.pipe(
      v.array(ErrorSchema),
      v.description('The message when the whitelist result has failed due to user error.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    whitelist: v.pipe(
      WhitelistSchema,
      v.description('The corresponding whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    object: v.pipe(
      WhitelistResultViewAnchoredObjectSchema,
      v.description('The details of the external object the event was created for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistResultSchema = v.InferOutput<typeof WhitelistResultSchema>

export const TransferwiseQuoteSchema = v.object({
  currency_source: v.pipe(
    v.string(),
    v.description('The source currency.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  currency_target: v.pipe(
    v.string(),
    v.description('The target currency.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  amount_source: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The source amount.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  amount_target: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The target amount.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the quote.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  created: v.optional(
    v.pipe(
      v.string(),
      v.description("The timestamp of the quote's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  updated: v.optional(
    v.pipe(
      v.string(),
      v.description("The timestamp of the quote's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  time_expiry: v.optional(
    v.pipe(
      v.string(),
      v.description('The expiration timestamp of the quote.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  quote_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The quote id Transferwise needs.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  amount_fee: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The fee amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  rate: v.optional(
    v.pipe(
      v.string(),
      v.description('The rate.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  time_delivery_estimate: v.optional(
    v.pipe(
      v.string(),
      v.description('The estimated delivery time.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
})

export type TransferwiseQuoteSchema = v.InferOutput<typeof TransferwiseQuoteSchema>

export const TransferwiseTransferSchema = v.object({
  monetary_account_id: v.pipe(
    v.string(),
    v.description('The id of the monetary account the payment should be made from.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  recipient_id: v.pipe(
    v.string(),
    v.description('The id of the target account.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  alias: v.optional(
    v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  counterparty_alias: v.optional(
    v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description('The status.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  sub_status: v.optional(
    v.pipe(
      v.string(),
      v.description('The subStatus.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  status_transferwise: v.optional(
    v.pipe(
      v.string(),
      v.description('The status as Transferwise reports it.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  status_transferwise_issue: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  amount_source: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The source amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  amount_target: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The target amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  rate: v.optional(
    v.pipe(
      v.string(),
      v.description('The rate of the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  reference: v.optional(
    v.pipe(
      v.string(),
      v.description('The reference of the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  pay_in_reference: v.optional(
    v.pipe(
      v.string(),
      v.description('The Pay-In reference of the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  time_delivery_estimate: v.optional(
    v.pipe(
      v.string(),
      v.description('The estimated delivery time.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  quote: v.optional(
    v.pipe(
      TransferwiseQuoteSchema,
      v.description('The quote details used to created the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
})

export type TransferwiseTransferSchema = v.InferOutput<typeof TransferwiseTransferSchema>

export const ShareInviteMonetaryAccountInquirySchema = v.partial(
  v.object({
    counter_user_alias: v.pipe(
      LabelUserSchema,
      v.description('The label of the user to share with.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    access_type: v.pipe(
      v.string(),
      v.description('Type of access that is in place.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    draft_share_invite_bank_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'DEPRECATED: USE `access_type` INSTEAD | The id of the draft share invite bank.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    share_detail: v.pipe(
      ShareDetailSchema,
      v.description(
        'DEPRECATED: USE `access_type` INSTEAD | The share details. Only one of these objects may be passed.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    relationship: v.pipe(
      v.string(),
      v.description('The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    share_type: v.pipe(
      v.string(),
      v.description(
        'DEPRECATED: USE `access_type` INSTEAD | The share type, either STANDARD or MUTUAL.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    start_date: v.pipe(
      v.string(),
      v.description('DEPRECATED: USE `access_type` INSTEAD | The start date of this share.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    end_date: v.pipe(
      v.string(),
      v.description('DEPRECATED: USE `access_type` INSTEAD | The expiration date of this share.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description("The label of the monetary account that's being shared."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The user who created the share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_revoked: v.pipe(
      LabelUserSchema,
      v.description('The user who revoked the share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account the share applies to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the newly created share invite.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ShareInviteMonetaryAccountInquirySchema = v.InferOutput<
  typeof ShareInviteMonetaryAccountInquirySchema
>

export const SofortMerchantTransactionSchema = v.partial(
  v.object({
    amount_requested: v.pipe(
      AmountSchema,
      v.description('The requested amount of money to add.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    issuer: v.pipe(
      v.string(),
      v.description('The BIC of the issuer.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account this sofort merchant transaction links to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The alias of the monetary account to add money to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The alias of the monetary account the money comes from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_guaranteed: v.pipe(
      AmountSchema,
      v.description(
        'In case of a successful transaction, the amount of money that will be transferred.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer_authentication_url: v.pipe(
      v.string(),
      v.description('The URL to visit to '),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    error_message: v.pipe(
      v.array(ErrorSchema),
      v.description('The error message of the transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    transaction_identifier: v.pipe(
      v.string(),
      v.description("The 'transaction ID' of the Sofort transaction."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SofortMerchantTransactionSchema = v.InferOutput<typeof SofortMerchantTransactionSchema>

type EventType = {
  id?: number | undefined
  created?: string | undefined
  updated?: string | undefined
  action?: string | undefined
  user_id?: string | undefined
  monetary_account_id?: string | undefined
  object?: v.InferOutput<typeof EventObjectSchema> | undefined
  status?: string | undefined
  object_data_at_event?: v.InferOutput<typeof EventObjectSchema> | undefined
  is_event_latest_for_object?: boolean | undefined
  is_event_reassignable?: boolean | undefined
}

export const EventSchema: v.GenericSchema<EventType> = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the event.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the event's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the event's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    action: v.pipe(
      v.string(),
      v.description('The performed action. Can be: CREATE or UPDATE.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The id of the user the event applied to (if it was a user event).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.string(),
      v.description(
        'The id of the monetary account the event applied to (if it was a monetary account event).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    object: v.pipe(
      v.lazy(() => EventObjectSchema),
      v.description('The details of the external object the event was created for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    object_data_at_event: v.pipe(
      v.lazy(() => EventObjectSchema),
      v.description(
        'Fields of the external model which we have stored so we know what they were at the time of the event.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    is_event_latest_for_object: v.pipe(
      v.boolean(),
      v.description('Indicator whether this is the latest event for the object.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    is_event_reassignable: v.pipe(
      v.boolean(),
      v.description(
        'Indicator whether this is event can be reassigned to another Monetary Account.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type EventSchema = v.InferOutput<typeof EventSchema>

type EventObjectType = {
  BunqMeTab?: v.InferOutput<typeof BunqMeTabSchema> | undefined
  BunqMeTabResultResponse?: v.InferOutput<typeof BunqMeTabResultResponseSchema> | undefined
  BunqMeFundraiserResult?: v.InferOutput<typeof BunqMeFundraiserResultSchema> | undefined
  Card?: v.InferOutput<typeof CardSchema> | undefined
  CardDebit?: v.InferOutput<typeof CardDebitSchema> | undefined
  DraftPayment?: v.InferOutput<typeof DraftPaymentSchema> | undefined
  FeatureAnnouncement?: v.InferOutput<typeof FeatureAnnouncementSchema> | undefined
  IdealMerchantTransaction?: v.InferOutput<typeof IdealMerchantTransactionSchema> | undefined
  Invoice?: v.InferOutput<typeof InvoiceSchema> | undefined
  ScheduledPayment?: v.InferOutput<typeof SchedulePaymentSchema> | undefined
  ScheduledPaymentBatch?: v.InferOutput<typeof SchedulePaymentBatchSchema> | undefined
  ScheduledInstance?: v.InferOutput<typeof ScheduleInstanceSchema> | undefined
  MasterCardAction?: v.InferOutput<typeof MasterCardActionSchema> | undefined
  BankSwitchServiceNetherlandsIncomingPayment?:
    | v.InferOutput<typeof BankSwitchServiceNetherlandsIncomingPaymentSchema>
    | undefined
  Payment?: v.InferOutput<typeof PaymentSchema> | undefined
  PaymentBatch?: v.InferOutput<typeof PaymentBatchSchema> | undefined
  RequestInquiryBatch?: v.InferOutput<typeof RequestInquiryBatchSchema> | undefined
  RequestInquiry?: v.InferOutput<typeof RequestInquirySchema> | undefined
  RequestResponse?: v.InferOutput<typeof RequestResponseSchema> | undefined
  ShareInviteBankInquiry?: v.InferOutput<typeof ShareInviteMonetaryAccountInquirySchema> | undefined
  ShareInviteBankResponse?:
    | v.InferOutput<typeof ShareInviteMonetaryAccountResponseSchema>
    | undefined
  SofortMerchantTransaction?: v.InferOutput<typeof SofortMerchantTransactionSchema> | undefined
  TransferwisePayment?: v.InferOutput<typeof TransferwiseTransferSchema> | undefined
}

export const EventObjectSchema: v.GenericSchema<EventObjectType> = v.partial(
  v.object({
    BunqMeTab: v.pipe(
      BunqMeTabSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    BunqMeTabResultResponse: v.pipe(
      BunqMeTabResultResponseSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    BunqMeFundraiserResult: v.pipe(
      BunqMeFundraiserResultSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    Card: v.pipe(CardSchema, v.description(''), v.metadata({ readOnly: true, writeOnly: false })),
    CardDebit: v.pipe(
      CardDebitSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    DraftPayment: v.pipe(
      DraftPaymentSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    FeatureAnnouncement: v.pipe(
      FeatureAnnouncementSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    IdealMerchantTransaction: v.pipe(
      IdealMerchantTransactionSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    Invoice: v.pipe(
      InvoiceSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    ScheduledPayment: v.pipe(
      SchedulePaymentSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    ScheduledPaymentBatch: v.pipe(
      SchedulePaymentBatchSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    ScheduledInstance: v.pipe(
      ScheduleInstanceSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MasterCardAction: v.pipe(
      v.lazy(() => MasterCardActionSchema),
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    BankSwitchServiceNetherlandsIncomingPayment: v.pipe(
      BankSwitchServiceNetherlandsIncomingPaymentSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    Payment: v.pipe(
      PaymentSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    PaymentBatch: v.pipe(
      PaymentBatchSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    RequestInquiryBatch: v.pipe(
      v.lazy(() => RequestInquiryBatchSchema),
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    RequestInquiry: v.pipe(
      v.lazy(() => RequestInquirySchema),
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    RequestResponse: v.pipe(
      RequestResponseSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    ShareInviteBankInquiry: v.pipe(
      ShareInviteMonetaryAccountInquirySchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    ShareInviteBankResponse: v.pipe(
      ShareInviteMonetaryAccountResponseSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    SofortMerchantTransaction: v.pipe(
      SofortMerchantTransactionSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    TransferwisePayment: v.pipe(
      TransferwiseTransferSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type EventObjectSchema = v.InferOutput<typeof EventObjectSchema>

type MasterCardActionType = {
  id?: number | undefined
  monetary_account_id?: number | undefined
  card_id?: number | undefined
  amount_local?: v.InferOutput<typeof AmountSchema> | undefined
  amount_converted?: v.InferOutput<typeof AmountSchema> | undefined
  amount_billing?: v.InferOutput<typeof AmountSchema> | undefined
  amount_original_local?: v.InferOutput<typeof AmountSchema> | undefined
  amount_original_billing?: v.InferOutput<typeof AmountSchema> | undefined
  amount_fee?: v.InferOutput<typeof AmountSchema> | undefined
  card_authorisation_id_response?: string | undefined
  decision?: string | undefined
  payment_status?: string | undefined
  decision_description?: string | undefined
  decision_description_translated?: string | undefined
  decision_together_url?: string | undefined
  description?: string | undefined
  authorisation_status?: string | undefined
  authorisation_type?: string | undefined
  pan_entry_mode_user?: string | undefined
  settlement_status?: string | undefined
  clearing_status?: string | undefined
  maturity_date?: string | undefined
  city?: string | undefined
  alias?: v.InferOutput<typeof LabelMonetaryAccountSchema> | undefined
  counterparty_alias?: v.InferOutput<typeof LabelMonetaryAccountSchema> | undefined
  label_card?: v.InferOutput<typeof LabelCardSchema> | undefined
  merchant_id?: string | undefined
  token_status?: string | undefined
  reservation_expiry_time?: string | undefined
  clearing_expiry_time?: string | undefined
  applied_limit?: string | undefined
  secure_code_id?: number | undefined
  wallet_provider_id?: string | undefined
  request_reference_split_the_bill?:
    | v.InferOutput<typeof RequestInquiryReferenceSchema>[]
    | undefined
  card_tokenization_event?: v.InferOutput<typeof EventSchema> | undefined
  all_mastercard_action_refund?: v.InferOutput<typeof MasterCardActionRefundSchema>[] | undefined
  pos_card_presence?: string | undefined
  pos_card_holder_presence?: string | undefined
  eligible_whitelist_id?: number | undefined
  cashback_payout_item?: v.InferOutput<typeof CashbackPayoutItemSchema> | undefined
  point_mutation?: v.InferOutput<typeof PointMutationSchema> | undefined
  blacklist?: v.InferOutput<typeof UserBlocklistMasterCardMerchantSchema> | undefined
  blocklist?: v.InferOutput<typeof UserBlocklistMasterCardMerchantSchema> | undefined
  additional_authentication_status?: string | undefined
  pin_status?: string | undefined
  mastercard_action_report?: v.InferOutput<typeof MasterCardActionReportSchema> | undefined
  merchant_category_code?: string | undefined
  company_employee_card_receipt?: v.InferOutput<typeof CompanyEmployeeCardReceiptSchema> | undefined
}

export const MasterCardActionSchema: v.GenericSchema<MasterCardActionType> = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MastercardAction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account this action links to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the card this action links to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_local: v.pipe(
      AmountSchema,
      v.description('The amount of the transaction in local currency.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_converted: v.pipe(
      AmountSchema,
      v.description('The amount of the transaction in local currency.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_billing: v.pipe(
      AmountSchema,
      v.description("The amount of the transaction in the monetary account's currency."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_original_local: v.pipe(
      AmountSchema,
      v.description('The original amount in local currency.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_original_billing: v.pipe(
      AmountSchema,
      v.description("The original amount in the monetary account's currency."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_fee: v.pipe(
      AmountSchema,
      v.description('The fee amount as charged by the merchant, if applicable.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_authorisation_id_response: v.pipe(
      v.string(),
      v.description(
        'The response code by which authorised transaction can be identified as authorised by bunq.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision: v.pipe(
      v.string(),
      v.description('Why the transaction was denied, if it was denied, or just ALLOWED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_status: v.pipe(
      v.string(),
      v.description(
        'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision_description: v.pipe(
      v.string(),
      v.description('Empty if allowed, otherwise a textual explanation of why it was denied.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision_description_translated: v.pipe(
      v.string(),
      v.description(
        "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision_together_url: v.pipe(
      v.string(),
      v.description(
        'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description for this transaction to display.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    authorisation_status: v.pipe(
      v.string(),
      v.description('The status in the authorisation process.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    authorisation_type: v.pipe(
      v.string(),
      v.description('The type of transaction that was delivered using the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pan_entry_mode_user: v.pipe(
      v.string(),
      v.description(
        "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    settlement_status: v.pipe(
      v.string(),
      v.description('The setlement status in the authorisation process.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    clearing_status: v.pipe(
      v.string(),
      v.description(
        "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maturity_date: v.pipe(
      v.string(),
      v.description('The maturity date.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    city: v.pipe(
      v.string(),
      v.description('The city where the message originates from as announced by the terminal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account label of the account that this action is created for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account label of the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_card: v.pipe(
      LabelCardSchema,
      v.description('The label of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_id: v.pipe(
      v.string(),
      v.description('The identification string of the merchant.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    token_status: v.pipe(
      v.string(),
      v.description('If this is a tokenisation action, this shows the status of the token.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reservation_expiry_time: v.pipe(
      v.string(),
      v.description('If this is a reservation, the moment the reservation will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    clearing_expiry_time: v.pipe(
      v.string(),
      v.description(
        'The time when the processing of the clearing is expired, refunding the authorisation.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    applied_limit: v.pipe(
      v.string(),
      v.description(
        'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    secure_code_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The secure code id for this mastercard action or null.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    wallet_provider_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_tokenization_event: v.pipe(
      v.lazy(() => EventSchema),
      v.description('The cardTokenization event awaiting acceptance by the user'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_mastercard_action_refund: v.pipe(
      v.array(MasterCardActionRefundSchema),
      v.description('A reference to the Refunds if they exist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pos_card_presence: v.pipe(
      v.string(),
      v.description('The Card Presence type of the POS.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pos_card_holder_presence: v.pipe(
      v.string(),
      v.description('The Card Holder Presence type of the POS.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    eligible_whitelist_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The whitelist id for this action or null.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    cashback_payout_item: v.pipe(
      CashbackPayoutItemSchema,
      v.description('The cashback payout item for this action or null'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    point_mutation: v.pipe(
      PointMutationSchema,
      v.description('The point mutation for this action or null'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    blacklist: v.pipe(
      UserBlocklistMasterCardMerchantSchema,
      v.description('DEPRECATED. The blacklist enabled for the merchant of this transaction'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    blocklist: v.pipe(
      UserBlocklistMasterCardMerchantSchema,
      v.description('The blocklist enabled for the merchant of this transaction'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    additional_authentication_status: v.pipe(
      v.string(),
      v.description(
        'The status of the additional authentication performed (3ds) by the user for this transaction.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pin_status: v.pipe(
      v.string(),
      v.description('Status checking the provided PIN.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mastercard_action_report: v.pipe(
      MasterCardActionReportSchema,
      v.description('The report for this transaction'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_category_code: v.pipe(
      v.string(),
      v.description('The MCC provided.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    company_employee_card_receipt: v.pipe(
      CompanyEmployeeCardReceiptSchema,
      v.description('The receipt the company employee has to provide for this transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MasterCardActionSchema = v.InferOutput<typeof MasterCardActionSchema>

type RequestInquiryBatchType = {
  request_inquiries?: v.InferOutput<typeof RequestInquirySchema>[] | undefined
  status?: string | undefined
  total_amount_inquired?: v.InferOutput<typeof AmountSchema> | undefined
  event_id?: number | undefined
  reference_split_the_bill?:
    | v.InferOutput<typeof RequestReferenceSplitTheBillAnchorObjectSchema>
    | undefined
}

export const RequestInquiryBatchSchema: v.GenericSchema<RequestInquiryBatchType> = v.partial(
  v.object({
    request_inquiries: v.pipe(
      v.array(v.lazy(() => RequestInquirySchema)),
      v.description('The list of requests that were made.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the request.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    total_amount_inquired: v.pipe(
      AmountSchema,
      v.description('The total amount originally inquired for this batch.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    event_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The ID of the associated event if the request batch was made using 'split the bill'.",
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    reference_split_the_bill: v.pipe(
      v.lazy(() => RequestReferenceSplitTheBillAnchorObjectSchema),
      v.description(
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestInquiryBatchSchema = v.InferOutput<typeof RequestInquiryBatchSchema>

type RequestInquiryType = {
  amount_inquired?: v.InferOutput<typeof AmountSchema> | undefined
  counterparty_alias?: v.InferOutput<typeof LabelMonetaryAccountSchema> | undefined
  description?: string | undefined
  attachment?: v.InferOutput<typeof BunqIdSchema>[] | undefined
  merchant_reference?: string | undefined
  status?: string | undefined
  minimum_age?: number | undefined
  require_address?: string | undefined
  want_tip?: boolean | undefined
  allow_amount_lower?: boolean | undefined
  allow_amount_higher?: boolean | undefined
  allow_bunqme: boolean
  redirect_url?: string | undefined
  event_id?: number | undefined
  id?: number | undefined
  created?: string | undefined
  updated?: string | undefined
  time_responded?: string | undefined
  time_expiry?: string | undefined
  monetary_account_id?: number | undefined
  amount_responded?: v.InferOutput<typeof AmountSchema> | undefined
  user_alias_created?: v.InferOutput<typeof LabelUserSchema> | undefined
  user_alias_revoked?: v.InferOutput<typeof LabelUserSchema> | undefined
  batch_id?: number | undefined
  scheduled_id?: number | undefined
  bunqme_share_url?: string | undefined
  address_shipping?: v.InferOutput<typeof AddressSchema> | undefined
  address_billing?: v.InferOutput<typeof AddressSchema> | undefined
  geolocation?: v.InferOutput<typeof GeolocationSchema> | undefined
  reference_split_the_bill?:
    | v.InferOutput<typeof RequestReferenceSplitTheBillAnchorObjectSchema>
    | undefined
}

export const RequestInquirySchema: v.GenericSchema<RequestInquiryType> = v.object({
  amount_inquired: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The requested amount.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  counterparty_alias: v.optional(
    v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('The description of the inquiry.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment: v.optional(
    v.pipe(
      v.array(BunqIdSchema),
      v.description('The attachments attached to the payment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  merchant_reference: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The client's custom reference that was attached to the request and the mutation.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description('The status of the request.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  minimum_age: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The minimum age the user accepting the RequestInquiry must have.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  require_address: v.optional(
    v.pipe(
      v.string(),
      v.description('Whether or not an address must be provided on accept.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  want_tip: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '[DEPRECATED] Whether or not the accepting user can give an extra tip on top of the requested Amount. Defaults to false.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  allow_amount_lower: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '[DEPRECATED] Whether or not the accepting user can choose to accept with a lower amount than requested. Defaults to false.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  allow_amount_higher: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        '[DEPRECATED] Whether or not the accepting user can choose to accept with a higher amount than requested. Defaults to false.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  allow_bunqme: v.pipe(
    v.boolean(),
    v.description('Whether or not sending a bunq.me request is allowed.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  redirect_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The URL which the user is sent to after accepting or rejecting the Request.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  event_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The ID of the associated event if the request was made using 'split the bill'.",
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created RequestInquiry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  created: v.optional(
    v.pipe(
      v.string(),
      v.description("The timestamp of the payment request's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  updated: v.optional(
    v.pipe(
      v.string(),
      v.description("The timestamp of the payment request's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  time_responded: v.optional(
    v.pipe(
      v.string(),
      v.description('The timestamp of when the payment request was responded to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  time_expiry: v.optional(
    v.pipe(
      v.string(),
      v.description('The timestamp of when the payment request expired.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  monetary_account_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account the request response applies to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  amount_responded: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The responded amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  user_alias_created: v.optional(
    v.pipe(
      LabelUserSchema,
      v.description(
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  user_alias_revoked: v.optional(
    v.pipe(
      LabelUserSchema,
      v.description(
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  batch_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the batch if the request was part of a batch.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  scheduled_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the scheduled job if the request was scheduled.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  bunqme_share_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The url that points to the bunq.me request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  address_shipping: v.optional(
    v.pipe(
      AddressSchema,
      v.description(
        'The shipping address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  address_billing: v.optional(
    v.pipe(
      AddressSchema,
      v.description(
        'The billing address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  geolocation: v.optional(
    v.pipe(
      GeolocationSchema,
      v.description('The geolocation where the payment was done.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  reference_split_the_bill: v.optional(
    v.pipe(
      v.lazy(() => RequestReferenceSplitTheBillAnchorObjectSchema),
      v.description(
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
})

export type RequestInquirySchema = v.InferOutput<typeof RequestInquirySchema>

type RequestReferenceSplitTheBillAnchorObjectType = {
  BillingInvoice?: v.InferOutput<typeof InvoiceSchema> | undefined
  DraftPayment?: v.InferOutput<typeof DraftPaymentSchema> | undefined
  MasterCardAction?: v.InferOutput<typeof MasterCardActionSchema> | undefined
  Payment?: v.InferOutput<typeof PaymentSchema> | undefined
  PaymentBatch?: v.InferOutput<typeof PaymentBatchSchema> | undefined
  RequestResponse?: v.InferOutput<typeof RequestResponseSchema> | undefined
  ScheduleInstance?: v.InferOutput<typeof ScheduleInstanceSchema> | undefined
  WhitelistResult?: v.InferOutput<typeof WhitelistResultSchema> | undefined
  TransferwisePayment?: v.InferOutput<typeof TransferwiseTransferSchema> | undefined
  CurrencyConversion?: v.InferOutput<typeof CurrencyConversionSchema> | undefined
}

export const RequestReferenceSplitTheBillAnchorObjectSchema: v.GenericSchema<RequestReferenceSplitTheBillAnchorObjectType> =
  v.partial(
    v.object({
      BillingInvoice: v.pipe(
        InvoiceSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      DraftPayment: v.pipe(
        DraftPaymentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      MasterCardAction: v.pipe(
        v.lazy(() => MasterCardActionSchema),
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      Payment: v.pipe(
        PaymentSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      PaymentBatch: v.pipe(
        PaymentBatchSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      RequestResponse: v.pipe(
        RequestResponseSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      ScheduleInstance: v.pipe(
        ScheduleInstanceSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      WhitelistResult: v.pipe(
        WhitelistResultSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      TransferwisePayment: v.pipe(
        TransferwiseTransferSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
      CurrencyConversion: v.pipe(
        CurrencyConversionSchema,
        v.description(''),
        v.metadata({ readOnly: true, writeOnly: false }),
      ),
    }),
  )

export type RequestReferenceSplitTheBillAnchorObjectSchema = v.InferOutput<
  typeof RequestReferenceSplitTheBillAnchorObjectSchema
>

export const EventListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the event.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the event's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the event's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    action: v.pipe(
      v.string(),
      v.description('The performed action. Can be: CREATE or UPDATE.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The id of the user the event applied to (if it was a user event).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.string(),
      v.description(
        'The id of the monetary account the event applied to (if it was a monetary account event).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    object: v.pipe(
      EventObjectSchema,
      v.description('The details of the external object the event was created for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type EventListingSchema = v.InferOutput<typeof EventListingSchema>

export const EventReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the event.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the event's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the event's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    action: v.pipe(
      v.string(),
      v.description('The performed action. Can be: CREATE or UPDATE.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The id of the user the event applied to (if it was a user event).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.string(),
      v.description(
        'The id of the monetary account the event applied to (if it was a monetary account event).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    object: v.pipe(
      EventObjectSchema,
      v.description('The details of the external object the event was created for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type EventReadSchema = v.InferOutput<typeof EventReadSchema>

export const ExportAnnualOverviewSchema = v.object({
  year: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The year for which the overview is.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
})

export type ExportAnnualOverviewSchema = v.InferOutput<typeof ExportAnnualOverviewSchema>

export const ExportAnnualOverviewContentListingSchema = v.object({})

export type ExportAnnualOverviewContentListingSchema = v.InferOutput<
  typeof ExportAnnualOverviewContentListingSchema
>

export const ExportAnnualOverviewCreateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the annual overview as created on the server.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportAnnualOverviewCreateSchema = v.InferOutput<
  typeof ExportAnnualOverviewCreateSchema
>

export const ExportAnnualOverviewDeleteSchema = v.object({})

export type ExportAnnualOverviewDeleteSchema = v.InferOutput<
  typeof ExportAnnualOverviewDeleteSchema
>

export const ExportAnnualOverviewListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the annual overview as created on the server.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the annual overview 's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the annual overview 's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    year: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The year for which the overview is.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias_user: v.pipe(
      LabelUserSchema,
      v.description('The user to which this annual overview belongs.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportAnnualOverviewListingSchema = v.InferOutput<
  typeof ExportAnnualOverviewListingSchema
>

export const ExportAnnualOverviewReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the annual overview as created on the server.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the annual overview 's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the annual overview 's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    year: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The year for which the overview is.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias_user: v.pipe(
      LabelUserSchema,
      v.description('The user to which this annual overview belongs.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportAnnualOverviewReadSchema = v.InferOutput<typeof ExportAnnualOverviewReadSchema>

export const ExportRibSchema = v.object({})

export type ExportRibSchema = v.InferOutput<typeof ExportRibSchema>

export const ExportRibContentListingSchema = v.object({})

export type ExportRibContentListingSchema = v.InferOutput<typeof ExportRibContentListingSchema>

export const ExportRibCreateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the rib as created on the server.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportRibCreateSchema = v.InferOutput<typeof ExportRibCreateSchema>

export const ExportRibDeleteSchema = v.object({})

export type ExportRibDeleteSchema = v.InferOutput<typeof ExportRibDeleteSchema>

export const ExportRibListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the rib as created on the server.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the RIB's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the RIB's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportRibListingSchema = v.InferOutput<typeof ExportRibListingSchema>

export const ExportRibReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the rib as created on the server.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the RIB's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the RIB's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportRibReadSchema = v.InferOutput<typeof ExportRibReadSchema>

export const ExportStatementSchema = v.object({
  statement_format: v.pipe(
    v.string(),
    v.description('The format type of statement. Allowed values: MT940, CSV, PDF.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  date_start: v.pipe(
    v.string(),
    v.description('The start date for making statements.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  date_end: v.pipe(
    v.string(),
    v.description('The end date for making statements.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  regional_format: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  include_attachment: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Only for PDF exports. Includes attachments to mutations in the export, such as scanned receipts.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type ExportStatementSchema = v.InferOutput<typeof ExportStatementSchema>

export const ExportStatementCardContentListingSchema = v.object({})

export type ExportStatementCardContentListingSchema = v.InferOutput<
  typeof ExportStatementCardContentListingSchema
>

export const ExportStatementCardCsvSchema = v.object({
  date_start: v.pipe(
    v.string(),
    v.description('The start date for making statements.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  date_end: v.pipe(
    v.string(),
    v.description('The end date for making statements.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  regional_format: v.pipe(
    v.string(),
    v.description(
      'Required for CSV exports. The regional format of the statement, can be UK_US (comma-separated) or EUROPEAN (semicolon-separated).',
    ),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
})

export type ExportStatementCardCsvSchema = v.InferOutput<typeof ExportStatementCardCsvSchema>

export const ExportStatementCardCsvCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementCardCsvCreateSchema = v.InferOutput<
  typeof ExportStatementCardCsvCreateSchema
>

export const ExportStatementCardCsvDeleteSchema = v.object({})

export type ExportStatementCardCsvDeleteSchema = v.InferOutput<
  typeof ExportStatementCardCsvDeleteSchema
>

export const ExportStatementCardCsvListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the customer statement model.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_start: v.pipe(
      v.string(),
      v.description('The date from when this statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_end: v.pipe(
      v.string(),
      v.description('The date until which statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the export.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    regional_format: v.pipe(
      v.string(),
      v.description('The regional format of a CSV statement.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The card for which this statement was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementCardCsvListingSchema = v.InferOutput<
  typeof ExportStatementCardCsvListingSchema
>

export const ExportStatementCardCsvReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the customer statement model.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_start: v.pipe(
      v.string(),
      v.description('The date from when this statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_end: v.pipe(
      v.string(),
      v.description('The date until which statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the export.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    regional_format: v.pipe(
      v.string(),
      v.description('The regional format of a CSV statement.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The card for which this statement was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementCardCsvReadSchema = v.InferOutput<
  typeof ExportStatementCardCsvReadSchema
>

export const ExportStatementCardListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the customer statement model.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_start: v.pipe(
      v.string(),
      v.description('The date from when this statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_end: v.pipe(
      v.string(),
      v.description('The date until which statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the export.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    regional_format: v.pipe(
      v.string(),
      v.description('The regional format of a CSV statement.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The card for which this statement was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementCardListingSchema = v.InferOutput<
  typeof ExportStatementCardListingSchema
>

export const ExportStatementCardPdfSchema = v.object({
  date_start: v.pipe(
    v.string(),
    v.description('The start date for making statements.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  date_end: v.pipe(
    v.string(),
    v.description('The end date for making statements.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
})

export type ExportStatementCardPdfSchema = v.InferOutput<typeof ExportStatementCardPdfSchema>

export const ExportStatementCardPdfCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementCardPdfCreateSchema = v.InferOutput<
  typeof ExportStatementCardPdfCreateSchema
>

export const ExportStatementCardPdfDeleteSchema = v.object({})

export type ExportStatementCardPdfDeleteSchema = v.InferOutput<
  typeof ExportStatementCardPdfDeleteSchema
>

export const ExportStatementCardPdfListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the customer statement model.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_start: v.pipe(
      v.string(),
      v.description('The date from when this statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_end: v.pipe(
      v.string(),
      v.description('The date until which statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the export.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The card for which this statement was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementCardPdfListingSchema = v.InferOutput<
  typeof ExportStatementCardPdfListingSchema
>

export const ExportStatementCardPdfReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the customer statement model.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_start: v.pipe(
      v.string(),
      v.description('The date from when this statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_end: v.pipe(
      v.string(),
      v.description('The date until which statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the export.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The card for which this statement was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementCardPdfReadSchema = v.InferOutput<
  typeof ExportStatementCardPdfReadSchema
>

export const ExportStatementCardReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the customer statement model.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_start: v.pipe(
      v.string(),
      v.description('The date from when this statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_end: v.pipe(
      v.string(),
      v.description('The date until which statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the export.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    regional_format: v.pipe(
      v.string(),
      v.description('The regional format of a CSV statement.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The card for which this statement was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementCardReadSchema = v.InferOutput<typeof ExportStatementCardReadSchema>

export const ExportStatementContentListingSchema = v.object({})

export type ExportStatementContentListingSchema = v.InferOutput<
  typeof ExportStatementContentListingSchema
>

export const ExportStatementCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementCreateSchema = v.InferOutput<typeof ExportStatementCreateSchema>

export const ExportStatementDeleteSchema = v.object({})

export type ExportStatementDeleteSchema = v.InferOutput<typeof ExportStatementDeleteSchema>

export const ExportStatementListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the customer statement model.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_start: v.pipe(
      v.string(),
      v.description('The date from when this statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_end: v.pipe(
      v.string(),
      v.description('The date until which statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the export.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    statement_number: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('MT940 Statement number. Unique per monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    statement_format: v.pipe(
      v.string(),
      v.description('The format of statement.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    regional_format: v.pipe(
      v.string(),
      v.description('The regional format of a CSV statement.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias_monetary_account: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account for which this statement was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementListingSchema = v.InferOutput<typeof ExportStatementListingSchema>

export const ExportStatementPaymentSchema = v.object({})

export type ExportStatementPaymentSchema = v.InferOutput<typeof ExportStatementPaymentSchema>

export const ExportStatementPaymentContentListingSchema = v.object({})

export type ExportStatementPaymentContentListingSchema = v.InferOutput<
  typeof ExportStatementPaymentContentListingSchema
>

export const ExportStatementPaymentCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementPaymentCreateSchema = v.InferOutput<
  typeof ExportStatementPaymentCreateSchema
>

export const ExportStatementPaymentReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the single payment statement model.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the export.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementPaymentReadSchema = v.InferOutput<
  typeof ExportStatementPaymentReadSchema
>

export const ExportStatementReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the customer statement model.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the statement model's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_start: v.pipe(
      v.string(),
      v.description('The date from when this statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_end: v.pipe(
      v.string(),
      v.description('The date until which statement shows transactions.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the export.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    statement_number: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('MT940 Statement number. Unique per monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    statement_format: v.pipe(
      v.string(),
      v.description('The format of statement.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    regional_format: v.pipe(
      v.string(),
      v.description('The regional format of a CSV statement.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias_monetary_account: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account for which this statement was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ExportStatementReadSchema = v.InferOutput<typeof ExportStatementReadSchema>

export const FeatureAnnouncementReadSchema = v.partial(
  v.object({
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the event overview.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The event overview title of the feature display'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_title: v.pipe(
      v.string(),
      v.description('The event overview subtitle of the feature display'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of the feature announcement so apps can override with their own stuff if desired',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type FeatureAnnouncementReadSchema = v.InferOutput<typeof FeatureAnnouncementReadSchema>

export const HealthCheckResultEntrySchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('The type of HealthCheckResultEntry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the HealthCheckResultEntry'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type HealthCheckResultEntrySchema = v.InferOutput<typeof HealthCheckResultEntrySchema>

export const HealthCheckResultSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The result status of the health check.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    allEntry: v.pipe(
      v.array(HealthCheckResultEntrySchema),
      v.description('The entries on which the current status is based.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type HealthCheckResultSchema = v.InferOutput<typeof HealthCheckResultSchema>

export const HealthCheckListingSchema = v.partial(
  v.object({
    HealthResult: v.pipe(
      HealthCheckResultSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type HealthCheckListingSchema = v.InferOutput<typeof HealthCheckListingSchema>

export const IdealMerchantTransactionCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type IdealMerchantTransactionCreateSchema = v.InferOutput<
  typeof IdealMerchantTransactionCreateSchema
>

export const IdealMerchantTransactionListingSchema = v.partial(
  v.object({
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account this ideal merchant transaction links to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The alias of the monetary account to add money to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The alias of the monetary account the money comes from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_guaranteed: v.pipe(
      AmountSchema,
      v.description(
        'In case of a successful transaction, the amount of money that will be transferred.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_requested: v.pipe(
      AmountSchema,
      v.description('The requested amount of money to add.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    expiration: v.pipe(
      v.string(),
      v.description('When the transaction will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer: v.pipe(
      v.string(),
      v.description('The BIC of the issuer.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer_name: v.pipe(
      v.string(),
      v.description('The Name of the issuer.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer_authentication_url: v.pipe(
      v.string(),
      v.description('The URL to visit to '),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    purchase_identifier: v.pipe(
      v.string(),
      v.description("The 'purchase ID' of the iDEAL transaction."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status_timestamp: v.pipe(
      v.string(),
      v.description('When the status was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    transaction_identifier: v.pipe(
      v.string(),
      v.description("The 'transaction ID' of the iDEAL transaction."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type IdealMerchantTransactionListingSchema = v.InferOutput<
  typeof IdealMerchantTransactionListingSchema
>

export const IdealMerchantTransactionReadSchema = v.partial(
  v.object({
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account this ideal merchant transaction links to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The alias of the monetary account to add money to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The alias of the monetary account the money comes from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_guaranteed: v.pipe(
      AmountSchema,
      v.description(
        'In case of a successful transaction, the amount of money that will be transferred.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_requested: v.pipe(
      AmountSchema,
      v.description('The requested amount of money to add.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    expiration: v.pipe(
      v.string(),
      v.description('When the transaction will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer: v.pipe(
      v.string(),
      v.description('The BIC of the issuer.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer_name: v.pipe(
      v.string(),
      v.description('The Name of the issuer.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer_authentication_url: v.pipe(
      v.string(),
      v.description('The URL to visit to '),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    purchase_identifier: v.pipe(
      v.string(),
      v.description("The 'purchase ID' of the iDEAL transaction."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status_timestamp: v.pipe(
      v.string(),
      v.description('When the status was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    transaction_identifier: v.pipe(
      v.string(),
      v.description("The 'transaction ID' of the iDEAL transaction."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type IdealMerchantTransactionReadSchema = v.InferOutput<
  typeof IdealMerchantTransactionReadSchema
>

export const InsightEventListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the event.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the event's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the event's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    action: v.pipe(
      v.string(),
      v.description('The performed action. Can be: CREATE or UPDATE.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.string(),
      v.description('The id of the user the event applied to (if it was a user event).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.string(),
      v.description(
        'The id of the monetary account the event applied to (if it was a monetary account event).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    object: v.pipe(
      EventObjectSchema,
      v.description('The details of the external object the event was created for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The event status. Can be: FINALIZED or AWAITING_REPLY. An example of FINALIZED event is a payment received event, while an AWAITING_REPLY event is a request received event.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InsightEventListingSchema = v.InferOutput<typeof InsightEventListingSchema>

export const InsightListingSchema = v.partial(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    category_translated: v.pipe(
      v.string(),
      v.description('The translated category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    category_color: v.pipe(
      v.string(),
      v.description('The color of the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    category_icon: v.pipe(
      v.string(),
      v.description('The icon of the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_total: v.pipe(
      AmountSchema,
      v.description('The total amount of the transactions in the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    number_of_transactions: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of the transactions in the category.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InsightListingSchema = v.InferOutput<typeof InsightListingSchema>

export const InsightPreferenceDateListingSchema = v.partial(
  v.object({
    day_of_month: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The day of month at which budgeting/insights should start.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InsightPreferenceDateListingSchema = v.InferOutput<
  typeof InsightPreferenceDateListingSchema
>

export const InstallationSchema = v.object({
  client_public_key: v.pipe(
    v.string(),
    v.description(
      'Your public key. This is the public part of the key pair that you are going to use to create value of the "X-Bunq-Client-Signature" header for all future API calls.',
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type InstallationSchema = v.InferOutput<typeof InstallationSchema>

export const InstallationTokenSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the Token.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the Token's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the Token's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    token: v.pipe(
      v.string(),
      v.description(
        'The installation token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for the creation of a DeviceServer and SessionServer.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InstallationTokenSchema = v.InferOutput<typeof InstallationTokenSchema>

export const InstallationServerPublicKeySchema = v.partial(
  v.object({
    server_public_key: v.pipe(
      v.string(),
      v.description(
        'The server\'s public key for this Installation. You should use this key to verify the "X-Bunq-Server-Signature" header for each response from the server.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InstallationServerPublicKeySchema = v.InferOutput<
  typeof InstallationServerPublicKeySchema
>

export const InstallationCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The Id object of the created Installation'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    Token: v.pipe(
      InstallationTokenSchema,
      v.description('The Token object of this Installation.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    ServerPublicKey: v.pipe(
      InstallationServerPublicKeySchema,
      v.description('The ServerPublicKey object of the created Installation'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InstallationCreateSchema = v.InferOutput<typeof InstallationCreateSchema>

export const InstallationListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InstallationListingSchema = v.InferOutput<typeof InstallationListingSchema>

export const InstallationReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The id of the Installation as created on the server. You can use this id to request the server's public key again.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InstallationReadSchema = v.InferOutput<typeof InstallationReadSchema>

export const InstallationServerPublicKeyListingSchema = v.partial(
  v.object({
    server_public_key: v.pipe(
      v.string(),
      v.description("The server's public key for this Installation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InstallationServerPublicKeyListingSchema = v.InferOutput<
  typeof InstallationServerPublicKeyListingSchema
>

export const InvoiceByUserListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the invoice object.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the invoice object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the invoice object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    invoice_date: v.pipe(
      v.string(),
      v.description('The invoice date.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    invoice_number: v.pipe(
      v.string(),
      v.description('The invoice number.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The invoice status.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    group: v.pipe(
      v.array(InvoiceItemGroupSchema),
      v.description('The invoice item groups.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat_inclusive: v.pipe(
      AmountSchema,
      v.description('The total discounted item price including VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat_exclusive: v.pipe(
      AmountSchema,
      v.description('The total discounted item price excluding VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat: v.pipe(
      AmountSchema,
      v.description('The VAT on the total discounted item price.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address: v.pipe(
      AddressSchema,
      v.description("The customer's address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the counterparty of the invoice. Includes user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_address: v.pipe(
      AddressSchema,
      v.description("The company's address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    chamber_of_commerce_number: v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    vat_number: v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InvoiceByUserListingSchema = v.InferOutput<typeof InvoiceByUserListingSchema>

export const InvoiceByUserReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the invoice object.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the invoice object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the invoice object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    invoice_date: v.pipe(
      v.string(),
      v.description('The invoice date.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    invoice_number: v.pipe(
      v.string(),
      v.description('The invoice number.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The invoice status.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    group: v.pipe(
      v.array(InvoiceItemGroupSchema),
      v.description('The invoice item groups.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat_inclusive: v.pipe(
      AmountSchema,
      v.description('The total discounted item price including VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat_exclusive: v.pipe(
      AmountSchema,
      v.description('The total discounted item price excluding VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat: v.pipe(
      AmountSchema,
      v.description('The VAT on the total discounted item price.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address: v.pipe(
      AddressSchema,
      v.description("The customer's address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the counterparty of the invoice. Includes user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_address: v.pipe(
      AddressSchema,
      v.description("The company's address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    chamber_of_commerce_number: v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    vat_number: v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InvoiceByUserReadSchema = v.InferOutput<typeof InvoiceByUserReadSchema>

export const InvoiceExportPdfSchema = v.object({})

export type InvoiceExportPdfSchema = v.InferOutput<typeof InvoiceExportPdfSchema>

export const InvoiceExportPdfContentListingSchema = v.object({})

export type InvoiceExportPdfContentListingSchema = v.InferOutput<
  typeof InvoiceExportPdfContentListingSchema
>

export const InvoiceExportPdfCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InvoiceExportPdfCreateSchema = v.InferOutput<typeof InvoiceExportPdfCreateSchema>

export const InvoiceExportPdfDeleteSchema = v.object({})

export type InvoiceExportPdfDeleteSchema = v.InferOutput<typeof InvoiceExportPdfDeleteSchema>

export const InvoiceExportPdfReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the invoice export model.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the invoice export's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the invoice export's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the invoice export.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InvoiceExportPdfReadSchema = v.InferOutput<typeof InvoiceExportPdfReadSchema>

export const InvoiceExportPdfUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InvoiceExportPdfUpdateSchema = v.InferOutput<typeof InvoiceExportPdfUpdateSchema>

export const InvoiceListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the invoice object.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the invoice object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the invoice object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    invoice_date: v.pipe(
      v.string(),
      v.description('The invoice date.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    invoice_number: v.pipe(
      v.string(),
      v.description('The invoice number.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The invoice status.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    category: v.pipe(
      v.string(),
      v.description('The category to display to the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    group: v.pipe(
      v.array(InvoiceItemGroupSchema),
      v.description('The invoice item groups.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat_inclusive: v.pipe(
      AmountSchema,
      v.description('The total discounted item price including VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat_exclusive: v.pipe(
      AmountSchema,
      v.description('The total discounted item price excluding VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat: v.pipe(
      AmountSchema,
      v.description('The VAT on the total discounted item price.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address: v.pipe(
      AddressSchema,
      v.description("The customer's address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the counterparty of the invoice. Includes user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_address: v.pipe(
      AddressSchema,
      v.description("The company's address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    chamber_of_commerce_number: v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    vat_number: v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InvoiceListingSchema = v.InferOutput<typeof InvoiceListingSchema>

export const InvoiceReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the invoice object.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the invoice object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the invoice object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    invoice_date: v.pipe(
      v.string(),
      v.description('The invoice date.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    invoice_number: v.pipe(
      v.string(),
      v.description('The invoice number.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The invoice status.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    category: v.pipe(
      v.string(),
      v.description('The category to display to the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    group: v.pipe(
      v.array(InvoiceItemGroupSchema),
      v.description('The invoice item groups.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat_inclusive: v.pipe(
      AmountSchema,
      v.description('The total discounted item price including VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat_exclusive: v.pipe(
      AmountSchema,
      v.description('The total discounted item price excluding VAT.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_vat: v.pipe(
      AmountSchema,
      v.description('The VAT on the total discounted item price.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The label that's displayed to the counterparty with the invoice. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address: v.pipe(
      AddressSchema,
      v.description("The customer's address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The label of the counterparty of the invoice. Includes user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_address: v.pipe(
      AddressSchema,
      v.description("The company's address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    chamber_of_commerce_number: v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    vat_number: v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type InvoiceReadSchema = v.InferOutput<typeof InvoiceReadSchema>

export const MasterCardActionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MastercardAction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account this action links to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the card this action links to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_local: v.pipe(
      AmountSchema,
      v.description('The amount of the transaction in local currency.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_converted: v.pipe(
      AmountSchema,
      v.description('The amount of the transaction in local currency.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_billing: v.pipe(
      AmountSchema,
      v.description("The amount of the transaction in the monetary account's currency."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_original_local: v.pipe(
      AmountSchema,
      v.description('The original amount in local currency.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_original_billing: v.pipe(
      AmountSchema,
      v.description("The original amount in the monetary account's currency."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_fee: v.pipe(
      AmountSchema,
      v.description('The fee amount as charged by the merchant, if applicable.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_authorisation_id_response: v.pipe(
      v.string(),
      v.description(
        'The response code by which authorised transaction can be identified as authorised by bunq.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision: v.pipe(
      v.string(),
      v.description('Why the transaction was denied, if it was denied, or just ALLOWED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_status: v.pipe(
      v.string(),
      v.description(
        'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision_description: v.pipe(
      v.string(),
      v.description('Empty if allowed, otherwise a textual explanation of why it was denied.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision_description_translated: v.pipe(
      v.string(),
      v.description(
        "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision_together_url: v.pipe(
      v.string(),
      v.description(
        'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description for this transaction to display.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    authorisation_status: v.pipe(
      v.string(),
      v.description('The status in the authorisation process.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    authorisation_type: v.pipe(
      v.string(),
      v.description('The type of transaction that was delivered using the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pan_entry_mode_user: v.pipe(
      v.string(),
      v.description(
        "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    settlement_status: v.pipe(
      v.string(),
      v.description('The setlement status in the authorisation process.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    clearing_status: v.pipe(
      v.string(),
      v.description(
        "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maturity_date: v.pipe(
      v.string(),
      v.description('The maturity date.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    city: v.pipe(
      v.string(),
      v.description('The city where the message originates from as announced by the terminal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account label of the account that this action is created for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account label of the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_card: v.pipe(
      LabelCardSchema,
      v.description('The label of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_id: v.pipe(
      v.string(),
      v.description('The identification string of the merchant.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    token_status: v.pipe(
      v.string(),
      v.description('If this is a tokenisation action, this shows the status of the token.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reservation_expiry_time: v.pipe(
      v.string(),
      v.description('If this is a reservation, the moment the reservation will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    clearing_expiry_time: v.pipe(
      v.string(),
      v.description(
        'The time when the processing of the clearing is expired, refunding the authorisation.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    applied_limit: v.pipe(
      v.string(),
      v.description(
        'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    secure_code_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The secure code id for this mastercard action or null.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    wallet_provider_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_tokenization_event: v.pipe(
      EventSchema,
      v.description('The cardTokenization event awaiting acceptance by the user'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_mastercard_action_refund: v.pipe(
      v.array(MasterCardActionRefundSchema),
      v.description('A reference to the Refunds if they exist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pos_card_presence: v.pipe(
      v.string(),
      v.description('The Card Presence type of the POS.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pos_card_holder_presence: v.pipe(
      v.string(),
      v.description('The Card Holder Presence type of the POS.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    eligible_whitelist_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The whitelist id for this action or null.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    cashback_payout_item: v.pipe(
      CashbackPayoutItemSchema,
      v.description('The cashback payout item for this action or null'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    point_mutation: v.pipe(
      PointMutationSchema,
      v.description('The point mutation for this action or null'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    blacklist: v.pipe(
      UserBlocklistMasterCardMerchantSchema,
      v.description('DEPRECATED. The blacklist enabled for the merchant of this transaction'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    blocklist: v.pipe(
      UserBlocklistMasterCardMerchantSchema,
      v.description('The blocklist enabled for the merchant of this transaction'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    additional_authentication_status: v.pipe(
      v.string(),
      v.description(
        'The status of the additional authentication performed (3ds) by the user for this transaction.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pin_status: v.pipe(
      v.string(),
      v.description('Status checking the provided PIN.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mastercard_action_report: v.pipe(
      MasterCardActionReportSchema,
      v.description('The report for this transaction'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_category_code: v.pipe(
      v.string(),
      v.description('The MCC provided.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    company_employee_card_receipt: v.pipe(
      CompanyEmployeeCardReceiptSchema,
      v.description('The receipt the company employee has to provide for this transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MasterCardActionListingSchema = v.InferOutput<typeof MasterCardActionListingSchema>

export const MasterCardActionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MastercardAction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account this action links to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the card this action links to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_local: v.pipe(
      AmountSchema,
      v.description('The amount of the transaction in local currency.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_converted: v.pipe(
      AmountSchema,
      v.description('The amount of the transaction in local currency.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_billing: v.pipe(
      AmountSchema,
      v.description("The amount of the transaction in the monetary account's currency."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_original_local: v.pipe(
      AmountSchema,
      v.description('The original amount in local currency.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_original_billing: v.pipe(
      AmountSchema,
      v.description("The original amount in the monetary account's currency."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_fee: v.pipe(
      AmountSchema,
      v.description('The fee amount as charged by the merchant, if applicable.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_authorisation_id_response: v.pipe(
      v.string(),
      v.description(
        'The response code by which authorised transaction can be identified as authorised by bunq.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision: v.pipe(
      v.string(),
      v.description('Why the transaction was denied, if it was denied, or just ALLOWED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_status: v.pipe(
      v.string(),
      v.description(
        'The payment status of the transaction. For example PAYMENT_SUCCESSFUL, for a successful payment.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision_description: v.pipe(
      v.string(),
      v.description('Empty if allowed, otherwise a textual explanation of why it was denied.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision_description_translated: v.pipe(
      v.string(),
      v.description(
        "Empty if allowed, otherwise a textual explanation of why it was denied in user's language.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision_together_url: v.pipe(
      v.string(),
      v.description(
        'Empty if allowed or if no relevant Together topic exists, otherwise contains the URL for a Together topic with more information about the decision.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description for this transaction to display.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    authorisation_status: v.pipe(
      v.string(),
      v.description('The status in the authorisation process.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    authorisation_type: v.pipe(
      v.string(),
      v.description('The type of transaction that was delivered using the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pan_entry_mode_user: v.pipe(
      v.string(),
      v.description(
        "The type of entry mode the user used. Can be 'ATM', 'ICC', 'MAGNETIC_STRIPE' or 'E_COMMERCE'.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    settlement_status: v.pipe(
      v.string(),
      v.description('The setlement status in the authorisation process.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    clearing_status: v.pipe(
      v.string(),
      v.description(
        "The clearing status of the authorisation. Can be 'PENDING', 'FIRST_PRESENTMENT_COMPLETE' or 'REFUND_LENIENCY'.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maturity_date: v.pipe(
      v.string(),
      v.description('The maturity date.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    city: v.pipe(
      v.string(),
      v.description('The city where the message originates from as announced by the terminal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account label of the account that this action is created for.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account label of the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_card: v.pipe(
      LabelCardSchema,
      v.description('The label of the card.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_id: v.pipe(
      v.string(),
      v.description('The identification string of the merchant.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    token_status: v.pipe(
      v.string(),
      v.description('If this is a tokenisation action, this shows the status of the token.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reservation_expiry_time: v.pipe(
      v.string(),
      v.description('If this is a reservation, the moment the reservation will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    clearing_expiry_time: v.pipe(
      v.string(),
      v.description(
        'The time when the processing of the clearing is expired, refunding the authorisation.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    applied_limit: v.pipe(
      v.string(),
      v.description(
        'The type of the limit applied to validate if this MasterCardAction was within the spending limits. The returned string matches the limit types as defined in the card endpoint.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    secure_code_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The secure code id for this mastercard action or null.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    wallet_provider_id: v.pipe(
      v.string(),
      v.description(
        'The ID of the wallet provider as defined by MasterCard. 420 = bunq Android app with Tap&Pay; 103 = Apple Pay.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_tokenization_event: v.pipe(
      EventSchema,
      v.description('The cardTokenization event awaiting acceptance by the user'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_mastercard_action_refund: v.pipe(
      v.array(MasterCardActionRefundSchema),
      v.description('A reference to the Refunds if they exist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pos_card_presence: v.pipe(
      v.string(),
      v.description('The Card Presence type of the POS.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pos_card_holder_presence: v.pipe(
      v.string(),
      v.description('The Card Holder Presence type of the POS.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    eligible_whitelist_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The whitelist id for this action or null.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    cashback_payout_item: v.pipe(
      CashbackPayoutItemSchema,
      v.description('The cashback payout item for this action or null'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    point_mutation: v.pipe(
      PointMutationSchema,
      v.description('The point mutation for this action or null'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    blacklist: v.pipe(
      UserBlocklistMasterCardMerchantSchema,
      v.description('DEPRECATED. The blacklist enabled for the merchant of this transaction'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    blocklist: v.pipe(
      UserBlocklistMasterCardMerchantSchema,
      v.description('The blocklist enabled for the merchant of this transaction'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    additional_authentication_status: v.pipe(
      v.string(),
      v.description(
        'The status of the additional authentication performed (3ds) by the user for this transaction.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pin_status: v.pipe(
      v.string(),
      v.description('Status checking the provided PIN.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mastercard_action_report: v.pipe(
      MasterCardActionReportSchema,
      v.description('The report for this transaction'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_category_code: v.pipe(
      v.string(),
      v.description('The MCC provided.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    company_employee_card_receipt: v.pipe(
      CompanyEmployeeCardReceiptSchema,
      v.description('The receipt the company employee has to provide for this transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MasterCardActionReadSchema = v.InferOutput<typeof MasterCardActionReadSchema>

export const MasterCardIdentityCheckChallengeRequestUserSchema = v.object({
  status: v.pipe(
    v.string(),
    v.description(
      'The status of the identity check. Can be ACCEPTED_PENDING_RESPONSE or REJECTED_PENDING_RESPONSE.',
    ),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
})

export type MasterCardIdentityCheckChallengeRequestUserSchema = v.InferOutput<
  typeof MasterCardIdentityCheckChallengeRequestUserSchema
>

export const MasterCardIdentityCheckChallengeRequestUserReadSchema = v.partial(
  v.object({
    amount: v.pipe(
      v.string(),
      v.description('The transaction amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    expiry_time: v.pipe(
      v.string(),
      v.description('When the identity check expires.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the purchase. NULL if no description is given.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the secure code. Can be PENDING, ACCEPTED, REJECTED, EXPIRED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision_description: v.pipe(
      v.string(),
      v.description('Textual explanation of the decision.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    decision_description_translated: v.pipe(
      v.string(),
      v.description("Textual explanation of the decision in user's language."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    url_merchant_app: v.pipe(
      v.string(),
      v.description(
        'The return url for the merchant app after the challenge is accepted or rejected.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account label of the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    event_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the latest event for the identity check.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    card_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The ID of the card used for the authentication request of the identity check.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MasterCardIdentityCheckChallengeRequestUserReadSchema = v.InferOutput<
  typeof MasterCardIdentityCheckChallengeRequestUserReadSchema
>

export const MasterCardIdentityCheckChallengeRequestUserUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MasterCardIdentityCheckChallengeRequestUserUpdateSchema = v.InferOutput<
  typeof MasterCardIdentityCheckChallengeRequestUserUpdateSchema
>

export const MasterCardPaymentListingSchema = v.object({})

export type MasterCardPaymentListingSchema = v.InferOutput<typeof MasterCardPaymentListingSchema>

export const MonetaryAccountBankCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountBankCreateSchema = v.InferOutput<typeof MonetaryAccountBankCreateSchema>

export const MonetaryAccountBankListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountBank's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountBank's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountBank. Defaults to 'bunq account'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    overdraft_limit: v.pipe(
      AmountSchema,
      v.description("The maximum Amount the MonetaryAccountBank can be 'in the red'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountBank's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The legal name of the user / company using this monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountBankListingSchema = v.InferOutput<
  typeof MonetaryAccountBankListingSchema
>

export const MonetaryAccountBankReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountBank's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountBank's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountBank as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountBank. Defaults to 'bunq account'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountBank. Defaults to 1000 EUR. Currency must match the MonetaryAccountBank's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    overdraft_limit: v.pipe(
      AmountSchema,
      v.description("The maximum Amount the MonetaryAccountBank can be 'in the red'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountBank's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountBank. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountBank providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountBank, can only be OTHER.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountBank. Can be any user provided message.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The legal name of the user / company using this monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountBank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountBankReadSchema = v.InferOutput<typeof MonetaryAccountBankReadSchema>

export const MonetaryAccountBankUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountBankUpdateSchema = v.InferOutput<typeof MonetaryAccountBankUpdateSchema>

export const MonetaryAccountCardListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountCard's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountCard's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description('The daily spending limit Amount of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    overdraft_limit: v.pipe(
      AmountSchema,
      v.description("The maximum Amount the MonetaryAccountCard can be 'in the red'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance_real: v.pipe(
      AmountSchema,
      v.description('The current real balance Amount of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountCard's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountCardListingSchema = v.InferOutput<
  typeof MonetaryAccountCardListingSchema
>

export const MonetaryAccountCardReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountCard's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountCard's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountCard as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        "The description of the MonetaryAccountCard. Defaults to 'prepaid credit card'.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description('The daily spending limit Amount of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    overdraft_limit: v.pipe(
      AmountSchema,
      v.description("The maximum Amount the MonetaryAccountCard can be 'in the red'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance_real: v.pipe(
      AmountSchema,
      v.description('The current real balance Amount of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountCard's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountCard providing extra information regarding the status.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountCard.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountCardReadSchema = v.InferOutput<typeof MonetaryAccountCardReadSchema>

export const MonetaryAccountCardUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountCardUpdateSchema = v.InferOutput<typeof MonetaryAccountCardUpdateSchema>

export const MonetaryAccountExternalCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountExternalCreateSchema = v.InferOutput<
  typeof MonetaryAccountExternalCreateSchema
>

export const MonetaryAccountExternalListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountExternal's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountExternal's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountExternal. Defaults to 'bunq account'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    overdraft_limit: v.pipe(
      AmountSchema,
      v.description("The maximum Amount the MonetaryAccountExternal can be 'in the red'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountExternal's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The legal name of the user / company using this monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    service: v.pipe(
      v.string(),
      v.description('The external service the Monetary Account is connected with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    open_banking_account: v.pipe(
      OpenBankingAccountSchema,
      v.description('The open banking account for information about the external account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountExternalListingSchema = v.InferOutput<
  typeof MonetaryAccountExternalListingSchema
>

export const MonetaryAccountExternalReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountExternal's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountExternal's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountExternal as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountExternal. Defaults to 'bunq account'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountExternal. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternal's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    overdraft_limit: v.pipe(
      AmountSchema,
      v.description("The maximum Amount the MonetaryAccountExternal can be 'in the red'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountExternal's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountExternal. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountExternal providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternal, can only be OTHER.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternal. Can be any user provided message.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The legal name of the user / company using this monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountExternal.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    service: v.pipe(
      v.string(),
      v.description('The external service the Monetary Account is connected with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    open_banking_account: v.pipe(
      OpenBankingAccountSchema,
      v.description('The open banking account for information about the external account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountExternalReadSchema = v.InferOutput<
  typeof MonetaryAccountExternalReadSchema
>

export const MonetaryAccountExternalSavingsCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountExternalSavingsCreateSchema = v.InferOutput<
  typeof MonetaryAccountExternalSavingsCreateSchema
>

export const MonetaryAccountExternalSavingsListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountExternalSavings's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountExternalSavings's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountExternalSavings's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The legal name of the user / company using this monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    savings_goal: v.pipe(
      AmountSchema,
      v.description('The Savings Goal set for this MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    savings_goal_progress: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    number_of_payment_remaining: v.pipe(
      v.string(),
      v.description('The number of payments that can be made from this savings account'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountExternalSavingsListingSchema = v.InferOutput<
  typeof MonetaryAccountExternalSavingsListingSchema
>

export const MonetaryAccountExternalSavingsReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountExternalSavings's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountExternalSavings's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountExternalSavings as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        "The description of the MonetaryAccountExternalSavings. Defaults to 'bunq account'.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountExternalSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountExternalSavings's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountExternalSavings's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountExternalSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountExternalSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings, can only be OTHER.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountExternalSavings. Can be any user provided message.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The legal name of the user / company using this monetary account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    savings_goal: v.pipe(
      AmountSchema,
      v.description('The Savings Goal set for this MonetaryAccountExternalSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    savings_goal_progress: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The progress in percentages for the Savings Goal set for this MonetaryAccountExternalSavings.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    number_of_payment_remaining: v.pipe(
      v.string(),
      v.description('The number of payments that can be made from this savings account'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountExternalSavingsReadSchema = v.InferOutput<
  typeof MonetaryAccountExternalSavingsReadSchema
>

export const MonetaryAccountExternalSavingsUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountExternalSavingsUpdateSchema = v.InferOutput<
  typeof MonetaryAccountExternalSavingsUpdateSchema
>

export const MonetaryAccountExternalUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountExternalUpdateSchema = v.InferOutput<
  typeof MonetaryAccountExternalUpdateSchema
>

export const MonetaryAccountJointCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountJointCreateSchema = v.InferOutput<
  typeof MonetaryAccountJointCreateSchema
>

export const MonetaryAccountJointListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountJoint's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountJoint's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountJoint. Defaults to 'bunq account'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    overdraft_limit: v.pipe(
      AmountSchema,
      v.description("The maximum Amount the MonetaryAccountJoint can be 'in the red'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountJoint's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_co_owner: v.pipe(
      v.array(CoOwnerSchema),
      v.description('The users the account will be joint with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountJointListingSchema = v.InferOutput<
  typeof MonetaryAccountJointListingSchema
>

export const MonetaryAccountJointReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountJoint's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountJoint's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountJoint as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountJoint. Defaults to 'bunq account'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountJoint. Defaults to 1000 EUR. Currency must match the MonetaryAccountJoint's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    overdraft_limit: v.pipe(
      AmountSchema,
      v.description("The maximum Amount the MonetaryAccountJoint can be 'in the red'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountJoint's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountJoint. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountJoint providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountJoint, can only be OTHER.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountJoint. Can be any user provided message.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_co_owner: v.pipe(
      v.array(CoOwnerSchema),
      v.description('The users the account will be joint with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountJoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountJointReadSchema = v.InferOutput<typeof MonetaryAccountJointReadSchema>

export const MonetaryAccountJointUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountJointUpdateSchema = v.InferOutput<
  typeof MonetaryAccountJointUpdateSchema
>

export const MonetaryAccountListingSchema = v.partial(
  v.object({
    MonetaryAccountLight: v.pipe(
      MonetaryAccountLightSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountBank: v.pipe(
      MonetaryAccountBankSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountExternal: v.pipe(
      MonetaryAccountExternalSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountInvestment: v.pipe(
      MonetaryAccountInvestmentSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountJoint: v.pipe(
      MonetaryAccountJointSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountSavings: v.pipe(
      MonetaryAccountSavingsSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountSwitchService: v.pipe(
      MonetaryAccountSwitchServiceSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountExternalSavings: v.pipe(
      MonetaryAccountExternalSavingsSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountCard: v.pipe(
      MonetaryAccountCardSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountListingSchema = v.InferOutput<typeof MonetaryAccountListingSchema>

export const MonetaryAccountReadSchema = v.partial(
  v.object({
    MonetaryAccountLight: v.pipe(
      MonetaryAccountLightSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountBank: v.pipe(
      MonetaryAccountBankSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountExternal: v.pipe(
      MonetaryAccountExternalSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountInvestment: v.pipe(
      MonetaryAccountInvestmentSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountJoint: v.pipe(
      MonetaryAccountJointSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountSavings: v.pipe(
      MonetaryAccountSavingsSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountSwitchService: v.pipe(
      MonetaryAccountSwitchServiceSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountExternalSavings: v.pipe(
      MonetaryAccountExternalSavingsSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    MonetaryAccountCard: v.pipe(
      MonetaryAccountCardSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountReadSchema = v.InferOutput<typeof MonetaryAccountReadSchema>

export const MonetaryAccountSavingsCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountSavingsCreateSchema = v.InferOutput<
  typeof MonetaryAccountSavingsCreateSchema
>

export const MonetaryAccountSavingsListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountSavings's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountSavings's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountSavings. Defaults to 'bunq account'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountSavings's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_co_owner: v.pipe(
      v.array(CoOwnerSchema),
      v.description('The users the account will be joint with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    savings_goal: v.pipe(
      AmountSchema,
      v.description('The Savings Goal set for this MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    savings_goal_progress: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    number_of_payment_remaining: v.pipe(
      v.string(),
      v.description('The number of payments that can be made from this savings account'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountSavingsListingSchema = v.InferOutput<
  typeof MonetaryAccountSavingsListingSchema
>

export const MonetaryAccountSavingsReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountSavings's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the MonetaryAccountSavings's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description('The Avatar of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description(
        'The currency of the MonetaryAccountSavings as an ISO 4217 formatted currency code.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description("The description of the MonetaryAccountSavings. Defaults to 'bunq account'."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit: v.pipe(
      AmountSchema,
      v.description(
        "The daily spending limit Amount of the MonetaryAccountSavings. Defaults to 1000 EUR. Currency must match the MonetaryAccountSavings's currency. Limited to 10000 EUR.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance: v.pipe(
      AmountSchema,
      v.description('The current available balance Amount of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The Aliases for the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The MonetaryAccountSavings's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the MonetaryAccountSavings. Can be: ACTIVE, BLOCKED, CANCELLED or PENDING_REOPEN',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The sub-status of the MonetaryAccountSavings providing extra information regarding the status. Will be NONE for ACTIVE or PENDING_REOPEN, COMPLETELY or ONLY_ACCEPTING_INCOMING for BLOCKED and REDEMPTION_INVOLUNTARY, REDEMPTION_VOLUNTARY or PERMANENT for CANCELLED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason: v.pipe(
      v.string(),
      v.description(
        'The reason for voluntarily cancelling (closing) the MonetaryAccountSavings, can only be OTHER.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reason_description: v.pipe(
      v.string(),
      v.description(
        'The optional free-form reason for voluntarily cancelling (closing) the MonetaryAccountSavings. Can be any user provided message.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_co_owner: v.pipe(
      v.array(CoOwnerSchema),
      v.description('The users the account will be joint with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the User who owns the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_profile: v.pipe(
      MonetaryAccountProfileSchema,
      v.description('The profile of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    setting: v.pipe(
      MonetaryAccountSettingSchema,
      v.description('The settings of the MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    savings_goal: v.pipe(
      AmountSchema,
      v.description('The Savings Goal set for this MonetaryAccountSavings.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    savings_goal_progress: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The progress in percentages for the Savings Goal set for this MonetaryAccountSavings.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    number_of_payment_remaining: v.pipe(
      v.string(),
      v.description('The number of payments that can be made from this savings account'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_auto_save_id: v.pipe(
      v.array(BunqIdSchema),
      v.description('The ids of the AutoSave.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountSavingsReadSchema = v.InferOutput<
  typeof MonetaryAccountSavingsReadSchema
>

export const MonetaryAccountSavingsUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type MonetaryAccountSavingsUpdateSchema = v.InferOutput<
  typeof MonetaryAccountSavingsUpdateSchema
>

export const NoteAttachmentAdyenCardTransactionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentAdyenCardTransactionSchema = v.InferOutput<
  typeof NoteAttachmentAdyenCardTransactionSchema
>

export const NoteAttachmentAdyenCardTransactionCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentAdyenCardTransactionCreateSchema = v.InferOutput<
  typeof NoteAttachmentAdyenCardTransactionCreateSchema
>

export const NoteAttachmentAdyenCardTransactionDeleteSchema = v.object({})

export type NoteAttachmentAdyenCardTransactionDeleteSchema = v.InferOutput<
  typeof NoteAttachmentAdyenCardTransactionDeleteSchema
>

export const NoteAttachmentAdyenCardTransactionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentAdyenCardTransactionListingSchema = v.InferOutput<
  typeof NoteAttachmentAdyenCardTransactionListingSchema
>

export const NoteAttachmentAdyenCardTransactionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentAdyenCardTransactionReadSchema = v.InferOutput<
  typeof NoteAttachmentAdyenCardTransactionReadSchema
>

export const NoteAttachmentAdyenCardTransactionUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentAdyenCardTransactionUpdateSchema = v.InferOutput<
  typeof NoteAttachmentAdyenCardTransactionUpdateSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema = v.InferOutput<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = v.InferOutput<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentCreateSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = v.object({})

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = v.InferOutput<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema = v.InferOutput<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentListingSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema = v.InferOutput<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = v.InferOutput<
  typeof NoteAttachmentBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema
>

export const NoteAttachmentBunqMeFundraiserResultSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentBunqMeFundraiserResultSchema = v.InferOutput<
  typeof NoteAttachmentBunqMeFundraiserResultSchema
>

export const NoteAttachmentBunqMeFundraiserResultCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentBunqMeFundraiserResultCreateSchema = v.InferOutput<
  typeof NoteAttachmentBunqMeFundraiserResultCreateSchema
>

export const NoteAttachmentBunqMeFundraiserResultDeleteSchema = v.object({})

export type NoteAttachmentBunqMeFundraiserResultDeleteSchema = v.InferOutput<
  typeof NoteAttachmentBunqMeFundraiserResultDeleteSchema
>

export const NoteAttachmentBunqMeFundraiserResultListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentBunqMeFundraiserResultListingSchema = v.InferOutput<
  typeof NoteAttachmentBunqMeFundraiserResultListingSchema
>

export const NoteAttachmentBunqMeFundraiserResultReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentBunqMeFundraiserResultReadSchema = v.InferOutput<
  typeof NoteAttachmentBunqMeFundraiserResultReadSchema
>

export const NoteAttachmentBunqMeFundraiserResultUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentBunqMeFundraiserResultUpdateSchema = v.InferOutput<
  typeof NoteAttachmentBunqMeFundraiserResultUpdateSchema
>

export const NoteAttachmentDraftPaymentSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentDraftPaymentSchema = v.InferOutput<
  typeof NoteAttachmentDraftPaymentSchema
>

export const NoteAttachmentDraftPaymentCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentDraftPaymentCreateSchema = v.InferOutput<
  typeof NoteAttachmentDraftPaymentCreateSchema
>

export const NoteAttachmentDraftPaymentDeleteSchema = v.object({})

export type NoteAttachmentDraftPaymentDeleteSchema = v.InferOutput<
  typeof NoteAttachmentDraftPaymentDeleteSchema
>

export const NoteAttachmentDraftPaymentListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentDraftPaymentListingSchema = v.InferOutput<
  typeof NoteAttachmentDraftPaymentListingSchema
>

export const NoteAttachmentDraftPaymentReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentDraftPaymentReadSchema = v.InferOutput<
  typeof NoteAttachmentDraftPaymentReadSchema
>

export const NoteAttachmentDraftPaymentUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentDraftPaymentUpdateSchema = v.InferOutput<
  typeof NoteAttachmentDraftPaymentUpdateSchema
>

export const NoteAttachmentIdealMerchantTransactionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentIdealMerchantTransactionSchema = v.InferOutput<
  typeof NoteAttachmentIdealMerchantTransactionSchema
>

export const NoteAttachmentIdealMerchantTransactionCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentIdealMerchantTransactionCreateSchema = v.InferOutput<
  typeof NoteAttachmentIdealMerchantTransactionCreateSchema
>

export const NoteAttachmentIdealMerchantTransactionDeleteSchema = v.object({})

export type NoteAttachmentIdealMerchantTransactionDeleteSchema = v.InferOutput<
  typeof NoteAttachmentIdealMerchantTransactionDeleteSchema
>

export const NoteAttachmentIdealMerchantTransactionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentIdealMerchantTransactionListingSchema = v.InferOutput<
  typeof NoteAttachmentIdealMerchantTransactionListingSchema
>

export const NoteAttachmentIdealMerchantTransactionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentIdealMerchantTransactionReadSchema = v.InferOutput<
  typeof NoteAttachmentIdealMerchantTransactionReadSchema
>

export const NoteAttachmentIdealMerchantTransactionUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentIdealMerchantTransactionUpdateSchema = v.InferOutput<
  typeof NoteAttachmentIdealMerchantTransactionUpdateSchema
>

export const NoteAttachmentMasterCardActionSchema = v.object({
  description: v.pipe(
    v.string(),
    v.description('Optional description of the attachment.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentMasterCardActionSchema = v.InferOutput<
  typeof NoteAttachmentMasterCardActionSchema
>

export const NoteAttachmentMasterCardActionCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentMasterCardActionCreateSchema = v.InferOutput<
  typeof NoteAttachmentMasterCardActionCreateSchema
>

export const NoteAttachmentMasterCardActionDeleteSchema = v.object({})

export type NoteAttachmentMasterCardActionDeleteSchema = v.InferOutput<
  typeof NoteAttachmentMasterCardActionDeleteSchema
>

export const NoteAttachmentMasterCardActionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentMasterCardActionListingSchema = v.InferOutput<
  typeof NoteAttachmentMasterCardActionListingSchema
>

export const NoteAttachmentMasterCardActionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentMasterCardActionReadSchema = v.InferOutput<
  typeof NoteAttachmentMasterCardActionReadSchema
>

export const NoteAttachmentMasterCardActionUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentMasterCardActionUpdateSchema = v.InferOutput<
  typeof NoteAttachmentMasterCardActionUpdateSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentOpenBankingMerchantTransactionSchema = v.InferOutput<
  typeof NoteAttachmentOpenBankingMerchantTransactionSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentOpenBankingMerchantTransactionCreateSchema = v.InferOutput<
  typeof NoteAttachmentOpenBankingMerchantTransactionCreateSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionDeleteSchema = v.object({})

export type NoteAttachmentOpenBankingMerchantTransactionDeleteSchema = v.InferOutput<
  typeof NoteAttachmentOpenBankingMerchantTransactionDeleteSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentOpenBankingMerchantTransactionListingSchema = v.InferOutput<
  typeof NoteAttachmentOpenBankingMerchantTransactionListingSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentOpenBankingMerchantTransactionReadSchema = v.InferOutput<
  typeof NoteAttachmentOpenBankingMerchantTransactionReadSchema
>

export const NoteAttachmentOpenBankingMerchantTransactionUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentOpenBankingMerchantTransactionUpdateSchema = v.InferOutput<
  typeof NoteAttachmentOpenBankingMerchantTransactionUpdateSchema
>

export const NoteAttachmentPaymentSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentPaymentSchema = v.InferOutput<typeof NoteAttachmentPaymentSchema>

export const NoteAttachmentPaymentBatchSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentPaymentBatchSchema = v.InferOutput<
  typeof NoteAttachmentPaymentBatchSchema
>

export const NoteAttachmentPaymentBatchCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentPaymentBatchCreateSchema = v.InferOutput<
  typeof NoteAttachmentPaymentBatchCreateSchema
>

export const NoteAttachmentPaymentBatchDeleteSchema = v.object({})

export type NoteAttachmentPaymentBatchDeleteSchema = v.InferOutput<
  typeof NoteAttachmentPaymentBatchDeleteSchema
>

export const NoteAttachmentPaymentBatchListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentPaymentBatchListingSchema = v.InferOutput<
  typeof NoteAttachmentPaymentBatchListingSchema
>

export const NoteAttachmentPaymentBatchReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentPaymentBatchReadSchema = v.InferOutput<
  typeof NoteAttachmentPaymentBatchReadSchema
>

export const NoteAttachmentPaymentBatchUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentPaymentBatchUpdateSchema = v.InferOutput<
  typeof NoteAttachmentPaymentBatchUpdateSchema
>

export const NoteAttachmentPaymentCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentPaymentCreateSchema = v.InferOutput<
  typeof NoteAttachmentPaymentCreateSchema
>

export const NoteAttachmentPaymentDelayedSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentPaymentDelayedSchema = v.InferOutput<
  typeof NoteAttachmentPaymentDelayedSchema
>

export const NoteAttachmentPaymentDelayedCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentPaymentDelayedCreateSchema = v.InferOutput<
  typeof NoteAttachmentPaymentDelayedCreateSchema
>

export const NoteAttachmentPaymentDelayedDeleteSchema = v.object({})

export type NoteAttachmentPaymentDelayedDeleteSchema = v.InferOutput<
  typeof NoteAttachmentPaymentDelayedDeleteSchema
>

export const NoteAttachmentPaymentDelayedListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentPaymentDelayedListingSchema = v.InferOutput<
  typeof NoteAttachmentPaymentDelayedListingSchema
>

export const NoteAttachmentPaymentDelayedReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentPaymentDelayedReadSchema = v.InferOutput<
  typeof NoteAttachmentPaymentDelayedReadSchema
>

export const NoteAttachmentPaymentDelayedUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentPaymentDelayedUpdateSchema = v.InferOutput<
  typeof NoteAttachmentPaymentDelayedUpdateSchema
>

export const NoteAttachmentPaymentDeleteSchema = v.object({})

export type NoteAttachmentPaymentDeleteSchema = v.InferOutput<
  typeof NoteAttachmentPaymentDeleteSchema
>

export const NoteAttachmentPaymentListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentPaymentListingSchema = v.InferOutput<
  typeof NoteAttachmentPaymentListingSchema
>

export const NoteAttachmentPaymentReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentPaymentReadSchema = v.InferOutput<typeof NoteAttachmentPaymentReadSchema>

export const NoteAttachmentPaymentUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentPaymentUpdateSchema = v.InferOutput<
  typeof NoteAttachmentPaymentUpdateSchema
>

export const NoteAttachmentRequestInquirySchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentRequestInquirySchema = v.InferOutput<
  typeof NoteAttachmentRequestInquirySchema
>

export const NoteAttachmentRequestInquiryBatchSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentRequestInquiryBatchSchema = v.InferOutput<
  typeof NoteAttachmentRequestInquiryBatchSchema
>

export const NoteAttachmentRequestInquiryBatchCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentRequestInquiryBatchCreateSchema = v.InferOutput<
  typeof NoteAttachmentRequestInquiryBatchCreateSchema
>

export const NoteAttachmentRequestInquiryBatchDeleteSchema = v.object({})

export type NoteAttachmentRequestInquiryBatchDeleteSchema = v.InferOutput<
  typeof NoteAttachmentRequestInquiryBatchDeleteSchema
>

export const NoteAttachmentRequestInquiryBatchListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentRequestInquiryBatchListingSchema = v.InferOutput<
  typeof NoteAttachmentRequestInquiryBatchListingSchema
>

export const NoteAttachmentRequestInquiryBatchReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentRequestInquiryBatchReadSchema = v.InferOutput<
  typeof NoteAttachmentRequestInquiryBatchReadSchema
>

export const NoteAttachmentRequestInquiryBatchUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentRequestInquiryBatchUpdateSchema = v.InferOutput<
  typeof NoteAttachmentRequestInquiryBatchUpdateSchema
>

export const NoteAttachmentRequestInquiryCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentRequestInquiryCreateSchema = v.InferOutput<
  typeof NoteAttachmentRequestInquiryCreateSchema
>

export const NoteAttachmentRequestInquiryDeleteSchema = v.object({})

export type NoteAttachmentRequestInquiryDeleteSchema = v.InferOutput<
  typeof NoteAttachmentRequestInquiryDeleteSchema
>

export const NoteAttachmentRequestInquiryListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentRequestInquiryListingSchema = v.InferOutput<
  typeof NoteAttachmentRequestInquiryListingSchema
>

export const NoteAttachmentRequestInquiryReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentRequestInquiryReadSchema = v.InferOutput<
  typeof NoteAttachmentRequestInquiryReadSchema
>

export const NoteAttachmentRequestInquiryUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentRequestInquiryUpdateSchema = v.InferOutput<
  typeof NoteAttachmentRequestInquiryUpdateSchema
>

export const NoteAttachmentRequestResponseSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentRequestResponseSchema = v.InferOutput<
  typeof NoteAttachmentRequestResponseSchema
>

export const NoteAttachmentRequestResponseCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentRequestResponseCreateSchema = v.InferOutput<
  typeof NoteAttachmentRequestResponseCreateSchema
>

export const NoteAttachmentRequestResponseDeleteSchema = v.object({})

export type NoteAttachmentRequestResponseDeleteSchema = v.InferOutput<
  typeof NoteAttachmentRequestResponseDeleteSchema
>

export const NoteAttachmentRequestResponseListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentRequestResponseListingSchema = v.InferOutput<
  typeof NoteAttachmentRequestResponseListingSchema
>

export const NoteAttachmentRequestResponseReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentRequestResponseReadSchema = v.InferOutput<
  typeof NoteAttachmentRequestResponseReadSchema
>

export const NoteAttachmentRequestResponseUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentRequestResponseUpdateSchema = v.InferOutput<
  typeof NoteAttachmentRequestResponseUpdateSchema
>

export const NoteAttachmentScheduleInstanceSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentScheduleInstanceSchema = v.InferOutput<
  typeof NoteAttachmentScheduleInstanceSchema
>

export const NoteAttachmentScheduleInstanceCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentScheduleInstanceCreateSchema = v.InferOutput<
  typeof NoteAttachmentScheduleInstanceCreateSchema
>

export const NoteAttachmentScheduleInstanceDeleteSchema = v.object({})

export type NoteAttachmentScheduleInstanceDeleteSchema = v.InferOutput<
  typeof NoteAttachmentScheduleInstanceDeleteSchema
>

export const NoteAttachmentScheduleInstanceListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentScheduleInstanceListingSchema = v.InferOutput<
  typeof NoteAttachmentScheduleInstanceListingSchema
>

export const NoteAttachmentScheduleInstanceReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentScheduleInstanceReadSchema = v.InferOutput<
  typeof NoteAttachmentScheduleInstanceReadSchema
>

export const NoteAttachmentScheduleInstanceUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentScheduleInstanceUpdateSchema = v.InferOutput<
  typeof NoteAttachmentScheduleInstanceUpdateSchema
>

export const NoteAttachmentSchedulePaymentSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentSchedulePaymentSchema = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentSchema
>

export const NoteAttachmentSchedulePaymentBatchSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentSchedulePaymentBatchSchema = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentBatchSchema
>

export const NoteAttachmentSchedulePaymentBatchCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentSchedulePaymentBatchCreateSchema = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentBatchCreateSchema
>

export const NoteAttachmentSchedulePaymentBatchDeleteSchema = v.object({})

export type NoteAttachmentSchedulePaymentBatchDeleteSchema = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentBatchDeleteSchema
>

export const NoteAttachmentSchedulePaymentBatchListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentSchedulePaymentBatchListingSchema = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentBatchListingSchema
>

export const NoteAttachmentSchedulePaymentBatchReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentSchedulePaymentBatchReadSchema = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentBatchReadSchema
>

export const NoteAttachmentSchedulePaymentBatchUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentSchedulePaymentBatchUpdateSchema = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentBatchUpdateSchema
>

export const NoteAttachmentSchedulePaymentCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentSchedulePaymentCreateSchema = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentCreateSchema
>

export const NoteAttachmentSchedulePaymentDeleteSchema = v.object({})

export type NoteAttachmentSchedulePaymentDeleteSchema = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentDeleteSchema
>

export const NoteAttachmentSchedulePaymentListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentSchedulePaymentListingSchema = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentListingSchema
>

export const NoteAttachmentSchedulePaymentReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentSchedulePaymentReadSchema = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentReadSchema
>

export const NoteAttachmentSchedulePaymentUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentSchedulePaymentUpdateSchema = v.InferOutput<
  typeof NoteAttachmentSchedulePaymentUpdateSchema
>

export const NoteAttachmentScheduleRequestSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentScheduleRequestSchema = v.InferOutput<
  typeof NoteAttachmentScheduleRequestSchema
>

export const NoteAttachmentScheduleRequestBatchSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentScheduleRequestBatchSchema = v.InferOutput<
  typeof NoteAttachmentScheduleRequestBatchSchema
>

export const NoteAttachmentScheduleRequestBatchCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentScheduleRequestBatchCreateSchema = v.InferOutput<
  typeof NoteAttachmentScheduleRequestBatchCreateSchema
>

export const NoteAttachmentScheduleRequestBatchDeleteSchema = v.object({})

export type NoteAttachmentScheduleRequestBatchDeleteSchema = v.InferOutput<
  typeof NoteAttachmentScheduleRequestBatchDeleteSchema
>

export const NoteAttachmentScheduleRequestBatchListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentScheduleRequestBatchListingSchema = v.InferOutput<
  typeof NoteAttachmentScheduleRequestBatchListingSchema
>

export const NoteAttachmentScheduleRequestBatchReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentScheduleRequestBatchReadSchema = v.InferOutput<
  typeof NoteAttachmentScheduleRequestBatchReadSchema
>

export const NoteAttachmentScheduleRequestBatchUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentScheduleRequestBatchUpdateSchema = v.InferOutput<
  typeof NoteAttachmentScheduleRequestBatchUpdateSchema
>

export const NoteAttachmentScheduleRequestCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentScheduleRequestCreateSchema = v.InferOutput<
  typeof NoteAttachmentScheduleRequestCreateSchema
>

export const NoteAttachmentScheduleRequestDeleteSchema = v.object({})

export type NoteAttachmentScheduleRequestDeleteSchema = v.InferOutput<
  typeof NoteAttachmentScheduleRequestDeleteSchema
>

export const NoteAttachmentScheduleRequestListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentScheduleRequestListingSchema = v.InferOutput<
  typeof NoteAttachmentScheduleRequestListingSchema
>

export const NoteAttachmentScheduleRequestReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentScheduleRequestReadSchema = v.InferOutput<
  typeof NoteAttachmentScheduleRequestReadSchema
>

export const NoteAttachmentScheduleRequestUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentScheduleRequestUpdateSchema = v.InferOutput<
  typeof NoteAttachmentScheduleRequestUpdateSchema
>

export const NoteAttachmentSofortMerchantTransactionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentSofortMerchantTransactionSchema = v.InferOutput<
  typeof NoteAttachmentSofortMerchantTransactionSchema
>

export const NoteAttachmentSofortMerchantTransactionCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentSofortMerchantTransactionCreateSchema = v.InferOutput<
  typeof NoteAttachmentSofortMerchantTransactionCreateSchema
>

export const NoteAttachmentSofortMerchantTransactionDeleteSchema = v.object({})

export type NoteAttachmentSofortMerchantTransactionDeleteSchema = v.InferOutput<
  typeof NoteAttachmentSofortMerchantTransactionDeleteSchema
>

export const NoteAttachmentSofortMerchantTransactionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentSofortMerchantTransactionListingSchema = v.InferOutput<
  typeof NoteAttachmentSofortMerchantTransactionListingSchema
>

export const NoteAttachmentSofortMerchantTransactionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentSofortMerchantTransactionReadSchema = v.InferOutput<
  typeof NoteAttachmentSofortMerchantTransactionReadSchema
>

export const NoteAttachmentSofortMerchantTransactionUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentSofortMerchantTransactionUpdateSchema = v.InferOutput<
  typeof NoteAttachmentSofortMerchantTransactionUpdateSchema
>

export const NoteAttachmentWhitelistResultSchema = v.object({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  attachment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The reference to the uploaded file to attach to this note.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NoteAttachmentWhitelistResultSchema = v.InferOutput<
  typeof NoteAttachmentWhitelistResultSchema
>

export const NoteAttachmentWhitelistResultCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentWhitelistResultCreateSchema = v.InferOutput<
  typeof NoteAttachmentWhitelistResultCreateSchema
>

export const NoteAttachmentWhitelistResultDeleteSchema = v.object({})

export type NoteAttachmentWhitelistResultDeleteSchema = v.InferOutput<
  typeof NoteAttachmentWhitelistResultDeleteSchema
>

export const NoteAttachmentWhitelistResultListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentWhitelistResultListingSchema = v.InferOutput<
  typeof NoteAttachmentWhitelistResultListingSchema
>

export const NoteAttachmentWhitelistResultReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Optional description of the attachment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The attachment attached to the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentWhitelistResultReadSchema = v.InferOutput<
  typeof NoteAttachmentWhitelistResultReadSchema
>

export const NoteAttachmentWhitelistResultUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteAttachmentWhitelistResultUpdateSchema = v.InferOutput<
  typeof NoteAttachmentWhitelistResultUpdateSchema
>

export const NoteTextAdyenCardTransactionSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextAdyenCardTransactionSchema = v.InferOutput<
  typeof NoteTextAdyenCardTransactionSchema
>

export const NoteTextAdyenCardTransactionCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextAdyenCardTransactionCreateSchema = v.InferOutput<
  typeof NoteTextAdyenCardTransactionCreateSchema
>

export const NoteTextAdyenCardTransactionDeleteSchema = v.object({})

export type NoteTextAdyenCardTransactionDeleteSchema = v.InferOutput<
  typeof NoteTextAdyenCardTransactionDeleteSchema
>

export const NoteTextAdyenCardTransactionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextAdyenCardTransactionListingSchema = v.InferOutput<
  typeof NoteTextAdyenCardTransactionListingSchema
>

export const NoteTextAdyenCardTransactionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextAdyenCardTransactionReadSchema = v.InferOutput<
  typeof NoteTextAdyenCardTransactionReadSchema
>

export const NoteTextAdyenCardTransactionUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextAdyenCardTransactionUpdateSchema = v.InferOutput<
  typeof NoteTextAdyenCardTransactionUpdateSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema = v.InferOutput<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema = v.InferOutput<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentCreateSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = v.object({})

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema = v.InferOutput<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentDeleteSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema = v.InferOutput<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentListingSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema = v.InferOutput<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentReadSchema
>

export const NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema = v.InferOutput<
  typeof NoteTextBankSwitchServiceNetherlandsIncomingPaymentUpdateSchema
>

export const NoteTextBunqMeFundraiserResultSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextBunqMeFundraiserResultSchema = v.InferOutput<
  typeof NoteTextBunqMeFundraiserResultSchema
>

export const NoteTextBunqMeFundraiserResultCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextBunqMeFundraiserResultCreateSchema = v.InferOutput<
  typeof NoteTextBunqMeFundraiserResultCreateSchema
>

export const NoteTextBunqMeFundraiserResultDeleteSchema = v.object({})

export type NoteTextBunqMeFundraiserResultDeleteSchema = v.InferOutput<
  typeof NoteTextBunqMeFundraiserResultDeleteSchema
>

export const NoteTextBunqMeFundraiserResultListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextBunqMeFundraiserResultListingSchema = v.InferOutput<
  typeof NoteTextBunqMeFundraiserResultListingSchema
>

export const NoteTextBunqMeFundraiserResultReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextBunqMeFundraiserResultReadSchema = v.InferOutput<
  typeof NoteTextBunqMeFundraiserResultReadSchema
>

export const NoteTextBunqMeFundraiserResultUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextBunqMeFundraiserResultUpdateSchema = v.InferOutput<
  typeof NoteTextBunqMeFundraiserResultUpdateSchema
>

export const NoteTextDraftPaymentSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextDraftPaymentSchema = v.InferOutput<typeof NoteTextDraftPaymentSchema>

export const NoteTextDraftPaymentCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextDraftPaymentCreateSchema = v.InferOutput<
  typeof NoteTextDraftPaymentCreateSchema
>

export const NoteTextDraftPaymentDeleteSchema = v.object({})

export type NoteTextDraftPaymentDeleteSchema = v.InferOutput<
  typeof NoteTextDraftPaymentDeleteSchema
>

export const NoteTextDraftPaymentListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextDraftPaymentListingSchema = v.InferOutput<
  typeof NoteTextDraftPaymentListingSchema
>

export const NoteTextDraftPaymentReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextDraftPaymentReadSchema = v.InferOutput<typeof NoteTextDraftPaymentReadSchema>

export const NoteTextDraftPaymentUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextDraftPaymentUpdateSchema = v.InferOutput<
  typeof NoteTextDraftPaymentUpdateSchema
>

export const NoteTextIdealMerchantTransactionSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextIdealMerchantTransactionSchema = v.InferOutput<
  typeof NoteTextIdealMerchantTransactionSchema
>

export const NoteTextIdealMerchantTransactionCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextIdealMerchantTransactionCreateSchema = v.InferOutput<
  typeof NoteTextIdealMerchantTransactionCreateSchema
>

export const NoteTextIdealMerchantTransactionDeleteSchema = v.object({})

export type NoteTextIdealMerchantTransactionDeleteSchema = v.InferOutput<
  typeof NoteTextIdealMerchantTransactionDeleteSchema
>

export const NoteTextIdealMerchantTransactionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextIdealMerchantTransactionListingSchema = v.InferOutput<
  typeof NoteTextIdealMerchantTransactionListingSchema
>

export const NoteTextIdealMerchantTransactionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextIdealMerchantTransactionReadSchema = v.InferOutput<
  typeof NoteTextIdealMerchantTransactionReadSchema
>

export const NoteTextIdealMerchantTransactionUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextIdealMerchantTransactionUpdateSchema = v.InferOutput<
  typeof NoteTextIdealMerchantTransactionUpdateSchema
>

export const NoteTextMasterCardActionSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextMasterCardActionSchema = v.InferOutput<typeof NoteTextMasterCardActionSchema>

export const NoteTextMasterCardActionCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextMasterCardActionCreateSchema = v.InferOutput<
  typeof NoteTextMasterCardActionCreateSchema
>

export const NoteTextMasterCardActionDeleteSchema = v.object({})

export type NoteTextMasterCardActionDeleteSchema = v.InferOutput<
  typeof NoteTextMasterCardActionDeleteSchema
>

export const NoteTextMasterCardActionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextMasterCardActionListingSchema = v.InferOutput<
  typeof NoteTextMasterCardActionListingSchema
>

export const NoteTextMasterCardActionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextMasterCardActionReadSchema = v.InferOutput<
  typeof NoteTextMasterCardActionReadSchema
>

export const NoteTextMasterCardActionUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextMasterCardActionUpdateSchema = v.InferOutput<
  typeof NoteTextMasterCardActionUpdateSchema
>

export const NoteTextOpenBankingMerchantTransactionSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextOpenBankingMerchantTransactionSchema = v.InferOutput<
  typeof NoteTextOpenBankingMerchantTransactionSchema
>

export const NoteTextOpenBankingMerchantTransactionCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextOpenBankingMerchantTransactionCreateSchema = v.InferOutput<
  typeof NoteTextOpenBankingMerchantTransactionCreateSchema
>

export const NoteTextOpenBankingMerchantTransactionDeleteSchema = v.object({})

export type NoteTextOpenBankingMerchantTransactionDeleteSchema = v.InferOutput<
  typeof NoteTextOpenBankingMerchantTransactionDeleteSchema
>

export const NoteTextOpenBankingMerchantTransactionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextOpenBankingMerchantTransactionListingSchema = v.InferOutput<
  typeof NoteTextOpenBankingMerchantTransactionListingSchema
>

export const NoteTextOpenBankingMerchantTransactionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextOpenBankingMerchantTransactionReadSchema = v.InferOutput<
  typeof NoteTextOpenBankingMerchantTransactionReadSchema
>

export const NoteTextOpenBankingMerchantTransactionUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextOpenBankingMerchantTransactionUpdateSchema = v.InferOutput<
  typeof NoteTextOpenBankingMerchantTransactionUpdateSchema
>

export const NoteTextPaymentSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentSchema = v.InferOutput<typeof NoteTextPaymentSchema>

export const NoteTextPaymentBatchSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentBatchSchema = v.InferOutput<typeof NoteTextPaymentBatchSchema>

export const NoteTextPaymentBatchCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentBatchCreateSchema = v.InferOutput<
  typeof NoteTextPaymentBatchCreateSchema
>

export const NoteTextPaymentBatchDeleteSchema = v.object({})

export type NoteTextPaymentBatchDeleteSchema = v.InferOutput<
  typeof NoteTextPaymentBatchDeleteSchema
>

export const NoteTextPaymentBatchListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentBatchListingSchema = v.InferOutput<
  typeof NoteTextPaymentBatchListingSchema
>

export const NoteTextPaymentBatchReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentBatchReadSchema = v.InferOutput<typeof NoteTextPaymentBatchReadSchema>

export const NoteTextPaymentBatchUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentBatchUpdateSchema = v.InferOutput<
  typeof NoteTextPaymentBatchUpdateSchema
>

export const NoteTextPaymentCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentCreateSchema = v.InferOutput<typeof NoteTextPaymentCreateSchema>

export const NoteTextPaymentDelayedSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentDelayedSchema = v.InferOutput<typeof NoteTextPaymentDelayedSchema>

export const NoteTextPaymentDelayedCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentDelayedCreateSchema = v.InferOutput<
  typeof NoteTextPaymentDelayedCreateSchema
>

export const NoteTextPaymentDelayedDeleteSchema = v.object({})

export type NoteTextPaymentDelayedDeleteSchema = v.InferOutput<
  typeof NoteTextPaymentDelayedDeleteSchema
>

export const NoteTextPaymentDelayedListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentDelayedListingSchema = v.InferOutput<
  typeof NoteTextPaymentDelayedListingSchema
>

export const NoteTextPaymentDelayedReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentDelayedReadSchema = v.InferOutput<
  typeof NoteTextPaymentDelayedReadSchema
>

export const NoteTextPaymentDelayedUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentDelayedUpdateSchema = v.InferOutput<
  typeof NoteTextPaymentDelayedUpdateSchema
>

export const NoteTextPaymentDeleteSchema = v.object({})

export type NoteTextPaymentDeleteSchema = v.InferOutput<typeof NoteTextPaymentDeleteSchema>

export const NoteTextPaymentListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentListingSchema = v.InferOutput<typeof NoteTextPaymentListingSchema>

export const NoteTextPaymentReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentReadSchema = v.InferOutput<typeof NoteTextPaymentReadSchema>

export const NoteTextPaymentUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextPaymentUpdateSchema = v.InferOutput<typeof NoteTextPaymentUpdateSchema>

export const NoteTextRequestInquirySchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestInquirySchema = v.InferOutput<typeof NoteTextRequestInquirySchema>

export const NoteTextRequestInquiryBatchSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestInquiryBatchSchema = v.InferOutput<
  typeof NoteTextRequestInquiryBatchSchema
>

export const NoteTextRequestInquiryBatchCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestInquiryBatchCreateSchema = v.InferOutput<
  typeof NoteTextRequestInquiryBatchCreateSchema
>

export const NoteTextRequestInquiryBatchDeleteSchema = v.object({})

export type NoteTextRequestInquiryBatchDeleteSchema = v.InferOutput<
  typeof NoteTextRequestInquiryBatchDeleteSchema
>

export const NoteTextRequestInquiryBatchListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestInquiryBatchListingSchema = v.InferOutput<
  typeof NoteTextRequestInquiryBatchListingSchema
>

export const NoteTextRequestInquiryBatchReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestInquiryBatchReadSchema = v.InferOutput<
  typeof NoteTextRequestInquiryBatchReadSchema
>

export const NoteTextRequestInquiryBatchUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestInquiryBatchUpdateSchema = v.InferOutput<
  typeof NoteTextRequestInquiryBatchUpdateSchema
>

export const NoteTextRequestInquiryCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestInquiryCreateSchema = v.InferOutput<
  typeof NoteTextRequestInquiryCreateSchema
>

export const NoteTextRequestInquiryDeleteSchema = v.object({})

export type NoteTextRequestInquiryDeleteSchema = v.InferOutput<
  typeof NoteTextRequestInquiryDeleteSchema
>

export const NoteTextRequestInquiryListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestInquiryListingSchema = v.InferOutput<
  typeof NoteTextRequestInquiryListingSchema
>

export const NoteTextRequestInquiryReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestInquiryReadSchema = v.InferOutput<
  typeof NoteTextRequestInquiryReadSchema
>

export const NoteTextRequestInquiryUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestInquiryUpdateSchema = v.InferOutput<
  typeof NoteTextRequestInquiryUpdateSchema
>

export const NoteTextRequestResponseSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestResponseSchema = v.InferOutput<typeof NoteTextRequestResponseSchema>

export const NoteTextRequestResponseCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestResponseCreateSchema = v.InferOutput<
  typeof NoteTextRequestResponseCreateSchema
>

export const NoteTextRequestResponseDeleteSchema = v.object({})

export type NoteTextRequestResponseDeleteSchema = v.InferOutput<
  typeof NoteTextRequestResponseDeleteSchema
>

export const NoteTextRequestResponseListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestResponseListingSchema = v.InferOutput<
  typeof NoteTextRequestResponseListingSchema
>

export const NoteTextRequestResponseReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestResponseReadSchema = v.InferOutput<
  typeof NoteTextRequestResponseReadSchema
>

export const NoteTextRequestResponseUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextRequestResponseUpdateSchema = v.InferOutput<
  typeof NoteTextRequestResponseUpdateSchema
>

export const NoteTextScheduleInstanceSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleInstanceSchema = v.InferOutput<typeof NoteTextScheduleInstanceSchema>

export const NoteTextScheduleInstanceCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleInstanceCreateSchema = v.InferOutput<
  typeof NoteTextScheduleInstanceCreateSchema
>

export const NoteTextScheduleInstanceDeleteSchema = v.object({})

export type NoteTextScheduleInstanceDeleteSchema = v.InferOutput<
  typeof NoteTextScheduleInstanceDeleteSchema
>

export const NoteTextScheduleInstanceListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleInstanceListingSchema = v.InferOutput<
  typeof NoteTextScheduleInstanceListingSchema
>

export const NoteTextScheduleInstanceReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleInstanceReadSchema = v.InferOutput<
  typeof NoteTextScheduleInstanceReadSchema
>

export const NoteTextScheduleInstanceUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleInstanceUpdateSchema = v.InferOutput<
  typeof NoteTextScheduleInstanceUpdateSchema
>

export const NoteTextSchedulePaymentSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextSchedulePaymentSchema = v.InferOutput<typeof NoteTextSchedulePaymentSchema>

export const NoteTextSchedulePaymentBatchSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextSchedulePaymentBatchSchema = v.InferOutput<
  typeof NoteTextSchedulePaymentBatchSchema
>

export const NoteTextSchedulePaymentBatchCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextSchedulePaymentBatchCreateSchema = v.InferOutput<
  typeof NoteTextSchedulePaymentBatchCreateSchema
>

export const NoteTextSchedulePaymentBatchDeleteSchema = v.object({})

export type NoteTextSchedulePaymentBatchDeleteSchema = v.InferOutput<
  typeof NoteTextSchedulePaymentBatchDeleteSchema
>

export const NoteTextSchedulePaymentBatchListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextSchedulePaymentBatchListingSchema = v.InferOutput<
  typeof NoteTextSchedulePaymentBatchListingSchema
>

export const NoteTextSchedulePaymentBatchReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextSchedulePaymentBatchReadSchema = v.InferOutput<
  typeof NoteTextSchedulePaymentBatchReadSchema
>

export const NoteTextSchedulePaymentBatchUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextSchedulePaymentBatchUpdateSchema = v.InferOutput<
  typeof NoteTextSchedulePaymentBatchUpdateSchema
>

export const NoteTextSchedulePaymentCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextSchedulePaymentCreateSchema = v.InferOutput<
  typeof NoteTextSchedulePaymentCreateSchema
>

export const NoteTextSchedulePaymentDeleteSchema = v.object({})

export type NoteTextSchedulePaymentDeleteSchema = v.InferOutput<
  typeof NoteTextSchedulePaymentDeleteSchema
>

export const NoteTextSchedulePaymentListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextSchedulePaymentListingSchema = v.InferOutput<
  typeof NoteTextSchedulePaymentListingSchema
>

export const NoteTextSchedulePaymentReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextSchedulePaymentReadSchema = v.InferOutput<
  typeof NoteTextSchedulePaymentReadSchema
>

export const NoteTextSchedulePaymentUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextSchedulePaymentUpdateSchema = v.InferOutput<
  typeof NoteTextSchedulePaymentUpdateSchema
>

export const NoteTextScheduleRequestSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleRequestSchema = v.InferOutput<typeof NoteTextScheduleRequestSchema>

export const NoteTextScheduleRequestBatchSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleRequestBatchSchema = v.InferOutput<
  typeof NoteTextScheduleRequestBatchSchema
>

export const NoteTextScheduleRequestBatchCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleRequestBatchCreateSchema = v.InferOutput<
  typeof NoteTextScheduleRequestBatchCreateSchema
>

export const NoteTextScheduleRequestBatchDeleteSchema = v.object({})

export type NoteTextScheduleRequestBatchDeleteSchema = v.InferOutput<
  typeof NoteTextScheduleRequestBatchDeleteSchema
>

export const NoteTextScheduleRequestBatchListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleRequestBatchListingSchema = v.InferOutput<
  typeof NoteTextScheduleRequestBatchListingSchema
>

export const NoteTextScheduleRequestBatchReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleRequestBatchReadSchema = v.InferOutput<
  typeof NoteTextScheduleRequestBatchReadSchema
>

export const NoteTextScheduleRequestBatchUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleRequestBatchUpdateSchema = v.InferOutput<
  typeof NoteTextScheduleRequestBatchUpdateSchema
>

export const NoteTextScheduleRequestCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleRequestCreateSchema = v.InferOutput<
  typeof NoteTextScheduleRequestCreateSchema
>

export const NoteTextScheduleRequestDeleteSchema = v.object({})

export type NoteTextScheduleRequestDeleteSchema = v.InferOutput<
  typeof NoteTextScheduleRequestDeleteSchema
>

export const NoteTextScheduleRequestListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleRequestListingSchema = v.InferOutput<
  typeof NoteTextScheduleRequestListingSchema
>

export const NoteTextScheduleRequestReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleRequestReadSchema = v.InferOutput<
  typeof NoteTextScheduleRequestReadSchema
>

export const NoteTextScheduleRequestUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextScheduleRequestUpdateSchema = v.InferOutput<
  typeof NoteTextScheduleRequestUpdateSchema
>

export const NoteTextSofortMerchantTransactionSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextSofortMerchantTransactionSchema = v.InferOutput<
  typeof NoteTextSofortMerchantTransactionSchema
>

export const NoteTextSofortMerchantTransactionCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextSofortMerchantTransactionCreateSchema = v.InferOutput<
  typeof NoteTextSofortMerchantTransactionCreateSchema
>

export const NoteTextSofortMerchantTransactionDeleteSchema = v.object({})

export type NoteTextSofortMerchantTransactionDeleteSchema = v.InferOutput<
  typeof NoteTextSofortMerchantTransactionDeleteSchema
>

export const NoteTextSofortMerchantTransactionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextSofortMerchantTransactionListingSchema = v.InferOutput<
  typeof NoteTextSofortMerchantTransactionListingSchema
>

export const NoteTextSofortMerchantTransactionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextSofortMerchantTransactionReadSchema = v.InferOutput<
  typeof NoteTextSofortMerchantTransactionReadSchema
>

export const NoteTextSofortMerchantTransactionUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextSofortMerchantTransactionUpdateSchema = v.InferOutput<
  typeof NoteTextSofortMerchantTransactionUpdateSchema
>

export const NoteTextWhitelistResultSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NoteTextWhitelistResultSchema = v.InferOutput<typeof NoteTextWhitelistResultSchema>

export const NoteTextWhitelistResultCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextWhitelistResultCreateSchema = v.InferOutput<
  typeof NoteTextWhitelistResultCreateSchema
>

export const NoteTextWhitelistResultDeleteSchema = v.object({})

export type NoteTextWhitelistResultDeleteSchema = v.InferOutput<
  typeof NoteTextWhitelistResultDeleteSchema
>

export const NoteTextWhitelistResultListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextWhitelistResultListingSchema = v.InferOutput<
  typeof NoteTextWhitelistResultListingSchema
>

export const NoteTextWhitelistResultReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user_creator: v.pipe(
      LabelUserSchema,
      v.description('The label of the user who created this note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The content of the note.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextWhitelistResultReadSchema = v.InferOutput<
  typeof NoteTextWhitelistResultReadSchema
>

export const NoteTextWhitelistResultUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NoteTextWhitelistResultUpdateSchema = v.InferOutput<
  typeof NoteTextWhitelistResultUpdateSchema
>

type NotificationFilterEmailType = {
  notification_filters?: NotificationFilterEmailType[] | undefined
}

export const NotificationFilterEmailSchema: v.GenericSchema<NotificationFilterEmailType> =
  v.partial(
    v.object({
      notification_filters: v.pipe(
        v.array(v.lazy(() => NotificationFilterEmailSchema)),
        v.description(
          'The types of notifications that will result in a email notification for this user.',
        ),
        v.metadata({ readOnly: false, writeOnly: false }),
      ),
    }),
  )

export type NotificationFilterEmailSchema = v.InferOutput<typeof NotificationFilterEmailSchema>

export const NotificationFilterEmailCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterEmailCreateSchema = v.InferOutput<
  typeof NotificationFilterEmailCreateSchema
>

export const NotificationFilterEmailListingSchema = v.partial(
  v.object({
    notification_filters: v.pipe(
      v.array(NotificationFilterEmailSchema),
      v.description(
        'The types of notifications that will result in a email notification for this user.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterEmailListingSchema = v.InferOutput<
  typeof NotificationFilterEmailListingSchema
>

export const NotificationFilterFailureSchema = v.object({
  notification_filter_failed_ids: v.pipe(
    v.string(),
    v.description('The IDs to retry.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type NotificationFilterFailureSchema = v.InferOutput<typeof NotificationFilterFailureSchema>

export const NotificationFilterFailureCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterFailureCreateSchema = v.InferOutput<
  typeof NotificationFilterFailureCreateSchema
>

export const NotificationFilterFailureListingSchema = v.partial(
  v.object({
    notification_filters: v.pipe(
      v.array(NotificationFilterSchema),
      v.description(
        'The types of notifications that will result in a url notification for this user.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    category: v.pipe(
      v.string(),
      v.description('The category of the failed notification.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    event_type: v.pipe(
      v.string(),
      v.description('The event type of the failed notification.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    object_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The object id used to generate the body of the notification.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    exception_message: v.pipe(
      v.string(),
      v.description('The exception bunq encountered when processing the callback.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    response_code: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The response code (or null) received from the endpoint.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterFailureListingSchema = v.InferOutput<
  typeof NotificationFilterFailureListingSchema
>

type NotificationFilterPushType = {
  notification_filters?: NotificationFilterPushType[] | undefined
}

export const NotificationFilterPushSchema: v.GenericSchema<NotificationFilterPushType> = v.partial(
  v.object({
    notification_filters: v.pipe(
      v.array(v.lazy(() => NotificationFilterPushSchema)),
      v.description(
        'The types of notifications that will result in a push notification for this user.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterPushSchema = v.InferOutput<typeof NotificationFilterPushSchema>

export const NotificationFilterPushCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterPushCreateSchema = v.InferOutput<
  typeof NotificationFilterPushCreateSchema
>

export const NotificationFilterPushListingSchema = v.partial(
  v.object({
    notification_filters: v.pipe(
      v.array(NotificationFilterPushSchema),
      v.description(
        'The types of notifications that will result in a push notification for this user.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterPushListingSchema = v.InferOutput<
  typeof NotificationFilterPushListingSchema
>

type NotificationFilterUrlType = { notification_filters?: NotificationFilterUrlType[] | undefined }

export const NotificationFilterUrlSchema: v.GenericSchema<NotificationFilterUrlType> = v.partial(
  v.object({
    notification_filters: v.pipe(
      v.array(v.lazy(() => NotificationFilterUrlSchema)),
      v.description(
        'The types of notifications that will result in a url notification for this user.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterUrlSchema = v.InferOutput<typeof NotificationFilterUrlSchema>

export const NotificationFilterUrlCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterUrlCreateSchema = v.InferOutput<
  typeof NotificationFilterUrlCreateSchema
>

export const NotificationFilterUrlListingSchema = v.partial(
  v.object({
    notification_filters: v.pipe(
      v.array(NotificationFilterUrlSchema),
      v.description(
        'The types of notifications that will result in a url notification for this user.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterUrlListingSchema = v.InferOutput<
  typeof NotificationFilterUrlListingSchema
>

export const NotificationFilterUrlMonetaryAccountSchema = v.partial(
  v.object({
    notification_filters: v.pipe(
      v.array(NotificationFilterUrlSchema),
      v.description(
        'The types of notifications that will result in a url notification for this monetary account.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterUrlMonetaryAccountSchema = v.InferOutput<
  typeof NotificationFilterUrlMonetaryAccountSchema
>

export const NotificationFilterUrlMonetaryAccountCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterUrlMonetaryAccountCreateSchema = v.InferOutput<
  typeof NotificationFilterUrlMonetaryAccountCreateSchema
>

export const NotificationFilterUrlMonetaryAccountListingSchema = v.partial(
  v.object({
    notification_filters: v.pipe(
      v.array(NotificationFilterUrlSchema),
      v.description(
        'The types of notifications that will result in a url notification for this monetary account.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type NotificationFilterUrlMonetaryAccountListingSchema = v.InferOutput<
  typeof NotificationFilterUrlMonetaryAccountListingSchema
>

export const OauthCallbackUrlSchema = v.object({
  url: v.pipe(
    v.string(),
    v.description('The URL for this callback.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
})

export type OauthCallbackUrlSchema = v.InferOutput<typeof OauthCallbackUrlSchema>

export const OauthCallbackUrlCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type OauthCallbackUrlCreateSchema = v.InferOutput<typeof OauthCallbackUrlCreateSchema>

export const OauthCallbackUrlDeleteSchema = v.object({})

export type OauthCallbackUrlDeleteSchema = v.InferOutput<typeof OauthCallbackUrlDeleteSchema>

export const OauthCallbackUrlListingSchema = v.partial(
  v.object({
    url: v.pipe(
      v.string(),
      v.description('The URL for this callback.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type OauthCallbackUrlListingSchema = v.InferOutput<typeof OauthCallbackUrlListingSchema>

export const OauthCallbackUrlReadSchema = v.partial(
  v.object({
    url: v.pipe(
      v.string(),
      v.description('The URL for this callback.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type OauthCallbackUrlReadSchema = v.InferOutput<typeof OauthCallbackUrlReadSchema>

export const OauthCallbackUrlUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type OauthCallbackUrlUpdateSchema = v.InferOutput<typeof OauthCallbackUrlUpdateSchema>

export const OauthClientSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description('The status of the Oauth Client, can be ACTIVE or CANCELLED.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  }),
)

export type OauthClientSchema = v.InferOutput<typeof OauthClientSchema>

export const OauthClientCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type OauthClientCreateSchema = v.InferOutput<typeof OauthClientCreateSchema>

export const OauthClientListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Id of the client.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The display name of this Oauth Client'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The Client ID associated with this Oauth Client'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    secret: v.pipe(
      v.string(),
      v.description('Secret associated with this Oauth Client'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    callback_url: v.pipe(
      v.array(OauthCallbackUrlSchema),
      v.description('The callback URLs which are bound to this Oauth Client'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type OauthClientListingSchema = v.InferOutput<typeof OauthClientListingSchema>

export const OauthClientReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Id of the client.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the pack group, can be ACTIVE, CANCELLED or CANCELLED_PENDING.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The display name of this Oauth Client'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    client_id: v.pipe(
      v.string(),
      v.description('The Client ID associated with this Oauth Client'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    secret: v.pipe(
      v.string(),
      v.description('Secret associated with this Oauth Client'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    callback_url: v.pipe(
      v.array(OauthCallbackUrlSchema),
      v.description('The callback URLs which are bound to this Oauth Client'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type OauthClientReadSchema = v.InferOutput<typeof OauthClientReadSchema>

export const OauthClientUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type OauthClientUpdateSchema = v.InferOutput<typeof OauthClientUpdateSchema>

export const PaymentAutoAllocateDefinitionSchema = v.object({
  type: v.pipe(
    v.string(),
    v.description('The type of definition.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  counterparty_alias: v.optional(
    v.pipe(
      PointerSchema,
      v.description('The alias of the party we are allocating the money to.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('The description for the payment.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  amount: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The amount to allocate.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  fraction: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The percentage of the triggering payment's amount to allocate."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the PaymentAutoAllocateDefinition.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  created: v.optional(
    v.pipe(
      v.string(),
      v.description('The timestamp when the PaymentAutoAllocateDefinition was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  updated: v.optional(
    v.pipe(
      v.string(),
      v.description('The timestamp when the PaymentAutoAllocateDefinition was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
})

export type PaymentAutoAllocateDefinitionSchema = v.InferOutput<
  typeof PaymentAutoAllocateDefinitionSchema
>

export const PaymentAutoAllocateSchema = v.object({
  payment_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The payment that should be used to define the triggers for the payment auto allocate.',
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  type: v.pipe(
    v.string(),
    v.description('Whether a payment should be sorted ONCE or RECURRING.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  definition: v.pipe(
    v.array(PaymentAutoAllocateDefinitionSchema),
    v.description('The definition of how the money should be allocated.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type PaymentAutoAllocateSchema = v.InferOutput<typeof PaymentAutoAllocateSchema>

export const PaymentAutoAllocateCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentAutoAllocateCreateSchema = v.InferOutput<typeof PaymentAutoAllocateCreateSchema>

export const PaymentAutoAllocateDefinitionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the PaymentAutoAllocateDefinition.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the PaymentAutoAllocateDefinition was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp when the PaymentAutoAllocateDefinition was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      PointerSchema,
      v.description('The alias of the party we are allocating the money to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description for the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('The amount to allocate.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    fraction: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The percentage of the triggering payment's amount to allocate."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentAutoAllocateDefinitionListingSchema = v.InferOutput<
  typeof PaymentAutoAllocateDefinitionListingSchema
>

export const PaymentAutoAllocateDeleteSchema = v.object({})

export type PaymentAutoAllocateDeleteSchema = v.InferOutput<typeof PaymentAutoAllocateDeleteSchema>

export const PaymentAutoAllocateInstanceListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the PaymentAutoAllocateInstance.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the PaymentAutoAllocateInstance was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp when the PaymentAutoAllocateInstance was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_auto_allocate_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the payment auto allocate this instance belongs to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the payment auto allocate instance. SUCCEEDED or FAILED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    error_message: v.pipe(
      v.array(ErrorSchema),
      v.description('The error message, if the payment auto allocating failed.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_batch: v.pipe(
      PaymentBatchSchema,
      v.description('The payment batch allocating all the payments.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the payment that triggered the allocating of the payments.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_ginmon_transaction_order: v.pipe(
      v.array(GinmonTransactionSchema),
      v.description('All Ginmon transaction orders executed with this instance.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentAutoAllocateInstanceListingSchema = v.InferOutput<
  typeof PaymentAutoAllocateInstanceListingSchema
>

export const PaymentAutoAllocateInstanceReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the PaymentAutoAllocateInstance.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the PaymentAutoAllocateInstance was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp when the PaymentAutoAllocateInstance was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_auto_allocate_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the payment auto allocate this instance belongs to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the payment auto allocate instance. SUCCEEDED or FAILED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    error_message: v.pipe(
      v.array(ErrorSchema),
      v.description('The error message, if the payment auto allocating failed.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_batch: v.pipe(
      PaymentBatchSchema,
      v.description('The payment batch allocating all the payments.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the payment that triggered the allocating of the payments.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_ginmon_transaction_order: v.pipe(
      v.array(GinmonTransactionSchema),
      v.description('All Ginmon transaction orders executed with this instance.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentAutoAllocateInstanceReadSchema = v.InferOutput<
  typeof PaymentAutoAllocateInstanceReadSchema
>

export const PaymentAutoAllocateListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the PaymentAutoAllocate.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the PaymentAutoAllocate was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp when the PaymentAutoAllocate was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    trigger_amount: v.pipe(
      AmountSchema,
      v.description('The amount on which this payment auto allocate will be triggered.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment: v.pipe(
      PaymentSchema,
      v.description('DEPRECATED: superseded by `payment_original` and `payment_latest`'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_original: v.pipe(
      PaymentSchema,
      v.description(
        'The payment that was used to define the triggers for this payment auto allocate.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_latest: v.pipe(
      PaymentSchema,
      v.description('The latest payment allocated using this payment auto allocate.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentAutoAllocateListingSchema = v.InferOutput<
  typeof PaymentAutoAllocateListingSchema
>

export const PaymentAutoAllocateReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the PaymentAutoAllocate.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the PaymentAutoAllocate was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp when the PaymentAutoAllocate was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    trigger_amount: v.pipe(
      AmountSchema,
      v.description('The amount on which this payment auto allocate will be triggered.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment: v.pipe(
      PaymentSchema,
      v.description('DEPRECATED: superseded by `payment_original` and `payment_latest`'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_original: v.pipe(
      PaymentSchema,
      v.description(
        'The payment that was used to define the triggers for this payment auto allocate.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_latest: v.pipe(
      PaymentSchema,
      v.description('The latest payment allocated using this payment auto allocate.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentAutoAllocateReadSchema = v.InferOutput<typeof PaymentAutoAllocateReadSchema>

export const PaymentAutoAllocateUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentAutoAllocateUpdateSchema = v.InferOutput<typeof PaymentAutoAllocateUpdateSchema>

export const PaymentAutoAllocateUserListingSchema = v.partial(
  v.object({
    PaymentAutoAllocate: v.pipe(
      PaymentAutoAllocateSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentAutoAllocateUserListingSchema = v.InferOutput<
  typeof PaymentAutoAllocateUserListingSchema
>

export const PaymentBatchCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentBatchCreateSchema = v.InferOutput<typeof PaymentBatchCreateSchema>

export const PaymentBatchListingSchema = v.partial(
  v.object({
    payments: v.pipe(
      PaymentBatchAnchoredPaymentSchema,
      v.description('The list of mutations that were made.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentBatchListingSchema = v.InferOutput<typeof PaymentBatchListingSchema>

export const PaymentBatchReadSchema = v.partial(
  v.object({
    payments: v.pipe(
      PaymentBatchAnchoredPaymentSchema,
      v.description('The list of mutations that were made.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentBatchReadSchema = v.InferOutput<typeof PaymentBatchReadSchema>

export const PaymentBatchUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentBatchUpdateSchema = v.InferOutput<typeof PaymentBatchUpdateSchema>

export const PaymentCreateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created Payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentCreateSchema = v.InferOutput<typeof PaymentCreateSchema>

export const PaymentListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created Payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the Payment was done.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description(
        'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_type: v.pipe(
      v.string(),
      v.description(
        'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_arrival_expected: v.pipe(
      PaymentArrivalExpectedSchema,
      v.description('Information about the expected arrival of the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_status: v.pipe(
      v.string(),
      v.description('The status of the bunq.to payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_sub_status: v.pipe(
      v.string(),
      v.description('The sub status of the bunq.to payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_share_url: v.pipe(
      v.string(),
      v.description('The status of the bunq.to payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_expiry: v.pipe(
      v.string(),
      v.description('When bunq.to payment is about to expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_time_responded: v.pipe(
      v.string(),
      v.description('The timestamp of when the bunq.to payment was responded to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The Attachments attached to the Payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_reference: v.pipe(
      v.string(),
      v.description('Optional data included with the Payment specific to the merchant.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    batch_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the PaymentBatch if this Payment was part of one.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    scheduled_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the JobScheduled if the Payment was scheduled.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description('A shipping Address provided with the Payment, currently unused.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_billing: v.pipe(
      AddressSchema,
      v.description('A billing Address provided with the Payment, currently unused.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    geolocation: v.pipe(
      GeolocationSchema,
      v.description('The Geolocation where the Payment was done from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance_after_mutation: v.pipe(
      AmountSchema,
      v.description('The new balance of the monetary account after the mutation.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_auto_allocate_instance: v.pipe(
      PaymentAutoAllocateInstanceSchema,
      v.description('A reference to the PaymentAutoAllocateInstance if it exists.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_suspended_outgoing: v.pipe(
      PaymentSuspendedOutgoingSchema,
      v.description('A reference to the PaymentSuspendedOutgoing if it exists.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_fee: v.pipe(
      PaymentFeeSchema,
      v.description('Incurred fee for the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentListingSchema = v.InferOutput<typeof PaymentListingSchema>

export const PaymentReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created Payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the Payment was done.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description(
        'The timestamp when the Payment was last updated (will be updated when chat messages are received).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The id of the MonetaryAccount the Payment was made to or from (depending on whether this is an incoming or outgoing Payment).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description(
        'The Amount transferred by the Payment. Will be negative for outgoing Payments and positive for incoming Payments (relative to the MonetaryAccount indicated by monetary_account_id).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description for the Payment. Maximum 140 characters for Payments to external IBANs, 9000 characters for Payments to only other bunq MonetaryAccounts.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of Payment, can be BUNQ, EBA_SCT, EBA_SDD, IDEAL, SWIFT or FIS (card).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_type: v.pipe(
      v.string(),
      v.description(
        'The sub-type of the Payment, can be PAYMENT, WITHDRAWAL, REVERSAL, REQUEST, BILLING, SCT, SDD or NLO.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_arrival_expected: v.pipe(
      PaymentArrivalExpectedSchema,
      v.description('Information about the expected arrival of the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_status: v.pipe(
      v.string(),
      v.description('The status of the bunq.to payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_sub_status: v.pipe(
      v.string(),
      v.description('The sub status of the bunq.to payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_share_url: v.pipe(
      v.string(),
      v.description('The status of the bunq.to payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_expiry: v.pipe(
      v.string(),
      v.description('When bunq.to payment is about to expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqto_time_responded: v.pipe(
      v.string(),
      v.description('The timestamp of when the bunq.to payment was responded to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentMonetaryAccountPaymentSchema),
      v.description('The Attachments attached to the Payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_reference: v.pipe(
      v.string(),
      v.description('Optional data included with the Payment specific to the merchant.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    batch_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the PaymentBatch if this Payment was part of one.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    scheduled_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the JobScheduled if the Payment was scheduled.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description('A shipping Address provided with the Payment, currently unused.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_billing: v.pipe(
      AddressSchema,
      v.description('A billing Address provided with the Payment, currently unused.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    geolocation: v.pipe(
      GeolocationSchema,
      v.description('The Geolocation where the Payment was done from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    balance_after_mutation: v.pipe(
      AmountSchema,
      v.description('The new balance of the monetary account after the mutation.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_auto_allocate_instance: v.pipe(
      PaymentAutoAllocateInstanceSchema,
      v.description('A reference to the PaymentAutoAllocateInstance if it exists.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_suspended_outgoing: v.pipe(
      PaymentSuspendedOutgoingSchema,
      v.description('A reference to the PaymentSuspendedOutgoing if it exists.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    payment_fee: v.pipe(
      PaymentFeeSchema,
      v.description('Incurred fee for the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentReadSchema = v.InferOutput<typeof PaymentReadSchema>

export const PaymentServiceProviderCredentialSchema = v.object({
  client_payment_service_provider_certificate: v.pipe(
    v.string(),
    v.description('Payment Services Directive 2 compatible QSEAL certificate'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  client_payment_service_provider_certificate_chain: v.pipe(
    v.string(),
    v.description('Intermediate and root certificate belonging to the provided certificate.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  client_public_key_signature: v.pipe(
    v.string(),
    v.description(
      'The Base64 encoded signature of the public key provided during installation and with the installation token appended as a nonce. Signed with the private key belonging to the QSEAL certificate.',
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type PaymentServiceProviderCredentialSchema = v.InferOutput<
  typeof PaymentServiceProviderCredentialSchema
>

export const PaymentServiceProviderCredentialCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentServiceProviderCredentialCreateSchema = v.InferOutput<
  typeof PaymentServiceProviderCredentialCreateSchema
>

export const PermittedDeviceSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('The description of the device that may use the credential.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    ip: v.pipe(
      v.string(),
      v.description('The IP address of the device that may use the credential.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PermittedDeviceSchema = v.InferOutput<typeof PermittedDeviceSchema>

export const PaymentServiceProviderCredentialReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the credential.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the credential object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the credential object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the credential.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    expiry_time: v.pipe(
      v.string(),
      v.description('When the status is PENDING_FIRST_USE: when the credential expires.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    token_value: v.pipe(
      v.string(),
      v.description('When the status is PENDING_FIRST_USE: the value of the token.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    permitted_device: v.pipe(
      PermittedDeviceSchema,
      v.description(
        'When the status is ACTIVE: the details of the device that may use the credential.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentServiceProviderCredentialReadSchema = v.InferOutput<
  typeof PaymentServiceProviderCredentialReadSchema
>

export const PaymentServiceProviderDraftPaymentSchema = v.object({
  sender_iban: v.pipe(
    v.string(),
    v.description('The IBAN of the sender.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  sender_name: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the sender.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  counterparty_iban: v.pipe(
    v.string(),
    v.description('The IBAN of the counterparty.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  counterparty_name: v.pipe(
    v.string(),
    v.description('The name of the counterparty.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  description: v.pipe(
    v.string(),
    v.description('Description of the payment.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  amount: v.pipe(
    AmountSchema,
    v.description('The Amount to transfer with the Payment. Must be bigger than 0.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The new status of the Draft Payment. Can only be set to REJECTED or CANCELLED by update.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
})

export type PaymentServiceProviderDraftPaymentSchema = v.InferOutput<
  typeof PaymentServiceProviderDraftPaymentSchema
>

export const PaymentServiceProviderDraftPaymentCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentServiceProviderDraftPaymentCreateSchema = v.InferOutput<
  typeof PaymentServiceProviderDraftPaymentCreateSchema
>

export const PaymentServiceProviderDraftPaymentListingSchema = v.partial(
  v.object({
    sender_iban: v.pipe(
      v.string(),
      v.description('The sender IBAN.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    receiver_iban: v.pipe(
      v.string(),
      v.description('The sender IBAN.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('The amount of the draft payment'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the draft payment'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentServiceProviderDraftPaymentListingSchema = v.InferOutput<
  typeof PaymentServiceProviderDraftPaymentListingSchema
>

export const PaymentServiceProviderDraftPaymentReadSchema = v.partial(
  v.object({
    sender_iban: v.pipe(
      v.string(),
      v.description('The sender IBAN.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    receiver_iban: v.pipe(
      v.string(),
      v.description('The sender IBAN.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('The amount of the draft payment'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the draft payment'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentServiceProviderDraftPaymentReadSchema = v.InferOutput<
  typeof PaymentServiceProviderDraftPaymentReadSchema
>

export const PaymentServiceProviderDraftPaymentUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentServiceProviderDraftPaymentUpdateSchema = v.InferOutput<
  typeof PaymentServiceProviderDraftPaymentUpdateSchema
>

export const PaymentServiceProviderIssuerTransactionSchema = v.object({
  counterparty_alias: v.pipe(
    PointerSchema,
    v.description('The counter party this transaction should be sent to.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  amount: v.pipe(
    AmountSchema,
    v.description('The money amount of this transaction'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  description: v.pipe(
    v.string(),
    v.description(
      'The description of this transaction, to be shown to the user and to the counter party.',
    ),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  url_redirect: v.pipe(
    v.string(),
    v.description(
      'The url to which the user should be redirected once the transaction is accepted or rejected.',
    ),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  time_expiry: v.optional(
    v.pipe(
      v.string(),
      v.description('The (optional) expiration time of the transaction. Defaults to 10 minutes.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The status of the transaction. Can only be used for cancelling the transaction.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
})

export type PaymentServiceProviderIssuerTransactionSchema = v.InferOutput<
  typeof PaymentServiceProviderIssuerTransactionSchema
>

export const PaymentServiceProviderIssuerTransactionCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentServiceProviderIssuerTransactionCreateSchema = v.InferOutput<
  typeof PaymentServiceProviderIssuerTransactionCreateSchema
>

export const PaymentServiceProviderIssuerTransactionListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of this transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The time this transaction was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The time this transaction was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description('The public uuid used to identify this transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The counter party this transaction should be sent to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('The money amount of this transaction'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description of this transaction, to be shown to the user and to the counter party.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    url_redirect: v.pipe(
      v.string(),
      v.description(
        'The url to which the user should be redirected once the transaction is accepted or rejected.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('The (optional) expiration time of the transaction. Defaults to 10 minutes.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the transaction. Can only be used for cancelling the transaction.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account this transaction is made from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentServiceProviderIssuerTransactionListingSchema = v.InferOutput<
  typeof PaymentServiceProviderIssuerTransactionListingSchema
>

export const PaymentServiceProviderIssuerTransactionReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of this transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The time this transaction was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The time this transaction was last updated.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description('The public uuid used to identify this transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The counter party this transaction should be sent to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount: v.pipe(
      AmountSchema,
      v.description('The money amount of this transaction'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description of this transaction, to be shown to the user and to the counter party.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    url_redirect: v.pipe(
      v.string(),
      v.description(
        'The url to which the user should be redirected once the transaction is accepted or rejected.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('The (optional) expiration time of the transaction. Defaults to 10 minutes.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the transaction. Can only be used for cancelling the transaction.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account this transaction is made from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentServiceProviderIssuerTransactionReadSchema = v.InferOutput<
  typeof PaymentServiceProviderIssuerTransactionReadSchema
>

export const PaymentServiceProviderIssuerTransactionUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PaymentServiceProviderIssuerTransactionUpdateSchema = v.InferOutput<
  typeof PaymentServiceProviderIssuerTransactionUpdateSchema
>

export const PermittedIpSchema = v.object({
  ip: v.pipe(
    v.string(),
    v.description('The IP address.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
})

export type PermittedIpSchema = v.InferOutput<typeof PermittedIpSchema>

export const PermittedIpCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PermittedIpCreateSchema = v.InferOutput<typeof PermittedIpCreateSchema>

export const PermittedIpListingSchema = v.partial(
  v.object({
    ip: v.pipe(
      v.string(),
      v.description('The IP address.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PermittedIpListingSchema = v.InferOutput<typeof PermittedIpListingSchema>

export const PermittedIpReadSchema = v.partial(
  v.object({
    ip: v.pipe(
      v.string(),
      v.description('The IP address.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the IP. May be "ACTIVE" or "INACTIVE". It is only possible to make requests from "ACTIVE" IP addresses. Only "ACTIVE" IPs will be billed.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PermittedIpReadSchema = v.InferOutput<typeof PermittedIpReadSchema>

export const PermittedIpUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type PermittedIpUpdateSchema = v.InferOutput<typeof PermittedIpUpdateSchema>

export const RequestInquiryBatchCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestInquiryBatchCreateSchema = v.InferOutput<typeof RequestInquiryBatchCreateSchema>

export const RequestInquiryBatchListingSchema = v.partial(
  v.object({
    request_inquiries: v.pipe(
      v.array(RequestInquirySchema),
      v.description('The list of requests that were made.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_amount_inquired: v.pipe(
      AmountSchema,
      v.description('The total amount originally inquired for this batch.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reference_split_the_bill: v.pipe(
      RequestReferenceSplitTheBillAnchorObjectSchema,
      v.description(
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestInquiryBatchListingSchema = v.InferOutput<
  typeof RequestInquiryBatchListingSchema
>

export const RequestInquiryBatchReadSchema = v.partial(
  v.object({
    request_inquiries: v.pipe(
      v.array(RequestInquirySchema),
      v.description('The list of requests that were made.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    total_amount_inquired: v.pipe(
      AmountSchema,
      v.description('The total amount originally inquired for this batch.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reference_split_the_bill: v.pipe(
      RequestReferenceSplitTheBillAnchorObjectSchema,
      v.description(
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestInquiryBatchReadSchema = v.InferOutput<typeof RequestInquiryBatchReadSchema>

export const RequestInquiryBatchUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestInquiryBatchUpdateSchema = v.InferOutput<typeof RequestInquiryBatchUpdateSchema>

export const RequestInquiryCreateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created RequestInquiry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestInquiryCreateSchema = v.InferOutput<typeof RequestInquiryCreateSchema>

export const RequestInquiryListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created RequestInquiry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the payment request's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the payment request's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_responded: v.pipe(
      v.string(),
      v.description('The timestamp of when the payment request was responded to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('The timestamp of when the payment request expired.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account the request response applies to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_inquired: v.pipe(
      AmountSchema,
      v.description('The requested amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_responded: v.pipe(
      AmountSchema,
      v.description('The responded amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description(
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_revoked: v.pipe(
      LabelUserSchema,
      v.description(
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the inquiry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_reference: v.pipe(
      v.string(),
      v.description(
        "The client's custom reference that was attached to the request and the mutation.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(BunqIdSchema),
      v.description('The attachments attached to the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    batch_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the batch if the request was part of a batch.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    scheduled_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the scheduled job if the request was scheduled.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    minimum_age: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The minimum age the user accepting the RequestInquiry must have.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    require_address: v.pipe(
      v.string(),
      v.description('Whether or not an address must be provided on accept.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqme_share_url: v.pipe(
      v.string(),
      v.description('The url that points to the bunq.me request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    redirect_url: v.pipe(
      v.string(),
      v.description('The URL which the user is sent to after accepting or rejecting the Request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description(
        'The shipping address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_billing: v.pipe(
      AddressSchema,
      v.description(
        'The billing address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    geolocation: v.pipe(
      GeolocationSchema,
      v.description('The geolocation where the payment was done.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reference_split_the_bill: v.pipe(
      RequestReferenceSplitTheBillAnchorObjectSchema,
      v.description(
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestInquiryListingSchema = v.InferOutput<typeof RequestInquiryListingSchema>

export const RequestInquiryReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the created RequestInquiry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the payment request's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the payment request's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_responded: v.pipe(
      v.string(),
      v.description('The timestamp of when the payment request was responded to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('The timestamp of when the payment request expired.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account the request response applies to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_inquired: v.pipe(
      AmountSchema,
      v.description('The requested amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_responded: v.pipe(
      AmountSchema,
      v.description('The responded amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description(
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_revoked: v.pipe(
      LabelUserSchema,
      v.description(
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the inquiry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_reference: v.pipe(
      v.string(),
      v.description(
        "The client's custom reference that was attached to the request and the mutation.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(BunqIdSchema),
      v.description('The attachments attached to the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    batch_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the batch if the request was part of a batch.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    scheduled_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the scheduled job if the request was scheduled.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    minimum_age: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The minimum age the user accepting the RequestInquiry must have.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    require_address: v.pipe(
      v.string(),
      v.description('Whether or not an address must be provided on accept.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bunqme_share_url: v.pipe(
      v.string(),
      v.description('The url that points to the bunq.me request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    redirect_url: v.pipe(
      v.string(),
      v.description('The URL which the user is sent to after accepting or rejecting the Request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description(
        'The shipping address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_billing: v.pipe(
      AddressSchema,
      v.description(
        'The billing address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    geolocation: v.pipe(
      GeolocationSchema,
      v.description('The geolocation where the payment was done.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reference_split_the_bill: v.pipe(
      RequestReferenceSplitTheBillAnchorObjectSchema,
      v.description(
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestInquiryReadSchema = v.InferOutput<typeof RequestInquiryReadSchema>

export const RequestInquiryUpdateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the payment request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the payment request's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the payment request's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_responded: v.pipe(
      v.string(),
      v.description('The timestamp of when the payment request was responded to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('The timestamp of when the payment request expired.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account the request response applies to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_inquired: v.pipe(
      AmountSchema,
      v.description('The requested amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_responded: v.pipe(
      AmountSchema,
      v.description('The responded amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description(
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_revoked: v.pipe(
      LabelUserSchema,
      v.description(
        "The label that's displayed to the counterparty with the mutation. Includes user.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the MonetaryAccount the money was requested from.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the inquiry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    merchant_reference: v.pipe(
      v.string(),
      v.description(
        "The client's custom reference that was attached to the request and the mutation.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(BunqIdSchema),
      v.description('The attachments attached to the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    batch_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the batch if the request was part of a batch.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    scheduled_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the scheduled job if the request was scheduled.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    minimum_age: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The minimum age the user accepting the RequestInquiry must have.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    require_address: v.pipe(
      v.string(),
      v.description('Whether or not an address must be provided on accept.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description(
        'The shipping address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_billing: v.pipe(
      AddressSchema,
      v.description(
        'The billing address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    geolocation: v.pipe(
      GeolocationSchema,
      v.description('The geolocation where the payment was done.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reference_split_the_bill: v.pipe(
      RequestReferenceSplitTheBillAnchorObjectSchema,
      v.description(
        'The reference to the object used for split the bill. Can be Payment, PaymentBatch, ScheduleInstance, RequestResponse and MasterCardAction',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestInquiryUpdateSchema = v.InferOutput<typeof RequestInquiryUpdateSchema>

export const RequestResponseListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the Request Response.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the Request Response was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description(
        'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_responded: v.pipe(
      v.string(),
      v.description('The timestamp of when the RequestResponse was responded to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('The timestamp of when the RequestResponse expired or will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_refund_requested: v.pipe(
      v.string(),
      v.description('The timestamp of when a refund request for the RequestResponse was claimed.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_refunded: v.pipe(
      v.string(),
      v.description('The timestamp of when the RequestResponse was refunded.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_refund_requested: v.pipe(
      LabelUserSchema,
      v.description('The label of the user that requested the refund.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccount the RequestResponse was received on.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_inquired: v.pipe(
      AmountSchema,
      v.description('The requested Amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_responded: v.pipe(
      AmountSchema,
      v.description('The Amount the RequestResponse was accepted with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentSchema),
      v.description('The Attachments attached to the RequestResponse.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    minimum_age: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The minimum age the user accepting the RequestResponse must have.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    require_address: v.pipe(
      v.string(),
      v.description('Whether or not an address must be provided on accept.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    geolocation: v.pipe(
      GeolocationSchema,
      v.description('The Geolocation where the RequestResponse was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_type: v.pipe(
      v.string(),
      v.description(
        'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    redirect_url: v.pipe(
      v.string(),
      v.description('The URL which the user is sent to after accepting or rejecting the Request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_billing: v.pipe(
      AddressSchema,
      v.description(
        'The billing address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description(
        'The shipping address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    credit_scheme_identifier: v.pipe(
      v.string(),
      v.description(
        'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mandate_identifier: v.pipe(
      v.string(),
      v.description('The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    registration_action: v.pipe(
      v.string(),
      v.description(
        'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    eligible_whitelist_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The whitelist id for this action or null.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    event_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the latest event for the request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_preferred_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the monetary account this user prefers to pay the request from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestResponseListingSchema = v.InferOutput<typeof RequestResponseListingSchema>

export const RequestResponseReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the Request Response.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp when the Request Response was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description(
        'The timestamp when the Request Response was last updated (will be updated when chat messages are received).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_responded: v.pipe(
      v.string(),
      v.description('The timestamp of when the RequestResponse was responded to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('The timestamp of when the RequestResponse expired or will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_refund_requested: v.pipe(
      v.string(),
      v.description('The timestamp of when a refund request for the RequestResponse was claimed.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_refunded: v.pipe(
      v.string(),
      v.description('The timestamp of when the RequestResponse was refunded.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_refund_requested: v.pipe(
      LabelUserSchema,
      v.description('The label of the user that requested the refund.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccount the RequestResponse was received on.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_inquired: v.pipe(
      AmountSchema,
      v.description('The requested Amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_responded: v.pipe(
      AmountSchema,
      v.description('The Amount the RequestResponse was accepted with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The status of the RequestResponse. Can be ACCEPTED, PENDING, REJECTED, REFUND_REQUESTED, REFUNDED or REVOKED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentSchema),
      v.description('The Attachments attached to the RequestResponse.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    minimum_age: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The minimum age the user accepting the RequestResponse must have.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    require_address: v.pipe(
      v.string(),
      v.description('Whether or not an address must be provided on accept.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    geolocation: v.pipe(
      GeolocationSchema,
      v.description('The Geolocation where the RequestResponse was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of the RequestInquiry. Can be DIRECT_DEBIT, DIRECT_DEBIT_B2B, IDEAL, SOFORT or INTERNAL.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_type: v.pipe(
      v.string(),
      v.description(
        'The subtype of the RequestInquiry. Can be ONCE or RECURRING for DIRECT_DEBIT RequestInquiries and NONE for all other.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    redirect_url: v.pipe(
      v.string(),
      v.description('The URL which the user is sent to after accepting or rejecting the Request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_billing: v.pipe(
      AddressSchema,
      v.description(
        'The billing address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description(
        'The shipping address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    credit_scheme_identifier: v.pipe(
      v.string(),
      v.description(
        'The credit scheme id provided by the counterparty for DIRECT_DEBIT inquiries.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mandate_identifier: v.pipe(
      v.string(),
      v.description('The mandate id provided by the counterparty for DIRECT_DEBIT inquiries.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    registration_action: v.pipe(
      v.string(),
      v.description(
        'Recommended registration action after IdealIssuerTransaction from iDEAL issuer transaction.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    eligible_whitelist_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The whitelist id for this action or null.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    event_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the latest event for the request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_preferred_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the monetary account this user prefers to pay the request from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestResponseReadSchema = v.InferOutput<typeof RequestResponseReadSchema>

export const RequestResponseUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type RequestResponseUpdateSchema = v.InferOutput<typeof RequestResponseUpdateSchema>

export const SandboxUserCompanySchema = v.object({})

export type SandboxUserCompanySchema = v.InferOutput<typeof SandboxUserCompanySchema>

export const SandboxUserCompanyCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SandboxUserCompanyCreateSchema = v.InferOutput<typeof SandboxUserCompanyCreateSchema>

export const SandboxUserPersonSchema = v.object({})

export type SandboxUserPersonSchema = v.InferOutput<typeof SandboxUserPersonSchema>

export const SandboxUserPersonCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SandboxUserPersonCreateSchema = v.InferOutput<typeof SandboxUserPersonCreateSchema>

export const ScheduleInstanceListingSchema = v.partial(
  v.object({
    state: v.pipe(
      v.string(),
      v.description(
        'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_start: v.pipe(
      v.string(),
      v.description('The schedule start time (UTC).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_end: v.pipe(
      v.string(),
      v.description('The schedule end time (UTC).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    error_message: v.pipe(
      v.array(ErrorSchema),
      v.description(
        'The message when the scheduled instance has run and failed due to user error.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    scheduled_object: v.pipe(
      ScheduleAnchorObjectSchema,
      v.description('The scheduled object. (Payment, PaymentBatch)'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    result_object: v.pipe(
      ScheduleInstanceAnchorObjectSchema,
      v.description('The result object of this schedule instance. (Payment, PaymentBatch)'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ScheduleInstanceListingSchema = v.InferOutput<typeof ScheduleInstanceListingSchema>

export const ScheduleInstanceReadSchema = v.partial(
  v.object({
    state: v.pipe(
      v.string(),
      v.description(
        'The state of the scheduleInstance. (FINISHED_SUCCESSFULLY, RETRY, FAILED_USER_ERROR)',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_start: v.pipe(
      v.string(),
      v.description('The schedule start time (UTC).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_end: v.pipe(
      v.string(),
      v.description('The schedule end time (UTC).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    error_message: v.pipe(
      v.array(ErrorSchema),
      v.description(
        'The message when the scheduled instance has run and failed due to user error.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    scheduled_object: v.pipe(
      ScheduleAnchorObjectSchema,
      v.description('The scheduled object. (Payment, PaymentBatch)'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    result_object: v.pipe(
      ScheduleInstanceAnchorObjectSchema,
      v.description('The result object of this schedule instance. (Payment, PaymentBatch)'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    request_reference_split_the_bill: v.pipe(
      v.array(RequestInquiryReferenceSchema),
      v.description(
        'The reference to the object used for split the bill. Can be RequestInquiry or RequestInquiryBatch',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ScheduleInstanceReadSchema = v.InferOutput<typeof ScheduleInstanceReadSchema>

export const ScheduleInstanceUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ScheduleInstanceUpdateSchema = v.InferOutput<typeof ScheduleInstanceUpdateSchema>

export const ScheduleListingSchema = v.partial(
  v.object({
    time_start: v.pipe(
      v.string(),
      v.description('The schedule start time (UTC).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_end: v.pipe(
      v.string(),
      v.description('The schedule end time (UTC).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    recurrence_unit: v.pipe(
      v.string(),
      v.description(
        'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    recurrence_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    object: v.pipe(
      ScheduleAnchorObjectSchema,
      v.description('The scheduled object. (Payment, PaymentBatch)'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ScheduleListingSchema = v.InferOutput<typeof ScheduleListingSchema>

export const SchedulePaymentBatchCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SchedulePaymentBatchCreateSchema = v.InferOutput<
  typeof SchedulePaymentBatchCreateSchema
>

export const SchedulePaymentBatchDeleteSchema = v.object({})

export type SchedulePaymentBatchDeleteSchema = v.InferOutput<
  typeof SchedulePaymentBatchDeleteSchema
>

export const SchedulePaymentBatchReadSchema = v.partial(
  v.object({
    payments: v.pipe(
      v.array(SchedulePaymentEntrySchema),
      v.description('The payment details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    schedule: v.pipe(
      ScheduleSchema,
      v.description('The schedule details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SchedulePaymentBatchReadSchema = v.InferOutput<typeof SchedulePaymentBatchReadSchema>

export const SchedulePaymentBatchUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SchedulePaymentBatchUpdateSchema = v.InferOutput<
  typeof SchedulePaymentBatchUpdateSchema
>

export const SchedulePaymentCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SchedulePaymentCreateSchema = v.InferOutput<typeof SchedulePaymentCreateSchema>

export const SchedulePaymentDeleteSchema = v.object({})

export type SchedulePaymentDeleteSchema = v.InferOutput<typeof SchedulePaymentDeleteSchema>

export const SchedulePaymentListingSchema = v.partial(
  v.object({
    payment: v.pipe(
      SchedulePaymentEntrySchema,
      v.description('The payment details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    schedule: v.pipe(
      ScheduleSchema,
      v.description('The schedule details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    purpose: v.pipe(
      v.string(),
      v.description('The schedule purpose.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SchedulePaymentListingSchema = v.InferOutput<typeof SchedulePaymentListingSchema>

export const SchedulePaymentReadSchema = v.partial(
  v.object({
    payment: v.pipe(
      SchedulePaymentEntrySchema,
      v.description('The payment details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    schedule: v.pipe(
      ScheduleSchema,
      v.description('The schedule details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    purpose: v.pipe(
      v.string(),
      v.description('The schedule purpose.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SchedulePaymentReadSchema = v.InferOutput<typeof SchedulePaymentReadSchema>

export const SchedulePaymentUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SchedulePaymentUpdateSchema = v.InferOutput<typeof SchedulePaymentUpdateSchema>

export const ScheduleReadSchema = v.partial(
  v.object({
    time_start: v.pipe(
      v.string(),
      v.description('The schedule start time (UTC).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_end: v.pipe(
      v.string(),
      v.description('The schedule end time (UTC).'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    recurrence_unit: v.pipe(
      v.string(),
      v.description(
        'The schedule recurrence unit, options: ONCE, HOURLY, DAILY, WEEKLY, MONTHLY, YEARLY',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    recurrence_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The schedule recurrence size. For example size 4 and unit WEEKLY means the recurrence is every 4 weeks.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The schedule status, options: ACTIVE, FINISHED, CANCELLED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    object: v.pipe(
      ScheduleAnchorObjectSchema,
      v.description('The scheduled object. (Payment, PaymentBatch)'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ScheduleReadSchema = v.InferOutput<typeof ScheduleReadSchema>

export const ScheduleUserListingSchema = v.object({})

export type ScheduleUserListingSchema = v.InferOutput<typeof ScheduleUserListingSchema>

export const ServerErrorSchema = v.object({})

export type ServerErrorSchema = v.InferOutput<typeof ServerErrorSchema>

export const ServerErrorCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ServerErrorCreateSchema = v.InferOutput<typeof ServerErrorCreateSchema>

export const SessionDeleteSchema = v.object({})

export type SessionDeleteSchema = v.InferOutput<typeof SessionDeleteSchema>

export const SessionServerSchema = v.object({
  secret: v.pipe(
    v.string(),
    v.description(
      'The API key of the user you want to login. If your API key has not been used before, it will be bound to the ip address of this DeviceServer.',
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type SessionServerSchema = v.InferOutput<typeof SessionServerSchema>

export const SessionServerTokenSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the Token.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    token: v.pipe(
      v.string(),
      v.description(
        'The Session token is the token the client has to provide in the "X-Bunq-Client-Authentication" header for each API call that requires a Session (only the creation of a Installation and DeviceServer don\'t require a Session).',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SessionServerTokenSchema = v.InferOutput<typeof SessionServerTokenSchema>

export const UserPersonSchema = v.partial(
  v.object({
    subscription_type: v.pipe(
      v.string(),
      v.description('The subscription type the user should start on.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    first_name: v.pipe(
      v.string(),
      v.description("The person's first name."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    middle_name: v.pipe(
      v.string(),
      v.description("The person's middle name."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    last_name: v.pipe(
      v.string(),
      v.description("The person's last name."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    public_nick_name: v.pipe(
      v.string(),
      v.description('The public nick name for the person.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    address_main: v.pipe(
      AddressSchema,
      v.description("The person's main address."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    address_postal: v.pipe(
      AddressSchema,
      v.description("The person's postal address."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    avatar_uuid: v.pipe(
      v.string(),
      v.description("The public UUID of the user's avatar."),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    tax_resident: v.pipe(
      v.array(TaxResidentSchema),
      v.description("The user's tax residence numbers for different countries."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    document_type: v.pipe(
      v.string(),
      v.description('The type of identification document the person registered with.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    document_number: v.pipe(
      v.string(),
      v.description('The identification document number the person registered with.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    document_country_of_issuance: v.pipe(
      v.string(),
      v.description(
        'The country which issued the identification document the person registered with.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    document_front_attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The reference to the uploaded picture/scan of the front side of the identification document.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    document_back_attachment_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The reference to the uploaded picture/scan of the back side of the identification document.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    date_of_birth: v.pipe(
      v.string(),
      v.description("The person's date of birth. Accepts ISO8601 date formats."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    nationality: v.pipe(
      v.string(),
      v.description("The person's nationality. Formatted as a SO 3166-1 alpha-2 country code."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    all_nationality: v.pipe(
      v.array(v.string()),
      v.description("All of the person's nationalities."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    region: v.pipe(
      v.string(),
      v.description(
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    gender: v.pipe(
      v.string(),
      v.description("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    legal_guardian_alias: v.pipe(
      PointerSchema,
      v.description('The legal guardian of the user. Required for minors.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    session_timeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The setting for the session timeout of the user in seconds.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    daily_limit_without_confirmation_login: v.pipe(
      AmountSchema,
      v.description('The amount the user can pay in the session without asking for credentials.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The display name for the person.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
    signup_track_type: v.pipe(
      v.string(),
      v.description('The type of signup track the user is following.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the modified person object.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the person object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the person object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The person's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    legal_name: v.pipe(
      v.string(),
      v.description("The person's legal name."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The aliases of the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description("The person's shipping address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    place_of_birth: v.pipe(
      v.string(),
      v.description("The person's place of birth."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    country_of_birth: v.pipe(
      v.string(),
      v.description(
        "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description("The user's avatar."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    version_terms_of_service: v.pipe(
      v.string(),
      v.description('The version of the terms of service accepted by the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    notification_filters: v.pipe(
      v.array(NotificationFilterSchema),
      v.description(
        'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    relations: v.pipe(
      v.array(RelationUserSchema),
      v.description('The relations for this user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserPersonSchema = v.InferOutput<typeof UserPersonSchema>

export const UserPaymentServiceProviderSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the user object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the user object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    certificate_distinguished_name: v.pipe(
      v.string(),
      v.description('The distinguished name from the certificate used to identify this user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The aliases of the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description("The user's avatar."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description('The user sub-status. Can be: NONE'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The providers's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The display name for the provider.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_nick_name: v.pipe(
      v.string(),
      v.description('The public nick name for the provider.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    region: v.pipe(
      v.string(),
      v.description(
        "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    session_timeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The setting for the session timeout of the user in seconds.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserPaymentServiceProviderSchema = v.InferOutput<
  typeof UserPaymentServiceProviderSchema
>

export const UserApiKeyAnchoredUserSchema = v.partial(
  v.object({
    UserPerson: v.pipe(
      UserPersonSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    UserCompany: v.pipe(
      UserCompanySchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    UserPaymentServiceProvider: v.pipe(
      UserPaymentServiceProviderSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserApiKeyAnchoredUserSchema = v.InferOutput<typeof UserApiKeyAnchoredUserSchema>

export const UserApiKeySchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the user object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the user object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    requested_by_user: v.pipe(
      UserApiKeyAnchoredUserSchema,
      v.description('The user who requested access.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    granted_by_user: v.pipe(
      UserApiKeyAnchoredUserSchema,
      v.description('The user who granted access.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserApiKeySchema = v.InferOutput<typeof UserApiKeySchema>

export const SessionServerCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The Id object of the created Session.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    Token: v.pipe(
      SessionServerTokenSchema,
      v.description('The token object of this Session.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    UserCompany: v.pipe(
      UserCompanySchema,
      v.description('The UserCompany object that is logged in with this Session.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    UserPerson: v.pipe(
      UserPersonSchema,
      v.description('The UserPerson object that is logged in with this Session.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    UserApiKey: v.pipe(
      UserApiKeySchema,
      v.description('The UserApiKey object that is logged in with this Session.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    UserPaymentServiceProvider: v.pipe(
      UserPaymentServiceProviderSchema,
      v.description('The UserPaymentServiceProvider object that is logged in with this Session.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SessionServerCreateSchema = v.InferOutput<typeof SessionServerCreateSchema>

export const ShareInviteMonetaryAccountInquiryCreateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the newly created share invite.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ShareInviteMonetaryAccountInquiryCreateSchema = v.InferOutput<
  typeof ShareInviteMonetaryAccountInquiryCreateSchema
>

export const ShareInviteMonetaryAccountInquiryListingSchema = v.partial(
  v.object({
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description("The label of the monetary account that's being shared."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The user who created the share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_revoked: v.pipe(
      LabelUserSchema,
      v.description('The user who revoked the share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_user_alias: v.pipe(
      LabelUserSchema,
      v.description('The label of the user to share with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account the share applies to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    access_type: v.pipe(
      v.string(),
      v.description('Type of access that is in place.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    relationship: v.pipe(
      v.string(),
      v.description('The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the newly created share invite.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ShareInviteMonetaryAccountInquiryListingSchema = v.InferOutput<
  typeof ShareInviteMonetaryAccountInquiryListingSchema
>

export const ShareInviteMonetaryAccountInquiryReadSchema = v.partial(
  v.object({
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description("The label of the monetary account that's being shared."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The user who created the share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_revoked: v.pipe(
      LabelUserSchema,
      v.description('The user who revoked the share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_user_alias: v.pipe(
      LabelUserSchema,
      v.description('The label of the user to share with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account the share applies to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    access_type: v.pipe(
      v.string(),
      v.description('Type of access that is in place.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    relationship: v.pipe(
      v.string(),
      v.description('The relationship: COMPANY_DIRECTOR, COMPANY_EMPLOYEE, etc'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the newly created share invite.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ShareInviteMonetaryAccountInquiryReadSchema = v.InferOutput<
  typeof ShareInviteMonetaryAccountInquiryReadSchema
>

export const ShareInviteMonetaryAccountInquiryUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ShareInviteMonetaryAccountInquiryUpdateSchema = v.InferOutput<
  typeof ShareInviteMonetaryAccountInquiryUpdateSchema
>

export const ShareInviteMonetaryAccountResponseListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the ShareInviteBankResponse.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp of the ShareInviteBankResponse creation.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp of the ShareInviteBankResponse last update.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account and user who created the share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_cancelled: v.pipe(
      LabelUserSchema,
      v.description('The user who cancelled the share if it has been revoked or rejected.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    draft_share_invite_bank_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the draft share invite bank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    share_detail: v.pipe(
      ShareDetailSchema,
      v.description('The share details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    access_type: v.pipe(
      v.string(),
      v.description(
        'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    relation_user: v.pipe(
      RelationUserSchema,
      v.description('All of the relation users towards this MA.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    share_type: v.pipe(
      v.string(),
      v.description('The share type, either STANDARD or MUTUAL.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    start_date: v.pipe(
      v.string(),
      v.description('The start date of this share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    end_date: v.pipe(
      v.string(),
      v.description('The expiration date of this share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description of this share. It is basically the monetary account description.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ShareInviteMonetaryAccountResponseListingSchema = v.InferOutput<
  typeof ShareInviteMonetaryAccountResponseListingSchema
>

export const ShareInviteMonetaryAccountResponseReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the ShareInviteBankResponse.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description('The timestamp of the ShareInviteBankResponse creation.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description('The timestamp of the ShareInviteBankResponse last update.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The monetary account and user who created the share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_cancelled: v.pipe(
      LabelUserSchema,
      v.description('The user who cancelled the share if it has been revoked or rejected.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The id of the monetary account the ACCEPTED share applies to. null otherwise.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    draft_share_invite_bank_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the draft share invite bank.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    share_detail: v.pipe(
      ShareDetailSchema,
      v.description('The share details.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    access_type: v.pipe(
      v.string(),
      v.description(
        'Type of access that is wanted, one of VIEW_BALANCE, VIEW_TRANSACTION, DRAFT_PAYMENT or FULL_TRANSIENT',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the share. Can be ACTIVE, REVOKED, REJECTED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    relation_user: v.pipe(
      RelationUserSchema,
      v.description('All of the relation users towards this MA.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    share_type: v.pipe(
      v.string(),
      v.description('The share type, either STANDARD or MUTUAL.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    start_date: v.pipe(
      v.string(),
      v.description('The start date of this share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    end_date: v.pipe(
      v.string(),
      v.description('The expiration date of this share.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description of this share. It is basically the monetary account description.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ShareInviteMonetaryAccountResponseReadSchema = v.InferOutput<
  typeof ShareInviteMonetaryAccountResponseReadSchema
>

export const ShareInviteMonetaryAccountResponseUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type ShareInviteMonetaryAccountResponseUpdateSchema = v.InferOutput<
  typeof ShareInviteMonetaryAccountResponseUpdateSchema
>

export const SofortMerchantTransactionListingSchema = v.partial(
  v.object({
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account this sofort merchant transaction links to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The alias of the monetary account to add money to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The alias of the monetary account the money comes from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_guaranteed: v.pipe(
      AmountSchema,
      v.description(
        'In case of a successful transaction, the amount of money that will be transferred.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_requested: v.pipe(
      AmountSchema,
      v.description('The requested amount of money to add.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer: v.pipe(
      v.string(),
      v.description('The BIC of the issuer.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer_authentication_url: v.pipe(
      v.string(),
      v.description('The URL to visit to '),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    error_message: v.pipe(
      v.array(ErrorSchema),
      v.description('The error message of the transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    transaction_identifier: v.pipe(
      v.string(),
      v.description("The 'transaction ID' of the Sofort transaction."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SofortMerchantTransactionListingSchema = v.InferOutput<
  typeof SofortMerchantTransactionListingSchema
>

export const SofortMerchantTransactionReadSchema = v.partial(
  v.object({
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the monetary account this sofort merchant transaction links to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The alias of the monetary account to add money to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The alias of the monetary account the money comes from.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_guaranteed: v.pipe(
      AmountSchema,
      v.description(
        'In case of a successful transaction, the amount of money that will be transferred.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_requested: v.pipe(
      AmountSchema,
      v.description('The requested amount of money to add.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer: v.pipe(
      v.string(),
      v.description('The BIC of the issuer.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    issuer_authentication_url: v.pipe(
      v.string(),
      v.description('The URL to visit to '),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    error_message: v.pipe(
      v.array(ErrorSchema),
      v.description('The error message of the transaction.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    transaction_identifier: v.pipe(
      v.string(),
      v.description("The 'transaction ID' of the Sofort transaction."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type SofortMerchantTransactionReadSchema = v.InferOutput<
  typeof SofortMerchantTransactionReadSchema
>

export const TokenQrRequestIdealSchema = v.object({
  token: v.pipe(
    v.string(),
    v.description('The token passed from a site or read from a QR code.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type TokenQrRequestIdealSchema = v.InferOutput<typeof TokenQrRequestIdealSchema>

export const TokenQrRequestIdealCreateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the RequestResponse.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_responded: v.pipe(
      v.string(),
      v.description('The timestamp of when the RequestResponse was responded to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('The timestamp of when the RequestResponse expired or will expire.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the MonetaryAccount the RequestResponse was received on.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_inquired: v.pipe(
      AmountSchema,
      v.description('The requested Amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_responded: v.pipe(
      AmountSchema,
      v.description('The Amount the RequestResponse was accepted with.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the MonetaryAccount this RequestResponse was received on.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount with the public information of the MonetaryAccount that is requesting money with this RequestResponse.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    description: v.pipe(
      v.string(),
      v.description(
        'The description for the RequestResponse provided by the requesting party. Maximum 9000 characters.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    attachment: v.pipe(
      v.array(AttachmentSchema),
      v.description('The Attachments attached to the RequestResponse.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the created RequestResponse. Can only be PENDING.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    minimum_age: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The minimum age the user accepting the RequestResponse must have.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    require_address: v.pipe(
      v.string(),
      v.description('Whether or not an address must be provided on accept.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description(
        'The shipping address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_billing: v.pipe(
      AddressSchema,
      v.description(
        'The billing address provided by the accepting user if an address was requested.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    geolocation: v.pipe(
      GeolocationSchema,
      v.description('The Geolocation where the RequestResponse was created.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    redirect_url: v.pipe(
      v.string(),
      v.description('The URL which the user is sent to after accepting or rejecting the Request.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the RequestResponse. Can be only be IDEAL.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_type: v.pipe(
      v.string(),
      v.description('The subtype of the RequestResponse. Can be only be NONE.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    eligible_whitelist_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The whitelist id for this action or null.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TokenQrRequestIdealCreateSchema = v.InferOutput<typeof TokenQrRequestIdealCreateSchema>

export const TokenQrRequestSofortSchema = v.object({
  token: v.pipe(
    v.string(),
    v.description('The token passed from a site or read from a QR code.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
})

export type TokenQrRequestSofortSchema = v.InferOutput<typeof TokenQrRequestSofortSchema>

export const TokenQrRequestSofortCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TokenQrRequestSofortCreateSchema = v.InferOutput<
  typeof TokenQrRequestSofortCreateSchema
>

export const TransferwiseRequirementFieldGroupValidationAsyncParamsSchema = v.partial(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The parameter key.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    parameter_name: v.pipe(
      v.string(),
      v.description('The parameter label.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    required: v.pipe(
      v.boolean(),
      v.description('Shows whether the parameter is required or not.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseRequirementFieldGroupValidationAsyncParamsSchema = v.InferOutput<
  typeof TransferwiseRequirementFieldGroupValidationAsyncParamsSchema
>

export const TransferwiseRequirementFieldGroupValidationAsyncSchema = v.partial(
  v.object({
    url: v.pipe(
      v.string(),
      v.description('The url to be used to validate user input.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    params: v.pipe(
      TransferwiseRequirementFieldGroupValidationAsyncParamsSchema,
      v.description('The parameters to send when validating user input.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseRequirementFieldGroupValidationAsyncSchema = v.InferOutput<
  typeof TransferwiseRequirementFieldGroupValidationAsyncSchema
>

export const TransferwiseRequirementFieldGroupValuesAllowedSchema = v.partial(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The key.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The label.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseRequirementFieldGroupValuesAllowedSchema = v.InferOutput<
  typeof TransferwiseRequirementFieldGroupValuesAllowedSchema
>

export const TransferwiseRequirementFieldGroupSchema = v.partial(
  v.object({
    key: v.pipe(
      v.string(),
      v.description('The key of the field. This is the value to send as input.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The field\'s input type: "text", "select" or "radio".'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The field name.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    refresh_requirements_on_change: v.pipe(
      v.boolean(),
      v.description(
        'Indicates that any changes in this field affect the requirements, if this field is changed, the requirements endpoint must be called again to recheck if there are any additional requirements.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    required: v.pipe(
      v.boolean(),
      v.description('Whether or not the field is required.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_format: v.pipe(
      v.string(),
      v.description('Formatting mask to guide user input.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    example: v.pipe(
      v.string(),
      v.description('An example value for this field.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    min_length: v.pipe(
      v.string(),
      v.description("The minimum length of the field's value."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    max_length: v.pipe(
      v.string(),
      v.description("The maximum length of the field's value."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    validation_regexp: v.pipe(
      v.string(),
      v.description('A regular expression which may be used to validate the user input.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    validation_async: v.pipe(
      TransferwiseRequirementFieldGroupValidationAsyncSchema,
      v.description('Details of an endpoint which may be used to validate the user input.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    values_allowed: v.pipe(
      TransferwiseRequirementFieldGroupValuesAllowedSchema,
      v.description('Shows which values are allowed for fields of type "select" or "radio".'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseRequirementFieldGroupSchema = v.InferOutput<
  typeof TransferwiseRequirementFieldGroupSchema
>

export const TransferwiseRequirementFieldSchema = v.object({
  key: v.pipe(
    v.string(),
    v.description('The name of the required field.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  value: v.pipe(
    v.string(),
    v.description('The value of the required field.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The descriptive label of the field.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
  group: v.optional(
    v.pipe(
      TransferwiseRequirementFieldGroupSchema,
      v.description('The field group.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  ),
})

export type TransferwiseRequirementFieldSchema = v.InferOutput<
  typeof TransferwiseRequirementFieldSchema
>

export const TransferwiseAccountQuoteSchema = v.object({
  country: v.optional(
    v.pipe(
      v.string(),
      v.description('The country of the receiving account.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  name_account_holder: v.pipe(
    v.string(),
    v.description('The name of the account holder.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
    ),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  detail: v.optional(
    v.pipe(
      v.array(TransferwiseRequirementFieldSchema),
      v.description(
        'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type TransferwiseAccountQuoteSchema = v.InferOutput<typeof TransferwiseAccountQuoteSchema>

export const TransferwiseAccountQuoteCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseAccountQuoteCreateSchema = v.InferOutput<
  typeof TransferwiseAccountQuoteCreateSchema
>

export const TransferwiseAccountQuoteDeleteSchema = v.object({})

export type TransferwiseAccountQuoteDeleteSchema = v.InferOutput<
  typeof TransferwiseAccountQuoteDeleteSchema
>

export const TransferwiseAccountQuoteListingSchema = v.partial(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description("Transferwise's id of the account."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    country: v.pipe(
      v.string(),
      v.description('The country of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    name_account_holder: v.pipe(
      v.string(),
      v.description('The name of the account holder.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    account_number: v.pipe(
      v.string(),
      v.description('The account number.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bank_code: v.pipe(
      v.string(),
      v.description('The bank code.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseAccountQuoteListingSchema = v.InferOutput<
  typeof TransferwiseAccountQuoteListingSchema
>

export const TransferwiseAccountQuoteReadSchema = v.partial(
  v.object({
    account_id: v.pipe(
      v.string(),
      v.description("Transferwise's id of the account."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    currency: v.pipe(
      v.string(),
      v.description('The currency the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    country: v.pipe(
      v.string(),
      v.description('The country of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    name_account_holder: v.pipe(
      v.string(),
      v.description('The name of the account holder.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    account_number: v.pipe(
      v.string(),
      v.description('The account number.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    bank_code: v.pipe(
      v.string(),
      v.description('The bank code.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseAccountQuoteReadSchema = v.InferOutput<
  typeof TransferwiseAccountQuoteReadSchema
>

export const TransferwiseAccountRequirementSchema = v.object({
  country: v.optional(
    v.pipe(
      v.string(),
      v.description('The country of the receiving account.'),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
  name_account_holder: v.pipe(
    v.string(),
    v.description('The name of the account holder.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  type: v.pipe(
    v.string(),
    v.description(
      'The chosen recipient account type. The possible options are provided dynamically in the response endpoint.',
    ),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  detail: v.optional(
    v.pipe(
      v.array(TransferwiseRequirementFieldSchema),
      v.description(
        'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type TransferwiseAccountRequirementSchema = v.InferOutput<
  typeof TransferwiseAccountRequirementSchema
>

export const TransferwiseAccountRequirementCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseAccountRequirementCreateSchema = v.InferOutput<
  typeof TransferwiseAccountRequirementCreateSchema
>

export const TransferwiseAccountRequirementListingSchema = v.partial(
  v.object({
    type: v.pipe(
      v.string(),
      v.description('A possible recipient account type.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label: v.pipe(
      v.string(),
      v.description('The label of the possible recipient account type to show to the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    fields: v.pipe(
      v.array(TransferwiseRequirementFieldSchema),
      v.description('The fields which the user needs to fill.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseAccountRequirementListingSchema = v.InferOutput<
  typeof TransferwiseAccountRequirementListingSchema
>

export const TransferwiseCurrencyListingSchema = v.partial(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description('The currency code.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The currency name.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    country: v.pipe(
      v.string(),
      v.description('The country code associated with the currency.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseCurrencyListingSchema = v.InferOutput<
  typeof TransferwiseCurrencyListingSchema
>

export const TransferwiseQuoteCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseQuoteCreateSchema = v.InferOutput<typeof TransferwiseQuoteCreateSchema>

export const TransferwiseQuoteReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the quote.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the quote's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the quote's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description('The expiration timestamp of the quote.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    quote_id: v.pipe(
      v.string(),
      v.description('The quote id Transferwise needs.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_source: v.pipe(
      AmountSchema,
      v.description('The source amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_target: v.pipe(
      AmountSchema,
      v.description('The target amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_fee: v.pipe(
      AmountSchema,
      v.description('The fee amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rate: v.pipe(
      v.string(),
      v.description('The rate.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_delivery_estimate: v.pipe(
      v.string(),
      v.description('The estimated delivery time.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseQuoteReadSchema = v.InferOutput<typeof TransferwiseQuoteReadSchema>

export const TransferwiseQuoteTemporarySchema = v.object({
  currency_source: v.pipe(
    v.string(),
    v.description('The source currency.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  currency_target: v.pipe(
    v.string(),
    v.description('The target currency.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  amount_source: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The source amount. Required if target amount is left empty.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  amount_target: v.optional(
    v.pipe(
      AmountSchema,
      v.description('The target amount. Required if source amount is left empty.'),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
})

export type TransferwiseQuoteTemporarySchema = v.InferOutput<
  typeof TransferwiseQuoteTemporarySchema
>

export const TransferwiseQuoteTemporaryCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseQuoteTemporaryCreateSchema = v.InferOutput<
  typeof TransferwiseQuoteTemporaryCreateSchema
>

export const TransferwiseQuoteTemporaryReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the quote.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the note's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the note's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_expiry: v.pipe(
      v.string(),
      v.description(
        'The expiration timestamp of the quote. Will always be null for temporary quotes.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    quote_id: v.pipe(
      v.string(),
      v.description('The quote id Transferwise needs. Will always be null for temporary quotes.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_source: v.pipe(
      AmountSchema,
      v.description('The source amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_target: v.pipe(
      AmountSchema,
      v.description('The target amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rate: v.pipe(
      v.string(),
      v.description('The rate.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseQuoteTemporaryReadSchema = v.InferOutput<
  typeof TransferwiseQuoteTemporaryReadSchema
>

export const TransferwiseTransferCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseTransferCreateSchema = v.InferOutput<
  typeof TransferwiseTransferCreateSchema
>

export const TransferwiseTransferListingSchema = v.partial(
  v.object({
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description('The subStatus.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status_transferwise: v.pipe(
      v.string(),
      v.description('The status as Transferwise reports it.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status_transferwise_issue: v.pipe(
      v.string(),
      v.description(
        'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_source: v.pipe(
      AmountSchema,
      v.description('The source amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_target: v.pipe(
      AmountSchema,
      v.description('The target amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rate: v.pipe(
      v.string(),
      v.description('The rate of the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reference: v.pipe(
      v.string(),
      v.description('The reference of the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pay_in_reference: v.pipe(
      v.string(),
      v.description('The Pay-In reference of the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_delivery_estimate: v.pipe(
      v.string(),
      v.description('The estimated delivery time.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    quote: v.pipe(
      TransferwiseQuoteSchema,
      v.description('The quote details used to created the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseTransferListingSchema = v.InferOutput<
  typeof TransferwiseTransferListingSchema
>

export const TransferwiseTransferReadSchema = v.partial(
  v.object({
    alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        "The LabelMonetaryAccount containing the public information of 'this' (party) side of the Payment.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description(
        'The LabelMonetaryAccount containing the public information of the other (counterparty) side of the Payment.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description('The subStatus.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status_transferwise: v.pipe(
      v.string(),
      v.description('The status as Transferwise reports it.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status_transferwise_issue: v.pipe(
      v.string(),
      v.description(
        'A status to indicatie if Transferwise has an issue with this payment and requires more information.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_source: v.pipe(
      AmountSchema,
      v.description('The source amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    amount_target: v.pipe(
      AmountSchema,
      v.description('The target amount.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    rate: v.pipe(
      v.string(),
      v.description('The rate of the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    reference: v.pipe(
      v.string(),
      v.description('The reference of the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    pay_in_reference: v.pipe(
      v.string(),
      v.description('The Pay-In reference of the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    time_delivery_estimate: v.pipe(
      v.string(),
      v.description('The estimated delivery time.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    quote: v.pipe(
      TransferwiseQuoteSchema,
      v.description('The quote details used to created the payment.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseTransferReadSchema = v.InferOutput<typeof TransferwiseTransferReadSchema>

export const TransferwiseTransferRequirementSchema = v.object({
  recipient_id: v.pipe(
    v.string(),
    v.description('The id of the target account.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  detail: v.optional(
    v.pipe(
      v.array(TransferwiseRequirementFieldSchema),
      v.description(
        'The fields which were specified as "required" and have since been filled by the user. Always provide the full list.',
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  ),
})

export type TransferwiseTransferRequirementSchema = v.InferOutput<
  typeof TransferwiseTransferRequirementSchema
>

export const TransferwiseTransferRequirementCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseTransferRequirementCreateSchema = v.InferOutput<
  typeof TransferwiseTransferRequirementCreateSchema
>

export const TransferwiseUserSchema = v.partial(
  v.object({
    oauth_code: v.pipe(
      v.string(),
      v.description(
        "The OAuth code returned by Transferwise we should be using to gain access to the user's Transferwise account.",
      ),
      v.metadata({ readOnly: false, writeOnly: true }),
    ),
  }),
)

export type TransferwiseUserSchema = v.InferOutput<typeof TransferwiseUserSchema>

export const TransferwiseUserCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseUserCreateSchema = v.InferOutput<typeof TransferwiseUserCreateSchema>

export const TransferwiseUserListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the TransferwiseUser.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the TransferwiseUser's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the TransferwiseUser's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name the user is registered with at TransferWise.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    email: v.pipe(
      v.string(),
      v.description('The email the user is registered with at TransferWise.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    source: v.pipe(
      v.string(),
      v.description('The source of the user at TransferWise.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TransferwiseUserListingSchema = v.InferOutput<typeof TransferwiseUserListingSchema>

export const TreeProgressListingSchema = v.partial(
  v.object({
    number_of_tree: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of trees this user and all users have planted.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    progress_tree_next: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The progress towards the next tree.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    url_invite_profile: v.pipe(
      v.string(),
      v.description('URL of the invite profile.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    label_user: v.pipe(
      LabelUserSchema,
      v.description('The label of the user the progress belongs to.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type TreeProgressListingSchema = v.InferOutput<typeof TreeProgressListingSchema>

export const UserCompanyNameListingSchema = v.partial(
  v.object({
    name_array: v.pipe(
      v.array(v.string()),
      v.description('All known (trade) names for a user company.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserCompanyNameListingSchema = v.InferOutput<typeof UserCompanyNameListingSchema>

export const UserCompanyReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the modified company.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the company object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the company object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The company's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The company name.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description("The company's display name."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_nick_name: v.pipe(
      v.string(),
      v.description("The company's public nick name."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The aliases of the account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    chamber_of_commerce_number: v.pipe(
      v.string(),
      v.description("The company's chamber of commerce number."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    legal_form: v.pipe(
      v.string(),
      v.description("The company's legal form."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type_of_business_entity: v.pipe(
      v.string(),
      v.description('The type of business entity.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sector_of_industry: v.pipe(
      v.string(),
      v.description('The sector of industry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counter_bank_iban: v.pipe(
      v.string(),
      v.description("The company's other bank account IBAN, through which we verify it."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description("The company's avatar."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_main: v.pipe(
      AddressSchema,
      v.description("The company's main address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_postal: v.pipe(
      AddressSchema,
      v.description("The company's postal address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description("The company's shipping address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    version_terms_of_service: v.pipe(
      v.string(),
      v.description('The version of the terms of service accepted by the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    directors: v.pipe(
      v.array(LabelUserSchema),
      v.description("The existing bunq aliases for the company's directors."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    country: v.pipe(
      v.string(),
      v.description('The country as an ISO 3166-1 alpha-2 country code.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    region: v.pipe(
      v.string(),
      v.description(
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    ubo: v.pipe(
      v.array(UboSchema),
      v.description(
        "The names of the company's ultimate beneficiary owners. Minimum zero, maximum four.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The user status. Can be: ACTIVE, SIGNUP, RECOVERY.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    session_timeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The setting for the session timeout of the company in seconds.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit_without_confirmation_login: v.pipe(
      AmountSchema,
      v.description(
        'The amount the company can pay in the session without asking for credentials.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    notification_filters: v.pipe(
      v.array(NotificationFilterSchema),
      v.description(
        'The types of notifications that will result in a push notification or URL callback for this UserCompany.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    customer: v.pipe(
      CustomerSchema,
      v.description('The customer profile of the company.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    customer_limit: v.pipe(
      CustomerLimitSchema,
      v.description('The customer limits of the company.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    billing_contract: v.pipe(
      v.array(BillingContractSubscriptionSchema),
      v.description('The subscription of the company.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    deny_reason: v.pipe(
      v.string(),
      v.description('The user deny reason.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    relations: v.pipe(
      v.array(RelationUserSchema),
      v.description('The relations for this user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    tax_resident: v.pipe(
      v.array(TaxResidentSchema),
      v.description("The user's tax residence numbers for different countries."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserCompanyReadSchema = v.InferOutput<typeof UserCompanyReadSchema>

export const UserCompanyUpdateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the modified company.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserCompanyUpdateSchema = v.InferOutput<typeof UserCompanyUpdateSchema>

export const UserCredentialPasswordIpListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the credential.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the credential object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the credential object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the credential.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    expiry_time: v.pipe(
      v.string(),
      v.description('When the status is PENDING_FIRST_USE: when the credential expires.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    token_value: v.pipe(
      v.string(),
      v.description('When the status is PENDING_FIRST_USE: the value of the token.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    permitted_device: v.pipe(
      PermittedDeviceSchema,
      v.description(
        'When the status is ACTIVE: the details of the device that may use the credential.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserCredentialPasswordIpListingSchema = v.InferOutput<
  typeof UserCredentialPasswordIpListingSchema
>

export const UserCredentialPasswordIpReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the credential.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the credential object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the credential object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the credential.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    expiry_time: v.pipe(
      v.string(),
      v.description('When the status is PENDING_FIRST_USE: when the credential expires.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    token_value: v.pipe(
      v.string(),
      v.description('When the status is PENDING_FIRST_USE: the value of the token.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    permitted_device: v.pipe(
      PermittedDeviceSchema,
      v.description(
        'When the status is ACTIVE: the details of the device that may use the credential.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserCredentialPasswordIpReadSchema = v.InferOutput<
  typeof UserCredentialPasswordIpReadSchema
>

export const UserLegalNameListingSchema = v.partial(
  v.object({
    legal_names: v.pipe(
      v.array(v.string()),
      v.description('All legal names that can be used by the user'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserLegalNameListingSchema = v.InferOutput<typeof UserLegalNameListingSchema>

export const UserListingSchema = v.partial(
  v.object({
    UserPerson: v.pipe(
      UserPersonSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    UserCompany: v.pipe(
      UserCompanySchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    UserApiKey: v.pipe(
      UserApiKeySchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    UserPaymentServiceProvider: v.pipe(
      UserPaymentServiceProviderSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserListingSchema = v.InferOutput<typeof UserListingSchema>

export const UserPaymentServiceProviderReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the user object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the user object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    certificate_distinguished_name: v.pipe(
      v.string(),
      v.description('The distinguished name from the certificate used to identify this user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The aliases of the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description("The user's avatar."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The user status. The user status. Can be: ACTIVE, BLOCKED or DENIED.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description('The user sub-status. Can be: NONE'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The providers's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The display name for the provider.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_nick_name: v.pipe(
      v.string(),
      v.description('The public nick name for the provider.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        "The provider's language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    region: v.pipe(
      v.string(),
      v.description(
        "The provider's region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, separated by an underscore.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    session_timeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The setting for the session timeout of the user in seconds.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserPaymentServiceProviderReadSchema = v.InferOutput<
  typeof UserPaymentServiceProviderReadSchema
>

export const UserPersonReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the modified person object.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    created: v.pipe(
      v.string(),
      v.description("The timestamp of the person object's creation."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    updated: v.pipe(
      v.string(),
      v.description("The timestamp of the person object's last update."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_uuid: v.pipe(
      v.string(),
      v.description("The person's public UUID."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    first_name: v.pipe(
      v.string(),
      v.description("The person's first name."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    middle_name: v.pipe(
      v.string(),
      v.description("The person's middle name."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    last_name: v.pipe(
      v.string(),
      v.description("The person's last name."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    legal_name: v.pipe(
      v.string(),
      v.description("The person's legal name."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('The display name for the person.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    public_nick_name: v.pipe(
      v.string(),
      v.description('The public nick name for the person.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    alias: v.pipe(
      v.array(PointerSchema),
      v.description('The aliases of the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    tax_resident: v.pipe(
      v.array(TaxResidentSchema),
      v.description("The user's tax residence numbers for different countries."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_main: v.pipe(
      AddressSchema,
      v.description("The person's main address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_postal: v.pipe(
      AddressSchema,
      v.description("The person's postal address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    address_shipping: v.pipe(
      AddressSchema,
      v.description("The person's shipping address."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    date_of_birth: v.pipe(
      v.string(),
      v.description("The person's date of birth. Accepts ISO8601 date formats."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    place_of_birth: v.pipe(
      v.string(),
      v.description("The person's place of birth."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    country_of_birth: v.pipe(
      v.string(),
      v.description(
        "The person's country of birth. Formatted as a SO 3166-1 alpha-2 country code.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    nationality: v.pipe(
      v.string(),
      v.description("The person's nationality. Formatted as a SO 3166-1 alpha-2 country code."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    all_nationality: v.pipe(
      v.array(v.string()),
      v.description("All of the person's nationalities."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    language: v.pipe(
      v.string(),
      v.description(
        "The person's preferred language. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    region: v.pipe(
      v.string(),
      v.description(
        "The person's preferred region. Formatted as a ISO 639-1 language code plus a ISO 3166-1 alpha-2 country code, seperated by an underscore.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    gender: v.pipe(
      v.string(),
      v.description("The person's gender. Can be MALE, FEMALE or UNKNOWN."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    avatar: v.pipe(
      AvatarSchema,
      v.description("The user's avatar."),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    version_terms_of_service: v.pipe(
      v.string(),
      v.description('The version of the terms of service accepted by the user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description(
        'The user status. The user status. Can be: ACTIVE, BLOCKED, SIGNUP, RECOVERY, DENIED or ABORTED.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    sub_status: v.pipe(
      v.string(),
      v.description(
        'The user sub-status. Can be: NONE, FACE_RESET, APPROVAL, APPROVAL_DIRECTOR, APPROVAL_PARENT, APPROVAL_SUPPORT, COUNTER_IBAN, IDEAL or SUBMIT.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    session_timeout: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The setting for the session timeout of the user in seconds.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    daily_limit_without_confirmation_login: v.pipe(
      AmountSchema,
      v.description('The amount the user can pay in the session without asking for credentials.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    notification_filters: v.pipe(
      v.array(NotificationFilterSchema),
      v.description(
        'The types of notifications that will result in a push notification or URL callback for this UserPerson.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    relations: v.pipe(
      v.array(RelationUserSchema),
      v.description('The relations for this user.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserPersonReadSchema = v.InferOutput<typeof UserPersonReadSchema>

export const UserPersonUpdateSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The id of the modified person object.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserPersonUpdateSchema = v.InferOutput<typeof UserPersonUpdateSchema>

export const UserReadSchema = v.partial(
  v.object({
    UserPerson: v.pipe(
      UserPersonSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    UserCompany: v.pipe(
      UserCompanySchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    UserApiKey: v.pipe(
      UserApiKeySchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    UserPaymentServiceProvider: v.pipe(
      UserPaymentServiceProviderSchema,
      v.description(''),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type UserReadSchema = v.InferOutput<typeof UserReadSchema>

export const WhitelistSddListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_incoming_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_paying_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the SDD whitelist, can be CORE or B2B.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    credit_scheme_identifier: v.pipe(
      v.string(),
      v.description('The credit scheme ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mandate_identifier: v.pipe(
      v.string(),
      v.description('The mandate ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The account to which payments will be paid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maximum_amount_per_month: v.pipe(
      AmountSchema,
      v.description('The monthly maximum amount that can be deducted from the target account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The user who created the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistSddListingSchema = v.InferOutput<typeof WhitelistSddListingSchema>

export const WhitelistSddMonetaryAccountPayingListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_incoming_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_paying_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the SDD whitelist, can be CORE or B2B.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    credit_scheme_identifier: v.pipe(
      v.string(),
      v.description('The credit scheme ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mandate_identifier: v.pipe(
      v.string(),
      v.description('The mandate ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The account to which payments will be paid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maximum_amount_per_month: v.pipe(
      AmountSchema,
      v.description('The monthly maximum amount that can be deducted from the target account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The user who created the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistSddMonetaryAccountPayingListingSchema = v.InferOutput<
  typeof WhitelistSddMonetaryAccountPayingListingSchema
>

export const WhitelistSddMonetaryAccountPayingReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_incoming_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_paying_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the SDD whitelist, can be CORE or B2B.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    credit_scheme_identifier: v.pipe(
      v.string(),
      v.description('The credit scheme ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mandate_identifier: v.pipe(
      v.string(),
      v.description('The mandate ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The account to which payments will be paid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maximum_amount_per_month: v.pipe(
      AmountSchema,
      v.description('The monthly maximum amount that can be deducted from the target account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The user who created the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistSddMonetaryAccountPayingReadSchema = v.InferOutput<
  typeof WhitelistSddMonetaryAccountPayingReadSchema
>

export const WhitelistSddOneOffSchema = v.object({
  monetary_account_paying_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of the monetary account of which you want to pay from.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  request_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of the request for which you want to whitelist the originating SDD.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  maximum_amount_per_month: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  maximum_amount_per_payment: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  routing_type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
})

export type WhitelistSddOneOffSchema = v.InferOutput<typeof WhitelistSddOneOffSchema>

export const WhitelistSddOneOffCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistSddOneOffCreateSchema = v.InferOutput<typeof WhitelistSddOneOffCreateSchema>

export const WhitelistSddOneOffDeleteSchema = v.object({})

export type WhitelistSddOneOffDeleteSchema = v.InferOutput<typeof WhitelistSddOneOffDeleteSchema>

export const WhitelistSddOneOffListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_incoming_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_paying_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the SDD whitelist, can be CORE or B2B.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    credit_scheme_identifier: v.pipe(
      v.string(),
      v.description('The credit scheme ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The account to which payments will be paid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maximum_amount_per_month: v.pipe(
      AmountSchema,
      v.description('The monthly maximum amount that can be deducted from the target account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maximum_amount_per_payment: v.pipe(
      AmountSchema,
      v.description('The maximum amount per payment that can be deducted from the target account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The user who created the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    routing_type: v.pipe(
      v.string(),
      v.description('The type of routing for this whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistSddOneOffListingSchema = v.InferOutput<typeof WhitelistSddOneOffListingSchema>

export const WhitelistSddOneOffReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_incoming_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_paying_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the SDD whitelist, can be CORE or B2B.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    credit_scheme_identifier: v.pipe(
      v.string(),
      v.description('The credit scheme ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The account to which payments will be paid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maximum_amount_per_month: v.pipe(
      AmountSchema,
      v.description('The monthly maximum amount that can be deducted from the target account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maximum_amount_per_payment: v.pipe(
      AmountSchema,
      v.description('The maximum amount per payment that can be deducted from the target account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The user who created the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    routing_type: v.pipe(
      v.string(),
      v.description('The type of routing for this whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistSddOneOffReadSchema = v.InferOutput<typeof WhitelistSddOneOffReadSchema>

export const WhitelistSddOneOffUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistSddOneOffUpdateSchema = v.InferOutput<typeof WhitelistSddOneOffUpdateSchema>

export const WhitelistSddReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_incoming_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_paying_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the SDD whitelist, can be CORE or B2B.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    credit_scheme_identifier: v.pipe(
      v.string(),
      v.description('The credit scheme ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mandate_identifier: v.pipe(
      v.string(),
      v.description('The mandate ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The account to which payments will be paid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maximum_amount_per_month: v.pipe(
      AmountSchema,
      v.description('The monthly maximum amount that can be deducted from the target account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The user who created the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistSddReadSchema = v.InferOutput<typeof WhitelistSddReadSchema>

export const WhitelistSddRecurringSchema = v.object({
  monetary_account_paying_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of the monetary account of which you want to pay from.'),
    v.metadata({ readOnly: false, writeOnly: false }),
  ),
  request_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('ID of the request for which you want to whitelist the originating SDD.'),
    v.metadata({ readOnly: false, writeOnly: true }),
  ),
  maximum_amount_per_month: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The maximum amount of money that is allowed to be deducted per month based on the whitelist.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  maximum_amount_per_payment: v.optional(
    v.pipe(
      AmountSchema,
      v.description(
        'The maximum amount of money that is allowed to be deducted per payment based on the whitelist.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
  routing_type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The type of routing for this whitelist. Should be changed to non-optional CIT/technical#12806.',
      ),
      v.metadata({ readOnly: false, writeOnly: false }),
    ),
  ),
})

export type WhitelistSddRecurringSchema = v.InferOutput<typeof WhitelistSddRecurringSchema>

export const WhitelistSddRecurringCreateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistSddRecurringCreateSchema = v.InferOutput<
  typeof WhitelistSddRecurringCreateSchema
>

export const WhitelistSddRecurringDeleteSchema = v.object({})

export type WhitelistSddRecurringDeleteSchema = v.InferOutput<
  typeof WhitelistSddRecurringDeleteSchema
>

export const WhitelistSddRecurringListingSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_incoming_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_paying_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the SDD whitelist, can be CORE or B2B.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    credit_scheme_identifier: v.pipe(
      v.string(),
      v.description('The credit scheme ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mandate_identifier: v.pipe(
      v.string(),
      v.description('The mandate ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The account to which payments will be paid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maximum_amount_per_month: v.pipe(
      AmountSchema,
      v.description('The monthly maximum amount that can be deducted from the target account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maximum_amount_per_payment: v.pipe(
      AmountSchema,
      v.description('The maximum amount per payment that can be deducted from the target account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The user who created the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    routing_type: v.pipe(
      v.string(),
      v.description('The type of routing for this whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistSddRecurringListingSchema = v.InferOutput<
  typeof WhitelistSddRecurringListingSchema
>

export const WhitelistSddRecurringReadSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_incoming_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "The account to which payments will come in before possibly being 'redirected' by the whitelist.",
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    monetary_account_paying_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The account from which payments will be deducted when a transaction is matched with this whitelist.',
      ),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The type of the SDD whitelist, can be CORE or B2B.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    status: v.pipe(
      v.string(),
      v.description('The status of the whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    credit_scheme_identifier: v.pipe(
      v.string(),
      v.description('The credit scheme ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    mandate_identifier: v.pipe(
      v.string(),
      v.description('The mandate ID provided by the counterparty.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    counterparty_alias: v.pipe(
      LabelMonetaryAccountSchema,
      v.description('The account to which payments will be paid.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maximum_amount_per_month: v.pipe(
      AmountSchema,
      v.description('The monthly maximum amount that can be deducted from the target account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    maximum_amount_per_payment: v.pipe(
      AmountSchema,
      v.description('The maximum amount per payment that can be deducted from the target account.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    user_alias_created: v.pipe(
      LabelUserSchema,
      v.description('The user who created the whitelist entry.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
    routing_type: v.pipe(
      v.string(),
      v.description('The type of routing for this whitelist.'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistSddRecurringReadSchema = v.InferOutput<typeof WhitelistSddRecurringReadSchema>

export const WhitelistSddRecurringUpdateSchema = v.partial(
  v.object({
    Id: v.pipe(
      BunqIdSchema,
      v.description('The id of the created item'),
      v.metadata({ readOnly: true, writeOnly: false }),
    ),
  }),
)

export type WhitelistSddRecurringUpdateSchema = v.InferOutput<
  typeof WhitelistSddRecurringUpdateSchema
>
