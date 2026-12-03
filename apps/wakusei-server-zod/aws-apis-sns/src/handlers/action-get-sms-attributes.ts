import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionGetSMSAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=GetSMSAttributes',
    description:
      '<p>Returns the settings for sending SMS messages from your Amazon Web Services account.</p> <p>These settings are set with the <code>SetSMSAttributes</code> action.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      attributes: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(StringSchema),
        )
        .exactOptional(),
      Action: z.literal('GetSMSAttributes'),
      Version: z.literal('2010-03-31'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetSMSAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=GetSMSAttributes',
    description:
      '<p>Returns the settings for sending SMS messages from your Amazon Web Services account.</p> <p>These settings are set with the <code>SetSMSAttributes</code> action.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('GetSMSAttributes'), Version: z.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
