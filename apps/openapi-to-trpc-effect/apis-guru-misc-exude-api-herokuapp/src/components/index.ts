import { Schema } from 'effect'

export const ExudeBeanSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.String),
  links: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ExudeBeanSchema = Schema.Schema.Type<typeof ExudeBeanSchema>

export const ExudeResponseBeanSchema = Schema.Struct({ data: Schema.optionalKey(Schema.String) })

export type ExudeResponseBeanSchema = Schema.Schema.Type<typeof ExudeResponseBeanSchema>
