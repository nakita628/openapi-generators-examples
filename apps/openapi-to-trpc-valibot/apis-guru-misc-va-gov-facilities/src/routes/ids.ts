import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FacilitiesIdsResponseSchema } from '../components'

const t = initTRPC.create()

export const idsRouter = t.router({
  getIds: t.procedure
    .input(
      v.partial(v.object({ type: v.picklist(['health', 'cemetery', 'benefits', 'vet_center']) })),
    )
    .output(FacilitiesIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
