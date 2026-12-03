import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRelationalDatabaseLogStreamsRequestSchema,
  GetRelationalDatabaseLogStreamsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetRelationalDatabaseLogStreamsRouter = t.router({
  postXAmzTargetLightsail20161128GetRelationalDatabaseLogStreams: t.procedure
    .input(Schema.toStandardSchemaV1(GetRelationalDatabaseLogStreamsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRelationalDatabaseLogStreamsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
