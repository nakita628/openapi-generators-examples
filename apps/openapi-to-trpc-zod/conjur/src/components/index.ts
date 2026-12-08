import * as z from 'zod'

export const AccountNameSchema = z
  .string()
  .regex(/^[^ :]+$/)
  .min(1)
  .meta({ description: 'Conjur account name', examples: ['default'] })

export type AccountNameSchema = z.infer<typeof AccountNameSchema>

export const CountSchema = z
  .boolean()
  .meta({ description: 'Return only the count of results', examples: [true] })

export type CountSchema = z.infer<typeof CountSchema>

export const KindSchema = z
  .enum(['variable', 'policy', 'user', 'role', 'host', 'host_factory', 'group', 'layer'])
  .meta({ examples: ['variable'] })

export type KindSchema = z.infer<typeof KindSchema>

export const LimitSchema = z
  .int32()
  .min(0)
  .meta({ description: 'Return no more than this number of results', examples: [10] })

export type LimitSchema = z.infer<typeof LimitSchema>

export const OffsetSchema = z
  .int32()
  .min(0)
  .meta({ description: 'Skips this many items before returning the rest', examples: [20] })

export type OffsetSchema = z.infer<typeof OffsetSchema>

export const ResourceIDSchema = z
  .string()
  .regex(/^[^ :]+$/)
  .min(1)
  .meta({
    description:
      'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    examples: ['prod%2Faws%2Fdb-password'],
  })

export type ResourceIDSchema = z.infer<typeof ResourceIDSchema>

export const ResourceVersionSchema = z
  .int32()
  .min(1)
  .nullable()
  .meta({
    description: 'Version of the resource (Conjur keeps the last 20 versions of a secret)',
    examples: [1],
  })

export type ResourceVersionSchema = z.infer<typeof ResourceVersionSchema>

export const RoleTypeSchema = z
  .string()
  .regex(/^[^ ]+$/)
  .min(1)
  .meta({
    description:
      '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  })

export type RoleTypeSchema = z.infer<typeof RoleTypeSchema>
