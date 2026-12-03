import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OptionOneNoDiscSchema,
  OptionThreeNoDiscSchema,
  OptionTwoNoDiscSchema,
} from '../components'

const t = initTRPC.create()

export const mappingWithDuplicateSchemasRouter = t.router({
  patchMappingWithDuplicateSchemas: t.procedure
    .input(
      z.xor([
        z.intersection(
          OptionOneNoDiscSchema,
          z.object({ discrimValue: z.enum(['oneA', 'oneB', 'oneC']) }),
        ),
        z.intersection(OptionTwoNoDiscSchema, z.object({ discrimValue: z.enum(['twoA', 'twoB']) })),
        z.intersection(OptionThreeNoDiscSchema, z.object({ discrimValue: z.literal('three') })),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
