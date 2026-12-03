import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAssessmentFrameworkShareRequestsResponseSchema } from '../components'

export const getAssessmentFrameworkShareRequestsRequestType = os
  .route({
    method: 'GET',
    path: '/assessmentFrameworkShareRequests#requestType',
    description:
      ' Returns a list of sent or received share requests for custom frameworks in Audit Manager. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      requestType: z.enum(['SENT', 'RECEIVED']),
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
  .output(ListAssessmentFrameworkShareRequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
