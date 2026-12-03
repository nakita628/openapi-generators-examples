import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.object({ business_services: v.array(BusinessServiceSchema) }),
    ]),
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
    v.partial(
      v.object({
        business_service: v.pipe(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the Business Service.')),
              description: v.pipe(
                v.string(),
                v.description('The description of the Business Service.'),
              ),
              point_of_contact: v.pipe(
                v.string(),
                v.description('The owner of the Business Service.'),
              ),
              team: v.pipe(
                v.partial(v.object({ id: v.pipe(v.string(), v.description('The Team ID')) })),
                v.description('Reference to the team that owns the Business Service.'),
              ),
            }),
          ),
          v.description('The Business Service to be created'),
        ),
      }),
    ),
  )
  .output(v.object({ business_service: BusinessServiceSchema }))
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ business_service: BusinessServiceSchema }))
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
    v.object({
      id: v.string(),
      business_service: v.optional(
        v.pipe(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the Business Service.')),
              description: v.pipe(
                v.string(),
                v.description('The description of the Business Service.'),
              ),
              point_of_contact: v.pipe(
                v.string(),
                v.description('The owner of the Business Service.'),
              ),
              team: v.pipe(
                v.partial(v.object({ id: v.pipe(v.string(), v.description('The team ID')) })),
                v.description('Reference to the team that owns the Business Service.'),
              ),
            }),
          ),
          v.description('The Business Service to be created'),
        ),
      ),
    }),
  )
  .output(v.object({ business_service: BusinessServiceSchema }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ account_is_subscribed: v.boolean() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(
    v.intersect([
      PaginationSchema,
      v.partial(v.object({ subscribers: v.array(NotificationSubscriberSchema) })),
      v.partial(
        v.object({
          account_id: v.pipe(
            v.string(),
            v.description('The ID of the account belonging to the subscriber entity'),
          ),
        }),
      ),
    ]),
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
    v.object({
      id: v.string(),
      subscribers: v.pipe(
        v.array(NotificationSubscriberSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  )
  .output(
    v.partial(v.object({ subscriptions: v.array(NotificationSubscriptionWithContextSchema) })),
  )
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
    v.object({
      id: v.string(),
      'additional_fields[]': v.optional(
        v.picklist(['services.highest_impacting_priority', 'total_impacted_count']),
      ),
      'ids[]': v.optional(v.string()),
    }),
  )
  .output(
    v.intersect([
      LiveListResponseSchema,
      v.partial(v.object({ services: v.array(ImpactSchema) })),
      v.partial(
        v.object({
          additional_fields: v.partial(
            v.object({ total_impacted_count: v.pipe(v.number(), v.integer()) }),
          ),
        }),
      ),
    ]),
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
    v.object({
      id: v.string(),
      subscribers: v.pipe(
        v.array(NotificationSubscriberSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  )
  .output(
    v.object({
      deleted_count: v.number(),
      unauthorized_count: v.number(),
      non_existent_count: v.number(),
    }),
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
  .input(v.object({ 'ids[]': v.optional(v.string()) }))
  .output(
    v.intersect([
      LiveListResponseSchema,
      v.partial(v.object({ impactors: v.array(ImpactorSchema) })),
    ]),
  )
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
    v.object({
      'additional_fields[]': v.optional(
        v.picklist(['services.highest_impacting_priority', 'total_impacted_count']),
      ),
      'ids[]': v.optional(v.string()),
    }),
  )
  .output(
    v.intersect([
      LiveListResponseSchema,
      v.partial(v.object({ services: v.array(ImpactSchema) })),
      v.partial(
        v.object({
          additional_fields: v.partial(
            v.object({ total_impacted_count: v.pipe(v.number(), v.integer()) }),
          ),
        }),
      ),
    ]),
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
    v.partial(
      v.object({
        global_threshold: v.nullable(
          v.partial(v.object({ id: v.string(), order: v.pipe(v.number(), v.integer()) })),
        ),
      }),
    ),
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
    v.pipe(
      v.object({
        global_threshold: v.object({
          id: v.pipe(v.string(), v.minCodePoints(1)),
          order: v.number(),
        }),
      }),
      v.description(''),
    ),
  )
  .output(
    v.pipe(
      v.object({ global_threshold: v.object({ id: v.string(), order: v.number() }) }),
      v.description(''),
    ),
  )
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
