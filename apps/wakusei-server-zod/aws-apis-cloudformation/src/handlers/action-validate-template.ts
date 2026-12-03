import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionValidateTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=ValidateTemplate',
    description:
      "Validates a specified template. CloudFormation first checks if the template is valid JSON. If it isn't, CloudFormation checks if the template is valid YAML. If both these checks fail, CloudFormation returns a template validation error.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      TemplateBody: z.string().min(1).exactOptional(),
      TemplateURL: z.string().min(1).max(1024).exactOptional(),
      Action: z.literal('ValidateTemplate'),
      Version: z.literal('2010-05-15'),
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
  .input(z.object({ Action: z.literal('ValidateTemplate'), Version: z.literal('2010-05-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
