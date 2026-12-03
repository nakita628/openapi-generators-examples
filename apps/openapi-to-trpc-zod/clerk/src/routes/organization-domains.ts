import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OrganizationDomainsSchema } from '../components'

const t = initTRPC.create()

export const organizationDomainsRouter = t.router({
  getOrganizationDomains: t.procedure
    .input(
      z.object({
        organization_id: z.string().exactOptional(),
        verified: z.enum(['true', 'false']).exactOptional(),
        enrollment_mode: z
          .array(
            z.enum([
              'manual_invitation',
              'automatic_invitation',
              'automatic_suggestion',
              'enterprise_sso',
              '-manual_invitation',
              '-automatic_invitation',
              '-automatic_suggestion',
              '-enterprise_sso',
            ]),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        domains: z.array(z.string()).exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(500).default(10).exactOptional(),
      }),
    )
    .output(OrganizationDomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
