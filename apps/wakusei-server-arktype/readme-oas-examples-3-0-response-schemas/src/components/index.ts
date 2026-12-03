import { type, scope } from 'arktype'

export const NodeSchema = scope({ NodeSchema: { 'children?': 'NodeSchema[]' } }).export().NodeSchema

export type NodeSchema = typeof NodeSchema.infer

export const PetSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  'name2?': 'string',
  'name3?': 'string',
  'name4?': 'string',
  'name5?': 'string',
  'name6?': 'string',
  'name7?': 'string',
  'name8?': 'string',
  'name9?': 'string',
  'name10?': 'string',
  'name11?': 'string',
  'name12?': 'string',
  'name13?': 'string',
  'name14?': 'string',
  'name15?': 'string',
  'name16?': 'string',
  'name17?': 'string',
  'name18?': 'string',
  'name19?': 'string',
  photoUrls: 'string[]',
  'status?': type("'available' | 'pending' | 'sold'").describe('pet status in the store'),
})

export type PetSchema = typeof PetSchema.infer

export const ObjectSchema = type({
  'primitive?': 'string',
  'read-only?': 'string',
  'write-only?': 'string',
  'object?': type({ 'primitive?': 'boolean' }),
  'array?': type(type({ 'primitive?': 'boolean' })).array(),
  'pets?': type(PetSchema).array(),
})

export type ObjectSchema = typeof ObjectSchema.infer
