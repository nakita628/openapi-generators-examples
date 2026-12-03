import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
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
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      apiKey: z.string().exactOptional(),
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
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      apiKey: z.string().exactOptional(),
    }),
  )
  .output(MedicalConditionBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
