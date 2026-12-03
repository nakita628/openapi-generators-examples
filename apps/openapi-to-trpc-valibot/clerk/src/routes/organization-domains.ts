import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OrganizationDomainsSchema } from '../components'

const t = initTRPC.create()

export const organizationDomainsRouter = t.router({
  getOrganizationDomains: t.procedure
    .input(
      v.object({
        organization_id: v.optional(v.string()),
        verified: v.optional(v.picklist(['true', 'false'])),
        enrollment_mode: v.optional(
          v.array(
            v.picklist([
              'manual_invitation',
              'automatic_invitation',
              'automatic_suggestion',
              'enterprise_sso',
              '-manual_invitation',
              '-automatic_invitation',
              '-automatic_suggestion',
              '-enterprise_sso',
            ]),
          ),
        ),
        query: v.optional(v.string()),
        domains: v.optional(v.array(v.string())),
        order_by: v.optional(v.string(), '-created_at'),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
      }),
    )
    .output(OrganizationDomainsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
