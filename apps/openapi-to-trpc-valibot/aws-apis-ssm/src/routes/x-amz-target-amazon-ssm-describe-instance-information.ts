import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeInstanceInformationResultSchema,
  InstanceInformationFilterListSchema,
  InstanceInformationStringFilterListSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMDescribeInstanceInformationRouter = t.router({
  postXAmzTargetAmazonSSMDescribeInstanceInformation: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          InstanceInformationFilterList: v.intersect([
            InstanceInformationFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                "<p>This is a legacy method. We recommend that you don't use this method. Instead, use the <code>Filters</code> data type. <code>Filters</code> enables you to return node information by filtering based on tags applied to managed nodes.</p> <note> <p>Attempting to use <code>InstanceInformationFilterList</code> and <code>Filters</code> leads to an exception error. </p> </note>",
              ),
            ),
          ]),
          Filters: v.intersect([
            InstanceInformationStringFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                "One or more filters. Use a filter to return a more specific list of managed nodes. You can filter based on tags applied to your managed nodes. Tag filters can't be combined with other filter types. Use this <code>Filters</code> data type instead of <code>InstanceInformationFilterList</code>, which is deprecated.",
              ),
            ),
          ]),
        }),
      ),
    )
    .output(DescribeInstanceInformationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
