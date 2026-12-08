import * as v from 'valibot'

export const AccountNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^ :]+$/), v.minCodePoints(1)),
  v.description('Conjur account name'),
  v.metadata({ examples: ['default'] }),
)

export type AccountNameSchema = v.InferOutput<typeof AccountNameSchema>

export const CountSchema = v.pipe(
  v.boolean(),
  v.description('Return only the count of results'),
  v.metadata({ examples: [true] }),
)

export type CountSchema = v.InferOutput<typeof CountSchema>

export const KindSchema = v.pipe(
  v.picklist(['variable', 'policy', 'user', 'role', 'host', 'host_factory', 'group', 'layer']),
  v.metadata({ examples: ['variable'] }),
)

export type KindSchema = v.InferOutput<typeof KindSchema>

export const LimitSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
  v.description('Return no more than this number of results'),
  v.metadata({ examples: [10] }),
)

export type LimitSchema = v.InferOutput<typeof LimitSchema>

export const OffsetSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
  v.description('Skips this many items before returning the rest'),
  v.metadata({ examples: [20] }),
)

export type OffsetSchema = v.InferOutput<typeof OffsetSchema>

export const ResourceIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^ :]+$/), v.minCodePoints(1)),
  v.description(
    'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  ),
  v.metadata({ examples: ['prod%2Faws%2Fdb-password'] }),
)

export type ResourceIDSchema = v.InferOutput<typeof ResourceIDSchema>

export const ResourceVersionSchema = v.pipe(
  v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
  ),
  v.description('Version of the resource (Conjur keeps the last 20 versions of a secret)'),
  v.metadata({ examples: [1] }),
)

export type ResourceVersionSchema = v.InferOutput<typeof ResourceVersionSchema>

export const RoleTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[^ ]+$/), v.minCodePoints(1)),
  v.description(
    '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  ),
)

export type RoleTypeSchema = v.InferOutput<typeof RoleTypeSchema>
