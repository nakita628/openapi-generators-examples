import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResolutionsSchema } from '../components'

const t = initTRPC.create()

export const resolutionsRouter = t.router({
  getResolutions: t.procedure.output(Schema.toStandardSchemaV1(ResolutionsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
