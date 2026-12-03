import * as z from 'zod'

export const RowVersionSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'A binary value used to detect updates to a object and prevent data conflicts. It is incremented each time an update is made to the object.',
    examples: ['1-12345'],
  })

export type RowVersionSchema = z.infer<typeof RowVersionSchema>

export const AddressSchema = z.strictObject({
  city: z
    .string()
    .nullable()
    .meta({ description: 'Name of city.', examples: ['San Francisco'] })
    .exactOptional(),
  contact_name: z
    .string()
    .nullable()
    .meta({ examples: ['Elon Musk'] })
    .exactOptional(),
  country: z
    .string()
    .nullable()
    .meta({ description: 'country code according to ISO 3166-1 alpha-2.', examples: ['US'] })
    .exactOptional(),
  county: z
    .string()
    .nullable()
    .meta({
      description: 'Address field that holds a sublocality, such as a county',
      examples: ['Santa Clara'],
    })
    .exactOptional(),
  email: z
    .string()
    .nullable()
    .meta({ examples: ['elon@musk.com'] })
    .exactOptional(),
  fax: z
    .string()
    .nullable()
    .meta({ examples: ['122-111-1111'] })
    .exactOptional(),
  id: z
    .string()
    .nullable()
    .meta({ examples: ['123'] })
    .exactOptional(),
  latitude: z
    .string()
    .nullable()
    .meta({ examples: ['40.759211'] })
    .exactOptional(),
  line1: z
    .string()
    .nullable()
    .meta({
      description: 'Line 1 of the address e.g. number, street, suite, apt #, etc.',
      examples: ['Main street'],
    })
    .exactOptional(),
  line2: z
    .string()
    .nullable()
    .meta({ description: 'Line 2 of the address', examples: ['apt #'] })
    .exactOptional(),
  line3: z
    .string()
    .nullable()
    .meta({ description: 'Line 3 of the address', examples: ['Suite #'] })
    .exactOptional(),
  line4: z
    .string()
    .nullable()
    .meta({ description: 'Line 4 of the address', examples: ['delivery instructions'] })
    .exactOptional(),
  longitude: z
    .string()
    .nullable()
    .meta({ examples: ['-73.984638'] })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ examples: ['HQ US'] })
    .exactOptional(),
  phone_number: z
    .string()
    .nullable()
    .meta({ examples: ['111-111-1111'] })
    .exactOptional(),
  postal_code: z
    .string()
    .nullable()
    .meta({ description: 'Zip code or equivalent.', examples: ['94104'] })
    .exactOptional(),
  row_version: RowVersionSchema.exactOptional(),
  salutation: z
    .string()
    .nullable()
    .meta({ examples: ['Mr'] })
    .exactOptional(),
  state: z
    .string()
    .nullable()
    .meta({ description: 'Name of state', examples: ['CA'] })
    .exactOptional(),
  street_number: z
    .string()
    .nullable()
    .meta({ description: 'Street number', examples: ['25'] })
    .exactOptional(),
  string: z
    .string()
    .nullable()
    .meta({ examples: ['25 Spring Street, Blackburn, VIC 3130'] })
    .exactOptional(),
  type: z
    .enum(['primary', 'secondary', 'home', 'office', 'shipping', 'billing', 'other'])
    .meta({ examples: ['primary'] })
    .exactOptional(),
  website: z
    .string()
    .nullable()
    .meta({ examples: ['https://elonmusk.com'] })
    .exactOptional(),
})

export type AddressSchema = z.infer<typeof AddressSchema>

export const AssigneeSchema = z.strictObject({
  id: z.string().meta({ description: 'A unique identifier for an object.', examples: ['12345'] }),
  username: z
    .string()
    .meta({ examples: ['Cocoa'], readOnly: true })
    .exactOptional(),
})

export type AssigneeSchema = z.infer<typeof AssigneeSchema>

export const BadRequestResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing property foobar'] }),
      z.object({}).meta({ examples: [{ missing: [{ foobar: 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestvalidationerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestValidationError'] })
    .exactOptional(),
})

export type BadRequestResponseSchema = z.infer<typeof BadRequestResponseSchema>

export const CreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'The date and time when the object was created.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })

export type CreatedAtSchema = z.infer<typeof CreatedAtSchema>

export const IdSchema = z
  .string()
  .meta({ description: 'A unique identifier for an object.', examples: ['12345'], readOnly: true })

export type IdSchema = z.infer<typeof IdSchema>

export const UpdatedAtSchema = z.iso
  .datetime({ offset: true })
  .nullable()
  .meta({
    description: 'The date and time when the object was last updated.',
    examples: ['2020-09-30T07:43:32.000Z'],
    readOnly: true,
  })

export type UpdatedAtSchema = z.infer<typeof UpdatedAtSchema>

export const CollectionSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  description: z
    .string()
    .meta({ description: 'Description of the collection', examples: ['IT Issues'] })
    .exactOptional(),
  id: IdSchema,
  name: z
    .string()
    .meta({ description: 'Name of the collection', examples: ['Main IT Issues'] })
    .exactOptional(),
  parent_id: z
    .string()
    .meta({ description: "The collections's parent ID", examples: ['12345'] })
    .exactOptional(),
  type: z
    .string()
    .meta({ description: "The collections's type", examples: ['Technical'] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
})

export type CollectionSchema = z.infer<typeof CollectionSchema>

export const CollectionTagSchema = z.strictObject({
  id: z.string().meta({ description: 'A unique identifier for an object.', examples: ['12345'] }),
  name: z
    .string()
    .meta({ examples: ['User Experience'], readOnly: true })
    .exactOptional(),
})

export type CollectionTagSchema = z.infer<typeof CollectionTagSchema>

export const CreatedBySchema = z
  .string()
  .nullable()
  .meta({ description: 'The user who created the object.', examples: ['12345'], readOnly: true })

export type CreatedBySchema = z.infer<typeof CreatedBySchema>

export const CollectionTicketCommentSchema = z.strictObject({
  body: z
    .string()
    .meta({ description: 'Body of the comment', examples: ['What internet provider do you use?'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  id: IdSchema.exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
})

export type CollectionTicketCommentSchema = z.infer<typeof CollectionTicketCommentSchema>

export const PhotoUrlSchema = z
  .string()
  .nullable()
  .meta({
    description: 'The URL of the photo of a person.',
    examples: ['https://unavatar.io/elon-musk'],
  })

export type PhotoUrlSchema = z.infer<typeof PhotoUrlSchema>

export const CollectionUserSchema = z.strictObject({
  created_at: CreatedAtSchema.exactOptional(),
  email: z
    .string()
    .nullable()
    .meta({ examples: ['elon@musk.com'] })
    .exactOptional(),
  first_name: z
    .string()
    .nullable()
    .meta({ examples: ['Elon'] })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  last_name: z
    .string()
    .nullable()
    .meta({ examples: ['Musk'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ examples: ['Elon Musk'] })
    .exactOptional(),
  photo_url: PhotoUrlSchema.exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
})

export type CollectionUserSchema = z.infer<typeof CollectionUserSchema>

export const SortDirectionSchema = z
  .enum(['asc', 'desc'])
  .default('asc')
  .meta({ description: 'The direction in which to sort the results' })

export type SortDirectionSchema = z.infer<typeof SortDirectionSchema>

export const CollectionsSortSchema = z
  .strictObject({
    by: z
      .enum(['name', 'created_at', 'updated_at'])
      .meta({ description: 'The field on which to sort the Collections', examples: ['name'] })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'name', direction: 'desc' }] })

export type CollectionsSortSchema = z.infer<typeof CollectionsSortSchema>

export const CommentsSortSchema = z
  .strictObject({
    by: z
      .enum(['created_at', 'updated_at'])
      .meta({ description: 'The field on which to sort the Comments', examples: ['created_at'] })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'created_at', direction: 'desc' }] })

export type CommentsSortSchema = z.infer<typeof CommentsSortSchema>

export const CompanyIdSchema = z
  .string()
  .nullable()
  .meta({ description: 'The unique identifier of the company.', examples: ['23456'] })

export type CompanyIdSchema = z.infer<typeof CompanyIdSchema>

export const CompanyNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The name of the company.', examples: ['SpaceX'] })

export type CompanyNameSchema = z.infer<typeof CompanyNameSchema>

export const UnifiedIdSchema = z.object({
  id: z
    .string()
    .meta({
      description: 'The unique identifier of the resource',
      examples: ['12345'],
      readOnly: true,
    }),
})

export type UnifiedIdSchema = z.infer<typeof UnifiedIdSchema>

export const CreateCommentResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['jira'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateCommentResponseSchema = z.infer<typeof CreateCommentResponseSchema>

export const CreateTicketResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['jira'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type CreateTicketResponseSchema = z.infer<typeof CreateTicketResponseSchema>

export const CurrencySchema = z
  .enum([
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
  ])
  .nullable()
  .meta({
    description:
      'Indicates the associated currency for an amount of money. Values correspond to [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217).',
    examples: ['USD'],
  })

export type CurrencySchema = z.infer<typeof CurrencySchema>

export const CustomFieldSchema = z.strictObject({
  description: z
    .string()
    .meta({ description: 'More information about the custom field', examples: ['Employee Level'] })
    .exactOptional(),
  id: z.string().meta({ examples: ['2389328923893298'] }),
  name: z
    .string()
    .meta({ description: 'Name of the custom field.', examples: ['employee_level'] })
    .exactOptional(),
  value: z
    .union([
      z
        .string()
        .nullable()
        .meta({ examples: ['Uses Salesforce and Marketo'] }),
      z
        .number()
        .nullable()
        .meta({ examples: [10] }),
      z
        .boolean()
        .nullable()
        .meta({ examples: [true] }),
      z.array(z.string()),
    ])
    .exactOptional(),
})

export type CustomFieldSchema = z.infer<typeof CustomFieldSchema>

export const DeleteCommentResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['jira'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteCommentResponseSchema = z.infer<typeof DeleteCommentResponseSchema>

export const DeleteTicketResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['add'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['jira'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type DeleteTicketResponseSchema = z.infer<typeof DeleteTicketResponseSchema>

export const UpdatedBySchema = z
  .string()
  .nullable()
  .meta({
    description: 'The user who last updated the object.',
    examples: ['12345'],
    readOnly: true,
  })

export type UpdatedBySchema = z.infer<typeof UpdatedBySchema>

export const DepartmentSchema = z.strictObject({
  code: z
    .string()
    .nullable()
    .meta({ examples: ['2'] })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ examples: ['R&D'] })
    .exactOptional(),
  id: IdSchema.exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'Department name', examples: ['R&D'] })
    .exactOptional(),
  parent_id: z
    .string()
    .meta({ description: 'Parent ID', examples: ['22345'], readOnly: true })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
  updated_by: UpdatedBySchema.exactOptional(),
})

export type DepartmentSchema = z.infer<typeof DepartmentSchema>

export const DescriptionSchema = z
  .string()
  .nullable()
  .meta({ description: 'A description of the object.', examples: ['A description'] })

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const DivisionSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'The division the person is currently in. Usually a collection of departments or teams or regions.',
    examples: ['Europe'],
  })

export type DivisionSchema = z.infer<typeof DivisionSchema>

export const EmailSchema = z.strictObject({
  email: z
    .email()
    .min(1)
    .meta({ examples: ['elon@musk.com'] }),
  id: z
    .string()
    .meta({ examples: ['123'] })
    .exactOptional(),
  type: z
    .enum(['primary', 'secondary', 'work', 'personal', 'billing', 'other'])
    .meta({ examples: ['primary'] })
    .exactOptional(),
})

export type EmailSchema = z.infer<typeof EmailSchema>

export const FirstNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The first name of the person.', examples: ['Elon'] })

export type FirstNameSchema = z.infer<typeof FirstNameSchema>

export const GenderSchema = z
  .enum(['male', 'female', 'unisex', 'other', 'not_specified'])
  .nullable()
  .meta({
    description: 'The gender represents the gender identity of a person.',
    examples: ['male'],
  })

export type GenderSchema = z.infer<typeof GenderSchema>

export const GetCollectionResponseSchema = z.object({
  data: CollectionSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['jira'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCollectionResponseSchema = z.infer<typeof GetCollectionResponseSchema>

export const LinksSchema = z
  .object({
    current: z
      .string()
      .meta({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://unify.apideck.com/crm/companies'],
      })
      .exactOptional(),
    next: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjM'],
      })
      .exactOptional(),
    previous: z
      .string()
      .nullable()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: ['https://unify.apideck.com/crm/companies?cursor=em9oby1jcm06OnBhZ2U6OjE%3D'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Links to navigate to previous or next pages through the API' })

export type LinksSchema = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .object({
    cursors: z
      .object({
        current: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the current page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjI='],
          })
          .exactOptional(),
        next: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the next page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjM='],
          })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the previous page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjE='],
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursors to navigate to previous or next pages through the API' })
      .exactOptional(),
    items_on_page: z
      .int()
      .meta({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response metadata' })

export type MetaSchema = z.infer<typeof MetaSchema>

export const GetCollectionTagsResponseSchema = z.object({
  data: z.array(CollectionTagSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['jira'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCollectionTagsResponseSchema = z.infer<typeof GetCollectionTagsResponseSchema>

export const GetCollectionUserResponseSchema = z.object({
  data: CollectionUserSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['jira'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCollectionUserResponseSchema = z.infer<typeof GetCollectionUserResponseSchema>

export const GetCollectionUsersResponseSchema = z.object({
  data: z.array(CollectionUserSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['jira'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCollectionUsersResponseSchema = z.infer<typeof GetCollectionUsersResponseSchema>

export const GetCollectionsResponseSchema = z.object({
  data: z.array(CollectionSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['jira'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCollectionsResponseSchema = z.infer<typeof GetCollectionsResponseSchema>

export const GetCommentResponseSchema = z.object({
  data: CollectionTicketCommentSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCommentResponseSchema = z.infer<typeof GetCommentResponseSchema>

export const GetCommentsResponseSchema = z.object({
  data: z.array(CollectionTicketCommentSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['jira'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCommentsResponseSchema = z.infer<typeof GetCommentsResponseSchema>

export const TicketSchema = z.strictObject({
  assignees: z.array(AssigneeSchema).exactOptional(),
  collection_id: z
    .string()
    .meta({ description: "The ticket's collection ID", examples: ['12345'], readOnly: true })
    .exactOptional(),
  completed_at: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({
      description: 'When the ticket was completed',
      examples: ['2020-09-30T07:43:32.000Z'],
      readOnly: true,
    })
    .exactOptional(),
  created_at: CreatedAtSchema.exactOptional(),
  created_by: CreatedBySchema.exactOptional(),
  description: z
    .string()
    .meta({
      description:
        "The ticket's description. HTML version of description is mapped if supported by the third-party platform",
      examples: ['I am facing issues with my internet connection'],
    })
    .exactOptional(),
  due_date: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'Due date of the ticket', examples: ['2020-09-30T07:43:32.000Z'] })
    .exactOptional(),
  id: IdSchema,
  parent_id: z
    .string()
    .meta({ description: "The ticket's parent ID", examples: ['12345'] })
    .exactOptional(),
  priority: z
    .enum(['low', 'normal', 'high', 'urgent'])
    .meta({ description: 'Priority of the ticket', examples: ['high'] })
    .exactOptional(),
  status: z
    .string()
    .nullable()
    .meta({
      description:
        'The current status of the ticket. Possible values include: open, in_progress, closed, or - in cases where there is no clear mapping - the original value passed through.',
      examples: ['open'],
    })
    .exactOptional(),
  subject: z
    .string()
    .meta({ description: 'Subject of the ticket', examples: ['Technical Support Request'] })
    .exactOptional(),
  tags: z.array(CollectionTagSchema).exactOptional(),
  type: z
    .string()
    .meta({ description: "The ticket's type", examples: ['Technical'] })
    .exactOptional(),
  updated_at: UpdatedAtSchema.exactOptional(),
})

export type TicketSchema = z.infer<typeof TicketSchema>

export const GetTicketResponseSchema = z.object({
  data: TicketSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['one'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z
    .string()
    .meta({ description: 'Apideck ID of service provider', examples: ['sage-hr'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetTicketResponseSchema = z.infer<typeof GetTicketResponseSchema>

export const GetTicketsResponseSchema = z.object({
  data: z.array(TicketSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  operation: z.string().meta({ description: 'Operation performed', examples: ['all'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['jira'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetTicketsResponseSchema = z.infer<typeof GetTicketsResponseSchema>

export const IssueTrackingEventTypeSchema = z.enum([
  '*',
  'issue-tracking.ticket.created',
  'issue-tracking.ticket.updated',
  'issue-tracking.ticket.deleted',
])

export type IssueTrackingEventTypeSchema = z.infer<typeof IssueTrackingEventTypeSchema>

export const IssueTrackingWebhookEventSchema = z.intersection(
  z.object({
    entity_id: z
      .string()
      .meta({
        description: "The service provider's ID of the entity that triggered this event",
        examples: ['123456ASDF'],
      })
      .exactOptional(),
    entity_type: z
      .string()
      .meta({ description: 'The type entity that triggered this event', examples: ['Company'] })
      .exactOptional(),
    entity_url: z
      .string()
      .meta({
        description: 'The url to retrieve entity detail.',
        examples: ['https://unify.apideck.com/crm/contacts/123456'],
      })
      .exactOptional(),
    event_id: z
      .string()
      .meta({
        description: 'Unique reference to this request event',
        examples: ['9755c355-56c3-4a2f-a2da-86ff4411fccb'],
      })
      .exactOptional(),
    execution_attempt: z
      .number()
      .meta({
        description: 'The current count this request event has been attempted',
        examples: [2],
      })
      .exactOptional(),
    occurred_at: z
      .string()
      .meta({
        description: 'ISO Datetime for when the original event occurred',
        examples: ['2021-10-01T03:14:55.419Z'],
      })
      .exactOptional(),
    service_id: z
      .string()
      .meta({ description: 'Service provider identifier', examples: ['close'] })
      .exactOptional(),
  }),
  z.object({ event_type: IssueTrackingEventTypeSchema.exactOptional() }),
)

export type IssueTrackingWebhookEventSchema = z.infer<typeof IssueTrackingWebhookEventSchema>

export const IssuesFilterSchema = z
  .strictObject({
    assignee_id: z
      .string()
      .meta({
        description: 'Only return tickets assigned to a specific user',
        examples: ['2332bd9c2eaaa5dcfa14721c'],
      })
      .exactOptional(),
    since: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Only return tickets since a specific date',
        examples: ['2020-09-30T07:43:32.000Z'],
      })
      .exactOptional(),
    status: z
      .array(z.string())
      .refine((val) => new Set(val).size === val.length)
      .default([])
      .meta({
        description:
          'Filter by ticket status, can be `open`, `closed` or `all`. Will passthrough if none of the above match',
        examples: [['closed']],
      })
      .exactOptional(),
  })
  .meta({ examples: [{ status: ['open'] }] })

export type IssuesFilterSchema = z.infer<typeof IssuesFilterSchema>

export const LanguageSchema = z
  .string()
  .nullable()
  .meta({
    description: 'language code according to ISO 639-1. For the United States - EN',
    examples: ['EN'],
  })

export type LanguageSchema = z.infer<typeof LanguageSchema>

export const LastNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'The last name of the person.', examples: ['Musk'] })

export type LastNameSchema = z.infer<typeof LastNameSchema>

export const MiddleNameSchema = z
  .string()
  .nullable()
  .meta({ description: 'Middle name of the person.', examples: ['D.'] })

export type MiddleNameSchema = z.infer<typeof MiddleNameSchema>

export const NotFoundResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ["Could not find widget with id: '123'"] }),
      z.object({}).meta({ examples: [{ not_found: { entity: 'widget', id: '123' } }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Found'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unknown Widget'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#entitynotfounderror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [404] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['EntityNotFoundError'] })
    .exactOptional(),
})

export type NotFoundResponseSchema = z.infer<typeof NotFoundResponseSchema>

export const NotImplementedResponseSchema = z.object({
  detail: z
    .union([
      z
        .string()
        .meta({
          examples: [
            "Failed to retrieve Widget tokenUrl from 'components.securitySchemes.OAuth2.flows'",
          ],
        }),
      z.object({}),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Not Implemented'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unmapped Attribute'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#mappingerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [501] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['MappingError'] })
    .exactOptional(),
})

export type NotImplementedResponseSchema = z.infer<typeof NotImplementedResponseSchema>

export const PassThroughQuerySchema = z.looseObject({
  example_downstream_property: z
    .string()
    .meta({
      description:
        'All passthrough query parameters are passed along to the connector as is (?pass_through[search]=leads becomes ?search=leads)',
    })
    .exactOptional(),
})

export type PassThroughQuerySchema = z.infer<typeof PassThroughQuerySchema>

export const PaymentRequiredResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['You have reached your limit of 2000'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Payment Required'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Request Limit Reached'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#requestlimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [402] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['RequestLimitError'] })
    .exactOptional(),
})

export type PaymentRequiredResponseSchema = z.infer<typeof PaymentRequiredResponseSchema>

export const PaymentUnitSchema = z
  .enum(['hour', 'week', 'month', 'year', 'paycheck'])
  .meta({ description: 'Unit of measurement for employee compensation.', examples: ['year'] })

export type PaymentUnitSchema = z.infer<typeof PaymentUnitSchema>

export const PhoneNumberSchema = z.strictObject({
  area_code: z
    .string()
    .nullable()
    .meta({ examples: ['323'] })
    .exactOptional(),
  country_code: z
    .string()
    .nullable()
    .meta({ examples: ['1'] })
    .exactOptional(),
  extension: z
    .string()
    .nullable()
    .meta({ examples: ['105'] })
    .exactOptional(),
  id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  number: z
    .string()
    .min(1)
    .meta({ examples: ['111-111-1111'] }),
  type: z
    .enum([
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
    ])
    .meta({ examples: ['primary'] })
    .exactOptional(),
})

export type PhoneNumberSchema = z.infer<typeof PhoneNumberSchema>

export const TicketsSortSchema = z
  .strictObject({
    by: z
      .enum(['created_at', 'updated_at'])
      .meta({ description: 'The field on which to sort the Tickets', examples: ['created_at'] })
      .exactOptional(),
    direction: SortDirectionSchema.exactOptional(),
  })
  .meta({ examples: [{ by: 'created_at', direction: 'desc' }] })

export type TicketsSortSchema = z.infer<typeof TicketsSortSchema>

export const TitleSchema = z
  .string()
  .nullable()
  .meta({ description: 'The job title of the person.', examples: ['CEO'] })

export type TitleSchema = z.infer<typeof TitleSchema>

export const TooManyRequestsResponseSchema = z.object({
  detail: z
    .object({ context: z.string().exactOptional(), error: z.any().exactOptional() })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 6585)',
      examples: ['Too Many Requests'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Connector Rate Limit Error'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#connectorratelimiterror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [429] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['ConnectorRateLimitError'] })
    .exactOptional(),
})

export type TooManyRequestsResponseSchema = z.infer<typeof TooManyRequestsResponseSchema>

export const UnauthorizedResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Failed to generate valid JWT Session. Verify applicationId is correct'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unauthorized'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Unauthorized Request'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [401] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['UnauthorizedError'] })
    .exactOptional(),
})

export type UnauthorizedResponseSchema = z.infer<typeof UnauthorizedResponseSchema>

export const UnexpectedErrorResponseSchema = z.object({
  detail: z
    .union([
      z.string().meta({ examples: ['Missing Header: x-apideck-consumer-id'] }),
      z.object({}).meta({ examples: [{ missing: [{ 'x-apideck-consumer-id': 'required' }] }] }),
    ])
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Bad Request'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid Params'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#unauthorizederror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [400] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({
      description: 'The type of error returned',
      examples: ['RequestHeadersValidationError'],
    })
    .exactOptional(),
})

export type UnexpectedErrorResponseSchema = z.infer<typeof UnexpectedErrorResponseSchema>

export const UnprocessableResponseSchema = z.object({
  detail: z
    .string()
    .meta({
      description:
        'Contains parameter or domain specific information related to the error and why it occurred.',
      examples: ['Unprocessable request, please verify your request headers and body.'],
    })
    .exactOptional(),
  error: z
    .string()
    .meta({
      description:
        'Contains an explanation of the status_code as defined in HTTP/1.1 standard (RFC 7231)',
      examples: ['Unprocessable Entity'],
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: 'A human-readable message providing more details about the error.',
      examples: ['Invalid State'],
    })
    .exactOptional(),
  ref: z
    .string()
    .meta({
      description: 'Link to documentation of error type',
      examples: ['https://developers.apideck.com/errors#invalidstateerror'],
    })
    .exactOptional(),
  status_code: z
    .number()
    .meta({ description: 'HTTP status code', examples: [422] })
    .exactOptional(),
  type_name: z
    .string()
    .meta({ description: 'The type of error returned', examples: ['InvalidStateError'] })
    .exactOptional(),
})

export type UnprocessableResponseSchema = z.infer<typeof UnprocessableResponseSchema>

export const UpdateCommentResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['github'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateCommentResponseSchema = z.infer<typeof UpdateCommentResponseSchema>

export const UpdateTicketResponseSchema = z.object({
  data: UnifiedIdSchema,
  operation: z.string().meta({ description: 'Operation performed', examples: ['update'] }),
  resource: z.string().meta({ description: 'Unified API resource name', examples: ['Tickets'] }),
  service: z.string().meta({ description: 'Apideck ID of service provider', examples: ['github'] }),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type UpdateTicketResponseSchema = z.infer<typeof UpdateTicketResponseSchema>

export const WebsiteSchema = z.strictObject({
  id: z
    .string()
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  type: z
    .enum(['primary', 'secondary', 'work', 'personal', 'other'])
    .meta({ examples: ['primary'] })
    .exactOptional(),
  url: z
    .string()
    .min(1)
    .meta({ examples: ['http://example.com'] }),
})

export type WebsiteSchema = z.infer<typeof WebsiteSchema>
