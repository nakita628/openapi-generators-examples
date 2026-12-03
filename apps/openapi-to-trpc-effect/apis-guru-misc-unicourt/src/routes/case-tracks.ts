import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CaseTrackListResponseSchema } from '../components'

const t = initTRPC.create()

export const caseTracksRouter = t.router({
  getCaseTracks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          lastFetchDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.makeFilter((input) => [...input].length === 25, {
                expected: 'a string of 25 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['2022-03-08T10:17:56+00:00'] }),
          ),
          lastFetchDateWithUpdates: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.makeFilter((input) => [...input].length === 25, {
                expected: 'a string of 25 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['2022-03-08T10:17:56+00:00'] }),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseTrackListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
