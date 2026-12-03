import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateAccountStatesSchema, ListCreateAccountStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListCreateAccountStatusRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListCreateAccountStatus: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          States: v.intersect([
            CreateAccountStatesSchema,
            v.pipe(
              v.any(),
              v.description(
                "A list of one or more states that you want included in the response. If this parameter isn't present, all requests are included in the response.",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListCreateAccountStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
