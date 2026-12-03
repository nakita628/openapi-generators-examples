import { os } from '@orpc/server'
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

export const getScrapers = os
  .route({
    method: 'GET',
    path: '/scrapers',
    tags: ['Scraper Targets'],
    summary: 'List all scraper targets',
    successDescription: 'All scraper targets',
  })
  .input(
    v.object({
      name: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      orgID: v.optional(v.string()),
      org: v.optional(v.string()),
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
  .input(v.object({ scraperTargetID: v.string() }))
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
  .input(v.object({ scraperTargetID: v.string() }))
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
    v.object({
      scraperTargetID: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('The name of the scraper target.'))),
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
      orgID: v.optional(v.pipe(v.string(), v.description('The organization ID.'))),
      bucketID: v.optional(v.pipe(v.string(), v.description('The ID of the bucket to write to.'))),
      allowInsecure: v.optional(
        v.pipe(v.optional(v.boolean(), false), v.description('Skip TLS verification on endpoint.')),
      ),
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
  .input(v.object({ scraperTargetID: v.string() }))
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
    v.object({
      scraperTargetID: v.string(),
      labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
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
  .input(v.object({ scraperTargetID: v.string(), labelID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScrapersScraperTargetIDMembers = os
  .route({
    method: 'GET',
    path: '/scrapers/{scraperTargetID}/members',
    tags: ['Scraper Targets'],
    summary: 'List all users with member privileges for a scraper target',
    successDescription: 'A list of scraper target members',
  })
  .input(v.object({ scraperTargetID: v.string() }))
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
    v.object({
      scraperTargetID: v.string(),
      id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
      name: v.optional(
        v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
      ),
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
  .input(v.object({ userID: v.string(), scraperTargetID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScrapersScraperTargetIDOwners = os
  .route({
    method: 'GET',
    path: '/scrapers/{scraperTargetID}/owners',
    tags: ['Scraper Targets'],
    summary: 'List all owners of a scraper target',
    successDescription: 'A list of scraper target owners',
  })
  .input(v.object({ scraperTargetID: v.string() }))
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
    v.object({
      scraperTargetID: v.string(),
      id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
      name: v.optional(
        v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
      ),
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
  .input(v.object({ userID: v.string(), scraperTargetID: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
