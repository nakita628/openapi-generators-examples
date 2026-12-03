import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResPrfIdSchema, ResourceProofEditableSchema } from '../components'

const t = initTRPC.create()

export const resourceProofsRouter = t.router({
  getResourceProofsResPrfId: t.procedure
    .input(z.object({ res_prf_id: ResPrfIdSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourceProofsResPrfId: t.procedure
    .input(
      z.object({
        res_prf_id: ResPrfIdSchema,
        template_id: z
          .string()
          .nullable()
          .meta({ description: 'The template ID to associate with the resource proof.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourceProofs: t.procedure.input(ResourceProofEditableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
