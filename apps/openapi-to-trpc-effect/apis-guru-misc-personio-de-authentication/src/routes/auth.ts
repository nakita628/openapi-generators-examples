import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AuthenticationTokenResponseSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuth: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ client_id: Schema.String, client_secret: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthenticationTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
