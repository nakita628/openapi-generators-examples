import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetInsightSummariesResultSchema, InsightStateSchema } from '../components'

const t = initTRPC.create()

export const InsightSummariesRouter = t.router({
  postInsightSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          States: Schema.optionalKey(
            Schema.Array(InsightStateSchema)
              .check(Schema.isMinLength(0), Schema.isMaxLength(1))
              .annotate({ description: 'The list of insight states. ' }),
          ),
          GroupARN: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 400, {
                expected: 'a string of at most 400 characters',
              }),
            ).annotate({
              description:
                "The Amazon Resource Name (ARN) of the group. Required if the GroupName isn't provided.",
            }),
          ),
          GroupName: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32, {
                expected: 'a string of at most 32 characters',
              }),
            ).annotate({
              description: "The name of the group. Required if the GroupARN isn't provided.",
            }),
          ),
          StartTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              "The beginning of the time frame in which the insights started. The start time can't be more than 30 days old.",
          }),
          EndTime: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              "The end of the time frame in which the insights ended. The end time can't be more than 30 days old.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetInsightSummariesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
