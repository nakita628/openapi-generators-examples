import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchedBehavioralEventHttpCompletionRequestSchema,
  CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema,
  ExternalBehavioralEventTypeDefinitionEggSchema,
  ExternalBehavioralEventTypeDefinitionSchema,
  OptionInputSchema,
  PropertyPatchSchema,
  PropertySchema,
} from '../components'

export const getEvents202609EventDefinitions = os
  .route({
    method: 'GET',
    path: '/events/2026-09/event-definitions',
    tags: ['Basic'],
    summary: 'List event definitions',
    description:
      'Retrieve a list of event definitions available in your HubSpot account. This endpoint allows you to search and filter event definitions based on various criteria, such as search strings and pagination options. It is useful for managing and understanding the different event types that are tracked within your account.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'after?': type('string'),
      'includeProperties?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'searchString?': type('string'),
      'sortOrder?': type('string'),
    }),
  )
  .output(CollectionResponseWithTotalExternalBehavioralEventTypeDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvents202609EventDefinitions = os
  .route({
    method: 'POST',
    path: '/events/2026-09/event-definitions',
    tags: ['Basic'],
    summary: 'Create',
    description:
      'Create a new behavioral event definition in your HubSpot account. This endpoint allows you to define the structure and properties of a new behavioral event, which can then be used to track specific user actions or behaviors. The request body must include the necessary event details and property definitions.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(ExternalBehavioralEventTypeDefinitionEggSchema)
  .output(ExternalBehavioralEventTypeDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEvents202609EventDefinitionsEventName = os
  .route({
    method: 'GET',
    path: '/events/2026-09/event-definitions/{eventName}',
    tags: ['Basic'],
    summary: 'Retrieve event definition',
    description:
      'Retrieve the definition of a specific behavioral event in your HubSpot account by providing the event name. This endpoint returns detailed information about the event type, including its properties and associations.',
    successDescription: 'successful operation',
  })
  .input(type({ eventName: type('string') }))
  .output(ExternalBehavioralEventTypeDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEvents202609EventDefinitionsEventName = os
  .route({
    method: 'DELETE',
    path: '/events/2026-09/event-definitions/{eventName}',
    tags: ['Basic'],
    summary: 'Delete',
    description:
      "Delete a specific event definition in your HubSpot account using the event's unique name. This operation is useful for removing outdated or incorrect event definitions that are no longer needed.",
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ eventName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEvents202609EventDefinitionsEventName = os
  .route({
    method: 'PATCH',
    path: '/events/2026-09/event-definitions/{eventName}',
    tags: ['Basic'],
    summary: 'Update event definition',
    description:
      'Update the definition of a specific behavioral event in your HubSpot account. This operation allows you to modify the properties and templates associated with the event. The eventName path parameter identifies the event to be updated.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      eventName: type('string'),
      'description?': type('string').describe(
        'A string providing a description of the event type.',
      ),
      'detailTemplate?': type('string').describe(
        'A string specifying the template for the details of the event type.',
      ),
      'headerTemplate?': type('string').describe(
        'A string defining the template for the header of the event type.',
      ),
      'label?': type('string').describe('A string representing the label of the event type.'),
      propertyOrder: type(PropertyPatchSchema)
        .array()
        .describe(
          'An array of PropertyPatch objects that specifies the order of properties for the event type.',
        ),
    }),
  )
  .output(ExternalBehavioralEventTypeDefinitionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvents202609EventDefinitionsEventNameProperty = os
  .route({
    method: 'POST',
    path: '/events/2026-09/event-definitions/{eventName}/property',
    tags: ['Advanced'],
    summary: 'Create Property',
    description:
      'Create a new property for a specified event definition in your HubSpot account. This endpoint allows you to define custom properties associated with a particular event, enhancing the tracking and analysis of behavioral events. The request must include a JSON body with the necessary property details.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      eventName: type('string'),
      'description?': type('string').describe(
        'A string providing additional information about the property.',
      ),
      label: type('string').describe(
        'A string representing the display name of the property. This field is required.',
      ),
      'name?': type('string').describe('A string representing the unique name of the property.'),
      'options?': type(OptionInputSchema)
        .array()
        .describe(
          'An array of OptionInput objects that define the possible values for the property.',
        ),
      type: type('string').describe(
        'A string indicating the data type of the property. This field is required.',
      ),
    }),
  )
  .output(PropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEvents202609EventDefinitionsEventNamePropertyPropertyName = os
  .route({
    method: 'DELETE',
    path: '/events/2026-09/event-definitions/{eventName}/property/{propertyName}',
    tags: ['Basic'],
    summary: 'Delete property',
    description:
      'Delete a specific property from an event definition in your HubSpot account. This operation is useful when you need to remove obsolete or incorrect properties from an event definition. Ensure that the event and property names are accurately specified to avoid unintended deletions.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ eventName: type('string'), propertyName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEvents202609EventDefinitionsEventNamePropertyPropertyName = os
  .route({
    method: 'PATCH',
    path: '/events/2026-09/event-definitions/{eventName}/property/{propertyName}',
    tags: ['Basic'],
    summary: 'Update property',
    description:
      'Update a specific property of a behavioral event definition in your HubSpot account. This operation allows you to modify the details of an existing property associated with a given event. Use this endpoint to keep your event properties up-to-date with the latest information.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      eventName: type('string'),
      propertyName: type('string'),
      'description?': type('string').describe(
        'A string providing additional information about the event property.',
      ),
      'displayOrder?': type('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'hidden?': type('boolean'),
      'label?': type('string').describe(
        'A string representing the display name of the event property.',
      ),
      'options?': type(OptionInputSchema)
        .array()
        .describe(
          'An array of OptionInput objects, each defining a selectable option for the event property.',
        ),
    }),
  )
  .output(PropertySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEvents202609SendBatch = os
  .route({
    method: 'POST',
    path: '/events/2026-09/send/batch',
    tags: ['Batch'],
    summary: 'Batch send events',
    description:
      'Send a batch of behavioral events to the HubSpot API. This endpoint is useful for efficiently processing multiple events in a single request, reducing the number of API calls needed. It is particularly beneficial for applications that need to send a high volume of events quickly. Note that this endpoint is exempt from daily and ten-secondly rate limits.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(BatchedBehavioralEventHttpCompletionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
