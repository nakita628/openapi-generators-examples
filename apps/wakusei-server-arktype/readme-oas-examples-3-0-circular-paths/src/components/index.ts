import { type, scope } from 'arktype'

export const DateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateTimeSchema = typeof DateTimeSchema.infer

export const OffsetSchema = scope({
  OffsetTransitionSchema: {
    'dateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'offsetAfter?': 'OffsetSchema',
    'offsetBefore?': 'OffsetSchema',
  },
  RulesSchema: { 'transitions?': 'OffsetTransitionSchema[]' },
  OffsetSchema: { 'id?': 'string', 'rules?': 'RulesSchema' },
}).export().OffsetSchema

export type OffsetSchema = typeof OffsetSchema.infer

export const RulesSchema = scope({
  OffsetTransitionSchema: {
    'dateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'offsetAfter?': 'OffsetSchema',
    'offsetBefore?': 'OffsetSchema',
  },
  RulesSchema: { 'transitions?': 'OffsetTransitionSchema[]' },
  OffsetSchema: { 'id?': 'string', 'rules?': 'RulesSchema' },
}).export().RulesSchema

export type RulesSchema = typeof RulesSchema.infer

export const OffsetTransitionSchema = scope({
  OffsetTransitionSchema: {
    'dateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'offsetAfter?': 'OffsetSchema',
    'offsetBefore?': 'OffsetSchema',
  },
  RulesSchema: { 'transitions?': 'OffsetTransitionSchema[]' },
  OffsetSchema: { 'id?': 'string', 'rules?': 'RulesSchema' },
}).export().OffsetTransitionSchema

export type OffsetTransitionSchema = typeof OffsetTransitionSchema.infer

export const SalesLineSchema = scope({
  SalesLineSchema: { 'stock?': 'ProductStockSchema' },
  ProductStockSchema: { 'test_param?': 'SalesLineSchema[]' },
}).export().SalesLineSchema

export type SalesLineSchema = typeof SalesLineSchema.infer

export const ProductStockSchema = scope({
  SalesLineSchema: { 'stock?': 'ProductStockSchema' },
  ProductStockSchema: { 'test_param?': 'SalesLineSchema[]' },
}).export().ProductStockSchema

export type ProductStockSchema = typeof ProductStockSchema.infer
