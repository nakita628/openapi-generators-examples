import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OrganizationMembershipsSchema } from '../components'

const t = initTRPC.create()

export const organizationMembershipsRouter = t.router({
  getOrganizationMemberships: t.procedure
    .input(
      v.object({
        order_by: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(OrganizationMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
