import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FolderSchema } from '../components'

const t = initTRPC.create()

export const InboxRouter = t.router({
  getInbox: t.procedure.output(Schema.toStandardSchemaV1(FolderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
