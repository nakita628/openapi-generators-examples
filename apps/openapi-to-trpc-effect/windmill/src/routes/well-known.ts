import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JwksResponseSchema } from '../components'

const t = initTRPC.create()

export const wellKnownRouter = t.router({
  getWellKnownJwksJson: t.procedure
    .output(Schema.toStandardSchemaV1(JwksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
