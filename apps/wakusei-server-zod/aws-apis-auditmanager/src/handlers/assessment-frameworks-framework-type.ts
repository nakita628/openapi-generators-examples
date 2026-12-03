import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAssessmentFrameworksResponseSchema } from '../components'

export const getAssessmentFrameworksFrameworkType = os
  .route({
    method: 'GET',
    path: '/assessmentFrameworks#frameworkType',
    description:
      ' Returns a list of the frameworks that are available in the Audit Manager framework library. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      frameworkType: z.enum(['Standard', 'Custom']),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9+\/=]*$/)
        .min(1)
        .max(1000)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .meta({ description: 'Max results in the page.' })
        .exactOptional(),
    }),
  )
  .output(ListAssessmentFrameworksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
