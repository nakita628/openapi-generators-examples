import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { IPBlocklistResponseSchema } from '../components'

const t = initTRPC.create()

export const ipBlocklistRouter = t.router({
  getIpBlocklist: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.String,
          'vpn-lookup': Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IPBlocklistResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
