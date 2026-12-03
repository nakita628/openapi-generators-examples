import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CatNoDiscSchema, DogNoDiscSchema } from '../components'

const t = initTRPC.create()

export const oneofAllofTopLevelDiscRouter = t.router({
  patchOneofAllofTopLevelDisc: t.procedure
    .input(
      v.union([
        v.intersect([CatNoDiscSchema, v.object({ pet_type: v.literal('CatNoDisc') })]),
        v.intersect([DogNoDiscSchema, v.object({ pet_type: v.literal('DogNoDisc') })]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
