import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NodeSchema, ObjectSchema, PetSchema } from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingArrayOfPrimitives: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingObject: t.procedure
    .input(ObjectSchema)
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingMarkdown: t.procedure.output(ObjectSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingArrayOfObjects: t.procedure.output(z.array(ObjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingPolymorphism: t.procedure
    .output(z.xor([z.string(), PetSchema, z.string()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingRecursive: t.procedure.output(z.array(NodeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingReturnsAsJsonButIsActuallyString: t.procedure.output(z.uuid()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
