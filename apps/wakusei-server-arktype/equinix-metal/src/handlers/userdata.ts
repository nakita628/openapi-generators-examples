import { os } from '@orpc/server'
import { type } from 'arktype'

export const postUserdataValidate = os
  .route({
    method: 'POST',
    path: '/userdata/validate',
    tags: ['Userdata'],
    summary: 'Validate user data',
    description: 'Validates user data (Userdata)',
    successStatus: 204,
    successDescription: 'no content',
  })
  .input(type({ 'userdata?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
