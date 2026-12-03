import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArnSchema, ListSmartHomeAppliancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListSmartHomeAppliancesRouter = t.router({
  postXAmzTargetAlexaForBusinessListSmartHomeAppliances: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        RoomArn: v.intersect([
          ArnSchema,
          v.pipe(v.any(), v.description('The room that the appliances are associated with.')),
        ]),
      }),
    )
    .output(ListSmartHomeAppliancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
