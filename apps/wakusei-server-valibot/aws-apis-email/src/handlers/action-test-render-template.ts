import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionTestRenderTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=TestRenderTemplate',
    description:
      '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TemplateName: v.string(),
      TemplateData: v.pipe(v.string(), v.maxCodePoints(262144)),
      Action: v.literal('TestRenderTemplate'),
      Version: v.literal('2010-12-01'),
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
  .input(v.object({ Action: v.literal('TestRenderTemplate'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
