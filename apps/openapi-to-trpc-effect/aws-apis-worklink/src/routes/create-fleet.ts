import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFleetResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const createFleetRouter = t.router({
  postCreateFleet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          FleetName: Schema.String.check(
            Schema.isPattern(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 48, {
              expected: 'a string of at most 48 characters',
            }),
          ).annotate({ description: 'A unique name for the fleet.' }),
          DisplayName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({ description: 'The fleet name to display.' }),
          ),
          OptimizeForEndUserLocation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
            }),
          ),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description: ' The tags to add to the resource. A tag is a key-value pair.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateFleetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
