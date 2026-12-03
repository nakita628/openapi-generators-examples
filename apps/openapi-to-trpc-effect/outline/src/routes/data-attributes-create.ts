import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DataAttributeDataTypeSchema,
  DataAttributeOptionsSchema,
  DataAttributeSchema,
  PolicySchema,
} from '../components'

const t = initTRPC.create()

export const dataAttributesCreateRouter = t.router({
  postDataAttributesCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of the data attribute.',
            jsonSchemaExamples: ['Status'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description of the data attribute.',
              jsonSchemaExamples: ['The current status of the document.'],
            }),
          ),
          dataType: DataAttributeDataTypeSchema,
          options: Schema.optionalKey(DataAttributeOptionsSchema),
          pinned: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description: 'Whether the data attribute is pinned to the top of document.',
          }),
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
