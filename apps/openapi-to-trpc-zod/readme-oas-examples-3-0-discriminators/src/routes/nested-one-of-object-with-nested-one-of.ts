import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CatSchema, DogSchema, Object1Schema, Object2Schema } from '../components'

const t = initTRPC.create()

export const nestedOneOfObjectWithNestedOneOfRouter = t.router({
  patchNestedOneOfObjectWithNestedOneOf: t.procedure
    .input(
      z.strictObject({
        config: z
          .xor([Object1Schema, Object2Schema, z.xor([CatSchema, DogSchema])])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
