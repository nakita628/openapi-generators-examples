import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FacilityListSchema, FindFacilitiesIncludeParameterInnerSchema } from '../components'

const t = initTRPC.create()

export const facilitiesRouter = t.router({
  getFacilities: t.procedure
    .input(
      z.object({
        include: z.array(FindFacilitiesIncludeParameterInnerSchema).exactOptional(),
        exclude: z
          .array(FindFacilitiesIncludeParameterInnerSchema)
          .default(['address'])
          .exactOptional(),
      }),
    )
    .output(FacilityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
