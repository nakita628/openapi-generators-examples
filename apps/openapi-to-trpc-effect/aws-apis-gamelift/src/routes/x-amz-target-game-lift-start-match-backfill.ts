import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartMatchBackfillInputSchema, StartMatchBackfillOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftStartMatchBackfillRouter = t.router({
  postXAmzTargetGameLiftStartMatchBackfill: t.procedure
    .input(Schema.toStandardSchemaV1(StartMatchBackfillInputSchema))
    .output(Schema.toStandardSchemaV1(StartMatchBackfillOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
