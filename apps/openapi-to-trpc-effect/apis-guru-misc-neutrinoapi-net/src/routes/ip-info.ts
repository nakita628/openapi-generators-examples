import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { IPInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const ipInfoRouter = t.router({
  getIpInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.String,
          'reverse-lookup': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPInfoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
