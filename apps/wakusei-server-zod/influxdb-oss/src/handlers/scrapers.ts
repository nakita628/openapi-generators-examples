import { os } from '@orpc/server'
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

export const getScrapers = os
  .route({
    method: 'GET',
    path: '/scrapers',
    tags: ['Scraper Targets'],
    summary: 'List all scraper targets',
    successDescription: 'All scraper targets',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      orgID: z.string().exactOptional(),
      org: z.string().exactOptional(),
    }),
  )
  .output(ScraperTargetResponsesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScrapers = os
  .route({
    method: 'POST',
    path: '/scrapers',
    tags: ['Scraper Targets'],
    summary: 'Create a scraper target',
    successStatus: 201,
    successDescription: 'Scraper target created',
  })
  .input(ScraperTargetRequestSchema)
  .output(ScraperTargetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScrapersScraperTargetID = os
  .route({
    method: 'GET',
    path: '/scrapers/{scraperTargetID}',
    tags: ['Scraper Targets'],
    summary: 'Retrieve a scraper target',
    successDescription: 'The scraper target',
  })
  .input(z.object({ scraperTargetID: z.string() }))
  .output(ScraperTargetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScrapersScraperTargetID = os
  .route({
    method: 'DELETE',
    path: '/scrapers/{scraperTargetID}',
    tags: ['Scraper Targets'],
    summary: 'Delete a scraper target',
    successStatus: 204,
    successDescription: 'Scraper target deleted',
  })
  .input(z.object({ scraperTargetID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchScrapersScraperTargetID = os
  .route({
    method: 'PATCH',
    path: '/scrapers/{scraperTargetID}',
    tags: ['Scraper Targets'],
    summary: 'Update a scraper target',
    successDescription: 'Scraper target updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScrapersScraperTargetIDLabels = os
  .route({
    method: 'GET',
    path: '/scrapers/{scraperTargetID}/labels',
    tags: ['Scraper Targets'],
    summary: 'List all labels for a scraper target',
    successDescription: 'A list of labels for a scraper target.',
  })
  .input(z.object({ scraperTargetID: z.string() }))
  .output(LabelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScrapersScraperTargetIDLabels = os
  .route({
    method: 'POST',
    path: '/scrapers/{scraperTargetID}/labels',
    tags: ['Scraper Targets'],
    summary: 'Add a label to a scraper target',
    successStatus: 201,
    successDescription: 'The newly added label',
  })
  .input(
    z.object({
      scraperTargetID: z.string(),
      labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
    }),
  )
  .output(LabelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScrapersScraperTargetIDLabelsLabelID = os
  .route({
    method: 'DELETE',
    path: '/scrapers/{scraperTargetID}/labels/{labelID}',
    tags: ['Scraper Targets'],
    summary: 'Delete a label from a scraper target',
    successStatus: 204,
    successDescription: 'Delete has been accepted',
  })
  .input(z.object({ scraperTargetID: z.string(), labelID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScrapersScraperTargetIDMembers = os
  .route({
    method: 'GET',
    path: '/scrapers/{scraperTargetID}/members',
    tags: ['Scraper Targets'],
    summary: 'List all users with member privileges for a scraper target',
    successDescription: 'A list of scraper target members',
  })
  .input(z.object({ scraperTargetID: z.string() }))
  .output(ResourceMembersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScrapersScraperTargetIDMembers = os
  .route({
    method: 'POST',
    path: '/scrapers/{scraperTargetID}/members',
    tags: ['Scraper Targets'],
    summary: 'Add a member to a scraper target',
    successStatus: 201,
    successDescription: 'Member added to scraper targets',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScrapersScraperTargetIDMembersUserID = os
  .route({
    method: 'DELETE',
    path: '/scrapers/{scraperTargetID}/members/{userID}',
    tags: ['Scraper Targets'],
    summary: 'Remove a member from a scraper target',
    successStatus: 204,
    successDescription: 'Member removed',
  })
  .input(z.object({ userID: z.string(), scraperTargetID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScrapersScraperTargetIDOwners = os
  .route({
    method: 'GET',
    path: '/scrapers/{scraperTargetID}/owners',
    tags: ['Scraper Targets'],
    summary: 'List all owners of a scraper target',
    successDescription: 'A list of scraper target owners',
  })
  .input(z.object({ scraperTargetID: z.string() }))
  .output(ResourceOwnersSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postScrapersScraperTargetIDOwners = os
  .route({
    method: 'POST',
    path: '/scrapers/{scraperTargetID}/owners',
    tags: ['Scraper Targets'],
    summary: 'Add an owner to a scraper target',
    successStatus: 201,
    successDescription: 'Scraper target owner added',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteScrapersScraperTargetIDOwnersUserID = os
  .route({
    method: 'DELETE',
    path: '/scrapers/{scraperTargetID}/owners/{userID}',
    tags: ['Scraper Targets'],
    summary: 'Remove an owner from a scraper target',
    successStatus: 204,
    successDescription: 'Owner removed',
  })
  .input(z.object({ userID: z.string(), scraperTargetID: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
