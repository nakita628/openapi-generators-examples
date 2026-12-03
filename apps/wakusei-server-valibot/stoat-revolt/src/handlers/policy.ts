import { os } from '@orpc/server'

export const postPolicyAcknowledge = os
  .route({
    method: 'POST',
    path: '/policy/acknowledge',
    tags: ['Policy'],
    summary: 'Acknowledge Policy Changes',
    description: 'Accept/acknowledge changes to platform policy.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
