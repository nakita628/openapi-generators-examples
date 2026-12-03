import { type } from 'arktype'

export const PetSchema = type({ pet_type: 'string' })

export type PetSchema = typeof PetSchema.infer

export const DogSchema = type(PetSchema).and(
  type({ 'bark?': 'boolean', 'breed?': "'Dingo' | 'Husky' | 'Retriever' | 'Shepherd'" }),
)

export type DogSchema = typeof DogSchema.infer

export const CatSchema = type(PetSchema).and(
  type({ 'hunts?': 'boolean', 'age?': 'number.integer' }),
)

export type CatSchema = typeof CatSchema.infer

export const Object1Schema = type({ 'a?': 'string', 'b?': 'string' })

export type Object1Schema = typeof Object1Schema.infer

export const Object2Schema = type({ 'c?': 'string', 'd?': 'string' })

export type Object2Schema = typeof Object2Schema.infer

export const String1Schema = type('string')

export type String1Schema = typeof String1Schema.infer

export const String2Schema = type('string')

export type String2Schema = typeof String2Schema.infer
