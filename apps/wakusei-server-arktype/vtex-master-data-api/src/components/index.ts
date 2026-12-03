import { type } from 'arktype'

export const ArEVentilaOSchema = type({
  Date: 'string',
  Point: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Until: 'string',
})

export type ArEVentilaOSchema = typeof ArEVentilaOSchema.infer

export const DEPRECATEDDocumentRequestSchema = type({
  'field?': type('string').describe('This can be any JSON document field.'),
}).describe('This can be any pure JSON document.')

export type DEPRECATEDDocumentRequestSchema = typeof DEPRECATEDDocumentRequestSchema.infer

export const ScoresSchema = type({
  'Ar e Ventilação': type(ArEVentilaOSchema).array().describe(''),
})

export type ScoresSchema = typeof ScoresSchema.infer

export const DepartmentVisitedTagSchema = type({ DisplayValue: 'string', Scores: ScoresSchema })

export type DepartmentVisitedTagSchema = typeof DepartmentVisitedTagSchema.infer

export const DocumentSchema = type({
  accountId: 'string',
  accountName: 'string',
  carttag: 'string | null',
  checkouttag: 'string | null',
  dataEntityId: 'string',
  departmentVisitedTag: DepartmentVisitedTagSchema,
  email: 'string',
  followers: type('string[]').describe(''),
  id: 'string',
  rclastsession: 'string',
  rclastsessiondate: 'string',
})

export type DocumentSchema = typeof DocumentSchema.infer

export const DocumentRequestSchema = type({
  '[string]': type('string').describe('JSON document fields.'),
}).describe('This can be any pure JSON document. Add new _Key-Value_ pairs to test.')

export type DocumentRequestSchema = typeof DocumentRequestSchema.infer

export const GetversionSchema = type({ author: 'string', document: DocumentSchema, id: 'string' })

export type GetversionSchema = typeof GetversionSchema.infer

export const ListversionSchema = type({ date: 'string', 'document?': type({}), id: 'string' })

export type ListversionSchema = typeof ListversionSchema.infer

export const NameSchema = type({ type: 'string' })

export type NameSchema = typeof NameSchema.infer

export const PropertiesSchema = type({ name: NameSchema })

export type PropertiesSchema = typeof PropertiesSchema.infer

export const PutindicesRequestSchema = type({
  fields: type('string').describe('Comma-separted fields of the index'),
  multiple: type('boolean').describe(
    'Determines whether the values need to be unique. If false, values must be unique.',
  ),
  name: type('string').describe('Name to identify the index'),
})

export type PutindicesRequestSchema = typeof PutindicesRequestSchema.infer

export const SaveschemabynameRequestSchema = type({ properties: PropertiesSchema })

export type SaveschemabynameRequestSchema = typeof SaveschemabynameRequestSchema.infer

export const UsingFieldsAllSchema = type({
  accountId: 'string',
  accountName: 'string',
  dataEntityId: 'string',
  id: 'string',
})

export type UsingFieldsAllSchema = typeof UsingFieldsAllSchema.infer

export const ValidatedocumentbyclustersRequestSchema = type({ name: 'string', rule: 'string' })

export type ValidatedocumentbyclustersRequestSchema =
  typeof ValidatedocumentbyclustersRequestSchema.infer

export const CreateUpdateAddressRequestsSchema = type({
  'addressName?': type('string | null').describe('Address name.'),
  'addressType?': type('string | null').describe(
    'Type of address. For example, `Residential` or `Pickup`, among others.',
  ),
  'city?': type('string | null').describe('City of the shipping address.'),
  'complement?': type('string | null').describe(
    'Complement to the shipping address in case it applies.',
  ),
  'country?': type('string | null').describe(
    'Three letter ISO code of the country of the shipping address.',
  ),
  'neighborhood?': type('string | null').describe('Neighborhood of the address.'),
  'number?': type('string | null').describe(
    'Number of the building, house or apartment in the shipping address.',
  ),
  'postalCode?': type('string | null').describe('Postal Code.'),
  'receiverName?': type('string | null').describe(
    'Name of the person who is going to receive the order.',
  ),
  'reference?': type('string | null').describe(
    'Complement that might help locate the shipping address more precisely in case of delivery.',
  ),
  'state?': type('string | null').describe('State of the shipping address.'),
  'street?': type('string | null').describe('Street of the address.'),
  'userId?': type('string | null').describe('ID of the customer to whom the address belongs.'),
})

export type CreateUpdateAddressRequestsSchema = typeof CreateUpdateAddressRequestsSchema.infer

export const CreateUpdateProfileRequestsSchema = type({
  'document?': type('string | null').describe('Client document.'),
  'documentType?': type('string | null').describe('Client document type.'),
  'email?': type('string | null').describe('Client email address.'),
  'firstName?': type('string | null').describe('Client first name.'),
  'isCorporate?': type('boolean | null').describe('Indicates whether client is corporate.'),
  'isNewsletterOptIn?': type('boolean | null').describe(
    'Indicates whether client otped to receive the store newsletter.',
  ),
  'lastName?': type('string | null').describe('Client last name.'),
  'localeDefault?': type('string | null').describe(
    'Default locale, used to set store language and currency, for example.',
  ),
  'phone?': type('string | null').describe('Client telephone number.'),
})

export type CreateUpdateProfileRequestsSchema = typeof CreateUpdateProfileRequestsSchema.infer

export const DocumentResponseSchema = type({
  Href: type('string').describe('Document reference URL.'),
  Id: type('string').describe('ID of the document that was created or updated.'),
})

export type DocumentResponseSchema = typeof DocumentResponseSchema.infer
