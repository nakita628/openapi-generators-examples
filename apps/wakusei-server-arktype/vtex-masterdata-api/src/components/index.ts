import { type } from 'arktype'

export const ArEVentilaOSchema = type({
  Date: 'string',
  Point: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Until: 'string',
})

export type ArEVentilaOSchema = typeof ArEVentilaOSchema.infer

export const CreatenewdocumentSchema = type({ Href: 'string', Id: 'string' })

export type CreatenewdocumentSchema = typeof CreatenewdocumentSchema.infer

export const CreatenewdocumentRequestSchema = type({
  Boolean: 'boolean',
  Currency: 'number',
  Date: 'string',
  Date_Time: 'string',
  Decimal: 'number',
  Email: 'string',
  Integer: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Long: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Percent: 'number',
  Relationship: 'string',
  Text: 'string',
  Time: 'string',
  URL: 'string',
  Varchar10: 'string',
  Varchar100: 'string',
  Varchar50: 'string',
  Varchar750: 'string',
})

export type CreatenewdocumentRequestSchema = typeof CreatenewdocumentRequestSchema.infer

export const CreateorupdateentiredocumentRequestSchema = type({
  Boolean: 'boolean',
  Currency: 'number',
  Date: 'string',
  Date_Time: 'string',
  Decimal: 'number',
  Email: 'string',
  Integer: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Long: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Percent: 'number',
  Relationship: 'string',
  Text: 'string',
  Time: 'string',
  URL: 'string',
  Varchar10: 'string',
  Varchar100: 'string',
  Varchar50: 'string',
  Varchar750: 'string',
  id: 'string',
})

export type CreateorupdateentiredocumentRequestSchema =
  typeof CreateorupdateentiredocumentRequestSchema.infer

export const CreateorupdatepartialdocumentRequestSchema = type({ Boolean: 'boolean', id: 'string' })

export type CreateorupdatepartialdocumentRequestSchema =
  typeof CreateorupdatepartialdocumentRequestSchema.infer

export const DeletescorebyfieldRequestSchema = type({ key: 'string' })

export type DeletescorebyfieldRequestSchema = typeof DeletescorebyfieldRequestSchema.infer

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

export const FieldSchema = type({
  displayName: 'string',
  isFilter: 'boolean',
  isInternal: 'boolean',
  isNullable: 'boolean',
  isSearchable: 'boolean',
  name: 'string',
  type: 'string',
})

export type FieldSchema = typeof FieldSchema.infer

export const GetdataentityfieldsSchema = type({
  acronym: 'string',
  allowGetAll: 'boolean',
  fields: type(FieldSchema).array().describe(''),
  name: 'string',
  primaryKeyType: 'string',
})

export type GetdataentityfieldsSchema = typeof GetdataentityfieldsSchema.infer

export const GetversionSchema = type({ author: 'string', document: DocumentSchema, id: 'string' })

export type GetversionSchema = typeof GetversionSchema.infer

export const ListdataentitySchema = type({
  acronym: 'string',
  allowGetAll: 'boolean',
  name: 'string',
  primaryKeyType: 'string',
})

export type ListdataentitySchema = typeof ListdataentitySchema.infer

export const ListversionSchema = type({ date: 'string', id: 'string' })

export type ListversionSchema = typeof ListversionSchema.infer

export const PutscorebyfieldRequestSchema = type({
  key: 'string',
  point: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  until: 'string',
})

export type PutscorebyfieldRequestSchema = typeof PutscorebyfieldRequestSchema.infer

export const PutscoresRequestSchema = type({
  field: 'string',
  key: 'string',
  point: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  until: 'string',
})

export type PutscoresRequestSchema = typeof PutscoresRequestSchema.infer

export const PutversionSchema = type({ Href: 'string', Id: 'string' })

export type PutversionSchema = typeof PutversionSchema.infer

export const UpdateentiredocumentRequestSchema = type({
  Boolean: 'boolean',
  Currency: 'number',
  Date: 'string',
  Date_Time: 'string',
  Decimal: 'number',
  Email: 'string',
  Integer: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Long: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  Percent: 'number',
  Relationship: 'string',
  Text: 'string',
  Time: 'string',
  URL: 'string',
  Varchar10: 'string',
  Varchar100: 'string',
  Varchar50: 'string',
  Varchar750: 'string',
})

export type UpdateentiredocumentRequestSchema = typeof UpdateentiredocumentRequestSchema.infer

export const UpdatepartialdocumentRequestSchema = type({ Boolean: 'boolean' })

export type UpdatepartialdocumentRequestSchema = typeof UpdatepartialdocumentRequestSchema.infer

export const UsingfiltersSchema = type({
  campo1: 'string',
  campo2: 'string',
  campo3: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type UsingfiltersSchema = typeof UsingfiltersSchema.infer

export const ValidateDocumentbyClustersRequestSchema = type({ name: 'string', rule: 'string' })

export type ValidateDocumentbyClustersRequestSchema =
  typeof ValidateDocumentbyClustersRequestSchema.infer
