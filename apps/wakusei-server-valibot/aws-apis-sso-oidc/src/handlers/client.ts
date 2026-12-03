import { os } from '@orpc/server'
import * as v from 'valibot'
import { RegisterClientResponseSchema, ScopeSchema } from '../components'

export const postClientRegister = os
  .route({
    method: 'POST',
    path: '/client/register',
    description:
      'Registers a client with IAM Identity Center. This allows clients to initiate device authorization. The output should be persisted for reuse through many authentication requests.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      clientName: v.pipe(v.string(), v.description('The friendly name of the client.')),
      clientType: v.pipe(
        v.string(),
        v.description(
          'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
        ),
      ),
      scopes: v.optional(
        v.pipe(
          v.array(ScopeSchema),
          v.description(
            'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
          ),
        ),
      ),
    }),
  )
  .output(RegisterClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
