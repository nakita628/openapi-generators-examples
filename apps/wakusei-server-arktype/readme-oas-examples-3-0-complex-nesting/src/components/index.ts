import { type } from 'arktype'

export const FlatObjectSchema = type({
  'string?': 'string',
  'boolean?': 'boolean',
  'number?': 'number',
})

export type FlatObjectSchema = typeof FlatObjectSchema.infer

export const ArrayOfPrimitivesSchema = type('string[]')

export type ArrayOfPrimitivesSchema = typeof ArrayOfPrimitivesSchema.infer

export const ArrayOfFlatObjectsSchema = type(FlatObjectSchema).array()

export type ArrayOfFlatObjectsSchema = typeof ArrayOfFlatObjectsSchema.infer

export const ObjectOfObjectsAndArraysSchema = type({
  'singleObject?': FlatObjectSchema.describe('Simple flat object'),
  'arrayOfPrimitives?': ArrayOfPrimitivesSchema.describe('Array of primitives'),
  'arrayOfObjects?': ArrayOfFlatObjectsSchema.describe('Array of objects'),
  'primitive?': 'string',
})

export type ObjectOfObjectsAndArraysSchema = typeof ObjectOfObjectsAndArraysSchema.infer

export const ArrayOfObjectsOfObjectsAndArraysSchema = type(ObjectOfObjectsAndArraysSchema).array()

export type ArrayOfObjectsOfObjectsAndArraysSchema =
  typeof ArrayOfObjectsOfObjectsAndArraysSchema.infer

export const ObjectWithArraySchema = type({
  'Array?': type(
    type({
      'inputs?': type(type({ 'input 1?': 'string', 'input 2?': 'string' })).array(),
      'nums?': type('0 | 1 | 2 | 3').array(),
    }),
  ).array(),
}).describe('Metadata for defining additional objects related to your API')

export type ObjectWithArraySchema = typeof ObjectWithArraySchema.infer

export const ObjectOfAdditionalPropertiesObjectPolymorphismSchema = type({
  '[string]': type({
    'primitive?': 'string',
    'boolean?': 'boolean',
    'metadata?': type(
      type(
        type(type(type(type({})).or(FlatObjectSchema)).or(FlatObjectSchema)).or(FlatObjectSchema),
      ).or(ObjectWithArraySchema),
    ).or('null'),
  }),
})

export type ObjectOfAdditionalPropertiesObjectPolymorphismSchema =
  typeof ObjectOfAdditionalPropertiesObjectPolymorphismSchema.infer

export const ObjectOfEverythingSchema = type({
  'objectOfObjectsAndArrays?': ObjectOfObjectsAndArraysSchema.describe(
    'Object containing objects and arrays',
  ),
  'arrayOfObjectsOfObjectsAndArrays?': ArrayOfObjectsOfObjectsAndArraysSchema.describe(
    'Array of objects (containing objects and arrays)',
  ),
  'objectOfAdditionalProperties?': ObjectOfAdditionalPropertiesObjectPolymorphismSchema.describe(
    "Object containing an `additionalProperties` declaration that's comprised of a polymorphic `oneOf`.",
  ),
  'string?': 'string',
})

export type ObjectOfEverythingSchema = typeof ObjectOfEverythingSchema.infer

export const MultischemaOfEverythingSchema = type(
  type(
    type(
      type(
        type(ArrayOfObjectsOfObjectsAndArraysSchema).or(
          type({ 'objEverything?': ObjectOfEverythingSchema, 'flatObj?': FlatObjectSchema }),
        ),
      ).or(ArrayOfPrimitivesSchema),
    ).or(ArrayOfFlatObjectsSchema),
  ).or(FlatObjectSchema),
).or(ObjectOfEverythingSchema)

export type MultischemaOfEverythingSchema = typeof MultischemaOfEverythingSchema.infer
