import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NodeSchema, ObjectSchema, PetSchema } from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingArrayOfPrimitives: t.procedure.output(v.array(v.string())).query(() => {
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
  getAnythingArrayOfObjects: t.procedure.output(v.array(ObjectSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingPolymorphism: t.procedure
    .output(v.union([v.string(), PetSchema, v.string()]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingRecursive: t.procedure.output(v.array(NodeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAnythingReturnsAsJsonButIsActuallyString: t.procedure
    .output(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
