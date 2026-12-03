import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDataAttributeRequestSchema,
  DataAttributeListSchema,
  DataAttributeSchema,
} from '../components'

const t = initTRPC.create()

export const dataAttributesRouter = t.router({
  getDataAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.optionalKey(Schema.Literals(['contact', 'company'])),
          include_archived: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataAttributeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDataAttributeRequestSchema))
    .output(Schema.toStandardSchemaV1(DataAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataAttributesDataAttributeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_attribute_id: Schema.Number.check(Schema.isInt()),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the attribute is to be archived or not.',
              jsonSchemaExamples: [false],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The readable description you see in the UI for the attribute.',
              jsonSchemaExamples: ['My Data Attribute Description'],
            }),
          ),
          messenger_writable: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Can this attribute be updated by the Messenger',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DataAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
