import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FacilityListSchema, FindFacilitiesIncludeParameterInnerSchema } from '../components'

const t = initTRPC.create()

export const facilitiesRouter = t.router({
  getFacilities: t.procedure
    .input(
      v.object({
        include: v.optional(v.array(FindFacilitiesIncludeParameterInnerSchema)),
        exclude: v.optional(v.array(FindFacilitiesIncludeParameterInnerSchema), ['address']),
      }),
    )
    .output(FacilityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
