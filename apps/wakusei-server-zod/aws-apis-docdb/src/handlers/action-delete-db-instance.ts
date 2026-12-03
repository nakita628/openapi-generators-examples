import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteDBInstance = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBInstance',
    description: 'Deletes a previously provisioned instance.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBInstanceIdentifier: z.string(),
      Action: z.literal('DeleteDBInstance'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBInstance = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBInstance',
    description: 'Deletes a previously provisioned instance.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteDBInstance'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
