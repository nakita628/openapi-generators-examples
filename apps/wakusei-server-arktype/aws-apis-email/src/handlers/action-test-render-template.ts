import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionTestRenderTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=TestRenderTemplate',
    description:
      '<p>Creates a preview of the MIME content of an email when provided with a template and a set of replacement data.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TemplateName: type('string'),
      TemplateData: type('string').narrow(
        (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
      ),
      Action: type("'TestRenderTemplate'"),
      Version: type("'2010-12-01'"),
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
  .input(type({ Action: type("'TestRenderTemplate'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
