import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTemplate = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTemplate',
    description:
      '<p>Deletes an email template.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TemplateName: z.string(),
      Action: z.literal('DeleteTemplate'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTemplate = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTemplate',
    description:
      '<p>Deletes an email template.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteTemplate'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
