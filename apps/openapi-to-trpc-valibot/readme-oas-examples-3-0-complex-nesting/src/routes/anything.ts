import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ArrayOfFlatObjectsSchema, FlatObjectSchema, ObjectOfEverythingSchema } from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  putAnythingTopLevelArray: t.procedure
    .input(v.array(ObjectOfEverythingSchema))
    .output(v.array(ObjectOfEverythingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingTopLevelArray: t.procedure
    .input(ArrayOfFlatObjectsSchema)
    .output(ArrayOfFlatObjectsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAnythingTopLevelObjectSimple: t.procedure
    .input(
      v.partial(
        v.object({
          nestedObject_1: FlatObjectSchema,
          nestedObject_2: FlatObjectSchema,
          nestedObject_3: FlatObjectSchema,
        }),
      ),
    )
    .output(v.partial(v.object({ nestedObject: FlatObjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
