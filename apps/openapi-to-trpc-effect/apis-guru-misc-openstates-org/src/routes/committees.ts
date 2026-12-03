import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CommitteeClassificationSchema,
  CommitteeIncludeSchema,
  CommitteeListSchema,
  CommitteeSchema,
  OrgClassificationSchema,
} from '../components'

const t = initTRPC.create()

export const committeesRouter = t.router({
  getCommittees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jurisdiction: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filter by jurisdiction name or ID.' }),
          ),
          classification: Schema.optionalKey(CommitteeClassificationSchema),
          parent: Schema.optionalKey(
            Schema.String.annotate({ description: 'ocd-organization ID of parent committee.' }),
          ),
          chamber: Schema.optionalKey(
            OrgClassificationSchema.annotate({
              description: 'Chamber of committee, generally upper or lower.',
            }),
          ),
          include: Schema.Array(CommitteeIncludeSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Additional includes for the Committee response.' }),
          apikey: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitteeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteesCommitteeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          committee_id: Schema.String,
          include: Schema.Array(CommitteeIncludeSchema)
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({ description: 'Additional includes for the Committee response.' }),
          apikey: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommitteeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
