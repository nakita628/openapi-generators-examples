import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteHsmConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteHsmConfiguration',
    description: 'Deletes the specified Amazon Redshift HSM configuration.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      HsmConfigurationIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DeleteHsmConfiguration'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteHsmConfiguration = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteHsmConfiguration',
    description: 'Deletes the specified Amazon Redshift HSM configuration.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('DeleteHsmConfiguration'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
