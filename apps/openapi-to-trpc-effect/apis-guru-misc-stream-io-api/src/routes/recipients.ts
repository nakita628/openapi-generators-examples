import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { QueryRecipientsResponseSchema } from '../components'

const t = initTRPC.create()

export const recipientsRouter = t.router({
  getRecipients: t.procedure
    .output(Schema.toStandardSchemaV1(QueryRecipientsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
