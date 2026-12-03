import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({ name: v.string(), id: v.array(v.string()), orgID: v.string(), org: v.string() }),
      ),
    )
    .output(ScraperTargetResponsesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapers: t.procedure
    .input(ScraperTargetRequestSchema)
    .output(ScraperTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapersScraperTargetID: t.procedure
    .input(v.object({ scraperTargetID: v.string() }))
    .output(ScraperTargetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapersScraperTargetID: t.procedure
    .input(v.object({ scraperTargetID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScrapersScraperTargetID: t.procedure
    .input(
      v.object({
        scraperTargetID: v.string(),
        allowInsecure: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Skip TLS verification on endpoint.'),
        ),
        bucketID: v.optional(
          v.pipe(v.string(), v.description('The ID of the bucket to write to.')),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the scraper target.'))),
        orgID: v.optional(v.pipe(v.string(), v.description('The organization ID.'))),
        type: v.optional(
          v.pipe(v.literal('prometheus'), v.description('The type of the metrics to be parsed.')),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The URL of the metrics endpoint.'),
            v.metadata({ examples: ['http://localhost:9090/metrics'] }),
          ),
        ),
      }),
    )
    .output(ScraperTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapersScraperTargetIDLabels: t.procedure
    .input(v.object({ scraperTargetID: v.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapersScraperTargetIDLabels: t.procedure
    .input(v.object({ scraperTargetID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapersScraperTargetIDLabelsLabelID: t.procedure
    .input(v.object({ scraperTargetID: v.string(), labelID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapersScraperTargetIDMembers: t.procedure
    .input(v.object({ scraperTargetID: v.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapersScraperTargetIDMembers: t.procedure
    .input(v.object({ scraperTargetID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapersScraperTargetIDMembersUserID: t.procedure
    .input(v.object({ userID: v.string(), scraperTargetID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapersScraperTargetIDOwners: t.procedure
    .input(v.object({ scraperTargetID: v.string() }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapersScraperTargetIDOwners: t.procedure
    .input(v.object({ scraperTargetID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapersScraperTargetIDOwnersUserID: t.procedure
    .input(v.object({ userID: v.string(), scraperTargetID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
