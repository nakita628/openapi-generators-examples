import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MicrosoftGraphComplianceSchema } from '../components'

const t = initTRPC.create()

export const complianceRouter = t.router({
  getCompliance: t.procedure
    .input(
      v.partial(
        v.object({
          $select: v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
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
