import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ArrayOfFlatObjectsSchema, FlatObjectSchema, ObjectOfEverythingSchema } from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  putAnythingTopLevelArray: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(ObjectOfEverythingSchema)))
    .output(Schema.toStandardSchemaV1(Schema.Array(ObjectOfEverythingSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingTopLevelArray: t.procedure
    .input(Schema.toStandardSchemaV1(ArrayOfFlatObjectsSchema))
    .output(Schema.toStandardSchemaV1(ArrayOfFlatObjectsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingTopLevelObjectSimple: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nestedObject_1: Schema.optionalKey(FlatObjectSchema),
          nestedObject_2: Schema.optionalKey(FlatObjectSchema),
          nestedObject_3: Schema.optionalKey(FlatObjectSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ nestedObject: Schema.optionalKey(FlatObjectSchema) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
