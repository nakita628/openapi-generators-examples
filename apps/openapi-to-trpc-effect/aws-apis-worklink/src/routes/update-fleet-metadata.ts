import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateFleetMetadataResponseSchema } from '../components'

const t = initTRPC.create()

export const UpdateFleetMetadataRouter = t.router({
  postUpdateFleetMetadata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FleetArn: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 20, {
              expected: 'a string of at least 20 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({ description: 'The ARN of the fleet.' }),
          DisplayName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description:
                'The fleet name to display. The existing DisplayName is unset if null is passed.',
            }),
          ),
          OptimizeForEndUserLocation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateFleetMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
