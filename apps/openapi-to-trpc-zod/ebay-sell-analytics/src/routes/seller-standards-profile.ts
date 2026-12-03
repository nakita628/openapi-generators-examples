import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FindSellerStandardsProfilesResponseSchema, StandardsProfileSchema } from '../components'

const t = initTRPC.create()

export const sellerStandardsProfileRouter = t.router({
  getSellerStandardsProfile: t.procedure
    .output(FindSellerStandardsProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerStandardsProfileProgramCycle: t.procedure
    .input(z.object({ cycle: z.string(), program: z.string() }))
    .output(StandardsProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
