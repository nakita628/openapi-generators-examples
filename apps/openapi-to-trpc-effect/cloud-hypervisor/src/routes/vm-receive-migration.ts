import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReceiveMigrationDataSchema } from '../components'

const t = initTRPC.create()

export const vmReceiveMigrationRouter = t.router({
  putVmReceiveMigration: t.procedure
    .input(Schema.toStandardSchemaV1(ReceiveMigrationDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
