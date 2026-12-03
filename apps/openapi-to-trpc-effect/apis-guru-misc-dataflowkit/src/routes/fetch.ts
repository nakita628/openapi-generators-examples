import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FetchrequestSchema } from '../components'

const t = initTRPC.create()

export const fetchRouter = t.router({
  postFetch: t.procedure.input(Schema.toStandardSchemaV1(FetchrequestSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
