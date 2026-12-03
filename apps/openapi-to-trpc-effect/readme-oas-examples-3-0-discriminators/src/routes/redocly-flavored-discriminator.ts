import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BaseVehicleSchema } from '../components'

const t = initTRPC.create()

export const redoclyFlavoredDiscriminatorRouter = t.router({
  patchRedoclyFlavoredDiscriminator: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vehicle: Schema.optionalKey(BaseVehicleSchema),
          some_other_property: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('default-value')),
          ).annotate({
            description:
              'Some other property that should render alongside the discriminated property',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
