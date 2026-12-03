import { type } from 'arktype'

export const AppSchema = type({ appId: 'string', appName: 'string' })

export type AppSchema = typeof AppSchema.infer

export const OCSMetaSchema = type({
  status: 'string',
  statuscode: 'number.integer',
  'message?': 'string',
  'totalitems?': 'string',
  'itemsperpage?': 'string',
})

export type OCSMetaSchema = typeof OCSMetaSchema.infer
