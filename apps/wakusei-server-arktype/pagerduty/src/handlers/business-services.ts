import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BusinessServiceSchema,
  ImpactSchema,
  ImpactorSchema,
  LiveListResponseSchema,
  NotificationSubscriberSchema,
  NotificationSubscriptionWithContextSchema,
  PaginationSchema,
} from '../components'

export const getBusinessServices = os
  .route({
    method: 'GET',
    path: '/business_services',
    tags: ['Business Services'],
    summary: 'List Business Services',
    description:
      'List existing Business Services.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'A paginated array of services.',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type(PaginationSchema).and(type({ business_services: type(BusinessServiceSchema).array() })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessServices = os
  .route({
    method: 'POST',
    path: '/business_services',
    tags: ['Business Services'],
    summary: 'Create a Business Service',
    description:
      'Create a new Business Service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nThere is a limit of 5,000 business services per account. If the limit is reached, the API will respond with an error.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
    successDescription: 'The Business Service that was created.',
  })
  .input(
    type({
      'business_service?': type({
        'name?': type('string').describe('The name of the Business Service.'),
        'description?': type('string').describe('The description of the Business Service.'),
        'point_of_contact?': type('string').describe('The owner of the Business Service.'),
        'team?': type({ 'id?': type('string').describe('The Team ID') }).describe(
          'Reference to the team that owns the Business Service.',
        ),
      }).describe('The Business Service to be created'),
    }),
  )
  .output(type({ business_service: BusinessServiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessServicesId = os
  .route({
    method: 'GET',
    path: '/business_services/{id}',
    tags: ['Business Services'],
    summary: 'Get a Business Service',
    description:
      'Get details about an existing Business Service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.read`\n',
    successDescription: 'The service business requested.',
  })
  .input(type({ id: type('string') }))
  .output(type({ business_service: BusinessServiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBusinessServicesId = os
  .route({
    method: 'PUT',
    path: '/business_services/{id}',
    tags: ['Business Services'],
    summary: 'Update a Business Service',
    description:
      'Update an existing Business Service. NOTE that this endpoint also accepts the PATCH verb.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n',
    successDescription: 'The Business Service that was updated.',
  })
  .input(
    type({
      id: type('string'),
      'business_service?': type({
        'name?': type('string').describe('The name of the Business Service.'),
        'description?': type('string').describe('The description of the Business Service.'),
        'point_of_contact?': type('string').describe('The owner of the Business Service.'),
        'team?': type({ 'id?': type('string').describe('The team ID') }).describe(
          'Reference to the team that owns the Business Service.',
        ),
      }).describe('The Business Service to be created'),
    }),
  )
  .output(type({ business_service: BusinessServiceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessServicesId = os
  .route({
    method: 'DELETE',
    path: '/business_services/{id}',
    tags: ['Business Services'],
    summary: 'Delete a Business Service',
    description:
      "Delete an existing Business Service.\n\nOnce the service is deleted, it will not be accessible from the web UI and new incidents won't be able to be created for this service.\n\nBusiness services model capabilities that span multiple technical services and that may be owned by several different teams.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#business-services)\n\nScoped OAuth requires: `services.write`\n",
    successStatus: 204,
    successDescription: 'The Business Service was deleted successfully.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessServicesIdAccountSubscription = os
  .route({
    method: 'POST',
    path: '/business_services/{id}/account_subscription',
    tags: ['Business Services'],
    summary: 'Create Business Service Account Subscription',
    description:
      'Subscribe your Account to a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
  })
  .input(type({ id: type('string') }))
  .output(type({ account_is_subscribed: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessServicesIdAccountSubscription = os
  .route({
    method: 'DELETE',
    path: '/business_services/{id}/account_subscription',
    tags: ['Business Services'],
    summary: 'Delete Business Service Account Subscription',
    description:
      'Unsubscribe your Account from a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
    successStatus: 204,
    successDescription: 'The account was unsubscribed successfully.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessServicesIdSubscribers = os
  .route({
    method: 'GET',
    path: '/business_services/{id}/subscribers',
    tags: ['Business Services'],
    summary: 'List Business Service Subscribers',
    description:
      'Retrieve a list of Notification Subscribers on the Business Service.\n\n<!-- theme: warning -->\n> Users must be added through `POST /business_services/{id}/subscribers` to be returned from this endpoint.\nScoped OAuth requires: `subscribers.read`\n',
  })
  .input(type({ id: type('string') }))
  .output(
    type(
      type(PaginationSchema).and(
        type({ 'subscribers?': type(NotificationSubscriberSchema).array() }),
      ),
    ).and(
      type({
        'account_id?': type('string').describe(
          'The ID of the account belonging to the subscriber entity',
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessServicesIdSubscribers = os
  .route({
    method: 'POST',
    path: '/business_services/{id}/subscribers',
    tags: ['Business Services'],
    summary: 'Create Business Service Subscribers',
    description:
      'Subscribe the given entities to the given Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
  })
  .input(
    type({
      id: type('string'),
      subscribers: type(type(NotificationSubscriberSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(type({ 'subscriptions?': type(NotificationSubscriptionWithContextSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessServicesIdSupportingServicesImpacts = os
  .route({
    method: 'GET',
    path: '/business_services/{id}/supporting_services/impacts',
    tags: ['Business Services'],
    summary:
      'List the supporting Business Services for the given Business Service Id, sorted by impacted status.',
    description:
      'Retrieve of Business Services that support the given Business Service sorted by highest Impact with `status` included.\nThis endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific set of Business Services, use the `ids[]` parameter on the `/business_services/impacts` endpoint.\nScoped OAuth requires: `services.read`\n',
  })
  .input(
    type({
      id: type('string'),
      'additional_fields[]?': type(
        "'services.highest_impacting_priority' | 'total_impacted_count'",
      ),
      'ids[]?': type('string'),
    }),
  )
  .output(
    type(type(LiveListResponseSchema).and(type({ 'services?': type(ImpactSchema).array() }))).and(
      type({ 'additional_fields?': type({ 'total_impacted_count?': 'number.integer' }) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessServicesIdUnsubscribe = os
  .route({
    method: 'POST',
    path: '/business_services/{id}/unsubscribe',
    tags: ['Business Services'],
    summary: 'Remove Business Service Subscribers',
    description:
      'Unsubscribes the matching Subscribers from a Business Service.\n\nScoped OAuth requires: `subscribers.write`\n',
  })
  .input(
    type({
      id: type('string'),
      subscribers: type(type(NotificationSubscriberSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(
    type({ deleted_count: 'number', unauthorized_count: 'number', non_existent_count: 'number' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessServicesImpactors = os
  .route({
    method: 'GET',
    path: '/business_services/impactors',
    tags: ['Business Services'],
    summary: 'List Impactors affecting Business Services',
    description:
      'Retrieve a list of Impactors for the top-level Business Services on the account. Impactors are currently limited to Incidents.\n\nThis endpoint does not return an exhaustive list of Impactors but rather provides access to the highest priority Impactors for the Business Services in question up to the limit of 200.\n\nTo get Impactors for a specific set of Business Services, use the `ids[]` parameter.\n\nThe returned Impactors are sorted first by priority and secondarily by their creation date.\nScoped OAuth requires: `services.read`\n',
  })
  .input(type({ 'ids[]?': type('string') }))
  .output(type(LiveListResponseSchema).and(type({ 'impactors?': type(ImpactorSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessServicesImpacts = os
  .route({
    method: 'GET',
    path: '/business_services/impacts',
    tags: ['Business Services'],
    summary: 'List Business Services sorted by impacted status',
    description:
      'Retrieve a list top-level Business Services sorted by highest Impact with `status` included.\nWhen called without the `ids[]` parameter, this endpoint does not return an exhaustive list of Business Services but rather provides access to the most impacted up to the limit of 200.\n\nThe returned Business Services are sorted first by Impact, secondarily by most recently impacted, and finally by name.\n\nTo get impact information about a specific set of Business Services, use the `ids[]` parameter.\nScoped OAuth requires: `services.read`\n',
  })
  .input(
    type({
      'additional_fields[]?': type(
        "'services.highest_impacting_priority' | 'total_impacted_count'",
      ),
      'ids[]?': type('string'),
    }),
  )
  .output(
    type(type(LiveListResponseSchema).and(type({ 'services?': type(ImpactSchema).array() }))).and(
      type({ 'additional_fields?': type({ 'total_impacted_count?': 'number.integer' }) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessServicesPriorityThresholds = os
  .route({
    method: 'GET',
    path: '/business_services/priority_thresholds',
    tags: ['Business Services'],
    summary:
      'Get the global priority threshold for a Business Service to be considered impacted by an Incident',
    description:
      'Retrieves the priority threshold information for an account.  Currently, there is a `global_threshold` that can be set for the account.  Incidents that have a priority meeting or exceeding this threshold will be considered impacting on any Business Service that depends on the Service to which the Incident belongs.\nScoped OAuth requires: `services.read`\n',
  })
  .output(
    type({
      'global_threshold?': type(type({ 'id?': 'string', 'order?': 'number.integer' })).or('null'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBusinessServicesPriorityThresholds = os
  .route({
    method: 'PUT',
    path: '/business_services/priority_thresholds',
    tags: ['Business Services'],
    summary: 'Set the Account-level priority threshold for Business Service impact.',
    description:
      'Set the Account-level priority threshold for Business Service.\nScoped OAuth requires: `services.write`\n',
  })
  .input(
    type({
      global_threshold: type({
        id: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        order: 'number',
      }),
    }).describe(''),
  )
  .output(type({ global_threshold: type({ id: 'string', order: 'number' }) }).describe(''))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessServicesPriorityThresholds = os
  .route({
    method: 'DELETE',
    path: '/business_services/priority_thresholds',
    tags: ['Business Services'],
    summary: 'Deletes the account-level priority threshold for Business Service impact',
    description:
      'Clears the Priority Threshold for the account.  If the priority threshold is cleared, any Incident with a Priority set will be able to impact Business Services.\nScoped OAuth requires: `services.write`\n',
    successStatus: 204,
    successDescription: 'The Priority Threshold for the account was successfully cleared.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
