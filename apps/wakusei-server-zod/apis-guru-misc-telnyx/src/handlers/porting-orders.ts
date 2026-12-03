import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
      include_phone_numbers: z.stringbool().default(true).exactOptional(),
      'filter[status]': PortingOrderStatusSchema.exactOptional(),
      'filter[customer_reference]': z.string().exactOptional(),
      'filter[phone_numbers][country_code]': z.string().exactOptional(),
      'filter[phone_numbers][carrier_name]': z.string().exactOptional(),
      'filter[misc][type]': PortingOrderTypeSchema.exactOptional(),
      'filter[end_user][admin][entity_name]': z.string().exactOptional(),
      'filter[end_user][admin][auth_person_name]': z.string().exactOptional(),
      'filter[activation_settings][fast_port_eligible]': z.stringbool().exactOptional(),
      'filter[activation_settings][foc_datetime_requested][gt]': z.string().exactOptional(),
      'filter[activation_settings][foc_datetime_requested][lt]': z.string().exactOptional(),
      sort: z
        .enum([
          'created_at',
          '-created_at',
          'activation_settings.foc_datetime_requested',
          '-activation_settings.foc_datetime_requested',
        ])
        .meta({ examples: ['created_at'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PortingOrderSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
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
  .output(z.object({ data: z.array(PortingOrderSchema).exactOptional() }))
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
  .output(z.object({ data: z.array(PortingOrdersExceptionTypeSchema).exactOptional() }))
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
    z.object({ id: z.uuid(), include_phone_numbers: z.stringbool().default(true).exactOptional() }),
  )
  .output(
    z.object({
      data: PortingOrderSchema.exactOptional(),
      meta: z
        .object({
          phone_numbers_url: z
            .string()
            .meta({
              description: 'Link to list all phone numbers',
              examples: [
                '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
  .output(
    z.object({
      data: PortingOrderSchema.exactOptional(),
      meta: z
        .object({
          phone_numbers_url: z
            .string()
            .meta({
              description: 'Link to list all phone numbers',
              examples: [
                '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      activation_settings: z
        .object({
          foc_datetime_requested: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'ISO 8601 formatted Date/Time requested for the FOC date',
              examples: ['2021-03-19T10:07:15.527Z'],
            })
            .exactOptional(),
        })
        .exactOptional(),
      customer_reference: z.string().exactOptional(),
      end_user: PortingEndUserSchema.exactOptional(),
      misc: PortingOrderMiscSchema.exactOptional(),
      phone_number_configuration: PortingOrderPhoneNumberConfigurationSchema.exactOptional(),
      requirements: z
        .array(UpdatePortingOrderRequirementSchema)
        .meta({ description: 'List of requirements for porting numbers.' })
        .exactOptional(),
      user_feedback: PortingOrderUserFeedbackSchema.exactOptional(),
      webhook_url: z.url().exactOptional(),
    }),
  )
  .output(
    z.object({
      data: PortingOrderSchema.exactOptional(),
      meta: z
        .object({
          phone_numbers_url: z
            .string()
            .meta({
              description: 'Link to list all phone numbers',
              examples: [
                '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: PortingOrdersActivationJobSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid() }))
  .output(
    z.object({
      data: PortingOrderSchema.exactOptional(),
      meta: z
        .object({
          phone_numbers_url: z
            .string()
            .meta({
              description: 'Link to list all phone numbers',
              examples: [
                '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ id: z.uuid() }))
  .output(
    z.object({
      data: PortingOrderSchema.exactOptional(),
      meta: z
        .object({
          phone_numbers_url: z
            .string()
            .meta({
              description: 'Link to list all phone numbers',
              examples: [
                '/porting_phone_numbers?filter[porting_order_id]=a700d03c-4062-4091-8189-1b75216cf7a2',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      id: z.uuid(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PortingOrdersActivationJobSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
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
  .input(z.object({ id: z.uuid(), activationJobId: z.uuid() }))
  .output(z.object({ data: PortingOrdersActivationJobSchema.exactOptional() }))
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
    z.object({
      id: z.uuid(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PortingOrdersCommentSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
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
    z.object({
      id: z.uuid(),
      body: z
        .string()
        .meta({ examples: ['Please, let me know when the port completes'] })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PortingOrdersCommentSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
