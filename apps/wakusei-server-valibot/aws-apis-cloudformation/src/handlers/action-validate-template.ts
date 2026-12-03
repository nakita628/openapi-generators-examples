import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionValidateTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=ValidateTemplate',
    description:
      "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      TemplateBody: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      TemplateURL: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      Action: v.literal('ValidateTemplate'),
      Version: v.literal('2010-05-15'),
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
  .input(v.object({ Action: v.literal('ValidateTemplate'), Version: v.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
