import * as z from 'zod'

export const ArEVentilaOSchema = z
  .object({ Date: z.string(), Point: z.int32(), Until: z.string() })
  .meta({
    examples: [
      { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
    ],
  })

export type ArEVentilaOSchema = z.infer<typeof ArEVentilaOSchema>

export const DEPRECATEDDocumentRequestSchema = z
  .object({
    field: z.string().meta({ description: 'This can be any JSON document field.' }).exactOptional(),
  })
  .meta({ description: 'This can be any pure JSON document.' })

export type DEPRECATEDDocumentRequestSchema = z.infer<typeof DEPRECATEDDocumentRequestSchema>

export const ScoresSchema = z
  .object({ 'Ar e Ventilação': z.array(ArEVentilaOSchema).meta({ description: '' }) })
  .meta({
    examples: [
      {
        'Ar e Ventilação': [
          { Date: '2016-10-18T16:53:31.0842607Z', Point: 1, Until: '2017-04-16T16:53:31.0842607Z' },
        ],
      },
    ],
  })

export type ScoresSchema = z.infer<typeof ScoresSchema>

export const DepartmentVisitedTagSchema = z
  .object({ DisplayValue: z.string(), Scores: ScoresSchema })
  .meta({
    examples: [
      {
        DisplayValue: 'Ar e Ventilação',
        Scores: {
          'Ar e Ventilação': [
            {
              Date: '2016-10-18T16:53:31.0842607Z',
              Point: 1,
              Until: '2017-04-16T16:53:31.0842607Z',
            },
          ],
        },
      },
    ],
  })

export type DepartmentVisitedTagSchema = z.infer<typeof DepartmentVisitedTagSchema>

export const DocumentSchema = z
  .object({
    accountId: z.string(),
    accountName: z.string(),
    carttag: z.string().nullable(),
    checkouttag: z.string().nullable(),
    dataEntityId: z.string(),
    departmentVisitedTag: DepartmentVisitedTagSchema,
    email: z.string(),
    followers: z.array(z.string()).meta({ description: '' }),
    id: z.string(),
    rclastsession: z.string(),
    rclastsessiondate: z.string(),
  })
  .meta({
    examples: [
      {
        accountId: 'my-account-id',
        accountName: 'my-account',
        carttag: null,
        checkouttag: null,
        dataEntityId: 'Client',
        departmentVisitedTag: {
          DisplayValue: 'Ar e Ventilação',
          Scores: {
            'Ar e Ventilação': [
              {
                Date: '2016-10-18T16:53:31.0842607Z',
                Point: 1,
                Until: '2017-04-16T16:53:31.0842607Z',
              },
            ],
          },
        },
        email: 'teste@mail.com',
        followers: [],
        id: 'my-id',
        rclastsession: '163054c0-954f-11e6-891e-4d2b1c3450a4',
        rclastsessiondate: '2016-10-18T16:53:00',
      },
    ],
  })

export type DocumentSchema = z.infer<typeof DocumentSchema>

export const DocumentRequestSchema = z
  .record(z.string(), z.string().meta({ description: 'JSON document fields.' }))
  .meta({ description: 'This can be any pure JSON document. Add new _Key-Value_ pairs to test.' })

export type DocumentRequestSchema = z.infer<typeof DocumentRequestSchema>

export const GetversionSchema = z
  .object({ author: z.string(), document: DocumentSchema, id: z.string() })
  .meta({
    examples: [
      {
        author: 'user-id',
        document: {
          accountId: 'my-account-id',
          accountName: 'my-account',
          carttag: null,
          checkouttag: null,
          dataEntityId: 'Client',
          departmentVisitedTag: {
            DisplayValue: 'Ar e Ventilação',
            Scores: {
              'Ar e Ventilação': [
                {
                  Date: '2016-10-18T16:53:31.0842607Z',
                  Point: 1,
                  Until: '2017-04-16T16:53:31.0842607Z',
                },
              ],
            },
          },
          email: 'teste@mail.com',
          followers: [],
          id: 'my-id',
          rclastsession: '163054c0-954f-11e6-891e-4d2b1c3450a4',
          rclastsessiondate: '2016-10-18T16:53:00',
        },
        id: 'version-id',
      },
    ],
  })

export type GetversionSchema = z.infer<typeof GetversionSchema>

export const ListversionSchema = z.object({
  date: z.string(),
  document: z.object({}).exactOptional(),
  id: z.string(),
})

export type ListversionSchema = z.infer<typeof ListversionSchema>

export const NameSchema = z.object({ type: z.string() }).meta({ examples: [{ type: 'string' }] })

export type NameSchema = z.infer<typeof NameSchema>

export const PropertiesSchema = z
  .object({ name: NameSchema })
  .meta({ examples: [{ name: { type: 'string' } }] })

export type PropertiesSchema = z.infer<typeof PropertiesSchema>

export const PutindicesRequestSchema = z
  .object({
    fields: z.string().meta({ description: 'Comma-separted fields of the index' }),
    multiple: z
      .boolean()
      .meta({
        description:
          'Determines whether the values need to be unique. If false, values must be unique.',
      }),
    name: z.string().meta({ description: 'Name to identify the index' }),
  })
  .meta({ examples: [{ fields: 'fieldName', multiple: false, name: 'indexName' }] })

export type PutindicesRequestSchema = z.infer<typeof PutindicesRequestSchema>

export const SaveschemabynameRequestSchema = z
  .object({ properties: PropertiesSchema })
  .meta({ examples: [{ properties: { name: { type: 'string' } } }] })

export type SaveschemabynameRequestSchema = z.infer<typeof SaveschemabynameRequestSchema>

export const UsingFieldsAllSchema = z
  .object({
    accountId: z.string(),
    accountName: z.string(),
    dataEntityId: z.string(),
    id: z.string(),
  })
  .meta({
    examples: [
      {
        accountId: '14af940d-9300-4279-9355-61d44c2ff879',
        accountName: 'my-store-name',
        dataEntityId: 'Client',
        id: 'b818cbda-e489-11e6-94f4-0ac138d2d42e',
      },
    ],
  })

export type UsingFieldsAllSchema = z.infer<typeof UsingFieldsAllSchema>

export const ValidatedocumentbyclustersRequestSchema = z
  .object({ name: z.string(), rule: z.string() })
  .meta({ examples: [{ name: 'male', rule: 'gender=male' }] })

export type ValidatedocumentbyclustersRequestSchema = z.infer<
  typeof ValidatedocumentbyclustersRequestSchema
>

export const CreateUpdateAddressRequestsSchema = z.object({
  addressName: z
    .string()
    .nullable()
    .meta({ description: 'Address name.', examples: ['My house'] })
    .exactOptional(),
  addressType: z
    .string()
    .nullable()
    .meta({
      description: 'Type of address. For example, `Residential` or `Pickup`, among others.',
      examples: ['residential'],
    })
    .exactOptional(),
  city: z
    .string()
    .nullable()
    .meta({ description: 'City of the shipping address.', examples: ['Rio de Janeiro'] })
    .exactOptional(),
  complement: z
    .string()
    .nullable()
    .meta({
      description: 'Complement to the shipping address in case it applies.',
      examples: ['3rd floor'],
    })
    .exactOptional(),
  country: z
    .string()
    .nullable()
    .meta({
      description: 'Three letter ISO code of the country of the shipping address.',
      examples: ['BRA'],
    })
    .exactOptional(),
  neighborhood: z
    .string()
    .nullable()
    .meta({ description: 'Neighborhood of the address.', examples: ['Botafogo'] })
    .exactOptional(),
  number: z
    .string()
    .nullable()
    .meta({
      description: 'Number of the building, house or apartment in the shipping address.',
      examples: ['300'],
    })
    .exactOptional(),
  postalCode: z
    .string()
    .nullable()
    .meta({ description: 'Postal Code.', examples: ['12345-000'] })
    .exactOptional(),
  receiverName: z
    .string()
    .nullable()
    .meta({
      description: 'Name of the person who is going to receive the order.',
      examples: ['Clark Kent.'],
    })
    .exactOptional(),
  reference: z
    .string()
    .nullable()
    .meta({
      description:
        'Complement that might help locate the shipping address more precisely in case of delivery.',
      examples: ['Grey building'],
    })
    .exactOptional(),
  state: z
    .string()
    .nullable()
    .meta({ description: 'State of the shipping address.', examples: ['Rio de Janeiro'] })
    .exactOptional(),
  street: z
    .string()
    .nullable()
    .meta({ description: 'Street of the address.', examples: ['Praia de Botafogo'] })
    .exactOptional(),
  userId: z
    .string()
    .nullable()
    .meta({
      description: 'ID of the customer to whom the address belongs.',
      examples: ['7e03m794-a33a-11e9-84rt6-0adfa64s5a8e'],
    })
    .exactOptional(),
})

export type CreateUpdateAddressRequestsSchema = z.infer<typeof CreateUpdateAddressRequestsSchema>

export const CreateUpdateProfileRequestsSchema = z.object({
  document: z
    .string()
    .nullable()
    .meta({ description: 'Client document.', examples: ['12345678900'] })
    .exactOptional(),
  documentType: z
    .string()
    .nullable()
    .meta({ description: 'Client document type.', examples: ['CPF'] })
    .exactOptional(),
  email: z
    .string()
    .nullable()
    .meta({ description: 'Client email address.', examples: ['clark.kent@examplemail.com'] })
    .exactOptional(),
  firstName: z
    .string()
    .nullable()
    .meta({ description: 'Client first name.', examples: ['Clark'] })
    .exactOptional(),
  isCorporate: z
    .boolean()
    .nullable()
    .meta({ description: 'Indicates whether client is corporate.', examples: [false] })
    .exactOptional(),
  isNewsletterOptIn: z
    .boolean()
    .nullable()
    .meta({
      description: 'Indicates whether client otped to receive the store newsletter.',
      examples: [false],
    })
    .exactOptional(),
  lastName: z
    .string()
    .nullable()
    .meta({ description: 'Client last name.', examples: ['Kent'] })
    .exactOptional(),
  localeDefault: z
    .string()
    .nullable()
    .meta({
      description: 'Default locale, used to set store language and currency, for example.',
      examples: ['en-US'],
    })
    .exactOptional(),
  phone: z
    .string()
    .nullable()
    .meta({ description: 'Client telephone number.', examples: ['+12025550195'] })
    .exactOptional(),
})

export type CreateUpdateProfileRequestsSchema = z.infer<typeof CreateUpdateProfileRequestsSchema>

export const DocumentResponseSchema = z.object({
  Href: z.string().meta({ description: 'Document reference URL.' }),
  Id: z.string().meta({ description: 'ID of the document that was created or updated.' }),
})

export type DocumentResponseSchema = z.infer<typeof DocumentResponseSchema>
