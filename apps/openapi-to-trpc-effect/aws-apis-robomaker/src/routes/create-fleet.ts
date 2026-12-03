import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFleetResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const createFleetRouter = t.router({
  postCreateFleet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.isPattern(/[a-zA-Z0-9_\-]*/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'The name of the fleet.' }),
          tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'A map that contains tag keys and tag values that are attached to the fleet.',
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
