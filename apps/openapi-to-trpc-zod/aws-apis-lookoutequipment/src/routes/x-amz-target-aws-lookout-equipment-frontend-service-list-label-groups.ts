import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LabelGroupNameSchema, ListLabelGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        LabelGroupNameBeginsWith: z
          .intersection(
            LabelGroupNameSchema,
            z
              .any()
              .meta({
                description: ' The beginning of the name of the label groups to be listed. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLabelGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
