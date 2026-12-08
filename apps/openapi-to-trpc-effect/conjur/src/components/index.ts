import { Schema } from 'effect'

export const AccountNameSchema = Schema.String.check(
  Schema.isPattern(/^[^ :]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({ description: 'Conjur account name', jsonSchemaExamples: ['default'] })

export type AccountNameSchema = Schema.Schema.Type<typeof AccountNameSchema>

export const CountSchema = Schema.Boolean.annotate({
  description: 'Return only the count of results',
  jsonSchemaExamples: [true],
})

export type CountSchema = Schema.Schema.Type<typeof CountSchema>

export const KindSchema = Schema.Literals([
  'variable',
  'policy',
  'user',
  'role',
  'host',
  'host_factory',
  'group',
  'layer',
]).annotate({ jsonSchemaExamples: ['variable'] })

export type KindSchema = Schema.Schema.Type<typeof KindSchema>

export const LimitSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ description: 'Return no more than this number of results', jsonSchemaExamples: [10] })

export type LimitSchema = Schema.Schema.Type<typeof LimitSchema>

export const OffsetSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({
  description: 'Skips this many items before returning the rest',
  jsonSchemaExamples: [20],
})

export type OffsetSchema = Schema.Schema.Type<typeof OffsetSchema>

export const ResourceIDSchema = Schema.String.check(
  Schema.isPattern(/^[^ :]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({
  description:
    'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  jsonSchemaExamples: ['prod%2Faws%2Fdb-password'],
})

export type ResourceIDSchema = Schema.Schema.Type<typeof ResourceIDSchema>

export const ResourceVersionSchema = Schema.NullOr(
  Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
).annotate({
  description: 'Version of the resource (Conjur keeps the last 20 versions of a secret)',
  jsonSchemaExamples: [1],
})

export type ResourceVersionSchema = Schema.Schema.Type<typeof ResourceVersionSchema>

export const RoleTypeSchema = Schema.String.check(
  Schema.isPattern(/^[^ ]+$/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({
  description:
    '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
})

export type RoleTypeSchema = Schema.Schema.Type<typeof RoleTypeSchema>
