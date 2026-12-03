import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListGlobalTablesInputSchema, ListGlobalTablesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListGlobalTablesRouter = t.router({
  postXAmzTargetDynamoDB20120810ListGlobalTables: t.procedure
    .input(Schema.toStandardSchemaV1(ListGlobalTablesInputSchema))
    .output(Schema.toStandardSchemaV1(ListGlobalTablesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
