import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FileMigrationEntitySchema } from '../components'

const t = initTRPC.create()

export const fileMigrationsRouter = t.router({
  getFileMigrationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(FileMigrationEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
