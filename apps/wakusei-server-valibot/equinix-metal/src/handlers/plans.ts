import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindPlansTypeParameterSchema,
  PlanListSchema,
} from '../components'

export const getPlans = os
  .route({
    method: 'GET',
    path: '/plans',
    tags: ['Plans'],
    summary: 'Retrieve all plans',
    description: 'Provides a listing of available plans to provision your device on.',
    successDescription: 'ok',
  })
  .input(
    v.object({
      categories: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
        ),
      ),
      type: v.optional(FindPlansTypeParameterSchema),
      slug: v.optional(v.pipe(v.string(), v.metadata({ examples: ['c3.small.x86'] }))),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(PlanListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
