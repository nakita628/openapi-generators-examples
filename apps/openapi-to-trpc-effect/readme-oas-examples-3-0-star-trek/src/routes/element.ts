import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ElementBaseResponseSchema, ElementFullResponseSchema } from '../components'

const t = initTRPC.create()

export const elementRouter = t.router({
  getElement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ElementFullResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getElementSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          apiKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ElementBaseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postElementSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sort: Schema.optionalKey(Schema.String),
          apiKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ElementBaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
