import { os } from '@orpc/server'
import * as v from 'valibot'
import { VSMAccountResponseSchema } from '../components'

export const getViberServiceMsgExternalId = os
  .route({
    method: 'GET',
    path: '/viber_service_msg/{external_id}',
    tags: ['Viber Service Message'],
    summary: 'Retrieve a Viber Service Message account',
    successDescription: 'OK.',
  })
  .input(v.object({ external_id: v.string() }))
  .output(VSMAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
