import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionTestRenderTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=TestRenderTemplate',
    description:
      '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TemplateName: z.string(),
      TemplateData: z.string().max(262144),
      Action: z.literal('TestRenderTemplate'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionTestRenderTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=TestRenderTemplate',
    description:
      '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('TestRenderTemplate'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
