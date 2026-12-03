import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSourceSanctionedEntities200ResponseSchema, SourceEnumSchema } from '../components'

const t = initTRPC.create()

export const sanctionsRouter = t.router({
  getSanctionsSource: t.procedure
    .input(v.object({ source: SourceEnumSchema }))
    .output(GetSourceSanctionedEntities200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
