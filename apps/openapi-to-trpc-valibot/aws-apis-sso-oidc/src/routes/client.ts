import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RegisterClientResponseSchema, ScopeSchema } from '../components'

const t = initTRPC.create()

export const clientRouter = t.router({
  postClientRegister: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
