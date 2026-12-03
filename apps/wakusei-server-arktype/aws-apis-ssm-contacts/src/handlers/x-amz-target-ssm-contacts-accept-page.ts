import { os } from '@orpc/server'
import { AcceptPageRequestSchema, AcceptPageResultSchema } from '../components'

export const postXAmzTargetSSMContactsAcceptPage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.AcceptPage',
    description: 'Used to acknowledge an engagement to a contact channel during an incident.',
    successDescription: 'Success',
  })
  .input(AcceptPageRequestSchema)
  .output(AcceptPageResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
