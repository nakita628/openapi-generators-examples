import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      operation: v.literal('batch-delete'),
      PhoneNumberIds: v.pipe(
        v.pipe(v.array(StringSchema), v.minLength(1)),
        v.description('List of phone number IDs.'),
      ),
    }),
  )
  .output(BatchDeletePhoneNumberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
