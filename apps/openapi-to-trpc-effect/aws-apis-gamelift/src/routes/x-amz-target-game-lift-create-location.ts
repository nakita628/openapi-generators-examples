import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateLocationInputSchema, CreateLocationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateLocationRouter = t.router({
  postXAmzTargetGameLiftCreateLocation: t.procedure
    .input(Schema.toStandardSchemaV1(CreateLocationInputSchema))
    .output(Schema.toStandardSchemaV1(CreateLocationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
