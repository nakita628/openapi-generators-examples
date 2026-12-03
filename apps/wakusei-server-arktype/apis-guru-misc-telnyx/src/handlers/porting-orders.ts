import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreatePortingOrderSchema,
  PaginationMetaSchema,
  PortingEndUserSchema,
  PortingOrderMiscSchema,
  PortingOrderPhoneNumberConfigurationSchema,
  PortingOrderSchema,
  PortingOrderStatusSchema,
  PortingOrderTypeSchema,
  PortingOrderUserFeedbackSchema,
  PortingOrdersActivationJobSchema,
  PortingOrdersCommentSchema,
  PortingOrdersExceptionTypeSchema,
  UpdatePortingOrderRequirementSchema,
} from '../components'

export const getPortingOrders = os
  .route({
    method: 'GET',
    path: '/porting_orders',
    tags: ['Porting Order'],
    summary: 'List all porting orders',
    description: 'Returns a list of your porting order.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'include_phone_numbers?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'filter[status]?': PortingOrderStatusSchema,
      'filter[customer_reference]?': type('string'),
      'filter[phone_numbers][country_code]?': type('string'),
      'filter[phone_numbers][carrier_name]?': type('string'),
      'filter[misc][type]?': PortingOrderTypeSchema,
      'filter[end_user][admin][entity_name]?': type('string'),
      'filter[end_user][admin][auth_person_name]?': type('string'),
      'filter[activation_settings][fast_port_eligible]?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'filter[activation_settings][foc_datetime_requested][gt]?': type('string'),
      'filter[activation_settings][foc_datetime_requested][lt]?': type('string'),
      'sort?': type(
        "'created_at' | '-created_at' | 'activation_settings.foc_datetime_requested' | '-activation_settings.foc_datetime_requested'",
      ),
    }),
  )
  .output(type({ 'data?': type(PortingOrderSchema).array(), 'meta?': PaginationMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortingOrders = os
  .route({
    method: 'POST',
    path: '/porting_orders',
    tags: ['Porting Order'],
    summary: 'Create a porting order',
    description: 'Creates a new porting order object.',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(CreatePortingOrderSchema)
  .output(type({ 'data?': type(PortingOrderSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortingOrdersExceptionTypes = os
  .route({
    method: 'GET',
    path: '/porting_orders/exception_types',
    tags: ['Porting Order'],
    summary: 'List all exception types',
    description: 'Returns a list of all possible exception types for a porting order.',
    successDescription: 'Successful response',
  })
  .output(type({ 'data?': type(PortingOrdersExceptionTypeSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortingOrdersId = os
  .route({
    method: 'GET',
    path: '/porting_orders/{id}',
    tags: ['Porting Order'],
    summary: 'Retrieve a porting order',
    description: 'Retrieves the details of an existing porting order.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string.uuid'),
      'include_phone_numbers?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(
    type({
      'data?': PortingOrderSchema,
      'meta?': type({
        'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePortingOrdersId = os
  .route({
    method: 'DELETE',
    path: '/porting_orders/{id}',
    tags: ['Porting Order'],
    summary: 'Request cancellation',
    description: 'Request the cancellation of a porting order.',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(
    type({
      'data?': PortingOrderSchema,
      'meta?': type({
        'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPortingOrdersId = os
  .route({
    method: 'PATCH',
    path: '/porting_orders/{id}',
    tags: ['Porting Order'],
    summary: 'Edit a porting order',
    description:
      'Edits the details of an existing porting order.\n\nAny or all of a porting order’s attributes may be included in the resource object included in a PATCH request.\n\nIf a request does not include all of the attributes for a resource, the system will interpret the missing attributes as if they were included with their current values. To explicitly set something to null, it must be included in the request with a null value.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string.uuid'),
      'activation_settings?': type({
        'foc_datetime_requested?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('ISO 8601 formatted Date/Time requested for the FOC date'),
      }),
      'customer_reference?': type('string'),
      'end_user?': PortingEndUserSchema,
      'misc?': PortingOrderMiscSchema,
      'phone_number_configuration?': PortingOrderPhoneNumberConfigurationSchema,
      'requirements?': type(UpdatePortingOrderRequirementSchema)
        .array()
        .describe('List of requirements for porting numbers.'),
      'user_feedback?': PortingOrderUserFeedbackSchema,
      'webhook_url?': type('string.url'),
    }),
  )
  .output(
    type({
      'data?': PortingOrderSchema,
      'meta?': type({
        'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortingOrdersIdActionsActivate = os
  .route({
    method: 'POST',
    path: '/porting_orders/{id}/actions/activate',
    tags: ['Porting Order'],
    summary: 'Activates every number on a porting order.',
    description: 'Activate every numbers of a porting order asynchronously.',
    successStatus: 202,
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': PortingOrdersActivationJobSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortingOrdersIdActionsCancel = os
  .route({
    method: 'POST',
    path: '/porting_orders/{id}/actions/cancel',
    tags: ['Porting Order'],
    summary: 'Cancel this porting order',
    description: 'Cancel this porting order',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(
    type({
      'data?': PortingOrderSchema,
      'meta?': type({
        'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortingOrdersIdActionsConfirm = os
  .route({
    method: 'POST',
    path: '/porting_orders/{id}/actions/confirm',
    tags: ['Porting Order'],
    summary: 'Confirms the porting order is ready to be actioned.',
    description: 'Confirm your porting order.',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string.uuid') }))
  .output(
    type({
      'data?': PortingOrderSchema,
      'meta?': type({
        'phone_numbers_url?': type('string').describe('Link to list all phone numbers'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortingOrdersIdActivationJobs = os
  .route({
    method: 'GET',
    path: '/porting_orders/{id}/activation_jobs',
    tags: ['Porting Order'],
    summary: 'List all porting activation jobs',
    description: 'Returns a list of your porting activation jobs.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string.uuid'),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(
    type({
      'data?': type(PortingOrdersActivationJobSchema).array(),
      'meta?': PaginationMetaSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortingOrdersIdActivationJobsActivationJobId = os
  .route({
    method: 'GET',
    path: '/porting_orders/{id}/activation_jobs/{activationJobId}',
    tags: ['Porting Order'],
    summary: 'Retrieve a porting activation job',
    description: 'Returns a porting activation job.',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string.uuid'), activationJobId: type('string.uuid') }))
  .output(type({ 'data?': PortingOrdersActivationJobSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortingOrdersIdComments = os
  .route({
    method: 'GET',
    path: '/porting_orders/{id}/comments',
    tags: ['Porting Order'],
    summary: 'List all comments of a porting order',
    description: 'Returns a list of all comments of a porting order.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      id: type('string.uuid'),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(
    type({ 'data?': type(PortingOrdersCommentSchema).array(), 'meta?': PaginationMetaSchema }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortingOrdersIdComments = os
  .route({
    method: 'POST',
    path: '/porting_orders/{id}/comments',
    tags: ['Porting Order'],
    summary: 'Create a comment for a porting order',
    description: 'Creates a new comment for a porting order.',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string.uuid'), 'body?': type('string') }))
  .output(type({ 'data?': PortingOrdersCommentSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortingOrdersIdLoaTemplate = os
  .route({
    method: 'GET',
    path: '/porting_orders/{id}/loa_template',
    tags: ['Porting Order'],
    summary: 'Download a porting order loa template',
    description: 'Download a porting order loa template',
    successDescription: 'Successful response',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
