import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExperienceIdSchema, IndexIdSchema, ListEntityPersonasResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceListEntityPersonasRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceListEntityPersonas: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Id: z.intersection(
          ExperienceIdSchema,
          z.any().meta({ description: 'The identifier of your Amazon Kendra experience.' }),
        ),
        IndexId: z.intersection(
          IndexIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the index for your Amazon Kendra experience.',
            }),
        ),
      }),
    )
    .output(ListEntityPersonasResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
