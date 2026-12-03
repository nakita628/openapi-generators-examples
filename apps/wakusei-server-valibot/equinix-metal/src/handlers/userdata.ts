import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ userdata: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
