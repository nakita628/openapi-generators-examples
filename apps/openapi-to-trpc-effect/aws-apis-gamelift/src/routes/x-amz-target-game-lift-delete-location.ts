import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLocationInputSchema, DeleteLocationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDeleteLocationRouter = t.router({
  postXAmzTargetGameLiftDeleteLocation: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLocationInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteLocationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
