import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeParametersResultSchema,
  ParameterStringFilterListSchema,
  ParametersFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeParametersRouter = t.router({
  postXAmzTargetAmazonSSMDescribeParameters: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            ParametersFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'This data type is deprecated. Instead, use <code>ParameterFilters</code>.',
              ),
            ),
          ]),
          ParameterFilters: v.intersect([
            ParameterStringFilterListSchema,
            v.pipe(v.any(), v.description('Filters to limit the request results.')),
          ]),
        }),
      ),
    )
    .output(DescribeParametersResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
