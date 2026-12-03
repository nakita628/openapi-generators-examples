import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LinkCollectionSchema } from '../components'

const t = initTRPC.create()

export const TemplatesRouter = t.router({
  getTemplates: t.procedure.output(Schema.toStandardSchemaV1(LinkCollectionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
