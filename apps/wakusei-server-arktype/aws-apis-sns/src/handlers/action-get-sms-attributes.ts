import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'attributes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(StringSchema).array(),
      ),
      Action: type("'GetSMSAttributes'"),
      Version: type("'2010-03-31'"),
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
  .input(type({ Action: type("'GetSMSAttributes'"), Version: type("'2010-03-31'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
