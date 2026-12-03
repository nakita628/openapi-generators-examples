import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendMigrationDataSchema } from '../components'

const t = initTRPC.create()

export const vmSendMigrationRouter = t.router({
  putVmSendMigration: t.procedure
    .input(Schema.toStandardSchemaV1(SendMigrationDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
