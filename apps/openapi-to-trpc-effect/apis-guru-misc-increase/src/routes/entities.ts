import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAnEntityParametersSchema, EntityListSchema, EntitySchema } from '../components'

const t = initTRPC.create()

export const entitiesRouter = t.router({
  getEntities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description:
                'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntityListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntities: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAnEntityParametersSchema))
    .output(Schema.toStandardSchemaV1(EntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEntitiesEntityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.String.annotate({
            description: 'The identifier of the Entity to retrieve.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEntitiesEntityIdSupplementalDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.String.annotate({
            description: 'The identifier of the Entity to retrieve.',
          }),
          file_id: Schema.String.annotate({
            description: 'The identifier of the File containing the document.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
