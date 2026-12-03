import * as v from 'valibot'

export const OperatorSchema = v.picklist([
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

export type OperatorSchema = v.InferOutput<typeof OperatorSchema>

export const CheckSchema = v.object({
  class: v.pipe(v.string(), v.minCodePoints(1)),
  value: v.string(),
  operator: OperatorSchema,
})

export type CheckSchema = v.InferOutput<typeof CheckSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMetaSchema = v.InferOutput<typeof OCSMetaSchema>

export const RuleSchema = v.object({
  id: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  class: v.pipe(v.string(), v.minCodePoints(1)),
  name: v.string(),
  checks: v.array(CheckSchema),
  operation: v.string(),
  entity: v.pipe(v.string(), v.minCodePoints(1)),
  events: v.array(v.pipe(v.string(), v.minCodePoints(1))),
})

export type RuleSchema = v.InferOutput<typeof RuleSchema>
