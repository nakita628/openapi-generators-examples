import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LabelGroupNameSchema, ListLabelGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroups: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          LabelGroupNameBeginsWith: v.intersect([
            LabelGroupNameSchema,
            v.pipe(
              v.any(),
              v.description(' The beginning of the name of the label groups to be listed. '),
            ),
          ]),
        }),
      ),
    )
    .output(ListLabelGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
