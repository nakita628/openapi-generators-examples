import { os } from '@orpc/server'
import { type } from 'arktype'
import { BatchDeletePhoneNumberResponseSchema, StringSchema } from '../components'

export const postPhoneNumbersOperationBatchDelete = os
  .route({
    method: 'POST',
    path: '/phone-numbers#operation=batch-delete',
    description:
      '<p> Moves phone numbers into the <b>Deletion queue</b>. Phone numbers must be disassociated from any users or Amazon Chime Voice Connectors before they can be deleted. </p> <p> Phone numbers remain in the <b>Deletion queue</b> for 7 days before they are deleted permanently. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      operation: type("'batch-delete'"),
      PhoneNumberIds: type(type(StringSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('List of phone number IDs.'),
    }),
  )
  .output(BatchDeletePhoneNumberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
