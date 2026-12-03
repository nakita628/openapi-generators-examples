import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

const t = initTRPC.create()

export const discriminatorWithNoMappingRouter = t.router({
  patchDiscriminatorWithNoMapping: t.procedure
    .input(
      v.union([
        v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('OptionOneNoDisc') })]),
        v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('OptionTwoNoDisc') })]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
