import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OptionOneNoDiscSchema,
  OptionThreeNoDiscSchema,
  OptionTwoNoDiscSchema,
} from '../components'

const t = initTRPC.create()

export const mappingWithDuplicateSchemasRouter = t.router({
  patchMappingWithDuplicateSchemas: t.procedure
    .input(
      v.union([
        v.intersect([
          OptionOneNoDiscSchema,
          v.object({ discrimValue: v.picklist(['oneA', 'oneB', 'oneC']) }),
        ]),
        v.intersect([
          OptionTwoNoDiscSchema,
          v.object({ discrimValue: v.picklist(['twoA', 'twoB']) }),
        ]),
        v.intersect([OptionThreeNoDiscSchema, v.object({ discrimValue: v.literal('three') })]),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
