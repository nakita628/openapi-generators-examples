import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StateSchema } from '../components'

const t = initTRPC.create()

export const jsonRouter = t.router({
  getJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(StateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
