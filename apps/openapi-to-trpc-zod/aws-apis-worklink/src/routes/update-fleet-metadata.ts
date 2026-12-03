import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UpdateFleetMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const UpdateFleetMetadataRouter = t.router({
  postUpdateFleetMetadata: t.procedure
    .input(
      z.object({
        FleetArn: z.string().min(20).max(2048).meta({ description: 'The ARN of the fleet.' }),
        DisplayName: z
          .string()
          .max(100)
          .meta({
            description:
              'The fleet name to display. The existing DisplayName is unset if null is passed.',
          })
          .exactOptional(),
        OptimizeForEndUserLocation: z
          .boolean()
          .meta({
            description:
              'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateFleetMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
