import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ComprehendFlywheelArnSchema,
  DatasetFilterSchema,
  ListDatasetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127ListDatasetsRouter = t.router({
  postXAmzTargetComprehend20171127ListDatasets: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        FlywheelArn: z
          .intersection(
            ComprehendFlywheelArnSchema,
            z.any().meta({ description: 'The Amazon Resource Number (ARN) of the flywheel.' }),
          )
          .exactOptional(),
        Filter: z
          .intersection(
            DatasetFilterSchema,
            z.any().meta({ description: 'Filters the datasets to be returned in the response.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDatasetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
