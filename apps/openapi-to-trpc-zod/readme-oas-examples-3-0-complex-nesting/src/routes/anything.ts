import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ArrayOfFlatObjectsSchema, FlatObjectSchema, ObjectOfEverythingSchema } from '../components'

const t = initTRPC.create()

export const anythingRouter = t.router({
  putAnythingTopLevelArray: t.procedure
    .input(z.array(ObjectOfEverythingSchema))
    .output(z.array(ObjectOfEverythingSchema))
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
      z.object({
        nestedObject_1: FlatObjectSchema.exactOptional(),
        nestedObject_2: FlatObjectSchema.exactOptional(),
        nestedObject_3: FlatObjectSchema.exactOptional(),
      }),
    )
    .output(z.object({ nestedObject: FlatObjectSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
