import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttributeSchema } from '../components'

const t = initTRPC.create()

export const attributesRouter = t.router({
  getAttributesComputed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          all: Schema.optionalKey(Schema.Boolean),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          deviceId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          groupId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          refresh: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AttributeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesComputed: t.procedure
    .input(Schema.toStandardSchemaV1(AttributeSchema))
    .output(Schema.toStandardSchemaV1(AttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttributesComputedId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          attribute: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          expression: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'String|Number|Boolean' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttributesComputedId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
