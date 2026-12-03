import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({ business_services: z.array(BusinessServiceSchema) }),
    ),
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
    z.object({
      business_service: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the Business Service.' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'The description of the Business Service.' })
            .exactOptional(),
          point_of_contact: z
            .string()
            .meta({ description: 'The owner of the Business Service.' })
            .exactOptional(),
          team: z
            .object({ id: z.string().meta({ description: 'The Team ID' }).exactOptional() })
            .meta({ description: 'Reference to the team that owns the Business Service.' })
            .exactOptional(),
        })
        .meta({ description: 'The Business Service to be created' })
        .exactOptional(),
    }),
  )
  .output(z.object({ business_service: BusinessServiceSchema }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ business_service: BusinessServiceSchema }))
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
    z.object({
      id: z.string(),
      business_service: z
        .object({
          name: z
            .string()
            .meta({ description: 'The name of the Business Service.' })
            .exactOptional(),
          description: z
            .string()
            .meta({ description: 'The description of the Business Service.' })
            .exactOptional(),
          point_of_contact: z
            .string()
            .meta({ description: 'The owner of the Business Service.' })
            .exactOptional(),
          team: z
            .object({ id: z.string().meta({ description: 'The team ID' }).exactOptional() })
            .meta({ description: 'Reference to the team that owns the Business Service.' })
            .exactOptional(),
        })
        .meta({ description: 'The Business Service to be created' })
        .exactOptional(),
    }),
  )
  .output(z.object({ business_service: BusinessServiceSchema }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ account_is_subscribed: z.boolean() }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(
    z.intersection(
      z.intersection(
        PaginationSchema,
        z.object({ subscribers: z.array(NotificationSubscriberSchema).exactOptional() }),
      ),
      z.object({
        account_id: z
          .string()
          .meta({ description: 'The ID of the account belonging to the subscriber entity' })
          .exactOptional(),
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
    z.object({
      id: z.string(),
      subscribers: z
        .array(NotificationSubscriberSchema)
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    }),
  )
  .output(
    z.object({ subscriptions: z.array(NotificationSubscriptionWithContextSchema).exactOptional() }),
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
    z.object({
      id: z.string(),
      'additional_fields[]': z
        .enum(['services.highest_impacting_priority', 'total_impacted_count'])
        .exactOptional(),
      'ids[]': z.string().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        LiveListResponseSchema,
        z.object({ services: z.array(ImpactSchema).exactOptional() }),
      ),
      z.object({
        additional_fields: z
          .object({ total_impacted_count: z.int().exactOptional() })
          .exactOptional(),
      }),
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
    z.object({
      id: z.string(),
      subscribers: z
        .array(NotificationSubscriberSchema)
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    }),
  )
  .output(
    z.object({
      deleted_count: z.number(),
      unauthorized_count: z.number(),
      non_existent_count: z.number(),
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
  .input(z.object({ 'ids[]': z.string().exactOptional() }))
  .output(
    z.intersection(
      LiveListResponseSchema,
      z.object({ impactors: z.array(ImpactorSchema).exactOptional() }),
    ),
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
    z.object({
      'additional_fields[]': z
        .enum(['services.highest_impacting_priority', 'total_impacted_count'])
        .exactOptional(),
      'ids[]': z.string().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      z.intersection(
        LiveListResponseSchema,
        z.object({ services: z.array(ImpactSchema).exactOptional() }),
      ),
      z.object({
        additional_fields: z
          .object({ total_impacted_count: z.int().exactOptional() })
          .exactOptional(),
      }),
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
    z.object({
      global_threshold: z
        .object({ id: z.string().exactOptional(), order: z.int().exactOptional() })
        .nullable()
        .exactOptional(),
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
    z
      .object({ global_threshold: z.object({ id: z.string().min(1), order: z.number() }) })
      .meta({ description: '' }),
  )
  .output(
    z
      .object({ global_threshold: z.object({ id: z.string(), order: z.number() }) })
      .meta({ description: '' }),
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
