import { type } from 'arktype'

export const ExudeBeanSchema = type({ 'data?': 'string', 'links?': 'string[]' })

export type ExudeBeanSchema = typeof ExudeBeanSchema.infer

export const ExudeResponseBeanSchema = type({ 'data?': 'string' })

export type ExudeResponseBeanSchema = typeof ExudeResponseBeanSchema.infer
