import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountSchema, PatchOperationSchema } from '../components'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    description: 'Gets information about the current Account resource.',
    successDescription: 'Success',
  })
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccount = os
  .route({
    method: 'PATCH',
    path: '/account',
    description: 'Changes information about the current Account resource.',
    successDescription: 'Success',
  })
  .input(
    v.partial(
      v.object({
        patchOperations: v.pipe(
          v.array(PatchOperationSchema),
          v.description(
            'A list of operations describing the updates to apply to the specified resource. The patches are applied in the order specified in the list.',
          ),
        ),
      }),
    ),
  )
  .output(AccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
