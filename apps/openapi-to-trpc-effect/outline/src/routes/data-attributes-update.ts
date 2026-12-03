import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DataAttributeOptionsSchema, DataAttributeSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const dataAttributesUpdateRouter = t.router({
  postDataAttributesUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Unique identifier for the data attribute.',
          }),
          name: Schema.String.annotate({
            description: 'Name of the data attribute.',
            jsonSchemaExamples: ['Status'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description of the data attribute.' }),
          ),
          options: Schema.optionalKey(DataAttributeOptionsSchema),
          pinned: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the data attribute is pinned to the top of document.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(DataAttributeSchema),
          policies: Schema.optionalKey(Schema.Array(PolicySchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
