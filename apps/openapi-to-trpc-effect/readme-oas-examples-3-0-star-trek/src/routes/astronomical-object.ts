import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AstronomicalObjectBaseResponseSchema,
  AstronomicalObjectFullResponseSchema,
} from '../components'

const t = initTRPC.create()

export const astronomicalObjectRouter = t.router({
  getAstronomicalObject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ uid: Schema.String, apiKey: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AstronomicalObjectFullResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAstronomicalObjectSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pageNumber: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          apiKey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AstronomicalObjectBaseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAstronomicalObjectSearch: t.procedure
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
    .output(Schema.toStandardSchemaV1(AstronomicalObjectBaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
