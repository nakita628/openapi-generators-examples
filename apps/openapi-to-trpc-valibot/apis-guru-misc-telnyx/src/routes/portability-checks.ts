import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PortabilityCheckDetailsSchema } from '../components'

const t = initTRPC.create()

export const portabilityChecksRouter = t.router({
  postPortabilityChecks: t.procedure
    .input(
      v.partial(
        v.object({
          phone_numbers: v.pipe(
            v.array(v.string()),
            v.description('The list of +E.164 formatted phone numbers to check for portability'),
            v.metadata({ examples: [['+13035550000', '+13035550001', '+13035550002']] }),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: v.array(PortabilityCheckDetailsSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
