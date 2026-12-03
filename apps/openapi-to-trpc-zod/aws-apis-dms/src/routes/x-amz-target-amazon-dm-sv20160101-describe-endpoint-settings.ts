import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeEndpointSettingsResponseSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DescribeEndpointSettingsRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DescribeEndpointSettings: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        EngineName: z.intersection(
          StringSchema,
          z
            .any()
            .meta({ description: 'The databse engine used for your source or target endpoint.' }),
        ),
      }),
    )
    .output(DescribeEndpointSettingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
