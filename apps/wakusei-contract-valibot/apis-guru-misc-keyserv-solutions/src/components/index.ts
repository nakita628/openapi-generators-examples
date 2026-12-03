import * as v from 'valibot'

export const ApiCredentialsSchema = v.partial(
  v.strictObject({
    key: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    serial: v.nullable(
      v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    ),
  }),
)

export type ApiCredentialsSchema = v.InferOutput<typeof ApiCredentialsSchema>

export const ApiKeySchema = v.partial(
  v.strictObject({
    key: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
)

export type ApiKeySchema = v.InferOutput<typeof ApiKeySchema>

export const CountOfSchema = v.partial(
  v.strictObject({
    count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type CountOfSchema = v.InferOutput<typeof CountOfSchema>

export const CurrentKeySchema = v.partial(v.strictObject({ current: v.boolean() }))

export type CurrentKeySchema = v.InferOutput<typeof CurrentKeySchema>

export const ExpirySchema = v.partial(
  v.strictObject({
    expires: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    time: v.string(),
  }),
)

export type ExpirySchema = v.InferOutput<typeof ExpirySchema>

export const FindCredentialsSchema = v.partial(
  v.strictObject({
    key: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    serial: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  }),
)

export type FindCredentialsSchema = v.InferOutput<typeof FindCredentialsSchema>

export const KeyViewSchema = v.strictObject({
  action: v.pipe(v.string(), v.minCodePoints(1)),
  callbackOnModify: v.boolean(),
  callbackUrl: v.optional(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(800))),
  ),
  commenced: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.minCodePoints(1),
  ),
  created: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  current: v.optional(v.boolean()),
  custom: v.optional(v.nullable(v.any())),
  frequency: v.pipe(v.string(), v.minCodePoints(1)),
  name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80)))),
  serial: v.optional(
    v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  ),
  updated: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type KeyViewSchema = v.InferOutput<typeof KeyViewSchema>

export const ProductCreateModifySchema = v.partial(
  v.strictObject({
    custom: v.nullable(v.any()),
    key: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    name: v.nullable(v.string()),
    serial: v.nullable(
      v.pipe(
        v.string(),
        v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
      ),
    ),
  }),
)

export type ProductCreateModifySchema = v.InferOutput<typeof ProductCreateModifySchema>

export const SubscriptionViewSchema = v.strictObject({
  action: v.pipe(v.string(), v.minCodePoints(1)),
  callbackOnModify: v.boolean(),
  callbackUrl: v.optional(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(800))),
  ),
  commenced: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.minCodePoints(1),
  ),
  created: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  custom: v.optional(v.nullable(v.any())),
  frequency: v.pipe(v.string(), v.minCodePoints(1)),
  keys: v.optional(v.nullable(v.array(KeyViewSchema))),
  name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80)))),
  updated: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type SubscriptionViewSchema = v.InferOutput<typeof SubscriptionViewSchema>

export const ProductViewSchema = v.partial(
  v.strictObject({
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    custom: v.nullable(v.any()),
    name: v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80))),
    serial: v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
    subscriptions: v.nullable(v.array(SubscriptionViewSchema)),
    updated: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type ProductViewSchema = v.InferOutput<typeof ProductViewSchema>

export const SubscriptionCreateModifySchema = v.strictObject({
  action: v.pipe(v.string(), v.minCodePoints(1)),
  callbackOnModify: v.optional(v.nullable(v.boolean())),
  callbackUrl: v.optional(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(0), v.maxCodePoints(800))),
  ),
  custom: v.optional(v.nullable(v.any())),
  frequency: v.pipe(v.string(), v.minCodePoints(1)),
  key: v.optional(
    v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  ),
  name: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(80)))),
  serial: v.optional(
    v.pipe(
      v.string(),
      v.regex(/^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/),
    ),
  ),
  startFrom: v.optional(v.nullable(v.string())),
})

export type SubscriptionCreateModifySchema = v.InferOutput<typeof SubscriptionCreateModifySchema>
