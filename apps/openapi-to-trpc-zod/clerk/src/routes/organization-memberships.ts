import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrganizationMembershipsSchema } from '../components'

const t = initTRPC.create()

export const organizationMembershipsRouter = t.router({
  getOrganizationMemberships: t.procedure
    .input(
      z.object({
        order_by: z.string().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(OrganizationMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
