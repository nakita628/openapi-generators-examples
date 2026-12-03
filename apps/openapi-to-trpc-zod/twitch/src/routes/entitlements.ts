import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetDropsEntitlementsResponseSchema,
  UpdateDropsEntitlementsBodySchema,
  UpdateDropsEntitlementsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const entitlementsRouter = t.router({
  getEntitlementsDrops: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).exactOptional(),
        user_id: z.string().exactOptional(),
        game_id: z.string().exactOptional(),
        fulfillment_status: z.enum(['CLAIMED', 'FULFILLED']).exactOptional(),
        after: z.string().exactOptional(),
        first: z.int32().exactOptional(),
      }),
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
