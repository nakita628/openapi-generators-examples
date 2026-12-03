import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BaseVehicleSchema } from '../components'

const t = initTRPC.create()

export const redoclyFlavoredDiscriminatorRouter = t.router({
  patchRedoclyFlavoredDiscriminator: t.procedure
    .input(
      v.object({
        vehicle: v.optional(BaseVehicleSchema),
        some_other_property: v.pipe(
          v.optional(v.string(), 'default-value'),
          v.description(
            'Some other property that should render alongside the discriminated property',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
