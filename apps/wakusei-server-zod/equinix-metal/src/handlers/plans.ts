import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      categories: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(FindOrganizationDevicesCategoriesParameterInnerSchema),
        )
        .exactOptional(),
      type: FindPlansTypeParameterSchema.exactOptional(),
      slug: z
        .string()
        .meta({ examples: ['c3.small.x86'] })
        .exactOptional(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      exclude: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(PlanListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
