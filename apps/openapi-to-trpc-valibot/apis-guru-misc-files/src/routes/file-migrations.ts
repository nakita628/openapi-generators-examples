import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileMigrationEntitySchema } from '../components'

const t = initTRPC.create()

export const fileMigrationsRouter = t.router({
  getFileMigrationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(FileMigrationEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
