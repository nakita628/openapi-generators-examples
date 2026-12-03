import { type } from 'arktype'

export const PetSchema = type({ 'name?': 'string', 'petType?': "'Cat' | 'Dog'" })

export type PetSchema = typeof PetSchema.infer

export const PetsSchema = type(PetSchema).array()

export type PetsSchema = typeof PetsSchema.infer

export const TagSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': 'string',
})

export type TagSchema = typeof TagSchema.infer

export const TokenSchema = type({
  access_token: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  token_type: 'string',
  expires_in: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TokenSchema = typeof TokenSchema.infer

export const UserSchema = type({ 'id?': 'number', 'email?': 'string', 'name?': 'string' })

export type UserSchema = typeof UserSchema.infer
