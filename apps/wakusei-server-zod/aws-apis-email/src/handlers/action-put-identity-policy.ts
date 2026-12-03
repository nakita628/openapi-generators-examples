import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionPutIdentityPolicy = os
  .route({
    method: 'GET',
    path: '/#Action=PutIdentityPolicy',
    description:
      '<p>Adds or updates a sending authorization policy for the specified identity (an email address or a domain).</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Identity: z.string(),
      PolicyName: z.string().min(1).max(64),
      Policy: z.string().min(1),
      Action: z.literal('PutIdentityPolicy'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionPutIdentityPolicy = os
  .route({
    method: 'POST',
    path: '/#Action=PutIdentityPolicy',
    description:
      '<p>Adds or updates a sending authorization policy for the specified identity (an email address or a domain).</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('PutIdentityPolicy'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
