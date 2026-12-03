import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BaseVehicleSchema } from '../components'

const t = initTRPC.create()

export const redoclyFlavoredDiscriminatorRouter = t.router({
  patchRedoclyFlavoredDiscriminator: t.procedure
    .input(
      z.object({
        vehicle: BaseVehicleSchema.exactOptional(),
        some_other_property: z
          .string()
          .default('default-value')
          .meta({
            description:
              'Some other property that should render alongside the discriminated property',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
