import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CapacityCheckPerFacilityListSchema,
  CapacityCheckPerMetroListSchema,
  CapacityInputSchema,
  CapacityListSchema,
} from '../components'

const t = initTRPC.create()

export const capacityRouter = t.router({
  getCapacity: t.procedure.output(Schema.toStandardSchemaV1(CapacityListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCapacity: t.procedure
    .input(Schema.toStandardSchemaV1(CapacityInputSchema))
    .output(Schema.toStandardSchemaV1(CapacityCheckPerFacilityListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCapacityMetros: t.procedure.output(Schema.toStandardSchemaV1(CapacityListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCapacityMetros: t.procedure
    .input(Schema.toStandardSchemaV1(CapacityInputSchema))
    .output(Schema.toStandardSchemaV1(CapacityCheckPerMetroListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
