import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListBackupsInputSchema, ListBackupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810ListBackupsRouter = t.router({
  postXAmzTargetDynamoDB20120810ListBackups: t.procedure
    .input(Schema.toStandardSchemaV1(ListBackupsInputSchema))
    .output(Schema.toStandardSchemaV1(ListBackupsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
