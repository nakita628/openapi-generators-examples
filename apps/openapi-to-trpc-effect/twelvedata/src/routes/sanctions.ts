import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSourceSanctionedEntities200ResponseSchema, SourceEnumSchema } from '../components'

const t = initTRPC.create()

export const sanctionsRouter = t.router({
  getSanctionsSource: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ source: SourceEnumSchema })))
    .output(Schema.toStandardSchemaV1(GetSourceSanctionedEntities200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
