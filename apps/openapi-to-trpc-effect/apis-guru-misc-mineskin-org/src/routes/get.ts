import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PartialSkinInfoSchema, SkinInfoSchema } from '../components'

const t = initTRPC.create()

export const getRouter = t.router({
  getGetDelay: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          delay: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          next: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          nextRelative: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGetIdId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number })))
    .output(Schema.toStandardSchemaV1(SkinInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGetListPage: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ page: Schema.Number })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          page: Schema.Struct({
            amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          }),
          skins: Schema.Array(PartialSkinInfoSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGetUuidUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SkinInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
