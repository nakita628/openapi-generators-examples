import { Schema } from 'effect'

export const CaseTypeSchema = Schema.Literals([
  'LowerCase',
  'UpperCase',
  'SentenceCase',
  'TitleCase',
])

export type CaseTypeSchema = Schema.Schema.Type<typeof CaseTypeSchema>

export const IdTypeSchema = Schema.Literals(['VAT', 'SSN'])

export type IdTypeSchema = Schema.Schema.Type<typeof IdTypeSchema>

export const LoremTypeSchema = Schema.Literals(['normal', 'business'])

export type LoremTypeSchema = Schema.Schema.Type<typeof LoremTypeSchema>

export const NameTypeSchema = Schema.Literals(['firstname', 'surname', 'fullname'])

export type NameTypeSchema = Schema.Schema.Type<typeof NameTypeSchema>

export const NumberValidationSchema = Schema.StructWithRest(
  Schema.Struct({
    country: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ),
    number: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['country', 'number'].includes(key)),
  ),
)

export type NumberValidationSchema = Schema.Schema.Type<typeof NumberValidationSchema>

export const TextActionTypeSchema = Schema.Literals(['Transform', 'Replace'])

export type TextActionTypeSchema = Schema.Schema.Type<typeof TextActionTypeSchema>

export const TextDtoSchema = Schema.StructWithRest(
  Schema.Struct({ text: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['text'].includes(key))))

export type TextDtoSchema = Schema.Schema.Type<typeof TextDtoSchema>

export const TextTypeSchema = Schema.Literals(['paragraphs', 'words'])

export type TextTypeSchema = Schema.Schema.Type<typeof TextTypeSchema>
