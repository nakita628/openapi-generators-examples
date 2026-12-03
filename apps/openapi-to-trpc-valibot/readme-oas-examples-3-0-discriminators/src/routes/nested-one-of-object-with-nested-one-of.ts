import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CatSchema, DogSchema, Object1Schema, Object2Schema } from '../components'

const t = initTRPC.create()

export const nestedOneOfObjectWithNestedOneOfRouter = t.router({
  patchNestedOneOfObjectWithNestedOneOf: t.procedure
    .input(
      v.partial(
        v.strictObject({
          config: v.union([Object1Schema, Object2Schema, v.union([CatSchema, DogSchema])]),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
