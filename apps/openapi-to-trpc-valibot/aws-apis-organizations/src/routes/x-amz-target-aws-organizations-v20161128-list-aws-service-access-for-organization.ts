import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAWSServiceAccessForOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganizationRouter =
  t.router({
    postXAmzTargetAWSOrganizationsV20161128ListAWSServiceAccessForOrganization: t.procedure
      .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
      .output(ListAWSServiceAccessForOrganizationResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
