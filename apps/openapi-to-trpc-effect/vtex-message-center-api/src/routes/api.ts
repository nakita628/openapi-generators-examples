import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { _200OKSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiMailServicePvtProvidersEmailProviderDkim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmailProvider: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('help@valdie.co')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(_200OKSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
