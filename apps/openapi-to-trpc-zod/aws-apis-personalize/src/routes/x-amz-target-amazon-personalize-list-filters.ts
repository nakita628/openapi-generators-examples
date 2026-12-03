import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArnSchema, ListFiltersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonPersonalizeListFiltersRouter = t.router({
  postXAmzTargetAmazonPersonalizeListFilters: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        datasetGroupArn: z
          .intersection(
            ArnSchema,
            z
              .any()
              .meta({ description: 'The ARN of the dataset group that contains the filters.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFiltersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
