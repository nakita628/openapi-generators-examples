import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EpisodeSimpleSchema } from '../components'

const t = initTRPC.create()

export const justListenRouter = t.router({
  getJustListen: t.procedure.output(Schema.toStandardSchemaV1(EpisodeSimpleSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
