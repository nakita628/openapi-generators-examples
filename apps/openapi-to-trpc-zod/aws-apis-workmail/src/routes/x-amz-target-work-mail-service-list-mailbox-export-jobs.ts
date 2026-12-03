import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListMailboxExportJobsResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListMailboxExportJobsRouter = t.router({
  postXAmzTargetWorkMailServiceListMailboxExportJobs: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z.any().meta({ description: 'The organization ID.' }),
        ),
      }),
    )
    .output(ListMailboxExportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
