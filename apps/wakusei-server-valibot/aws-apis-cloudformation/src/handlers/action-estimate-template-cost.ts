import { os } from '@orpc/server'
import * as v from 'valibot'
import { ParameterSchema } from '../components'

export const getActionEstimateTemplateCost = os
  .route({
    method: 'GET',
    path: '/#Action=EstimateTemplateCost',
    description:
      'Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      Parameters: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ParameterSchema),
        ),
      ),
      Action: v.literal('EstimateTemplateCost'),
      Version: v.literal('2010-05-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEstimateTemplateCost = os
  .route({
    method: 'POST',
    path: '/#Action=EstimateTemplateCost',
    description:
      'Returns the estimated monthly cost of a template. The return value is an Amazon Web Services Simple Monthly Calculator URL with a query string that describes the resources required to run the template.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('EstimateTemplateCost'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
