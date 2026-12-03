import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      attributes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(StringSchema),
        ),
      ),
      Action: v.literal('GetSMSAttributes'),
      Version: v.literal('2010-03-31'),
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
  .input(v.object({ Action: v.literal('GetSMSAttributes'), Version: v.literal('2010-03-31') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
