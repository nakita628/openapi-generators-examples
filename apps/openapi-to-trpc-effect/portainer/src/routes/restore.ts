import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BackupRestorePayloadSchema } from '../components'

const t = initTRPC.create()

export const restoreRouter = t.router({
  postRestore: t.procedure
    .input(Schema.toStandardSchemaV1(BackupRestorePayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
