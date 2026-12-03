import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        name: z.string().exactOptional(),
        id: z.array(z.string()).exactOptional(),
        orgID: z.string().exactOptional(),
        org: z.string().exactOptional(),
      }),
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
    .input(z.object({ scraperTargetID: z.string() }))
    .output(ScraperTargetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapersScraperTargetID: t.procedure
    .input(z.object({ scraperTargetID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScrapersScraperTargetID: t.procedure
    .input(
      z.object({
        scraperTargetID: z.string(),
        name: z.string().meta({ description: 'The name of the scraper target.' }).exactOptional(),
        type: z
          .literal('prometheus')
          .meta({ description: 'The type of the metrics to be parsed.' })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'The URL of the metrics endpoint.',
            examples: ['http://localhost:9090/metrics'],
          })
          .exactOptional(),
        orgID: z.string().meta({ description: 'The organization ID.' }).exactOptional(),
        bucketID: z
          .string()
          .meta({ description: 'The ID of the bucket to write to.' })
          .exactOptional(),
        allowInsecure: z
          .boolean()
          .default(false)
          .meta({ description: 'Skip TLS verification on endpoint.' })
          .exactOptional(),
      }),
    )
    .output(ScraperTargetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapersScraperTargetIDLabels: t.procedure
    .input(z.object({ scraperTargetID: z.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapersScraperTargetIDLabels: t.procedure
    .input(
      z.object({
        scraperTargetID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapersScraperTargetIDLabelsLabelID: t.procedure
    .input(z.object({ scraperTargetID: z.string(), labelID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapersScraperTargetIDMembers: t.procedure
    .input(z.object({ scraperTargetID: z.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapersScraperTargetIDMembers: t.procedure
    .input(
      z.object({
        scraperTargetID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapersScraperTargetIDMembersUserID: t.procedure
    .input(z.object({ userID: z.string(), scraperTargetID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapersScraperTargetIDOwners: t.procedure
    .input(z.object({ scraperTargetID: z.string() }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScrapersScraperTargetIDOwners: t.procedure
    .input(
      z.object({
        scraperTargetID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScrapersScraperTargetIDOwnersUserID: t.procedure
    .input(z.object({ userID: z.string(), scraperTargetID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
