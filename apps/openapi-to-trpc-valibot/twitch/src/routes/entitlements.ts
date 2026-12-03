import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetDropsEntitlementsResponseSchema,
  UpdateDropsEntitlementsBodySchema,
  UpdateDropsEntitlementsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const entitlementsRouter = t.router({
  getEntitlementsDrops: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.array(v.string()),
          user_id: v.string(),
          game_id: v.string(),
          fulfillment_status: v.picklist(['CLAIMED', 'FULFILLED']),
          after: v.string(),
          first: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(GetDropsEntitlementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEntitlementsDrops: t.procedure
    .input(UpdateDropsEntitlementsBodySchema)
    .output(UpdateDropsEntitlementsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
