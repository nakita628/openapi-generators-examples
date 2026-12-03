import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeParametersResultSchema,
  ParameterStringFilterListSchema,
  ParametersFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeParametersRouter = t.router({
  postXAmzTargetAmazonSSMDescribeParameters: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ParametersFilterListSchema,
            z
              .any()
              .meta({
                description:
                  'This data type is deprecated. Instead, use <code>ParameterFilters</code>.',
              }),
          )
          .exactOptional(),
        ParameterFilters: z
          .intersection(
            ParameterStringFilterListSchema,
            z.any().meta({ description: 'Filters to limit the request results.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeParametersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
