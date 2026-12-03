import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        DirectoryId: type('string'),
        MailingListId: type('string'),
        'email?': type('string'),
        'firstName?': type('string'),
        'lastName?': type('string'),
        'unsubscribed?': type('boolean'),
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
    .input(type({ surveyId: type('string') }))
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
    .input(type({ DistributionId: type('string'), surveyId: type('string') }))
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
    .input(type({ SubscriptionId: type('string') }))
    .output(EventSubscriptionsResponseSchema),
  getSurveyDefinitionsSurveyId: oc
    .route({
      method: 'GET',
      path: '/survey-definitions/{SurveyId}',
      summary: 'Get survey',
      description: 'Gets a single Qualtrics survey speficied by its ID',
      successDescription: 'Survey data',
    })
    .input(type({ SurveyId: type('string') }))
    .output(SurveyResponseSchema),
}
