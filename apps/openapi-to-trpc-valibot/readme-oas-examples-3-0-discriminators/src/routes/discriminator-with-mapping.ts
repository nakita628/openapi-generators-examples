import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../components'

const t = initTRPC.create()

export const discriminatorWithMappingRouter = t.router({
  patchDiscriminatorWithMapping: t.procedure
    .input(
      v.union([
        v.intersect([OptionOneNoDiscSchema, v.object({ discrim: v.literal('Option One') })]),
        v.intersect([OptionTwoNoDiscSchema, v.object({ discrim: v.literal('Option Two') })]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
