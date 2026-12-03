import { os } from '@orpc/server'
import * as v from 'valibot'
import { PolicyNameSchema } from '../components'

export const getActionGetIdentityPolicies = os
  .route({
    method: 'GET',
    path: '/#Action=GetIdentityPolicies',
    description:
      '<p>Returns the requested sending authorization policies for the given identity (an email address or a domain). The policies are returned as a map of policy names to policy contents. You can retrieve a maximum of 20 policies at a time.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Identity: v.string(),
      PolicyNames: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(PolicyNameSchema),
      ),
      Action: v.literal('GetIdentityPolicies'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetIdentityPolicies = os
  .route({
    method: 'POST',
    path: '/#Action=GetIdentityPolicies',
    description:
      '<p>Returns the requested sending authorization policies for the given identity (an email address or a domain). The policies are returned as a map of policy names to policy contents. You can retrieve a maximum of 20 policies at a time.</p> <note> <p>This API is for the identity owner only. If you have not verified the identity, this API will return an error.</p> </note> <p>Sending authorization is a feature that enables an identity owner to authorize other senders to use its identities. For information about using sending authorization, see the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/sending-authorization.html">Amazon SES Developer Guide</a>.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetIdentityPolicies'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
