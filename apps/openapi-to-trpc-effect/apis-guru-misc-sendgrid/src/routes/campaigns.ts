import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CampaignRequestSchema, CampaignResponseSchema } from '../components'

const t = initTRPC.create()

export const campaignsRouter = t.router({
  getCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ result: Schema.optionalKey(Schema.Array(CampaignResponseSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaigns: t.procedure
    .input(Schema.toStandardSchemaV1(CampaignRequestSchema))
    .output(Schema.toStandardSchemaV1(CampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaign_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categories: Schema.optionalKey(Schema.Array(Schema.String)),
          custom_unsubscribe_url: Schema.optionalKey(Schema.String),
          html_content: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ip_pool: Schema.optionalKey(Schema.String),
          list_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          plain_content: Schema.optionalKey(Schema.String),
          segment_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          sender_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(Schema.String),
          subject: Schema.optionalKey(Schema.String),
          suppression_group_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          title: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaign_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.Number.check(Schema.isInt()),
          categories: Schema.Array(Schema.String).annotate({
            description: 'The categories you want to tag on this campaign.',
          }),
          html_content: Schema.String.annotate({
            description: 'The HTML content of this campaign.',
          }),
          plain_content: Schema.String.annotate({
            description: 'The plain content of this campaign.',
          }),
          subject: Schema.String.annotate({ description: 'The subject line for your campaign.' }),
          title: Schema.String.annotate({ description: 'The title of the campaign.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCampaignsCampaignIdSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaign_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          send_at: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCampaignIdSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.Number.check(Schema.isInt()),
          send_at: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The unix timestamp for the date and time you would like your campaign to be sent out.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'The campaign ID.' }),
          send_at: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The date time you scheduled your campaign to be sent.',
          }),
          status: Schema.Literal('Scheduled').annotate({
            description: 'The status of your campaign.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCampaignsCampaignIdSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaign_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCampaignsCampaignIdSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.Number.check(Schema.isInt()),
          send_at: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({ description: 'The campaign ID' }),
          send_at: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The unix timestamp to send the campaign.',
          }),
          status: Schema.String.annotate({ description: 'The status of the schedule.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCampaignIdSchedulesNow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ campaign_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          status: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCampaignsCampaignIdSchedulesTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaign_id: Schema.Number.check(Schema.isInt()),
          to: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({ description: 'The email address that should receive the test campaign.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ to: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
