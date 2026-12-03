import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListMailboxExportJobsResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListMailboxExportJobsRouter = t.router({
  postXAmzTargetWorkMailServiceListMailboxExportJobs: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        OrganizationId: v.intersect([
          OrganizationIdSchema,
          v.pipe(v.any(), v.description('The organization ID.')),
        ]),
      }),
    )
    .output(ListMailboxExportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
