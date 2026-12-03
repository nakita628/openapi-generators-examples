import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FacilitiesIdsResponseSchema } from '../components'

const t = initTRPC.create()

export const idsRouter = t.router({
  getIds: t.procedure
    .input(
      z.object({ type: z.enum(['health', 'cemetery', 'benefits', 'vet_center']).exactOptional() }),
    )
    .output(FacilitiesIdsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
