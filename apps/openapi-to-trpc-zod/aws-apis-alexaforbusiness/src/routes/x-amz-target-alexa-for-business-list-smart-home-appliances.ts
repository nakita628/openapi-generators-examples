import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListSmartHomeAppliancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListSmartHomeAppliancesRouter = t.router({
  postXAmzTargetAlexaForBusinessListSmartHomeAppliances: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        RoomArn: z.intersection(
          ArnSchema,
          z.any().meta({ description: 'The room that the appliances are associated with.' }),
        ),
      }),
    )
    .output(ListSmartHomeAppliancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
