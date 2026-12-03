import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const raritiesRouter = t.router({
  getRarities: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRaritiesRarity: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ rarity: Schema.String })))
    .output(Schema.toStandardSchemaV1(StringEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
