import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'TemplateBody?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'TemplateURL?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'Parameters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ParameterSchema).array(),
      ),
      Action: type("'EstimateTemplateCost'"),
      Version: type("'2010-05-15'"),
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
  .input(type({ Action: type("'EstimateTemplateCost'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
