import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteDBProxy = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDBProxy',
    description: 'Deletes an existing DB proxy.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DBProxyName: z.string(),
      Action: z.literal('DeleteDBProxy'),
      Version: z.literal('2014-10-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDBProxy = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDBProxy',
    description: 'Deletes an existing DB proxy.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteDBProxy'), Version: z.literal('2014-10-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
