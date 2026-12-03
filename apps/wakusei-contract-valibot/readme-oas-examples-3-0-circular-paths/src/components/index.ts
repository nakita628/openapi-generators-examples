import * as v from 'valibot'

export const DateTimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTimeSchema = v.InferOutput<typeof DateTimeSchema>

type OffsetType = { id?: string | undefined; rules?: v.InferOutput<typeof RulesSchema> | undefined }

export const OffsetSchema: v.GenericSchema<OffsetType> = v.partial(
  v.object({ id: v.string(), rules: v.lazy(() => RulesSchema) }),
)

export type OffsetSchema = v.InferOutput<typeof OffsetSchema>

type RulesType = { transitions?: v.InferOutput<typeof OffsetTransitionSchema>[] | undefined }

export const RulesSchema: v.GenericSchema<RulesType> = v.partial(
  v.object({ transitions: v.array(v.lazy(() => OffsetTransitionSchema)) }),
)

export type RulesSchema = v.InferOutput<typeof RulesSchema>

type OffsetTransitionType = {
  dateTime?: string | undefined
  offsetAfter?: v.InferOutput<typeof OffsetSchema> | undefined
  offsetBefore?: v.InferOutput<typeof OffsetSchema> | undefined
}

export const OffsetTransitionSchema: v.GenericSchema<OffsetTransitionType> = v.partial(
  v.object({
    dateTime: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    offsetAfter: v.lazy(() => OffsetSchema),
    offsetBefore: v.lazy(() => OffsetSchema),
  }),
)

export type OffsetTransitionSchema = v.InferOutput<typeof OffsetTransitionSchema>

type SalesLineType = { stock?: v.InferOutput<typeof ProductStockSchema> | undefined }

export const SalesLineSchema: v.GenericSchema<SalesLineType> = v.partial(
  v.object({ stock: v.lazy(() => ProductStockSchema) }),
)

export type SalesLineSchema = v.InferOutput<typeof SalesLineSchema>

type ProductStockType = { test_param?: v.InferOutput<typeof SalesLineSchema>[] | undefined }

export const ProductStockSchema: v.GenericSchema<ProductStockType> = v.partial(
  v.object({ test_param: v.array(v.lazy(() => SalesLineSchema)) }),
)

export type ProductStockSchema = v.InferOutput<typeof ProductStockSchema>
