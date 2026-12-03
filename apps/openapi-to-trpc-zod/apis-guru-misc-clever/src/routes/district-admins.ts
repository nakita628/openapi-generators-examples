import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DistrictAdminResponseSchema, DistrictAdminsResponseSchema } from '../components'

const t = initTRPC.create()

export const districtAdminsRouter = t.router({
  getDistrictAdmins: t.procedure
    .input(
      z.object({
        starting_after: z.string().exactOptional(),
        ending_before: z.string().exactOptional(),
        show_links: z.string().exactOptional(),
      }),
    )
    .output(DistrictAdminsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictAdminsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DistrictAdminResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
