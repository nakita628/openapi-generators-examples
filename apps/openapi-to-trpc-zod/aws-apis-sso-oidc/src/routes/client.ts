import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RegisterClientResponseSchema, ScopeSchema } from '../components'

const t = initTRPC.create()

export const clientRouter = t.router({
  postClientRegister: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
