import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetContentClassificationLabelsResponseSchema } from '../components'

const t = initTRPC.create()

export const contentClassificationLabelsRouter = t.router({
  getContentClassificationLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ locale: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(GetContentClassificationLabelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
