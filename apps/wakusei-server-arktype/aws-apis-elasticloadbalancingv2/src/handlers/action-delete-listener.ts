import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteListener = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteListener',
    description:
      '<p>Deletes the specified listener.</p> <p>Alternatively, your listener is deleted when you delete the load balancer to which it is attached.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      ListenerArn: type('string'),
      Action: type("'DeleteListener'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteListener = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteListener',
    description:
      '<p>Deletes the specified listener.</p> <p>Alternatively, your listener is deleted when you delete the load balancer to which it is attached.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeleteListener'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
