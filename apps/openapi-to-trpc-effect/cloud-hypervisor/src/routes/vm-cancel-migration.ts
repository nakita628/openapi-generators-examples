import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const vmCancelMigrationRouter = t.router({
  putVmCancelMigration: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
