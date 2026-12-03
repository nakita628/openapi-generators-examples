import * as v from 'valibot'

export const SharedUserSchema = v.partial(v.object({ '': v.string(), username: v.string() }))

export type SharedUserSchema = v.InferOutput<typeof SharedUserSchema>

export const StandarderrorSchema = v.any()

export type StandarderrorSchema = v.InferOutput<typeof StandarderrorSchema>
