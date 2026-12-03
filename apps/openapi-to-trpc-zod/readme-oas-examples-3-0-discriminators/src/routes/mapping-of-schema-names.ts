import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

const t = initTRPC.create()

export const mappingOfSchemaNamesRouter = t.router({
  patchMappingOfSchemaNames: t.procedure
    .input(
      z.xor([
        z.intersection(OptionOneNoDiscSchema, z.object({ discrim: z.literal('OptionOneNoDisc') })),
        z.intersection(OptionTwoNoDiscSchema, z.object({ discrim: z.literal('OptionTwoNoDisc') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
