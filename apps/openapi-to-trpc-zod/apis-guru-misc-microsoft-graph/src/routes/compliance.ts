import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MicrosoftGraphComplianceSchema } from '../components'

const t = initTRPC.create()

export const complianceRouter = t.router({
  getCompliance: t.procedure
    .input(
      z.object({
        $select: z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphComplianceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompliance: t.procedure
    .input(MicrosoftGraphComplianceSchema)
    .output(MicrosoftGraphComplianceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
