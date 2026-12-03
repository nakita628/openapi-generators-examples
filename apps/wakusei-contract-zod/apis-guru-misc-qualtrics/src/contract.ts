import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateDistributionLinksSchema,
  DistributionsResponseSchema,
  EventSubscriptionsResponseSchema,
  RetrieveDistributionLinksResponseSchema,
  SubscribeToEventBodySchema,
  SurveyResponseSchema,
} from './components'

export const contract = {
  postDirectoriesDirectoryIdMailinglistsMailingListIdContacts: oc
    .route({
      method: 'POST',
      path: '/directories/{DirectoryId}/mailinglists/{MailingListId}/contacts',
      summary: 'Create contact in mailing list',
      description: 'Creates a contact in a given mailing list',
      successDescription: 'OK - Contact created',
    })
    .input(
      z.object({
        DirectoryId: z.string(),
        MailingListId: z.string(),
        email: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        unsubscribed: z.boolean().exactOptional(),
      }),
    ),
  getDistributions: oc
    .route({
      method: 'GET',
      path: '/distributions',
      summary: 'Get distributions for survey',
      description: 'Gets all distributions for a given survey',
      successDescription: 'Distributions',
    })
    .input(z.object({ surveyId: z.string() }))
    .output(DistributionsResponseSchema),
  postDistributions: oc
    .route({
      method: 'POST',
      path: '/distributions',
      summary: 'Generate distribution links',
      description: 'Geneates links for individual distribution',
    })
    .input(CreateDistributionLinksSchema),
  getDistributionsDistributionIdLinks: oc
    .route({
      method: 'GET',
      path: '/distributions/{DistributionId}/links',
      summary: 'Retrieve distribution links',
      description: 'Retrieves all the individual links for a given distribution',
      successDescription: 'Generated list of links',
    })
    .input(z.object({ DistributionId: z.string(), surveyId: z.string() }))
    .output(RetrieveDistributionLinksResponseSchema),
  postEventsubscriptions: oc
    .route({
      method: 'POST',
      path: '/eventsubscriptions/',
      summary: 'Triggers when a response is submitted to a qualtrics survey',
      description: 'Subscribe to response event',
      successDescription: 'OK - web hook registered',
    })
    .input(SubscribeToEventBodySchema)
    .output(EventSubscriptionsResponseSchema),
  deleteEventsubscriptions: oc
    .route({
      method: 'DELETE',
      path: '/eventsubscriptions/',
      summary: 'Remove subscription to response event',
      description: 'Remove event subscription',
    })
    .input(SubscribeToEventBodySchema)
    .output(EventSubscriptionsResponseSchema),
  getEventsubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/eventsubscriptions/{SubscriptionId}',
      summary: 'Get event subscriptions',
      description: 'Get event subscriptions',
      successDescription: 'Event subscriptions',
    })
    .input(z.object({ SubscriptionId: z.string() }))
    .output(EventSubscriptionsResponseSchema),
  getSurveyDefinitionsSurveyId: oc
    .route({
      method: 'GET',
      path: '/survey-definitions/{SurveyId}',
      summary: 'Get survey',
      description: 'Gets a single Qualtrics survey speficied by its ID',
      successDescription: 'Survey data',
    })
    .input(z.object({ SurveyId: z.string() }))
    .output(SurveyResponseSchema),
}
