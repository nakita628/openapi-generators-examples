import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NodeSchema, ObjectSchema, PetSchema } from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingArrayOfPrimitives: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingObject: t.procedure
    .input(Schema.toStandardSchemaV1(ObjectSchema))
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingMarkdown: t.procedure.output(Schema.toStandardSchemaV1(ObjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingArrayOfObjects: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ObjectSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingPolymorphism: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Union([Schema.String, PetSchema, Schema.String])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingRecursive: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(NodeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingReturnsAsJsonButIsActuallyString: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
