import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTemplate',
    description:
      '<p>Deletes an email template.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TemplateName: type('string'),
      Action: type("'DeleteTemplate'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTemplate',
    description:
      '<p>Deletes an email template.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteTemplate'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
