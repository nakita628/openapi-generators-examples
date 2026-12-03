import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteHsmConfiguration = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteHsmConfiguration',
    description: 'Deletes the specified Amazon Redshift HSM configuration.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      HsmConfigurationIdentifier: z.string().max(2147483647),
      Action: z.literal('DeleteHsmConfiguration'),
      Version: z.literal('2012-12-01'),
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
    z.object({ Action: z.literal('DeleteHsmConfiguration'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
