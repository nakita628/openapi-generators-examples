import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDropsEntitlementsResponseSchema,
  UpdateDropsEntitlementsBodySchema,
  UpdateDropsEntitlementsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const entitlementsRouter = t.router({
  getEntitlementsDrops: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          user_id: Schema.optionalKey(Schema.String),
          game_id: Schema.optionalKey(Schema.String),
          fulfillment_status: Schema.optionalKey(Schema.Literals(['CLAIMED', 'FULFILLED'])),
          after: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDropsEntitlementsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEntitlementsDrops: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDropsEntitlementsBodySchema))
    .output(Schema.toStandardSchemaV1(UpdateDropsEntitlementsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
