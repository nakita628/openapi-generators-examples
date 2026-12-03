import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BenefitSchema, SuperannuationObjectSchema, SuperannuationsSchema } from '../components'

const t = initTRPC.create()

export const SuperannuationsRouter = t.router({
  getSuperannuations: t.procedure
    .input(z.object({ page: z.int().exactOptional() }))
    .output(SuperannuationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSuperannuations: t.procedure
    .input(BenefitSchema)
    .output(SuperannuationObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuperannuationsSuperannuationID: t.procedure
    .input(z.object({ SuperannuationID: z.uuid() }))
    .output(SuperannuationObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
