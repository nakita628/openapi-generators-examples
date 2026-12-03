import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      TemplateBody: z.string().min(1).exactOptional(),
      TemplateURL: z.string().min(1).max(1024).exactOptional(),
      Parameters: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ParameterSchema),
        )
        .exactOptional(),
      Action: z.literal('EstimateTemplateCost'),
      Version: z.literal('2010-05-15'),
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
  .input(z.object({ Action: z.literal('EstimateTemplateCost'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
