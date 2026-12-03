import * as v from 'valibot'

export const OCSMetaSchema = v.object({
  status: v.string(),
  statuscode: v.pipe(v.number(), v.integer()),
  message: v.optional(v.string()),
  totalitems: v.optional(v.string()),
  itemsperpage: v.optional(v.string()),
})

export type OCSMetaSchema = v.InferOutput<typeof OCSMetaSchema>

export const SharedResourceSchema = v.object({
  label: v.string(),
  text: v.string(),
  href: v.string(),
  img: v.string(),
  themedIcon: v.optional(v.boolean()),
})

export type SharedResourceSchema = v.InferOutput<typeof SharedResourceSchema>
