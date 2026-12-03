import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const portingOrdersRouter = t.router({
  getPortingOrders: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
        include_phone_numbers: z.boolean().default(true).exactOptional(),
        'filter[status]': PortingOrderStatusSchema.exactOptional(),
        'filter[customer_reference]': z.string().exactOptional(),
        'filter[phone_numbers][country_code]': z.string().exactOptional(),
        'filter[phone_numbers][carrier_name]': z.string().exactOptional(),
        'filter[misc][type]': PortingOrderTypeSchema.exactOptional(),
        'filter[end_user][admin][entity_name]': z.string().exactOptional(),
        'filter[end_user][admin][auth_person_name]': z.string().exactOptional(),
        'filter[activation_settings][fast_port_eligible]': z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortingOrders: t.procedure
    .input(CreatePortingOrderSchema)
    .output(z.object({ data: z.array(PortingOrderSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortingOrdersExceptionTypes: t.procedure
    .output(z.object({ data: z.array(PortingOrdersExceptionTypeSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortingOrdersId: t.procedure
    .input(
      z.object({ id: z.uuid(), include_phone_numbers: z.boolean().default(true).exactOptional() }),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePortingOrdersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPortingOrdersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortingOrdersIdActionsActivate: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: PortingOrdersActivationJobSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortingOrdersIdActionsCancel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortingOrdersIdActionsConfirm: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortingOrdersIdActivationJobs: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PortingOrdersActivationJobSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortingOrdersIdActivationJobsActivationJobId: t.procedure
    .input(z.object({ id: z.uuid(), activationJobId: z.uuid() }))
    .output(z.object({ data: PortingOrdersActivationJobSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortingOrdersIdComments: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PortingOrdersCommentSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPortingOrdersIdComments: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPortingOrdersIdLoaTemplate: t.procedure.input(z.object({ id: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
