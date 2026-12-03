import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PortabilityCheckDetailsSchema } from '../components'

const t = initTRPC.create()

export const portabilityChecksRouter = t.router({
  postPortabilityChecks: t.procedure
    .input(
      z.object({
        phone_numbers: z
          .array(z.string())
          .meta({
            description: 'The list of +E.164 formatted phone numbers to check for portability',
            examples: [['+13035550000', '+13035550001', '+13035550002']],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(PortabilityCheckDetailsSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
