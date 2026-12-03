import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FindSellerStandardsProfilesResponseSchema, StandardsProfileSchema } from '../components'

const t = initTRPC.create()

export const sellerStandardsProfileRouter = t.router({
  getSellerStandardsProfile: t.procedure
    .output(FindSellerStandardsProfilesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSellerStandardsProfileProgramCycle: t.procedure
    .input(v.object({ cycle: v.string(), program: v.string() }))
    .output(StandardsProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
