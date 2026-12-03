import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DistrictAdminResponseSchema, DistrictAdminsResponseSchema } from '../components'

const t = initTRPC.create()

export const districtAdminsRouter = t.router({
  getDistrictAdmins: t.procedure
    .input(
      v.partial(
        v.object({ starting_after: v.string(), ending_before: v.string(), show_links: v.string() }),
      ),
    )
    .output(DistrictAdminsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDistrictAdminsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DistrictAdminResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
