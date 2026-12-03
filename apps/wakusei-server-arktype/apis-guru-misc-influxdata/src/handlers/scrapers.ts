import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'name?': type('string'),
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'orgID?': type('string'),
      'org?': type('string'),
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
  .input(type({ scraperTargetID: type('string') }))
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
  .input(type({ scraperTargetID: type('string') }))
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
    type({
      scraperTargetID: type('string'),
      'allowInsecure?': type('boolean').describe('Skip TLS verification on endpoint.'),
      'bucketID?': type('string').describe('The ID of the bucket to write to.'),
      'name?': type('string').describe('The name of the scraper target.'),
      'orgID?': type('string').describe('The organization ID.'),
      'type?': type("'prometheus'").describe('The type of the metrics to be parsed.'),
      'url?': type('string').describe('The URL of the metrics endpoint.'),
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
  .input(type({ scraperTargetID: type('string') }))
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
  .input(type({ scraperTargetID: type('string'), 'labelID?': type('string') }))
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
  .input(type({ scraperTargetID: type('string'), labelID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScrapersScraperTargetIDMembers = os
  .route({
    method: 'GET',
    path: '/scrapers/{scraperTargetID}/members',
    tags: ['Scraper Targets'],
    summary: 'List all users with member privileges for a scraper target',
    successDescription: 'A list of scraper target members',
  })
  .input(type({ scraperTargetID: type('string') }))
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
  .input(type({ scraperTargetID: type('string'), id: type('string'), 'name?': type('string') }))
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
  .input(type({ userID: type('string'), scraperTargetID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScrapersScraperTargetIDOwners = os
  .route({
    method: 'GET',
    path: '/scrapers/{scraperTargetID}/owners',
    tags: ['Scraper Targets'],
    summary: 'List all owners of a scraper target',
    successDescription: 'A list of scraper target owners',
  })
  .input(type({ scraperTargetID: type('string') }))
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
  .input(type({ scraperTargetID: type('string'), id: type('string'), 'name?': type('string') }))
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
  .input(type({ userID: type('string'), scraperTargetID: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
