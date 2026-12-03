import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ComprehendFlywheelArnSchema,
  DatasetFilterSchema,
  ListDatasetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDatasetsRouter = t.router({
  postXAmzTargetComprehend20171127ListDatasets: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          FlywheelArn: v.intersect([
            ComprehendFlywheelArnSchema,
            v.pipe(v.any(), v.description('The Amazon Resource Number (ARN) of the flywheel.')),
          ]),
          Filter: v.intersect([
            DatasetFilterSchema,
            v.pipe(v.any(), v.description('Filters the datasets to be returned in the response.')),
          ]),
        }),
      ),
    )
    .output(ListDatasetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
