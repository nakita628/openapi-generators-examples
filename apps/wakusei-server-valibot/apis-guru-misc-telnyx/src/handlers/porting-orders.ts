import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      include_phone_numbers: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      'filter[status]': v.optional(PortingOrderStatusSchema),
      'filter[customer_reference]': v.optional(v.string()),
      'filter[phone_numbers][country_code]': v.optional(v.string()),
      'filter[phone_numbers][carrier_name]': v.optional(v.string()),
      'filter[misc][type]': v.optional(PortingOrderTypeSchema),
      'filter[end_user][admin][entity_name]': v.optional(v.string()),
      'filter[end_user][admin][auth_person_name]': v.optional(v.string()),
      'filter[activation_settings][fast_port_eligible]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'filter[activation_settings][foc_datetime_requested][gt]': v.optional(v.string()),
      'filter[activation_settings][foc_datetime_requested][lt]': v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.picklist([
            'created_at',
            '-created_at',
            'activation_settings.foc_datetime_requested',
            '-activation_settings.foc_datetime_requested',
          ]),
          v.metadata({ examples: ['created_at'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(PortingOrderSchema), meta: PaginationMetaSchema })))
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
  .output(v.partial(v.object({ data: v.array(PortingOrderSchema) })))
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
  .output(v.partial(v.object({ data: v.array(PortingOrdersExceptionTypeSchema) })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_phone_numbers: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: PortingOrderSchema,
        meta: v.partial(
          v.object({
            phone_numbers_url: v.pipe(
              v.string(),
              v.description('Link to list all phone numbers'),
              v.metadata({
                examples: [
                  '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: PortingOrderSchema,
        meta: v.partial(
          v.object({
            phone_numbers_url: v.pipe(
              v.string(),
              v.description('Link to list all phone numbers'),
              v.metadata({
                examples: [
                  '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      activation_settings: v.optional(
        v.partial(
          v.object({
            foc_datetime_requested: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('ISO 8601 formatted Date/Time requested for the FOC date'),
              v.metadata({ examples: ['2021-03-19T10:07:15.527Z'] }),
            ),
          }),
        ),
      ),
      customer_reference: v.optional(v.string()),
      end_user: v.optional(PortingEndUserSchema),
      misc: v.optional(PortingOrderMiscSchema),
      phone_number_configuration: v.optional(PortingOrderPhoneNumberConfigurationSchema),
      requirements: v.optional(
        v.pipe(
          v.array(UpdatePortingOrderRequirementSchema),
          v.description('List of requirements for porting numbers.'),
        ),
      ),
      user_feedback: v.optional(PortingOrderUserFeedbackSchema),
      webhook_url: v.optional(v.pipe(v.string(), v.url())),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: PortingOrderSchema,
        meta: v.partial(
          v.object({
            phone_numbers_url: v.pipe(
              v.string(),
              v.description('Link to list all phone numbers'),
              v.metadata({
                examples: [
                  '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PortingOrdersActivationJobSchema })))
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: PortingOrderSchema,
        meta: v.partial(
          v.object({
            phone_numbers_url: v.pipe(
              v.string(),
              v.description('Link to list all phone numbers'),
              v.metadata({
                examples: [
                  '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: PortingOrderSchema,
        meta: v.partial(
          v.object({
            phone_numbers_url: v.pipe(
              v.string(),
              v.description('Link to list all phone numbers'),
              v.metadata({
                examples: [
                  '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ data: v.array(PortingOrdersActivationJobSchema), meta: PaginationMetaSchema }),
    ),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      activationJobId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PortingOrdersActivationJobSchema })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(PortingOrdersCommentSchema), meta: PaginationMetaSchema })),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      body: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ examples: ['Please, let me know when the port completes'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PortingOrdersCommentSchema })))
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
