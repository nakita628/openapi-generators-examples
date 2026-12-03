import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SerprequestSchema } from '../components'

const t = initTRPC.create()

export const serpRouter = t.router({
  postSerp: t.procedure
    .input(Schema.toStandardSchemaV1(SerprequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
