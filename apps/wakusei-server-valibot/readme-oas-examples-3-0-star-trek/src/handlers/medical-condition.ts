import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MedicalConditionBaseResponseSchema,
  MedicalConditionFullResponseSchema,
} from '../components'

export const getMedicalCondition = os
  .route({
    method: 'GET',
    path: '/medicalCondition',
    tags: ['MedicalCondition'],
    description: 'Retrival of a single medical condition',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(MedicalConditionFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMedicalConditionSearch = os
  .route({
    method: 'GET',
    path: '/medicalCondition/search',
    tags: ['MedicalCondition'],
    description: 'Pagination over medical conditions',
  })
  .input(
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      apiKey: v.optional(v.string()),
    }),
  )
  .output(MedicalConditionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMedicalConditionSearch = os
  .route({
    method: 'POST',
    path: '/medicalCondition/search',
    tags: ['MedicalCondition'],
    description: 'Searching medical conditions',
  })
  .input(
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort: v.optional(v.string()),
      apiKey: v.optional(v.string()),
    }),
  )
  .output(MedicalConditionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
