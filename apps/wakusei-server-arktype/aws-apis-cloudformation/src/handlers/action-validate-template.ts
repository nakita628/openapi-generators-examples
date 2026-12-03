import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionValidateTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=ValidateTemplate',
    description:
      "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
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
      Action: type("'ValidateTemplate'"),
      Version: type("'2010-05-15'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionValidateTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=ValidateTemplate',
    description:
      "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ValidateTemplate'"), Version: type("'2010-05-15'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
