import { type } from 'arktype'

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMetaSchema = typeof OCSMetaSchema.infer

export const SharedResourceSchema = type({
  label: 'string',
  text: 'string',
  href: 'string',
  img: 'string',
  'themedIcon?': 'boolean',
})

export type SharedResourceSchema = typeof SharedResourceSchema.infer
