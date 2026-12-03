import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NewTopicSchema } from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminTopics: t.procedure.input(Schema.toStandardSchemaV1(NewTopicSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
