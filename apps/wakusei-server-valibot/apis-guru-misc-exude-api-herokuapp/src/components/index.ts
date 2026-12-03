import * as v from 'valibot'

export const ExudeBeanSchema = v.partial(v.object({ data: v.string(), links: v.array(v.string()) }))

export type ExudeBeanSchema = v.InferOutput<typeof ExudeBeanSchema>

export const ExudeResponseBeanSchema = v.partial(v.object({ data: v.string() }))

export type ExudeResponseBeanSchema = v.InferOutput<typeof ExudeResponseBeanSchema>
