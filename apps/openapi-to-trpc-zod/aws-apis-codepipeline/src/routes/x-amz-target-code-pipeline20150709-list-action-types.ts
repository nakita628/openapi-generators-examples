import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AWSRegionNameSchema, ActionOwnerSchema, ListActionTypesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListActionTypesRouter = t.router({
  postXAmzTargetCodePipeline20150709ListActionTypes: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        actionOwnerFilter: z
          .intersection(
            ActionOwnerSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the list of action types to those created by a specified entity.',
              }),
          )
          .exactOptional(),
        regionFilter: z
          .intersection(
            AWSRegionNameSchema,
            z.any().meta({ description: 'The Region to filter on for the list of action types.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListActionTypesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
