import * as z from 'zod'

export const OperatorSchema = z.enum([
  'is',
  'in',
  'match',
  'less',
  'greater',
  'matchesIPv4',
  'matchesIPv6',
  '!is',
  '!in',
  '!match',
  '!less',
  '!greater',
  '!matchesIPv4',
  '!matchesIPv6',
])

export type OperatorSchema = z.infer<typeof OperatorSchema>

export const CheckSchema = z.object({
  class: z.string().min(1),
  value: z.string(),
  operator: OperatorSchema,
})

export type CheckSchema = z.infer<typeof CheckSchema>

export const OCSMetaSchema = z.object({
  status: z.string(),
  statuscode: z.int(),
  message: z.string().exactOptional(),
  totalitems: z.string().exactOptional(),
  itemsperpage: z.string().exactOptional(),
})

export type OCSMetaSchema = z.infer<typeof OCSMetaSchema>

export const RuleSchema = z.object({
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  class: z.string().min(1),
  name: z.string(),
  checks: z.array(CheckSchema),
  operation: z.string(),
  entity: z.string().min(1),
  events: z.array(z.string().min(1)),
})

export type RuleSchema = z.infer<typeof RuleSchema>
