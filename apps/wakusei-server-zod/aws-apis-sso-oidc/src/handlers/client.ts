import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      clientName: z.string().meta({ description: 'The friendly name of the client.' }),
      clientType: z
        .string()
        .meta({
          description:
            'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
        }),
      scopes: z
        .array(ScopeSchema)
        .meta({
          description:
            'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
        })
        .exactOptional(),
    }),
  )
  .output(RegisterClientResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
