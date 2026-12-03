import { type } from 'arktype'

export const ActivitiesFilterSchema = type({
  'updated_since?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type ActivitiesFilterSchema = typeof ActivitiesFilterSchema.infer

export const ActivityAttendeeSchema = type({
  'contact_id?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'email_address?': 'string | null',
  'first_name?': 'string | null',
  'id?': 'string',
  'is_organizer?': 'boolean | null',
  'last_name?': 'string | null',
  'middle_name?': 'string | null',
  'name?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'prefix?': 'string | null',
  'status?': "'accepted' | 'tentative' | 'declined' | null",
  'suffix?': 'string | null',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'user_id?': 'string',
  '+': 'reject',
})

export type ActivityAttendeeSchema = typeof ActivityAttendeeSchema.infer

export const CustomFieldSchema = type({
  'description?': type('string').describe('More information about the custom field'),
  id: 'string',
  'name?': type('string').describe('Name of the custom field.'),
  'value?': 'string | null | number | null | boolean | null | string[]',
  '+': 'reject',
})

export type CustomFieldSchema = typeof CustomFieldSchema.infer

export const RowVersionSchema = type('string | null').describe(
  'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
)

export type RowVersionSchema = typeof RowVersionSchema.infer

export const AddressSchema = type({
  'city?': type('string | null').describe('Name of city.'),
  'contact_name?': 'string | null',
  'country?': type('string | null').describe('country code according to ISO 3166-1 alpha-2.'),
  'county?': type('string | null').describe(
    'Address field that holds a sublocality, such as a county',
  ),
  'email?': 'string | null',
  'fax?': 'string | null',
  'id?': 'string | null',
  'latitude?': 'string | null',
  'line1?': type('string | null').describe(
    'Line 1 of the address e.g. number, street, suite, apt #, etc.',
  ),
  'line2?': type('string | null').describe('Line 2 of the address'),
  'line3?': type('string | null').describe('Line 3 of the address'),
  'line4?': type('string | null').describe('Line 4 of the address'),
  'longitude?': 'string | null',
  'name?': 'string | null',
  'phone_number?': 'string | null',
  'postal_code?': type('string | null').describe('Zip code or equivalent.'),
  'row_version?': RowVersionSchema,
  'salutation?': 'string | null',
  'state?': type('string | null').describe('Name of state'),
  'street_number?': type('string | null').describe('Street number'),
  'string?': 'string | null',
  'type?': "'primary' | 'secondary' | 'home' | 'office' | 'shipping' | 'billing' | 'other'",
  'website?': 'string | null',
  '+': 'reject',
})

export type AddressSchema = typeof AddressSchema.infer

export const ActivitySchema = type({
  'account_id?': 'string | null',
  'activity_date?': 'string | null',
  'activity_datetime?': 'string | null',
  'all_day_event?': 'boolean',
  'archived?': 'boolean',
  'asset_id?': 'string | null',
  'attendees?': type(ActivityAttendeeSchema).array(),
  'campaign_id?': 'string | null',
  'case_id?': 'string | null',
  'child?': 'boolean',
  'company_id?': 'string | null',
  'contact_id?': 'string | null',
  'contract_id?': 'string | null',
  'created_at?': 'string',
  'created_by?': 'string | null',
  'custom_fields?': type(CustomFieldSchema).array(),
  'custom_object_id?': 'string | null',
  'deleted?': 'boolean',
  'description?': 'string | null',
  'done?': type('boolean').describe('Whether the Activity is done or not'),
  'downstream_id?': type('string | null').describe('The third-party API ID of original entity'),
  'duration_minutes?': 'number.integer | null',
  'duration_seconds?': 'number.integer >= 0 | null',
  'end_date?': 'string | null',
  'end_datetime?': 'string | null',
  'event_sub_type?': 'string | null',
  'group_event?': 'boolean',
  'group_event_type?': 'string | null',
  'id?': 'string',
  'lead_id?': 'string | null',
  'location?': 'string | null',
  'location_address?': AddressSchema,
  'note?': 'string | null',
  'opportunity_id?': 'string | null',
  'owner_id?': 'string | null',
  'private?': 'boolean',
  'product_id?': 'string | null',
  'recurrent?': 'boolean',
  'reminder_datetime?': 'string | null',
  'reminder_set?': 'boolean | null',
  'show_as?': "'free' | 'busy'",
  'solution_id?': 'string | null',
  'start_datetime?': 'string | null',
  'title?': 'string | null',
  type: "'call' | 'meeting' | 'email' | 'note' | 'task' | 'deadline' | 'send-letter' | 'send-quote' | 'other'",
  'updated_at?': 'string',
  'updated_by?': 'string | null',
  'user_id?': 'string | null',
  'video_conference_id?': 'string',
  'video_conference_url?': 'string',
  '+': 'reject',
})

export type ActivitySchema = typeof ActivitySchema.infer

export const BadRequestResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type BadRequestResponseSchema = typeof BadRequestResponseSchema.infer

export const CurrencySchema = type(
  type.enumerated(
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
  ),
)
  .or('null')
  .describe(
    'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
  )

export type CurrencySchema = typeof CurrencySchema.infer

export const BankAccountSchema = type({
  'account_name?': type('string | null').describe(
    'The name which you used in opening your bank account.',
  ),
  'account_number?': type('string | null').describe(
    'A bank account number is a number that is tied to your bank account. If you have several bank accounts, such as personal, joint, business (and so on), each account will have a different account number.',
  ),
  'account_type?': type("'bank_account' | 'credit_card' | 'other' | null").describe(
    'The type of bank account.',
  ),
  'bank_code?': type('string | null').describe(
    'A bank code is a code assigned by a central bank, a bank supervisory body or a Bankers Association in a country to all its licensed member banks or financial institutions.',
  ),
  'bic?': 'string | null',
  'branch_identifier?': type('string | null').describe(
    'A branch identifier is a unique identifier for a branch of a bank or financial institution.',
  ),
  'bsb_number?': type('string | null').describe(
    'A BSB is a 6 digit numeric code used for identifying the branch of an Australian or New Zealand bank or financial institution.',
  ),
  'currency?': CurrencySchema,
  'iban?': 'string | null',
  '+': 'reject',
})

export type BankAccountSchema = typeof BankAccountSchema.infer

export const CompaniesFilterSchema = type({
  'name?': type('string').describe('Name of the company to filter on'),
  '+': 'reject',
})

export type CompaniesFilterSchema = typeof CompaniesFilterSchema.infer

export const SortDirectionSchema = type("'asc' | 'desc'").describe(
  'The direction in which to sort the results',
)

export type SortDirectionSchema = typeof SortDirectionSchema.infer

export const CompaniesSortSchema = type({
  'by?': type("'created_at' | 'updated_at' | 'name'").describe(
    'The field on which to sort the Companies',
  ),
  'direction?': SortDirectionSchema,
  '+': 'reject',
})

export type CompaniesSortSchema = typeof CompaniesSortSchema.infer

export const EmailSchema = type({
  email: type('string.email').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'id?': 'string',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'billing' | 'other'",
  '+': 'reject',
})

export type EmailSchema = typeof EmailSchema.infer

export const FirstNameSchema = type('string | null').describe('The first name of the person.')

export type FirstNameSchema = typeof FirstNameSchema.infer

export const LastNameSchema = type('string | null').describe('The last name of the person.')

export type LastNameSchema = typeof LastNameSchema.infer

export const PhoneNumberSchema = type({
  'area_code?': 'string | null',
  'country_code?': 'string | null',
  'extension?': 'string | null',
  'id?': 'string | null',
  number: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'type?':
    "'primary' | 'secondary' | 'home' | 'work' | 'office' | 'mobile' | 'assistant' | 'fax' | 'direct-dial-in' | 'personal' | 'other'",
  '+': 'reject',
})

export type PhoneNumberSchema = typeof PhoneNumberSchema.infer

export const SocialLinkSchema = type({
  'id?': 'string | null',
  'type?': 'string | null',
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type SocialLinkSchema = typeof SocialLinkSchema.infer

export const TagsSchema = type('string[]')

export type TagsSchema = typeof TagsSchema.infer

export const WebsiteSchema = type({
  'id?': 'string | null',
  'type?': "'primary' | 'secondary' | 'work' | 'personal' | 'other'",
  url: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  '+': 'reject',
})

export type WebsiteSchema = typeof WebsiteSchema.infer

export const CompanySchema = type({
  'abn_branch?': type('string | null').describe(
    'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
  ),
  'abn_or_tfn?': type('string | null').describe(
    'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
  ),
  'acn?': type('string | null').describe(
    'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
  ),
  'addresses?': type(AddressSchema).array(),
  'annual_revenue?': type('string | null').describe('Annual revenue'),
  'bank_accounts?': type(BankAccountSchema).array(),
  'birthday?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe('The date of birth of the person.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_by?': 'string | null',
  'currency?': CurrencySchema,
  'custom_fields?': type(CustomFieldSchema).array(),
  'deleted?': 'boolean',
  'description?': 'string | null',
  'emails?': type(EmailSchema).array(),
  'fax?': 'string | null',
  'first_name?': FirstNameSchema,
  'id?': 'string',
  'image?': 'string | null',
  'industry?': type('string | null').describe('Industry'),
  'interaction_count?': 'number.integer | null',
  'last_activity_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_name?': LastNameSchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'number_of_employees?': type('string | null').describe('Number of employees'),
  'owner_id?': 'string',
  'ownership?': type('string | null').describe('Ownership'),
  'parent_id?': type('string').describe('Parent ID'),
  'payee_number?': 'string | null',
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'read_only?': 'boolean | null',
  'row_type?': type({ 'id?': 'string', 'name?': 'string' }),
  'sales_tax_number?': 'string | null',
  'salutation?': type('string | null').describe(
    "A formal salutation for the person. For example, 'Mr', 'Mrs'",
  ),
  'social_links?': type(SocialLinkSchema).array(),
  'status?': 'string | null',
  'tags?': TagsSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_by?': 'string | null',
  'vat_number?': type('string | null').describe('VAT number'),
  'websites?': type(WebsiteSchema).array(),
  '+': 'reject',
})

export type CompanySchema = typeof CompanySchema.infer

export const ContactSchema = type({
  'active?': 'boolean | null',
  'addresses?': type(AddressSchema).array(),
  'birthday?': 'string | null',
  'company_id?': 'string | null',
  'company_name?': 'string | null',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'current_balance?': 'number | null',
  'custom_fields?': type(CustomFieldSchema).array(),
  'department?': 'string | null',
  'description?': 'string | null',
  'email_domain?': 'string | null',
  'emails?': type(EmailSchema).array(),
  'fax?': 'string | null',
  'first_call_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'first_email_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'first_name?': 'string | null',
  'gender?': "'male' | 'female' | 'unisex' | null",
  'id?': 'string',
  'image?': 'string | null',
  'language?': type('string | null').describe(
    'language code according to ISO 639-1. For the United States - EN',
  ),
  'last_activity_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'last_name?': 'string | null',
  'lead_id?': 'string | null',
  'lead_source?': 'string | null',
  'middle_name?': 'string | null',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'owner_id?': 'string | null',
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'photo_url?': type('string | null').describe('The URL of the photo of a person.'),
  'prefix?': 'string | null',
  'social_links?': type(SocialLinkSchema).array(),
  'status?': 'string | null',
  'suffix?': 'string | null',
  'tags?': TagsSchema,
  'title?': 'string | null',
  'type?': "'customer' | 'supplier' | 'employee' | 'personal' | null",
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'websites?': type(WebsiteSchema).array(),
  '+': 'reject',
})

export type ContactSchema = typeof ContactSchema.infer

export const ContactsFilterSchema = type({
  'company_id?': type('string').describe(
    'Unique identifier for the associated company of the contact to filter on',
  ),
  'email?': type('string').describe('Email of the contact to filter on'),
  'first_name?': type('string').describe('First name of the contact to filter on'),
  'last_name?': type('string').describe('Last name of the contact to filter on'),
  'name?': type('string').describe('Name of the contact to filter on'),
  '+': 'reject',
})

export type ContactsFilterSchema = typeof ContactsFilterSchema.infer

export const ContactsSortSchema = type({
  'by?': type(
    "'created_at' | 'updated_at' | 'name' | 'first_name' | 'last_name' | 'email'",
  ).describe('The field on which to sort the Contacts'),
  'direction?': SortDirectionSchema,
  '+': 'reject',
})

export type ContactsSortSchema = typeof ContactsSortSchema.infer

export const UnifiedIdSchema = type({
  id: type('string').describe('The unique identifier of the resource'),
})

export type UnifiedIdSchema = typeof UnifiedIdSchema.infer

export const CreateActivityResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateActivityResponseSchema = typeof CreateActivityResponseSchema.infer

export const CreateCompanyResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateCompanyResponseSchema = typeof CreateCompanyResponseSchema.infer

export const CreateContactResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateContactResponseSchema = typeof CreateContactResponseSchema.infer

export const CreateLeadResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateLeadResponseSchema = typeof CreateLeadResponseSchema.infer

export const CreateNoteResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateNoteResponseSchema = typeof CreateNoteResponseSchema.infer

export const CreateOpportunityResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateOpportunityResponseSchema = typeof CreateOpportunityResponseSchema.infer

export const CreatePipelineResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreatePipelineResponseSchema = typeof CreatePipelineResponseSchema.infer

export const CreateUserResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type CreateUserResponseSchema = typeof CreateUserResponseSchema.infer

export const CrmEventTypeSchema = type.enumerated(
  '*',
  'crm.activity.created',
  'crm.activity.updated',
  'crm.activity.deleted',
  'crm.company.created',
  'crm.company.updated',
  'crm.company.deleted',
  'crm.contact.created',
  'crm.contact.updated',
  'crm.contact.deleted',
  'crm.lead.created',
  'crm.lead.updated',
  'crm.lead.deleted',
  'crm.note.created',
  'crm.note.updated',
  'crm.note.deleted',
  'crm.opportunity.created',
  'crm.opportunity.updated',
  'crm.opportunity.deleted',
)

export type CrmEventTypeSchema = typeof CrmEventTypeSchema.infer

export const CrmWebhookEventSchema = type(
  type({
    'entity_id?': type('string').describe(
      "The service provider's ID of the entity that triggered this event",
    ),
    'entity_type?': type('string').describe('The type entity that triggered this event'),
    'entity_url?': type('string').describe('The url to retrieve entity detail.'),
    'event_id?': type('string').describe('Unique reference to this request event'),
    'execution_attempt?': type('number').describe(
      'The current count this request event has been attempted',
    ),
    'occurred_at?': type('string').describe('ISO Datetime for when the original event occurred'),
    'service_id?': type('string').describe('Service provider identifier'),
  }),
).and(type({ 'event_type?': CrmEventTypeSchema }))

export type CrmWebhookEventSchema = typeof CrmWebhookEventSchema.infer

export const DeleteActivityResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteActivityResponseSchema = typeof DeleteActivityResponseSchema.infer

export const DeleteCompanyResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteCompanyResponseSchema = typeof DeleteCompanyResponseSchema.infer

export const DeleteContactResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteContactResponseSchema = typeof DeleteContactResponseSchema.infer

export const DeleteLeadResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteLeadResponseSchema = typeof DeleteLeadResponseSchema.infer

export const DeleteNoteResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteNoteResponseSchema = typeof DeleteNoteResponseSchema.infer

export const DeleteOpportunityResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteOpportunityResponseSchema = typeof DeleteOpportunityResponseSchema.infer

export const DeletePipelineResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeletePipelineResponseSchema = typeof DeletePipelineResponseSchema.infer

export const DeleteUserResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type DeleteUserResponseSchema = typeof DeleteUserResponseSchema.infer

export const LinksSchema = type({
  'current?': type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string | null').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string | null').describe(
    'Link to navigate to the previous page through the API',
  ),
}).describe('Links to navigate to previous or next pages through the API')

export type LinksSchema = typeof LinksSchema.infer

export const MetaSchema = type({
  'cursors?': type({
    'current?': type('string | null').describe(
      'Cursor to navigate to the current page of results through the API',
    ),
    'next?': type('string | null').describe(
      'Cursor to navigate to the next page of results through the API',
    ),
    'previous?': type('string | null').describe(
      'Cursor to navigate to the previous page of results through the API',
    ),
  }).describe('Cursors to navigate to previous or next pages through the API'),
  'items_on_page?': type('number.integer').describe(
    'Number of items returned in the data property of the response',
  ),
}).describe('Response metadata')

export type MetaSchema = typeof MetaSchema.infer

export const GetActivitiesResponseSchema = type({
  data: type(ActivitySchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetActivitiesResponseSchema = typeof GetActivitiesResponseSchema.infer

export const GetActivityResponseSchema = type({
  data: ActivitySchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetActivityResponseSchema = typeof GetActivityResponseSchema.infer

export const GetCompaniesResponseSchema = type({
  data: type(CompanySchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCompaniesResponseSchema = typeof GetCompaniesResponseSchema.infer

export const GetCompanyResponseSchema = type({
  data: CompanySchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCompanyResponseSchema = typeof GetCompanyResponseSchema.infer

export const GetContactResponseSchema = type({
  data: ContactSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetContactResponseSchema = typeof GetContactResponseSchema.infer

export const GetContactsResponseSchema = type({
  data: type(ContactSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetContactsResponseSchema = typeof GetContactsResponseSchema.infer

export const LeadSchema = type({
  'addresses?': type(AddressSchema).array(),
  'company_id?': 'string | null',
  company_name: 'string | null',
  'contact_id?': 'string | null',
  'created_at?': 'string',
  'currency?': CurrencySchema,
  'custom_fields?': type(CustomFieldSchema).array(),
  'description?': 'string | null',
  'emails?': type(EmailSchema).array(),
  'fax?': 'string | null',
  'first_name?': 'string | null',
  'id?': 'string',
  'language?': type('string | null').describe(
    'language code according to ISO 639-1. For the United States - EN',
  ),
  'last_name?': 'string | null',
  'lead_source?': 'string | null',
  'monetary_amount?': 'number | null',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'owner_id?': 'string',
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'prefix?': 'string | null',
  'social_links?': type(SocialLinkSchema).array(),
  'status?': 'string | null',
  'tags?': TagsSchema,
  'title?': 'string | null',
  'updated_at?': 'string',
  'websites?': type(WebsiteSchema).array(),
  '+': 'reject',
})

export type LeadSchema = typeof LeadSchema.infer

export const GetLeadResponseSchema = type({
  data: LeadSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetLeadResponseSchema = typeof GetLeadResponseSchema.infer

export const GetLeadsResponseSchema = type({
  data: type(LeadSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetLeadsResponseSchema = typeof GetLeadsResponseSchema.infer

export const NoteSchema = type({
  'active?': 'boolean | null',
  'company_id?': 'string | null',
  'contact_id?': 'string | null',
  'content?': 'string',
  'created_at?': 'string',
  'created_by?': 'string | null',
  'id?': 'string',
  'lead_id?': 'string | null',
  'opportunity_id?': 'string | null',
  'owner_id?': 'string',
  'title?': 'string',
  'updated_at?': 'string',
  'updated_by?': 'string | null',
  '+': 'reject',
})

export type NoteSchema = typeof NoteSchema.infer

export const GetNoteResponseSchema = type({
  data: NoteSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetNoteResponseSchema = typeof GetNoteResponseSchema.infer

export const GetNotesResponseSchema = type({
  data: type(NoteSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetNotesResponseSchema = typeof GetNotesResponseSchema.infer

export const OpportunitySchema = type({
  'close_date?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  )
    .or('null')
    .describe(
      'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
    ),
  'company_id?': type('string | null').describe(
    'The unique identifier of the company associated with the opportunity.',
  ),
  'company_name?': type('string | null').describe(
    'The name of the company associated with the opportunity.',
  ),
  'contact_id?': type('string | null').describe(
    'The unique identifier of the contact associated with the opportunity.',
  ),
  'contact_ids?': type('string[]').describe(
    'An array of unique identifiers of all contacts associated with the opportunity.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the opportunity was created.'),
  'created_by?': type('string | null').describe(
    'The unique identifier of the user who created the opportunity.',
  ),
  'currency?': CurrencySchema,
  'custom_fields?': type(CustomFieldSchema).array(),
  'date_last_contacted?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time when the opportunity was last contacted.'),
  'date_lead_created?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time when the lead associated with the opportunity was created.'),
  'date_stage_changed?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time when the stage of the opportunity was last changed.'),
  'deleted?': type('boolean').describe('Indicates whether the opportunity has been deleted.'),
  'description?': type('string | null').describe('A description of the opportunity.'),
  'expected_revenue?': type('number | null').describe('The expected revenue from the opportunity'),
  'id?': type('string').describe('A unique identifier for the opportunity.'),
  'interaction_count?': type('number | null').describe(
    'The number of interactions with the opportunity.',
  ),
  'last_activity_at?': type('string | null').describe(
    'The date and time of the last activity associated with the opportunity.',
  ),
  'lead_id?': type('string | null').describe(
    'The unique identifier of the lead associated with the opportunity.',
  ),
  'lead_source?': type('string | null').describe(
    'The source of the lead associated with the opportunity.',
  ),
  'loss_reason?': type('string | null').describe('The reason why the opportunity was lost.'),
  'loss_reason_id?': type('string | null').describe(
    'The unique identifier of the reason why the opportunity was lost.',
  ),
  'monetary_amount?': type('number | null').describe(
    'The monetary value associated with the opportunity',
  ),
  'owner_id?': type('string | null').describe(
    'The unique identifier of the user who owns the opportunity.',
  ),
  'pipeline_id?': type('string | null').describe(
    'The unique identifier of the pipeline associated with the opportunity',
  ),
  'pipeline_stage_id?': type('string | null').describe(
    'The unique identifier of the stage in the pipeline associated with the opportunity.',
  ),
  primary_contact_id: type('string | null').describe(
    'The unique identifier of the primary contact associated with the opportunity.',
  ),
  'priority?': type('string | null').describe('The priority level of the opportunity.'),
  'source_id?': type('string | null').describe(
    'The unique identifier of the source of the opportunity.',
  ),
  'stage_last_changed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time when the stage of the opportunity was last changed.'),
  'status?': type('string | null').describe('The current status of the opportunity.'),
  'status_id?': type('string | null').describe(
    'The unique identifier of the current status of the opportunity.',
  ),
  'tags?': TagsSchema,
  title: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The title or name of the opportunity.'),
  'type?': type('string | null').describe('The type of the opportunity'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the opportunity was last updated.'),
  'updated_by?': type('string | null').describe(
    'The unique identifier of the user who last updated the opportunity.',
  ),
  'win_probability?': type('number | null').describe(
    'The probability of winning the opportunity, expressed as a percentage.',
  ),
  'won_reason?': type('string | null').describe('The reason why the opportunity was won.'),
  'won_reason_id?': type('string | null').describe(
    'The unique identifier of the reason why the opportunity was won.',
  ),
  '+': 'reject',
})

export type OpportunitySchema = typeof OpportunitySchema.infer

export const GetOpportunitiesResponseSchema = type({
  data: type(OpportunitySchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetOpportunitiesResponseSchema = typeof GetOpportunitiesResponseSchema.infer

export const GetOpportunityResponseSchema = type({
  data: OpportunitySchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetOpportunityResponseSchema = typeof GetOpportunityResponseSchema.infer

export const PipelineSchema = type({
  'active?': 'boolean',
  'archived?': 'boolean',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the object was created.'),
  'currency?': CurrencySchema,
  'display_order?': 'number.integer',
  'id?': 'string',
  name: type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'stages?': type(
    type({
      'display_order?': 'number.integer',
      'id?': 'string',
      'name?': 'string',
      'value?': 'string',
      'win_probability?': type('number.integer').describe(
        'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
      ),
      '+': 'reject',
    }),
  ).array(),
  'updated_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The date and time when the object was last updated.'),
  'win_probability_enabled?': 'boolean',
  '+': 'reject',
})

export type PipelineSchema = typeof PipelineSchema.infer

export const GetPipelineResponseSchema = type({
  data: PipelineSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetPipelineResponseSchema = typeof GetPipelineResponseSchema.infer

export const GetPipelinesResponseSchema = type({
  data: type(PipelineSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetPipelinesResponseSchema = typeof GetPipelinesResponseSchema.infer

export const UserSchema = type({
  'addresses?': type(AddressSchema).array(),
  'company_name?': type('string | null').describe('The name of the company.'),
  'created_at?': 'string',
  'department?': type('string | null').describe(
    'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
  ),
  'description?': type('string | null').describe('A description of the object.'),
  'division?': type('string | null').describe(
    'The division the person is currently in. Usually a collection of departments or teams or regions.',
  ),
  emails: type(EmailSchema).array(),
  'employee_number?': type('string | null').describe(
    'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
  ),
  'first_name?': FirstNameSchema,
  'id?': 'string',
  'image?': 'string | null',
  'language?': type('string | null').describe(
    'language code according to ISO 639-1. For the United States - EN',
  ),
  'last_name?': LastNameSchema,
  'parent_id?': 'string | null',
  'password?': 'string',
  'phone_numbers?': type(PhoneNumberSchema).array(),
  'status?': 'string | null',
  'title?': type('string | null').describe('The job title of the person.'),
  'updated_at?': 'string',
  'username?': 'string | null',
})

export type UserSchema = typeof UserSchema.infer

export const GetUserResponseSchema = type({
  data: UserSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetUserResponseSchema = typeof GetUserResponseSchema.infer

export const GetUsersResponseSchema = type({
  data: type(UserSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetUsersResponseSchema = typeof GetUsersResponseSchema.infer

export const LeadsFilterSchema = type({
  'email?': type('string').describe('E-mail of the lead to filter on'),
  'first_name?': type('string').describe('First name of the lead to filter on'),
  'last_name?': type('string').describe('Last name of the lead to filter on'),
  'name?': type('string').describe('Name of the lead to filter on'),
  '+': 'reject',
})

export type LeadsFilterSchema = typeof LeadsFilterSchema.infer

export const LeadsSortSchema = type({
  'by?': type(
    "'created_at' | 'updated_at' | 'name' | 'first_name' | 'last_name' | 'email'",
  ).describe('The field on which to sort the Leads'),
  'direction?': SortDirectionSchema,
  '+': 'reject',
})

export type LeadsSortSchema = typeof LeadsSortSchema.infer

export const NotFoundResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type NotFoundResponseSchema = typeof NotFoundResponseSchema.infer

export const NotImplementedResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type NotImplementedResponseSchema = typeof NotImplementedResponseSchema.infer

export const OpportunitiesFilterSchema = type({
  'company_id?': type('string').describe('Company ID to filter on'),
  'monetary_amount?': type('number').describe('Monetary amount to filter on'),
  'status?': type('string').describe('Status to filter on'),
  'title?': type('string').describe('Title of the opportunity to filter on'),
  'win_probability?': type('number').describe('Win probability to filter on'),
  '+': 'reject',
})

export type OpportunitiesFilterSchema = typeof OpportunitiesFilterSchema.infer

export const OpportunitiesSortSchema = type({
  'by?': type(
    "'created_at' | 'updated_at' | 'title' | 'win_probability' | 'monetary_amount' | 'status'",
  ).describe('The field on which to sort the Opportunities'),
  'direction?': SortDirectionSchema,
  '+': 'reject',
})

export type OpportunitiesSortSchema = typeof OpportunitiesSortSchema.infer

export const PaymentRequiredResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type PaymentRequiredResponseSchema = typeof PaymentRequiredResponseSchema.infer

export const TooManyRequestsResponseSchema = type({
  'detail?': type({ 'context?': 'string', 'error?': 'unknown' }),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type TooManyRequestsResponseSchema = typeof TooManyRequestsResponseSchema.infer

export const UnauthorizedResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnauthorizedResponseSchema = typeof UnauthorizedResponseSchema.infer

export const UnexpectedErrorResponseSchema = type({
  'detail?': type('string')
    .or(type({}))
    .describe(
      'Contains parameter or domain specific information related to the error and why it occurred.',
    ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnexpectedErrorResponseSchema = typeof UnexpectedErrorResponseSchema.infer

export const UnprocessableResponseSchema = type({
  'detail?': type('string').describe(
    'Contains parameter or domain specific information related to the error and why it occurred.',
  ),
  'error?': type('string').describe(
    'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
  ),
  'message?': type('string').describe(
    'A human-readable message providing more details about the error.',
  ),
  'ref?': type('string').describe('Link to documentation of error type'),
  'status_code?': type('number').describe('HTTP status code'),
  'type_name?': type('string').describe('The type of error returned'),
})

export type UnprocessableResponseSchema = typeof UnprocessableResponseSchema.infer

export const UpdateActivityResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateActivityResponseSchema = typeof UpdateActivityResponseSchema.infer

export const UpdateCompanyResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateCompanyResponseSchema = typeof UpdateCompanyResponseSchema.infer

export const UpdateContactResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateContactResponseSchema = typeof UpdateContactResponseSchema.infer

export const UpdateLeadResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateLeadResponseSchema = typeof UpdateLeadResponseSchema.infer

export const UpdateNoteResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateNoteResponseSchema = typeof UpdateNoteResponseSchema.infer

export const UpdateOpportunityResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateOpportunityResponseSchema = typeof UpdateOpportunityResponseSchema.infer

export const UpdatePipelineResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdatePipelineResponseSchema = typeof UpdatePipelineResponseSchema.infer

export const UpdateUserResponseSchema = type({
  data: UnifiedIdSchema,
  operation: type('string').describe('Operation performed'),
  resource: type('string').describe('Unified API resource name'),
  service: type('string').describe('Apideck ID of service provider'),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type UpdateUserResponseSchema = typeof UpdateUserResponseSchema.infer
