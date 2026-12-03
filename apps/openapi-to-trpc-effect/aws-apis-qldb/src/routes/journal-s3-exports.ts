import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListJournalS3ExportsResponseSchema } from '../components'

const t = initTRPC.create()

export const journalS3ExportsRouter = t.router({
  getJournalS3Exports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_results: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          next_token: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z-0-9+\/=]+$/),
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListJournalS3ExportsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
