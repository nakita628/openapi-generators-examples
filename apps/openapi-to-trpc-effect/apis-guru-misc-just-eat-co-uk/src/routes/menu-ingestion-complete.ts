import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MenuIngestionCompleteSchema } from '../components'

const t = initTRPC.create()

export const menuIngestionCompleteRouter = t.router({
  postMenuIngestionComplete: t.procedure
    .input(Schema.toStandardSchemaV1(MenuIngestionCompleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
