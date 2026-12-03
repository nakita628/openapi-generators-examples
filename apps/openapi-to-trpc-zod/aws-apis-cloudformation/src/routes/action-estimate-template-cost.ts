import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionEstimateTemplateCostRouter = t.router({
  getActionEstimateTemplateCost: t.procedure
    .input(
      z.object({
        TemplateBody: z.string().min(1).exactOptional(),
        TemplateURL: z.string().min(1).max(1024).exactOptional(),
        Parameters: z.array(ParameterSchema).exactOptional(),
        Action: z.literal('EstimateTemplateCost'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEstimateTemplateCost: t.procedure
    .input(
      z.object({ Action: z.literal('EstimateTemplateCost'), Version: z.literal('2010-05-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
