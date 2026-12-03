import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SREMemorySchema } from '../components'

const t = initTRPC.create()

export const sreAgentRouter = t.router({
  getSreAgentMemories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          service_id: Schema.optionalKey(Schema.String),
          incident_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.Literals(['runbook', 'service_profile', 'incident_playbook']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ memories: Schema.Array(SREMemorySchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSreAgentMemoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          memory: Schema.Struct({
            content: Schema.String.annotate({ description: 'The content of the SRE memory.' }),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ memory: SREMemorySchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSreAgentMemoriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
