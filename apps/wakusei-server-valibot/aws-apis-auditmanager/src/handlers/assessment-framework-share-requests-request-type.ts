import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      requestType: v.picklist(['SENT', 'RECEIVED']),
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9+\/=]*$/),
          v.minCodePoints(1),
          v.maxCodePoints(1000),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          v.description('Max results in the page.'),
        ),
      ),
    }),
  )
  .output(ListAssessmentFrameworkShareRequestsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
