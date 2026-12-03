import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListMailDomainsResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListMailDomainsRouter = t.router({
  postXAmzTargetWorkMailServiceListMailDomains: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z.any().meta({ description: 'The WorkMail organization for which to list domains.' }),
        ),
      }),
    )
    .output(ListMailDomainsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
