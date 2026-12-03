import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrganizationInvitationsWithPublicOrganizationDataSchema } from '../components'

const t = initTRPC.create()

export const organizationInvitationsRouter = t.router({
  getOrganizationInvitations: t.procedure
    .input(
      z.object({
        order_by: z.string().default('-created_at').exactOptional(),
        status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
        query: z.string().exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(OrganizationInvitationsWithPublicOrganizationDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
