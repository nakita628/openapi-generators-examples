import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ScraperTargetRequestSchema,
  ScraperTargetResponseSchema,
  ScraperTargetResponsesSchema,
} from '../components'

const t = initTRPC.create()

export const scrapersRouter = t.router({
  getScrapers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          orgID: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScraperTargetResponsesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapers: t.procedure
    .input(Schema.toStandardSchemaV1(ScraperTargetRequestSchema))
    .output(Schema.toStandardSchemaV1(ScraperTargetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapersScraperTargetID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScraperTargetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapersScraperTargetID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScrapersScraperTargetID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scraperTargetID: Schema.String,
          allowInsecure: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Skip TLS verification on endpoint.' }),
          bucketID: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the bucket to write to.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the scraper target.' }),
          ),
          orgID: Schema.optionalKey(
            Schema.String.annotate({ description: 'The organization ID.' }),
          ),
          type: Schema.optionalKey(
            Schema.Literal('prometheus').annotate({
              description: 'The type of the metrics to be parsed.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL of the metrics endpoint.',
              jsonSchemaExamples: ['http://localhost:9090/metrics'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScraperTargetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapersScraperTargetIDLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })))
    .output(Schema.toStandardSchemaV1(LabelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapersScraperTargetIDLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scraperTargetID: Schema.String,
          labelID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapersScraperTargetIDLabelsLabelID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ scraperTargetID: Schema.String, labelID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapersScraperTargetIDMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceMembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapersScraperTargetIDMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scraperTargetID: Schema.String,
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapersScraperTargetIDMembersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userID: Schema.String, scraperTargetID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapersScraperTargetIDOwners: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scraperTargetID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceOwnersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapersScraperTargetIDOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scraperTargetID: Schema.String,
          id: Schema.String,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceOwnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapersScraperTargetIDOwnersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ userID: Schema.String, scraperTargetID: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
