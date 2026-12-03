import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetSourceSanctionedEntities200ResponseSchema, SourceEnumSchema } from '../components'

const t = initTRPC.create()

export const sanctionsRouter = t.router({
  getSanctionsSource: t.procedure
    .input(z.object({ source: SourceEnumSchema }))
    .output(GetSourceSanctionedEntities200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
