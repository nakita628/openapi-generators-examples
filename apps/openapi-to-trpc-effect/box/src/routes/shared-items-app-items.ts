import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AppItemSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsAppItemsRouter = t.router({
  getSharedItemsAppItems: t.procedure.output(Schema.toStandardSchemaV1(AppItemSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
