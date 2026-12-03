import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CatNoDiscSchema, DogNoDiscSchema } from '../components'

const t = initTRPC.create()

export const oneofAllofTopLevelDiscRouter = t.router({
  patchOneofAllofTopLevelDisc: t.procedure
    .input(
      z.xor([
        z.intersection(CatNoDiscSchema, z.object({ pet_type: z.literal('CatNoDisc') })),
        z.intersection(DogNoDiscSchema, z.object({ pet_type: z.literal('DogNoDisc') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
