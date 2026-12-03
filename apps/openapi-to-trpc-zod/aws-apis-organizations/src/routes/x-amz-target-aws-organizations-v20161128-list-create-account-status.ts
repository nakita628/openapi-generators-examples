import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateAccountStatesSchema, ListCreateAccountStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatus: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        States: z
          .intersection(
            CreateAccountStatesSchema,
            z
              .any()
              .meta({
                description:
                  "A list of one or more states that you want included in the response. If this parameter isn't present, all requests are included in the response.",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCreateAccountStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
