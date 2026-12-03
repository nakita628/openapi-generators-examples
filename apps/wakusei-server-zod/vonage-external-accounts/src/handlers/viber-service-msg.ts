import { os } from '@orpc/server'
import * as z from 'zod'
import { VSMAccountResponseSchema } from '../components'

export const getViberServiceMsgExternalId = os
  .route({
    method: 'GET',
    path: '/viber_service_msg/{external_id}',
    tags: ['Viber Service Message'],
    summary: 'Retrieve a Viber Service Message account',
    successDescription: 'OK.',
  })
  .input(z.object({ external_id: z.string() }))
  .output(VSMAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
