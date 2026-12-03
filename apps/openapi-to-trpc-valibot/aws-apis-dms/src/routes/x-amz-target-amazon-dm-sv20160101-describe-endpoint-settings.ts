import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeEndpointSettingsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEndpointSettingsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEndpointSettings: t.procedure
    .input(
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        EngineName: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The databse engine used for your source or target endpoint.'),
          ),
        ]),
      }),
    )
    .output(DescribeEndpointSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
