import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RegisterClientResponseSchema, ScopeSchema } from '../components'

const t = initTRPC.create()

export const clientRouter = t.router({
  postClientRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clientName: Schema.String.annotate({ description: 'The friendly name of the client.' }),
          clientType: Schema.String.annotate({
            description:
              'The type of client. The service supports only <code>public</code> as a client type. Anything other than public will be rejected by the service.',
          }),
          scopes: Schema.optionalKey(
            Schema.Array(ScopeSchema).annotate({
              description:
                'The list of scopes that are defined by the client. Upon authorization, this list is used to restrict permissions when granting an access token.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegisterClientResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
