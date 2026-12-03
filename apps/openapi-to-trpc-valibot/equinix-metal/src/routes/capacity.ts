import { initTRPC, TRPCError } from '@trpc/server'
import {
  CapacityCheckPerFacilityListSchema,
  CapacityCheckPerMetroListSchema,
  CapacityInputSchema,
  CapacityListSchema,
} from '../components'

const t = initTRPC.create()

export const capacityRouter = t.router({
  getCapacity: t.procedure.output(CapacityListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCapacity: t.procedure
    .input(CapacityInputSchema)
    .output(CapacityCheckPerFacilityListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCapacityMetros: t.procedure.output(CapacityListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCapacityMetros: t.procedure
    .input(CapacityInputSchema)
    .output(CapacityCheckPerMetroListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
