import { os } from '@orpc/server'
import * as z from 'zod'
import { IdentitySchema } from '../components'

export const getActionGetIdentityNotificationAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=GetIdentityNotificationAttributes',
    description:
      '<p>Given a list of verified identities (email addresses and/or domains), returns a structure describing identity notification attributes.</p> <p>This operation is throttled at one request per second and can only get notification attributes for up to 100 identities at a time.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Identities: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(IdentitySchema),
      ),
      Action: z.literal('GetIdentityNotificationAttributes'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetIdentityNotificationAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=GetIdentityNotificationAttributes',
    description:
      '<p>Given a list of verified identities (email addresses and/or domains), returns a structure describing identity notification attributes.</p> <p>This operation is throttled at one request per second and can only get notification attributes for up to 100 identities at a time.</p> <p>For more information about using notifications with Amazon SES, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/notifications.html">Amazon SES Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('GetIdentityNotificationAttributes'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
