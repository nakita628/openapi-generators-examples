import * as v from 'valibot'

export const AppSchema = v.object({ appId: v.string(), appName: v.string() })

export type AppSchema = v.InferOutput<typeof AppSchema>

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMetaSchema = v.InferOutput<typeof OCSMetaSchema>
