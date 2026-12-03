import { os } from '@orpc/server'
import { type } from 'arktype'
import { VSMAccountResponseSchema } from '../components'

export const getViberServiceMsgExternalId = os
  .route({
    method: 'GET',
    path: '/viber_service_msg/{external_id}',
    tags: ['Viber Service Message'],
    summary: 'Retrieve a Viber Service Message account',
    successDescription: 'OK.',
  })
  .input(type({ external_id: type('string') }))
  .output(VSMAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
