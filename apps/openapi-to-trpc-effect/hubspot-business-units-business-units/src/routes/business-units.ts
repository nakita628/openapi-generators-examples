import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CollectionResponsePublicBusinessUnitNoPagingSchema } from '../components'

const t = initTRPC.create()

export const businessUnitsRouter = t.router({
  getBusinessUnitsPublic202609BusinessUnitsUserUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          name: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
          properties: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicBusinessUnitNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
