import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAWSServiceAccessForOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationRouter =
  t.router({
    postXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganization: t.procedure
      .input(
        z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
      )
      .output(ListAWSServiceAccessForOrganizationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
