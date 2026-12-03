import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DatasetNameSchema, ListDatasetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceListDatasetsRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListDatasets: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          DatasetNameBeginsWith: v.intersect([
            DatasetNameSchema,
            v.pipe(
              v.any(),
              v.description('The beginning of the name of the datasets to be listed. '),
            ),
          ]),
        }),
      ),
    )
    .output(ListDatasetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
