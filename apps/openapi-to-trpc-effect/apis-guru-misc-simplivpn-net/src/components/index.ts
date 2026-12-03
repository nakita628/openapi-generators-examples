import { Schema } from 'effect'

export const DisableUserSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['username'].includes(key))))

export type DisableUserSchema = Schema.Schema.Type<typeof DisableUserSchema>

export const EnableUserSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['username'].includes(key))))

export type EnableUserSchema = Schema.Schema.Type<typeof EnableUserSchema>

export const RegisterSchema = Schema.StructWithRest(
  Schema.Struct({
    await: Schema.optionalKey(Schema.Boolean),
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['await', 'password', 'username'].includes(key)),
  ),
)

export type RegisterSchema = Schema.Schema.Type<typeof RegisterSchema>

export const UserLoginSchema = Schema.StructWithRest(
  Schema.Struct({
    password: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['password', 'username'].includes(key)),
  ),
)

export type UserLoginSchema = Schema.Schema.Type<typeof UserLoginSchema>
