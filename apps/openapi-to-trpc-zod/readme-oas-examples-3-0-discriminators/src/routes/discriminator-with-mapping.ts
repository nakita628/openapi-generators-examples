import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

const t = initTRPC.create()

export const discriminatorWithMappingRouter = t.router({
  patchDiscriminatorWithMapping: t.procedure
    .input(
      z.xor([
        z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('Option One') })),
        z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('Option Two') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
