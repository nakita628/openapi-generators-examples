import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImportTableInputSchema, ImportTableOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ImportTableRouter = t.router({
  postXAmzTargetDynamoDB20120810ImportTable: t.procedure
    .input(Schema.toStandardSchemaV1(ImportTableInputSchema))
    .output(Schema.toStandardSchemaV1(ImportTableOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
