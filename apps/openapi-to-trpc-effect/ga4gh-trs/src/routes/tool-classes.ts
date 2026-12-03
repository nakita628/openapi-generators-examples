import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ToolClassSchema } from '../components'

const t = initTRPC.create()

export const toolClassesRouter = t.router({
  getToolClasses: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ToolClassSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
