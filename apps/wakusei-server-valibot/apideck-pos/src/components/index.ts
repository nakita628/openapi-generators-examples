import * as v from 'valibot'

export const ActiveSchema = v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))

export type ActiveSchema = v.InferOutput<typeof ActiveSchema>

export const RowVersionSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
  ),
  v.metadata({ examples: ['1-12345'] }),
)

export type RowVersionSchema = v.InferOutput<typeof RowVersionSchema>

export const AddressSchema = v.partial(
  v.strictObject({
    city: v.pipe(
      v.nullable(v.string()),
      v.description('Name of city.'),
      v.metadata({ examples: ['San Francisco'] }),
    ),
    contact_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon Musk'] })),
    country: v.pipe(
      v.nullable(v.string()),
      v.description('country code according to ISO 3166-1 alpha-2.'),
      v.metadata({ examples: ['US'] }),
    ),
    county: v.pipe(
      v.nullable(v.string()),
      v.description('Address field that holds a sublocality, such as a county'),
      v.metadata({ examples: ['Santa Clara'] }),
    ),
    email: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['elon@musk.com'] })),
    fax: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['122-111-1111'] })),
    id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['123'] })),
    latitude: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['40.759211'] })),
    line1: v.pipe(
      v.nullable(v.string()),
      v.description('Line 1 of the address e.g. number, street, suite, apt #, etc.'),
      v.metadata({ examples: ['Main street'] }),
    ),
    line2: v.pipe(
      v.nullable(v.string()),
      v.description('Line 2 of the address'),
      v.metadata({ examples: ['apt #'] }),
    ),
    line3: v.pipe(
      v.nullable(v.string()),
      v.description('Line 3 of the address'),
      v.metadata({ examples: ['Suite #'] }),
    ),
    line4: v.pipe(
      v.nullable(v.string()),
      v.description('Line 4 of the address'),
      v.metadata({ examples: ['delivery instructions'] }),
    ),
    longitude: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['-73.984638'] })),
    name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['HQ US'] })),
    phone_number: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['111-111-1111'] })),
    postal_code: v.pipe(
      v.nullable(v.string()),
      v.description('Zip code or equivalent.'),
      v.metadata({ examples: ['94104'] }),
    ),
    row_version: RowVersionSchema,
    salutation: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Mr'] })),
    state: v.pipe(
      v.nullable(v.string()),
      v.description('Name of state'),
      v.metadata({ examples: ['CA'] }),
    ),
    street_number: v.pipe(
      v.nullable(v.string()),
      v.description('Street number'),
      v.metadata({ examples: ['25'] }),
    ),
    string: v.pipe(
      v.nullable(v.string()),
      v.metadata({ examples: ['25 Spring Street, Blackburn, VIC 3130'] }),
    ),
    type: v.pipe(
      v.picklist(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other']),
      v.metadata({ examples: ['primary'] }),
    ),
    website: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['https://elonmusk.com'] })),
  }),
)

export type AddressSchema = v.InferOutput<typeof AddressSchema>

export const AvailableSchema = v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))

export type AvailableSchema = v.InferOutput<typeof AvailableSchema>

export const BadRequestResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ['Missing property foobar'] })),
        v.pipe(v.object({}), v.metadata({ examples: [{ missing: [{ foobar: 'required' }] }] })),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid Params'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#requestvalidationerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [400] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestValidationError'] }),
    ),
  }),
)

export type BadRequestResponseSchema = v.InferOutput<typeof BadRequestResponseSchema>

export const UnifiedIdSchema = v.object({
  id: v.pipe(
    v.string(),
    v.description('The unique identifier of the resource'),
    v.metadata({ examples: ['12345'], readOnly: true }),
  ),
})

export type UnifiedIdSchema = v.InferOutput<typeof UnifiedIdSchema>

export const CreateItemResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateItemResponseSchema = v.InferOutput<typeof CreateItemResponseSchema>

export const CreateLocationResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Locations'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateLocationResponseSchema = v.InferOutput<typeof CreateLocationResponseSchema>

export const CreateMerchantResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Merchants'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateMerchantResponseSchema = v.InferOutput<typeof CreateMerchantResponseSchema>

export const CreateModifierGroupResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ModifierGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateModifierGroupResponseSchema = v.InferOutput<
  typeof CreateModifierGroupResponseSchema
>

export const CreateModifierResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Modifiers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateModifierResponseSchema = v.InferOutput<typeof CreateModifierResponseSchema>

export const CreateOrderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['orders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateOrderResponseSchema = v.InferOutput<typeof CreateOrderResponseSchema>

export const CreateOrderTypeResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['OrderTypes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateOrderTypeResponseSchema = v.InferOutput<typeof CreateOrderTypeResponseSchema>

export const CreatePosPaymentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['PosPayments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreatePosPaymentResponseSchema = v.InferOutput<typeof CreatePosPaymentResponseSchema>

export const CreateTenderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['add'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tenders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type CreateTenderResponseSchema = v.InferOutput<typeof CreateTenderResponseSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('The date and time when the object was created.'),
  v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
)

export type CreatedAtSchema = v.InferOutput<typeof CreatedAtSchema>

export const CreatedBySchema = v.pipe(
  v.nullable(v.string()),
  v.description('The user who created the object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type CreatedBySchema = v.InferOutput<typeof CreatedBySchema>

export const CurrencySchema = v.pipe(
  v.nullable(
    v.picklist([
      'UNKNOWN_CURRENCY',
      'AED',
      'AFN',
      'ALL',
      'AMD',
      'ANG',
      'AOA',
      'ARS',
      'AUD',
      'AWG',
      'AZN',
      'BAM',
      'BBD',
      'BDT',
      'BGN',
      'BHD',
      'BIF',
      'BMD',
      'BND',
      'BOB',
      'BOV',
      'BRL',
      'BSD',
      'BTN',
      'BWP',
      'BYR',
      'BZD',
      'CAD',
      'CDF',
      'CHE',
      'CHF',
      'CHW',
      'CLF',
      'CLP',
      'CNY',
      'COP',
      'COU',
      'CRC',
      'CUC',
      'CUP',
      'CVE',
      'CZK',
      'DJF',
      'DKK',
      'DOP',
      'DZD',
      'EGP',
      'ERN',
      'ETB',
      'EUR',
      'FJD',
      'FKP',
      'GBP',
      'GEL',
      'GHS',
      'GIP',
      'GMD',
      'GNF',
      'GTQ',
      'GYD',
      'HKD',
      'HNL',
      'HRK',
      'HTG',
      'HUF',
      'IDR',
      'ILS',
      'INR',
      'IQD',
      'IRR',
      'ISK',
      'JMD',
      'JOD',
      'JPY',
      'KES',
      'KGS',
      'KHR',
      'KMF',
      'KPW',
      'KRW',
      'KWD',
      'KYD',
      'KZT',
      'LAK',
      'LBP',
      'LKR',
      'LRD',
      'LSL',
      'LTL',
      'LVL',
      'LYD',
      'MAD',
      'MDL',
      'MGA',
      'MKD',
      'MMK',
      'MNT',
      'MOP',
      'MRO',
      'MUR',
      'MVR',
      'MWK',
      'MXN',
      'MXV',
      'MYR',
      'MZN',
      'NAD',
      'NGN',
      'NIO',
      'NOK',
      'NPR',
      'NZD',
      'OMR',
      'PAB',
      'PEN',
      'PGK',
      'PHP',
      'PKR',
      'PLN',
      'PYG',
      'QAR',
      'RON',
      'RSD',
      'RUB',
      'RWF',
      'SAR',
      'SBD',
      'SCR',
      'SDG',
      'SEK',
      'SGD',
      'SHP',
      'SLL',
      'SOS',
      'SRD',
      'SSP',
      'STD',
      'SVC',
      'SYP',
      'SZL',
      'THB',
      'TJS',
      'TMT',
      'TND',
      'TOP',
      'TRC',
      'TRY',
      'TTD',
      'TWD',
      'TZS',
      'UAH',
      'UGX',
      'USD',
      'USN',
      'USS',
      'UYI',
      'UYU',
      'UZS',
      'VEF',
      'VND',
      'VUV',
      'WST',
      'XAF',
      'XAG',
      'XAU',
      'XBA',
      'XBB',
      'XBC',
      'XBD',
      'XCD',
      'XDR',
      'XOF',
      'XPD',
      'XPF',
      'XPT',
      'XTS',
      'XXX',
      'YER',
      'ZAR',
      'ZMK',
      'ZMW',
      'BTC',
      'ETH',
    ]),
  ),
  v.description(
    'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
  ),
  v.metadata({ examples: ['USD'] }),
)

export type CurrencySchema = v.InferOutput<typeof CurrencySchema>

export const CustomFieldSchema = v.strictObject({
  description: v.optional(
    v.pipe(
      v.string(),
      v.description('More information about the custom field'),
      v.metadata({ examples: ['Employee Level'] }),
    ),
  ),
  id: v.pipe(v.string(), v.metadata({ examples: ['2389328923893298'] })),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of the custom field.'),
      v.metadata({ examples: ['employee_level'] }),
    ),
  ),
  value: v.optional(
    v.union([
      v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Uses Salesforce and Marketo'] })),
      v.pipe(v.nullable(v.number()), v.metadata({ examples: [10] })),
      v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] })),
      v.array(v.string()),
    ]),
  ),
})

export type CustomFieldSchema = v.InferOutput<typeof CustomFieldSchema>

export const DeleteItemResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteItemResponseSchema = v.InferOutput<typeof DeleteItemResponseSchema>

export const DeleteLocationResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Locations'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteLocationResponseSchema = v.InferOutput<typeof DeleteLocationResponseSchema>

export const DeleteMerchantResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Merchants'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteMerchantResponseSchema = v.InferOutput<typeof DeleteMerchantResponseSchema>

export const DeleteModifierGroupResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ModifierGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteModifierGroupResponseSchema = v.InferOutput<
  typeof DeleteModifierGroupResponseSchema
>

export const DeleteModifierResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Modifiers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteModifierResponseSchema = v.InferOutput<typeof DeleteModifierResponseSchema>

export const DeleteOrderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['orders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteOrderResponseSchema = v.InferOutput<typeof DeleteOrderResponseSchema>

export const DeleteOrderTypeResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['OrderTypes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteOrderTypeResponseSchema = v.InferOutput<typeof DeleteOrderTypeResponseSchema>

export const DeletePosPaymentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['PosPayments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeletePosPaymentResponseSchema = v.InferOutput<typeof DeletePosPaymentResponseSchema>

export const DeleteTenderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['delete'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tenders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type DeleteTenderResponseSchema = v.InferOutput<typeof DeleteTenderResponseSchema>

export const DeletedSchema = v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))

export type DeletedSchema = v.InferOutput<typeof DeletedSchema>

export const EmailSchema = v.strictObject({
  email: v.pipe(
    v.pipe(v.string(), v.email(), v.minCodePoints(1)),
    v.metadata({ examples: ['elon@musk.com'] }),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123'] }))),
  type: v.optional(
    v.pipe(
      v.picklist(['primary', 'secondary', 'work', 'personal', 'billing', 'other']),
      v.metadata({ examples: ['primary'] }),
    ),
  ),
})

export type EmailSchema = v.InferOutput<typeof EmailSchema>

export const IdSchema = v.pipe(
  v.string(),
  v.description('A unique identifier for an object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type IdSchema = v.InferOutput<typeof IdSchema>

export const HiddenSchema = v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))

export type HiddenSchema = v.InferOutput<typeof HiddenSchema>

export const IdempotencyKeySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(45)),
  v.description(
    'A value you specify that uniquely identifies this request among requests you have sent.',
  ),
  v.metadata({ examples: ['random_string'] }),
)

export type IdempotencyKeySchema = v.InferOutput<typeof IdempotencyKeySchema>

export const UpdatedAtSchema = v.pipe(
  v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  v.description('The date and time when the object was last updated.'),
  v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
)

export type UpdatedAtSchema = v.InferOutput<typeof UpdatedAtSchema>

export const UpdatedBySchema = v.pipe(
  v.nullable(v.string()),
  v.description('The user who last updated the object.'),
  v.metadata({ examples: ['12345'], readOnly: true }),
)

export type UpdatedBySchema = v.InferOutput<typeof UpdatedBySchema>

export const SequenceSchema = v.pipe(v.nullable(v.number()), v.metadata({ examples: [1] }))

export type SequenceSchema = v.InferOutput<typeof SequenceSchema>

export const ItemSchema = v.strictObject({
  abbreviation: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ch'] }))),
  absent_at_location_ids: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
      ),
      v.metadata({ examples: [['12345', '67890']] }),
    ),
  ),
  available: v.optional(AvailableSchema),
  available_for_pickup: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  available_online: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  categories: v.optional(
    v.pipe(
      v.array(
        v.partial(v.object({ id: IdSchema, image_ids: v.array(IdSchema), name: v.string() })),
      ),
      v.metadata({ examples: [[{ id: '12345', image_ids: ['12345', '67890'], name: 'Food' }]] }),
    ),
  ),
  code: v.optional(
    v.pipe(
      v.string(),
      v.description('Product code, e.g. UPC or EAN'),
      v.metadata({ examples: ['11910345'] }),
    ),
  ),
  cost: v.optional(v.pipe(v.number(), v.metadata({ examples: [2] }))),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  deleted: v.optional(DeletedSchema),
  description: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Hot Chocolate'] }))),
  hidden: v.optional(HiddenSchema),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['#cocoa'] }))),
  idempotency_key: v.optional(IdempotencyKeySchema),
  modifier_groups: v.optional(
    v.pipe(
      v.array(v.partial(v.object({ id: IdSchema }))),
      v.metadata({ examples: [[{ id: '12345' }]] }),
    ),
  ),
  name: v.pipe(v.string(), v.metadata({ examples: ['Cocoa'] })),
  options: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            attribute_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
            id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['Option 1'] })),
          }),
        ),
      ),
      v.description("List of options pertaining to this item's attribute variation"),
    ),
  ),
  present_at_all_locations: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  price_amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
  price_currency: v.optional(CurrencySchema),
  pricing_type: v.optional(
    v.pipe(
      v.picklist(['fixed', 'variable', 'per_unit', 'other']),
      v.metadata({ examples: ['fixed'] }),
    ),
  ),
  product_type: v.optional(
    v.pipe(v.picklist(['regular', 'other']), v.metadata({ examples: ['regular'] })),
  ),
  sku: v.optional(
    v.pipe(v.string(), v.description('SKU of the item'), v.metadata({ examples: ['11910345'] })),
  ),
  tax_ids: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('A list of Tax IDs for the product.'),
      v.metadata({ examples: [['12345', '67890']] }),
    ),
  ),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
  variations: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            created_at: CreatedAtSchema,
            id: IdSchema,
            item_id: IdSchema,
            name: v.pipe(v.string(), v.metadata({ examples: ['Variation'] })),
            present_at_all_locations: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            price_amount: v.pipe(v.number(), v.metadata({ examples: [10] })),
            price_currency: CurrencySchema,
            pricing_type: v.pipe(
              v.picklist(['fixed', 'variable', 'other']),
              v.metadata({ examples: ['fixed'] }),
            ),
            sequence: SequenceSchema,
            sku: v.pipe(v.string(), v.metadata({ examples: ['11910345'] })),
            stockable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            updated_at: UpdatedAtSchema,
            version: UpdatedBySchema,
          }),
        ),
      ),
      v.metadata({
        examples: [
          [
            {
              id: '12345',
              image_ids: ['12345', '67890'],
              item_id: '12345',
              name: 'Food',
              price_amount: 10,
              price_currency: 'USD',
              pricing_type: 'fixed',
              sequence: 0,
              sku: '11910345',
            },
          ],
        ],
      }),
    ),
  ),
  version: v.optional(UpdatedBySchema),
})

export type ItemSchema = v.InferOutput<typeof ItemSchema>

export const GetItemResponseSchema = v.object({
  data: ItemSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetItemResponseSchema = v.InferOutput<typeof GetItemResponseSchema>

export const LinksSchema = v.pipe(
  v.partial(
    v.object({
      current: v.pipe(
        v.string(),
        v.description('Link to navigate to the current page through the API'),
        v.metadata({ examples: ['https://unify.apideck.com/crm/companies'] }),
      ),
      next: v.pipe(
        v.nullable(v.string()),
        v.description('Link to navigate to the previous page through the API'),
        v.metadata({
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
        }),
      ),
      previous: v.pipe(
        v.nullable(v.string()),
        v.description('Link to navigate to the previous page through the API'),
        v.metadata({
          examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
        }),
      ),
    }),
  ),
  v.description('Links to navigate to previous or next pages through the API'),
)

export type LinksSchema = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.object({
      cursors: v.pipe(
        v.partial(
          v.object({
            current: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the current page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjI='] }),
            ),
            next: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the next page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjM='] }),
            ),
            previous: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the previous page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjE='] }),
            ),
          }),
        ),
        v.description('Cursors to navigate to previous or next pages through the API'),
      ),
      items_on_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of items returned in the data property of the response'),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
  v.description('Response metadata'),
)

export type MetaSchema = v.InferOutput<typeof MetaSchema>

export const GetItemsResponseSchema = v.object({
  data: v.array(ItemSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetItemsResponseSchema = v.InferOutput<typeof GetItemsResponseSchema>

export const LocationSchema = v.partial(
  v.strictObject({
    address: AddressSchema,
    business_name: v.pipe(
      v.nullable(v.string()),
      v.description('The business name of the location'),
      v.metadata({ examples: ['Dunkin Donuts LLC'] }),
    ),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    currency: CurrencySchema,
    id: IdSchema,
    merchant_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('The name of the location'),
      v.metadata({ examples: ['Dunkin Donuts'] }),
    ),
    status: v.pipe(
      v.nullable(v.picklist(['active', 'inactive', 'other'])),
      v.description('Status of this location.'),
      v.metadata({ examples: ['active'] }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type LocationSchema = v.InferOutput<typeof LocationSchema>

export const GetLocationResponseSchema = v.object({
  data: LocationSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Locations'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetLocationResponseSchema = v.InferOutput<typeof GetLocationResponseSchema>

export const GetLocationsResponseSchema = v.object({
  data: v.array(LocationSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Locations'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetLocationsResponseSchema = v.InferOutput<typeof GetLocationsResponseSchema>

export const ServiceChargeSchema = v.partial(
  v.object({
    active: ActiveSchema,
    amount: v.pipe(v.number(), v.metadata({ examples: [27500] })),
    currency: CurrencySchema,
    id: IdSchema,
    name: v.pipe(
      v.string(),
      v.description('Service charge name'),
      v.metadata({ examples: ['Charge for delivery'] }),
    ),
    percentage: v.pipe(
      v.number(),
      v.description(
        'Service charge percentage. Use this field to calculate the amount of the service charge. Pass a percentage and amount at the same time.',
      ),
      v.metadata({ examples: [12.5] }),
    ),
    type: v.pipe(
      v.picklist(['auto_gratuity', 'custom']),
      v.description('The type of the service charge.'),
    ),
  }),
)

export type ServiceChargeSchema = v.InferOutput<typeof ServiceChargeSchema>

export const MerchantSchema = v.partial(
  v.strictObject({
    address: AddressSchema,
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    currency: CurrencySchema,
    id: IdSchema,
    language: v.pipe(
      v.nullable(v.string()),
      v.description('language code according to ISO 639-1. For the United States - EN'),
      v.metadata({ examples: ['EN'] }),
    ),
    main_location_id: v.pipe(
      v.nullable(v.string()),
      v.description('The main location ID of the merchant'),
      v.metadata({ examples: ['12345'] }),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('The name of the merchant'),
      v.metadata({ examples: ['Dunkin Donuts'] }),
    ),
    owner_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
    service_charges: v.array(ServiceChargeSchema),
    status: v.pipe(
      v.nullable(v.picklist(['active', 'inactive', 'other'])),
      v.description('Status of this merchant.'),
      v.metadata({ examples: ['active'] }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type MerchantSchema = v.InferOutput<typeof MerchantSchema>

export const GetMerchantResponseSchema = v.object({
  data: MerchantSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Merchants'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetMerchantResponseSchema = v.InferOutput<typeof GetMerchantResponseSchema>

export const GetMerchantsResponseSchema = v.object({
  data: v.array(MerchantSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Merchants'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetMerchantsResponseSchema = v.InferOutput<typeof GetMerchantsResponseSchema>

export const ModifierGroupSchema = v.partial(
  v.strictObject({
    alternate_name: v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] })),
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    deleted: DeletedSchema,
    id: IdSchema,
    maximum_allowed: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
    minimum_required: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
    modifiers: v.array(
      v.partial(
        v.object({
          alternate_name: v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] })),
          available: AvailableSchema,
          currency: CurrencySchema,
          id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['Modifier'] })),
          price_amount: v.pipe(v.number(), v.metadata({ examples: [10] })),
        }),
      ),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['Modifier'] })),
    present_at_all_locations: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    row_version: RowVersionSchema,
    selection_type: v.pipe(
      v.picklist(['single', 'multiple']),
      v.metadata({ examples: ['single'] }),
    ),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type ModifierGroupSchema = v.InferOutput<typeof ModifierGroupSchema>

export const GetModifierGroupResponseSchema = v.object({
  data: ModifierGroupSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ModifierGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetModifierGroupResponseSchema = v.InferOutput<typeof GetModifierGroupResponseSchema>

export const GetModifierGroupsResponseSchema = v.object({
  data: v.array(ModifierGroupSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ModifierGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetModifierGroupsResponseSchema = v.InferOutput<typeof GetModifierGroupsResponseSchema>

export const ModifierSchema = v.strictObject({
  alternate_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] }))),
  available: v.optional(AvailableSchema),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  currency: v.optional(CurrencySchema),
  id: v.optional(IdSchema),
  idempotency_key: v.optional(IdempotencyKeySchema),
  modifier_group_id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
  name: v.pipe(v.string(), v.metadata({ examples: ['Modifier'] })),
  price_amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
})

export type ModifierSchema = v.InferOutput<typeof ModifierSchema>

export const GetModifierResponseSchema = v.object({
  data: ModifierSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Modifiers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetModifierResponseSchema = v.InferOutput<typeof GetModifierResponseSchema>

export const GetModifiersResponseSchema = v.object({
  data: v.array(ModifierSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Modifiers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetModifiersResponseSchema = v.InferOutput<typeof GetModifiersResponseSchema>

export const PhoneNumberSchema = v.strictObject({
  area_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['323'] }))),
  country_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1'] }))),
  extension: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['105'] }))),
  id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  number: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['111-111-1111'] }),
  ),
  type: v.optional(
    v.pipe(
      v.picklist([
        'primary',
        'secondary',
        'home',
        'work',
        'office',
        'mobile',
        'assistant',
        'fax',
        'direct-dial-in',
        'personal',
        'other',
      ]),
      v.metadata({ examples: ['primary'] }),
    ),
  ),
})

export type PhoneNumberSchema = v.InferOutput<typeof PhoneNumberSchema>

export const QuantitySchema = v.pipe(v.nullable(v.number()), v.metadata({ examples: [1] }))

export type QuantitySchema = v.InferOutput<typeof QuantitySchema>

export const UnitPriceSchema = v.pipe(v.nullable(v.number()), v.metadata({ examples: [27500.5] }))

export type UnitPriceSchema = v.InferOutput<typeof UnitPriceSchema>

export const ServiceChargesSchema = v.pipe(
  v.array(ServiceChargeSchema),
  v.description('Optional service charges or gratuity tip applied to the order.'),
)

export type ServiceChargesSchema = v.InferOutput<typeof ServiceChargesSchema>

export const PercentageSchema = v.pipe(v.number(), v.metadata({ examples: [15] }))

export type PercentageSchema = v.InferOutput<typeof PercentageSchema>

export const VersionSchema = v.pipe(
  v.nullable(v.string()),
  v.metadata({ examples: ['230320320320'] }),
)

export type VersionSchema = v.InferOutput<typeof VersionSchema>

export const PaymentCardSchema = v.pipe(
  v.nullable(
    v.partial(
      v.strictObject({
        billing_address: AddressSchema,
        bin: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The first six digits of the card number, known as the Bank Identification Number (BIN).',
          ),
          v.metadata({ examples: ['41111'] }),
        ),
        card_brand: v.pipe(
          v.nullable(
            v.picklist([
              'visa',
              'mastercard',
              'amex',
              'discover',
              'discover-diners',
              'jcb',
              'china-unionpay',
              'square-gift-card',
              'square-capital-card',
              'interac',
              'eftpos',
              'felica',
              'ebt',
              'other',
            ]),
          ),
          v.description(
            'The first six digits of the card number, known as the Bank Identification Number (BIN).',
          ),
        ),
        card_type: v.pipe(
          v.nullable(v.picklist(['credit', 'debit', 'prepaid', 'other'])),
          v.metadata({ examples: ['credit'] }),
        ),
        cardholder_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['John Doe'] })),
        customer_id: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        enabled: v.pipe(
          v.nullable(v.boolean()),
          v.description('Indicates whether or not a card can be used for payments.'),
          v.metadata({ examples: [true] }),
        ),
        exp_month: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(12))),
          v.description(
            'The expiration month of the associated card as an integer between 1 and 12.',
          ),
          v.metadata({ examples: [1] }),
        ),
        exp_year: v.pipe(
          v.nullable(v.pipe(v.number(), v.integer())),
          v.description("The four-digit year of the card's expiration date."),
          v.metadata({ examples: [2022] }),
        ),
        fingerprint: v.pipe(
          v.nullable(v.string()),
          v.metadata({
            examples: [
              ' Intended as a POS-assigned identifier, based on the card number, to identify the card across multiple locations within a single application.',
            ],
          }),
        ),
        id: IdSchema,
        last_4: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['The last 4 digits of the card number.'] }),
        ),
        merchant_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        prepaid_type: v.pipe(
          v.nullable(v.picklist(['non-prepaid', 'prepaid', 'unknown'])),
          v.metadata({ examples: ['prepaid'] }),
        ),
        reference_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
          ),
          v.metadata({ examples: ['card-001'] }),
        ),
        version: VersionSchema,
      }),
    ),
  ),
  v.description("A card's non-confidential details."),
)

export type PaymentCardSchema = v.InferOutput<typeof PaymentCardSchema>

export const OrderSchema = v.strictObject({
  closed_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2022-08-13'] }),
    ),
  ),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  currency: v.optional(CurrencySchema),
  customer_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  customers: v.optional(
    v.array(
      v.partial(
        v.object({
          emails: v.array(EmailSchema),
          first_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] })),
          id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
          last_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] })),
          middle_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['D.'] })),
          phone_numbers: v.array(PhoneNumberSchema),
        }),
      ),
    ),
  ),
  discounts: v.optional(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
          currency: CurrencySchema,
          id: IdSchema,
          name: v.pipe(v.string(), v.metadata({ examples: ['10% off'] })),
          product_id: IdSchema,
          scope: v.pipe(v.picklist(['order', 'line_item']), v.metadata({ examples: ['order'] })),
          type: v.pipe(
            v.picklist(['percentage', 'flat_fee']),
            v.metadata({ examples: ['percentage'] }),
          ),
        }),
      ),
    ),
  ),
  employee_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  fulfillments: v.optional(
    v.array(
      v.partial(
        v.object({
          id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
          pickup_details: v.partial(
            v.object({
              accepted_at: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
              ),
              auto_complete_duration: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                ),
                v.metadata({ examples: ['P1W3D'] }),
              ),
              cancel_reason: v.pipe(
                v.nullable(v.string()),
                v.description('A description of why the pickup was canceled.'),
                v.metadata({ examples: ['Not hungry'] }),
              ),
              canceled_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              curbside_pickup_details: v.pipe(
                v.partial(
                  v.object({
                    buyer_arrived_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    curbside_details: v.pipe(
                      v.pipe(v.string(), v.maxCodePoints(250)),
                      v.description(
                        'Specific details for curbside pickup, such as parking number and vehicle model.',
                      ),
                    ),
                  }),
                ),
                v.description('Specific details for curbside pickup.'),
              ),
              expired_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              expires_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              is_curbside_pickup: v.pipe(
                v.boolean(),
                v.description(
                  'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                ),
              ),
              note: v.pipe(
                v.string(),
                v.description(
                  'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                ),
                v.metadata({ examples: ['Pickup in the back.'] }),
              ),
              picked_up_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              pickup_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              pickup_window_duration: v.pipe(
                v.string(),
                v.description(
                  'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                ),
                v.metadata({ examples: ['P1W3D'] }),
              ),
              placed_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              prep_time_duration: v.pipe(
                v.string(),
                v.description(
                  'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                ),
                v.metadata({ examples: ['P1W3D'] }),
              ),
              ready_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              recipient: v.partial(
                v.object({
                  address: AddressSchema,
                  customer_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                  display_name: v.pipe(v.string(), v.metadata({ examples: ['Elon Musk'] })),
                  email: EmailSchema,
                  phone_number: PhoneNumberSchema,
                }),
              ),
              rejected_at: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
              ),
              schedule_type: v.pipe(
                v.literal('scheduled'),
                v.description('The schedule type of the pickup fulfillment.'),
              ),
            }),
          ),
          shipment_details: v.partial(v.object({})),
          status: v.pipe(
            v.picklist([
              'proposed',
              'reserved',
              'prepared',
              'completed',
              'cancelled',
              'failed',
              'other',
            ]),
            v.description('The state of the fulfillment.'),
          ),
          type: v.pipe(v.picklist(['pickup', 'shipment']), v.metadata({ examples: ['shipment'] })),
        }),
      ),
    ),
  ),
  id: v.optional(IdSchema),
  idempotency_key: v.optional(IdempotencyKeySchema),
  line_items: v.optional(
    v.array(
      v.partial(
        v.object({
          applied_discounts: v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                discount_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                id: IdSchema,
              }),
            ),
          ),
          applied_taxes: v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                id: IdSchema,
                tax_id: v.pipe(v.string(), v.metadata({ examples: ['sales-tax'] })),
              }),
            ),
          ),
          id: IdSchema,
          item: v.partial(v.object({ id: IdSchema })),
          modifiers: v.pipe(
            v.array(
              v.partial(
                v.object({
                  alternate_name: v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] })),
                  amount: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.metadata({ examples: [27500] }),
                  ),
                  currency: CurrencySchema,
                  id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                  modifier_group_id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
                  name: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['New York Strip Steak - no cheese'] }),
                  ),
                }),
              ),
            ),
            v.description(
              'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
            ),
          ),
          name: v.pipe(v.string(), v.metadata({ examples: ['New York Strip Steak'] })),
          quantity: QuantitySchema,
          total_amount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [27500] }),
          ),
          total_discount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [3000] }),
          ),
          total_tax: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [2000] }),
          ),
          unit_price: UnitPriceSchema,
        }),
      ),
    ),
  ),
  location_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
  merchant_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
  note: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A note with information about this order, may be printed on the order receipt and displayed in apps',
      ),
    ),
  ),
  order_date: v.optional(
    v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['2022-08-12'] }),
    ),
  ),
  order_number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1F'] }))),
  order_type_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  payment_status: v.optional(
    v.pipe(
      v.picklist([
        'open',
        'paid',
        'refunded',
        'credited',
        'partially_paid',
        'partially_refunded',
        'unknown',
      ]),
      v.description('Is this order paid or not?'),
      v.metadata({ examples: ['open'] }),
    ),
  ),
  payments: v.optional(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
          currency: CurrencySchema,
          id: IdSchema,
        }),
      ),
    ),
  ),
  reference_id: v.optional(
    v.pipe(
      v.nullable(v.string()),
      v.description(
        'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
      ),
      v.metadata({ examples: ['my-order-001'] }),
    ),
  ),
  refunded: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  refunds: v.optional(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
          currency: CurrencySchema,
          id: IdSchema,
          location_id: IdSchema,
          reason: v.pipe(
            v.string(),
            v.metadata({ examples: ['The reason for the refund being issued.'] }),
          ),
          status: v.picklist(['pending', 'approved', 'rejected', 'failed']),
          tender_id: IdSchema,
          transaction_id: IdSchema,
        }),
      ),
    ),
  ),
  seat: v.optional(v.pipe(v.string(), v.metadata({ examples: ['23F'] }))),
  service_charges: v.optional(ServiceChargesSchema),
  source: v.optional(
    v.pipe(
      v.nullable(
        v.picklist(['in-store', 'online', 'opt', 'api', 'kiosk', 'caller-id', 'google', 'invoice']),
      ),
      v.description('Source of order. Indicates the way that the order was placed.'),
      v.metadata({ examples: ['api'], readOnly: true }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['open', 'draft', 'delivered', 'delayed', 'voided', 'completed', 'hidden']),
      v.description(
        "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
      ),
      v.metadata({ examples: ['open'] }),
    ),
  ),
  table: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1F'] }))),
  taxes: v.optional(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
          auto_applied: v.pipe(
            v.boolean(),
            v.description(
              'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
            ),
            v.metadata({ examples: [true] }),
          ),
          currency: CurrencySchema,
          id: v.pipe(v.string(), v.metadata({ examples: ['state-sales-tax'] })),
          name: v.pipe(
            v.string(),
            v.description("The tax's name."),
            v.metadata({ examples: ['State Sales Tax'] }),
          ),
          percentage: PercentageSchema,
          scope: v.picklist(['order', 'line_item']),
          type: v.picklist(['unknown', 'additive', 'inclusive']),
        }),
      ),
    ),
  ),
  tenders: v.optional(
    v.array(
      v.partial(
        v.object({
          amount: v.pipe(v.number(), v.metadata({ examples: [27500] })),
          buyer_tendered_cash_amount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
            ),
            v.metadata({ examples: [27500] }),
          ),
          card: PaymentCardSchema,
          card_entry_method: v.pipe(
            v.nullable(v.picklist(['evm', 'swiped', 'keyed', 'on-file', 'contactless'])),
            v.description(
              'The entry method of the card. Only applicable when the tender type is card.',
            ),
            v.metadata({ examples: ['swiped'] }),
          ),
          card_status: v.pipe(
            v.nullable(v.picklist(['authorized', 'captured', 'failed', 'voided'])),
            v.description('The status of the card. Only applicable when the tender type is card.'),
            v.metadata({ examples: ['authorized'] }),
          ),
          change_back_cash_amount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
            ),
            v.metadata({ examples: [27500] }),
          ),
          currency: CurrencySchema,
          id: IdSchema,
          location_id: IdSchema,
          name: v.pipe(v.string(), v.metadata({ examples: ['10% off'] })),
          note: v.pipe(
            v.string(),
            v.metadata({
              examples: ['An optional note associated with the tender at the time of payment.'],
            }),
          ),
          payment_id: IdSchema,
          percentage: v.pipe(v.number(), v.metadata({ examples: [10] })),
          total_amount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [27.5] }),
          ),
          total_discount: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [3] }),
          ),
          total_processing_fee: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [0] }),
          ),
          total_refund: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [0] }),
          ),
          total_service_charge: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [0] }),
          ),
          total_tax: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [2.75] }),
          ),
          total_tip: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [7] }),
          ),
          transaction_id: IdSchema,
          type: v.pipe(v.picklist(['cash', 'card', 'other']), v.metadata({ examples: ['cash'] })),
        }),
      ),
    ),
  ),
  title: v.optional(v.string()),
  total_amount: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [275] })),
  ),
  total_discount: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [300] })),
  ),
  total_refund: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
  ),
  total_service_charge: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
  ),
  total_tax: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [275] })),
  ),
  total_tip: v.optional(
    v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [700] })),
  ),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
  version: v.optional(VersionSchema),
  voided: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  voided_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
    ),
  ),
})

export type OrderSchema = v.InferOutput<typeof OrderSchema>

export const GetOrderResponseSchema = v.object({
  data: OrderSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['orders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetOrderResponseSchema = v.InferOutput<typeof GetOrderResponseSchema>

export const OrderTypeSchema = v.partial(
  v.strictObject({
    created_at: CreatedAtSchema,
    created_by: CreatedBySchema,
    default: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    id: IdSchema,
    name: v.pipe(v.string(), v.metadata({ examples: ['Default order type'] })),
    updated_at: UpdatedAtSchema,
    updated_by: UpdatedBySchema,
  }),
)

export type OrderTypeSchema = v.InferOutput<typeof OrderTypeSchema>

export const GetOrderTypeResponseSchema = v.object({
  data: OrderTypeSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['OrderTypes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetOrderTypeResponseSchema = v.InferOutput<typeof GetOrderTypeResponseSchema>

export const GetOrderTypesResponseSchema = v.object({
  data: v.array(OrderTypeSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['OrderTypes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetOrderTypesResponseSchema = v.InferOutput<typeof GetOrderTypesResponseSchema>

export const GetOrdersResponseSchema = v.object({
  data: v.array(OrderSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['orders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetOrdersResponseSchema = v.InferOutput<typeof GetOrdersResponseSchema>

export const PosBankAccountSchema = v.pipe(
  v.partial(
    v.object({
      account_ownership_type: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'The ownership type of the bank account performing the transfer.\nThe type can be `INDIVIDUAL`, `COMPANY`, or `UNKNOWN`.',
        ),
      ),
      ach_details: v.pipe(
        v.partial(
          v.object({
            account_number_suffix: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(4)),
              v.description('The last few digits of the bank account number.'),
            ),
            account_type: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description(
                'The type of the bank account performing the transfer. The account type can be `CHECKING`,\n`SAVINGS`, or `UNKNOWN`.',
              ),
            ),
            routing_number: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(50)),
              v.description('The routing number for the bank account.'),
            ),
          }),
        ),
        v.description(
          'ACH-specific details about `BANK_ACCOUNT` type payments with the `transfer_type` of `ACH`.',
        ),
      ),
      bank_name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The name of the bank associated with the bank account.'),
      ),
      country: v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(2))),
        v.description('Country code according to ISO 3166-1 alpha-2.'),
        v.metadata({ examples: ['US'] }),
      ),
      fingerprint: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description(
          'Uniquely identifies the bank account for this seller and can be used\nto determine if payments are from the same bank account.',
        ),
      ),
      statement_description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1000)),
        v.description('The statement description as sent to the bank.'),
      ),
      transfer_type: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description('The type of the bank transfer. The type can be `ACH` or `UNKNOWN`.'),
      ),
    }),
  ),
  v.description(
    'Card details for this payment. This field is currently not available. Reach out to our team for more info.',
  ),
)

export type PosBankAccountSchema = v.InferOutput<typeof PosBankAccountSchema>

export const PosPaymentSchema = v.strictObject({
  amount: v.pipe(v.number(), v.metadata({ examples: [27.5] })),
  app_fee: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
      ),
      v.metadata({ examples: [3] }),
    ),
  ),
  approved: v.optional(
    v.pipe(
      v.number(),
      v.description('The initial amount of money approved for this payment.'),
      v.metadata({ examples: [37.5] }),
    ),
  ),
  bank_account: v.optional(PosBankAccountSchema),
  card_details: v.optional(v.partial(v.object({ card: PaymentCardSchema }))),
  cash: v.optional(
    v.pipe(
      v.partial(
        v.object({
          amount: v.pipe(v.any(), v.description('The amount of cash given by the customer.')),
          charge_back_amount: v.pipe(
            v.any(),
            v.description(
              'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
            ),
          ),
        }),
      ),
      v.description('Cash details for this payment'),
    ),
  ),
  change_back_cash_amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [20] }))),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  currency: CurrencySchema,
  customer_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
  device_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  employee_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  external_details: v.optional(
    v.pipe(
      v.object({
        source: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            'A description of the external payment source. For example, \n"Food Delivery Service".',
          ),
        ),
        source_fee_amount: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The fees paid to the source. The amount minus this field is the net amount seller receives.',
            ),
            v.metadata({ examples: [2.5] }),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('An ID to associate the payment to its originating source.'),
          ),
        ),
        type: v.pipe(
          v.picklist([
            'check',
            'bank_transfer',
            'other_gift_card',
            'crypto',
            'square_cash',
            'social',
            'external',
            'emoney',
            'card',
            'stored_balance',
            'food_voucher',
            'other',
          ]),
          v.description(
            'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
          ),
        ),
      }),
      v.description('Details about an external payment.'),
    ),
  ),
  external_payment_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  id: v.optional(IdSchema),
  idempotency_key: v.optional(IdempotencyKeySchema),
  location_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  merchant_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
  order_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
  processing_fees: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            amount: v.pipe(v.number(), v.metadata({ examples: [1.05] })),
            effective_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
            ),
            processing_type: v.picklist(['initial', 'adjustment']),
          }),
        ),
      ),
      v.metadata({
        examples: [
          [{ amount: 1.05, effective_at: '2020-09-30T07:43:32.000Z', processing_type: 'initial' }],
        ],
      }),
    ),
  ),
  refunded: v.optional(
    v.pipe(
      v.number(),
      v.description('The initial amount of money approved for this payment.'),
      v.metadata({ examples: [37.5] }),
    ),
  ),
  service_charges: v.optional(ServiceChargesSchema),
  source: v.optional(
    v.pipe(
      v.picklist(['card', 'bank_account', 'wallet', 'bnpl', 'cash', 'external', 'other']),
      v.description('Source of this payment.'),
      v.metadata({ examples: ['external'] }),
    ),
  ),
  source_id: v.pipe(
    v.string(),
    v.description(
      'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
    ),
    v.metadata({ examples: ['12345'] }),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['approved', 'pending', 'completed', 'canceled', 'failed', 'other']),
      v.description('Status of this payment.'),
      v.metadata({ examples: ['approved'] }),
    ),
  ),
  tax: v.optional(v.pipe(v.number(), v.metadata({ examples: [20] }))),
  tender_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
  tip: v.optional(v.pipe(v.number(), v.metadata({ examples: [7] }))),
  total: v.optional(v.pipe(v.number(), v.metadata({ examples: [37.5] }))),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
  wallet: v.optional(
    v.pipe(
      v.partial(
        v.object({
          status: v.pipe(
            v.picklist(['authorized', 'captured', 'voided', 'failed', 'other']),
            v.description(
              'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
            ),
          ),
        }),
      ),
      v.description(
        'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
      ),
    ),
  ),
})

export type PosPaymentSchema = v.InferOutput<typeof PosPaymentSchema>

export const GetPosPaymentResponseSchema = v.object({
  data: PosPaymentSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['PosPayments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetPosPaymentResponseSchema = v.InferOutput<typeof GetPosPaymentResponseSchema>

export const GetPosPaymentsResponseSchema = v.object({
  data: v.array(PosPaymentSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['PosPayments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetPosPaymentsResponseSchema = v.InferOutput<typeof GetPosPaymentsResponseSchema>

export const TenderSchema = v.strictObject({
  active: v.optional(ActiveSchema),
  allows_tipping: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Allow tipping on payment from tender'),
  ),
  created_at: v.optional(CreatedAtSchema),
  created_by: v.optional(CreatedBySchema),
  editable: v.optional(HiddenSchema),
  hidden: v.optional(HiddenSchema),
  id: v.optional(IdSchema),
  key: v.optional(
    v.pipe(v.nullable(v.string()), v.metadata({ examples: ['com.clover.tender.cash'] })),
  ),
  label: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cash'] }))),
  opens_cash_drawer: v.pipe(
    v.optional(v.boolean(), true),
    v.description('If this tender opens the cash drawer'),
  ),
  updated_at: v.optional(UpdatedAtSchema),
  updated_by: v.optional(UpdatedBySchema),
})

export type TenderSchema = v.InferOutput<typeof TenderSchema>

export const GetTenderResponseSchema = v.object({
  data: TenderSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['one'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tenders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetTenderResponseSchema = v.InferOutput<typeof GetTenderResponseSchema>

export const GetTendersResponseSchema = v.object({
  data: v.array(TenderSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['all'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tenders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetTendersResponseSchema = v.InferOutput<typeof GetTendersResponseSchema>

export const ModifierGroupFilterSchema = v.pipe(
  v.partial(
    v.strictObject({
      modifier_group_id: v.pipe(
        v.string(),
        v.description('Id of the job to filter on'),
        v.metadata({ examples: ['1234'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ modifier_group_id: '1234' }] }),
)

export type ModifierGroupFilterSchema = v.InferOutput<typeof ModifierGroupFilterSchema>

export const NotFoundResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ["Could not find widget with id: '123'"] })),
        v.pipe(
          v.object({}),
          v.metadata({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
        ),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Not Found'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unknown Widget'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#entitynotfounderror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [404] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['EntityNotFoundError'] }),
    ),
  }),
)

export type NotFoundResponseSchema = v.InferOutput<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
            ],
          }),
        ),
        v.object({}),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Not Implemented'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unmapped Attribute'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#mappingerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [501] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['MappingError'] }),
    ),
  }),
)

export type NotImplementedResponseSchema = v.InferOutput<typeof NotImplementedResponseSchema>

export const PaymentRequiredResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({ examples: ['You have reached your limit of 2000'] }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Payment Required'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Request Limit Reached'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#requestlimiterror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [402] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestLimitError'] }),
    ),
  }),
)

export type PaymentRequiredResponseSchema = v.InferOutput<typeof PaymentRequiredResponseSchema>

export const PosWebhookEventSchema = v.intersect([
  v.partial(
    v.object({
      entity_id: v.pipe(
        v.string(),
        v.description("The service provider's ID of the entity that triggered this event"),
        v.metadata({ examples: ['123456ASDF'] }),
      ),
      entity_type: v.pipe(
        v.string(),
        v.description('The type entity that triggered this event'),
        v.metadata({ examples: ['Company'] }),
      ),
      entity_url: v.pipe(
        v.string(),
        v.description('The url to retrieve entity detail.'),
        v.metadata({ examples: ['https://unify.apideck.com/crm/contacts/123456'] }),
      ),
      event_id: v.pipe(
        v.string(),
        v.description('Unique reference to this request event'),
        v.metadata({ examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'] }),
      ),
      execution_attempt: v.pipe(
        v.number(),
        v.description('The current count this request event has been attempted'),
        v.metadata({ examples: [2] }),
      ),
      occurred_at: v.pipe(
        v.string(),
        v.description('ISO Datetime for when the original event occurred'),
        v.metadata({ examples: ['2021-10-01T03:14:55.419Z'] }),
      ),
      service_id: v.pipe(
        v.string(),
        v.description('Service provider identifier'),
        v.metadata({ examples: ['close'] }),
      ),
    }),
  ),
  v.partial(
    v.object({
      event_type: v.pipe(
        v.picklist([
          'pos.order.created',
          'pos.order.updated',
          'pos.order.deleted',
          'pos.payment.created',
          'pos.payment.updated',
          'pos.payment.deleted',
          'pos.merchant.created',
          'pos.merchant.updated',
          'pos.merchant.deleted',
          'pos.location.created',
          'pos.location.updated',
          'pos.location.deleted',
          'pos.item.created',
          'pos.item.updated',
          'pos.item.deleted',
          'pos.modifier.created',
          'pos.modifier.updated',
          'pos.modifier.deleted',
          'pos.modifier-group.created',
          'pos.modifier-group.updated',
          'pos.modifier-group.deleted',
        ]),
        v.metadata({ examples: ['pos.order.created'] }),
      ),
    }),
  ),
])

export type PosWebhookEventSchema = v.InferOutput<typeof PosWebhookEventSchema>

export const SocialLinkSchema = v.strictObject({
  id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  type: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['twitter'] }))),
  url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['https://www.twitter.com/apideck-io'] }),
  ),
})

export type SocialLinkSchema = v.InferOutput<typeof SocialLinkSchema>

export const TagsSchema = v.pipe(v.array(v.string()), v.metadata({ examples: [['New']] }))

export type TagsSchema = v.InferOutput<typeof TagsSchema>

export const TooManyRequestsResponseSchema = v.partial(
  v.object({
    detail: v.partial(v.object({ context: v.string(), error: v.any() })),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      ),
      v.metadata({ examples: ['Too Many Requests'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Connector Rate Limit Error'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#connectorratelimiterror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [429] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['ConnectorRateLimitError'] }),
    ),
  }),
)

export type TooManyRequestsResponseSchema = v.InferOutput<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({
        examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
      }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Unauthorized'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Unauthorized Request'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [401] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['UnauthorizedError'] }),
    ),
  }),
)

export type UnauthorizedResponseSchema = v.InferOutput<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.union([
        v.pipe(v.string(), v.metadata({ examples: ['Missing Header: x-apideck-consumer-id'] })),
        v.pipe(
          v.object({}),
          v.metadata({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
        ),
      ]),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Bad Request'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid Params'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#unauthorizederror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [400] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['RequestHeadersValidationError'] }),
    ),
  }),
)

export type UnexpectedErrorResponseSchema = v.InferOutput<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = v.partial(
  v.object({
    detail: v.pipe(
      v.string(),
      v.description(
        'Contains parameter or domain specific information related to the error and why it occurred.',
      ),
      v.metadata({
        examples: ['Unprocessable request, please verify your request headers and body.'],
      }),
    ),
    error: v.pipe(
      v.string(),
      v.description(
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      ),
      v.metadata({ examples: ['Unprocessable Entity'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human-readable message providing more details about the error.'),
      v.metadata({ examples: ['Invalid State'] }),
    ),
    ref: v.pipe(
      v.string(),
      v.description('Link to documentation of error type'),
      v.metadata({ examples: ['https://developers.apideck.com/errors#invalidstateerror'] }),
    ),
    status_code: v.pipe(
      v.number(),
      v.description('HTTP status code'),
      v.metadata({ examples: [422] }),
    ),
    type_name: v.pipe(
      v.string(),
      v.description('The type of error returned'),
      v.metadata({ examples: ['InvalidStateError'] }),
    ),
  }),
)

export type UnprocessableResponseSchema = v.InferOutput<typeof UnprocessableResponseSchema>

export const UpdateItemResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Items'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateItemResponseSchema = v.InferOutput<typeof UpdateItemResponseSchema>

export const UpdateLocationResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Locations'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateLocationResponseSchema = v.InferOutput<typeof UpdateLocationResponseSchema>

export const UpdateMerchantResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Merchants'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateMerchantResponseSchema = v.InferOutput<typeof UpdateMerchantResponseSchema>

export const UpdateModifierGroupResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['ModifierGroups'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateModifierGroupResponseSchema = v.InferOutput<
  typeof UpdateModifierGroupResponseSchema
>

export const UpdateModifierResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Modifiers'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateModifierResponseSchema = v.InferOutput<typeof UpdateModifierResponseSchema>

export const UpdateOrderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['orders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateOrderResponseSchema = v.InferOutput<typeof UpdateOrderResponseSchema>

export const UpdateOrderTypeResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['OrderTypes'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateOrderTypeResponseSchema = v.InferOutput<typeof UpdateOrderTypeResponseSchema>

export const UpdatePosPaymentResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['PosPayments'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['square'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdatePosPaymentResponseSchema = v.InferOutput<typeof UpdatePosPaymentResponseSchema>

export const UpdateTenderResponseSchema = v.object({
  data: UnifiedIdSchema,
  operation: v.pipe(
    v.string(),
    v.description('Operation performed'),
    v.metadata({ examples: ['update'] }),
  ),
  resource: v.pipe(
    v.string(),
    v.description('Unified API resource name'),
    v.metadata({ examples: ['Tenders'] }),
  ),
  service: v.pipe(
    v.string(),
    v.description('Apideck ID of service provider'),
    v.metadata({ examples: ['clover'] }),
  ),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type UpdateTenderResponseSchema = v.InferOutput<typeof UpdateTenderResponseSchema>

export const WebsiteSchema = v.strictObject({
  id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
  type: v.optional(
    v.pipe(
      v.picklist(['primary', 'secondary', 'work', 'personal', 'other']),
      v.metadata({ examples: ['primary'] }),
    ),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.metadata({ examples: ['http://example.com'] }),
  ),
})

export type WebsiteSchema = v.InferOutput<typeof WebsiteSchema>
