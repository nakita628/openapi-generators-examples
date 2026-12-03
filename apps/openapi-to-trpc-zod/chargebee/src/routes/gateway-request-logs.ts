import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GatewayRequestLogSchema } from '../components'

const t = initTRPC.create()

export const gatewayRequestLogsRouter = t.router({
  getGatewayRequestLogsGatewayRequestLogLogId: t.procedure
    .input(z.object({ 'gateway-request-log-log-id': z.string() }))
    .output(
      z
        .object({
          gateway_request_log: GatewayRequestLogSchema.meta({
            description: 'Resource object representing gateway_request_log',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGatewayRequestLogs: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ description: 'The number of resources to be returned.' })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({
            description:
              "Determines your position in the list for pagination. To ensure that the next page is retrieved correctly, always set 'offset' to the value of 'next_offset' obtained in the previous iteration of the API call.",
          })
          .exactOptional(),
        log_id: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description:
              'This is a unique identifier assigned by open search. It is used to track the request within the Chargebee open search system',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        gateway: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Payment Gateway through which the API call was made.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        status_code: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Http status code of the API call.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        method: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Http Method of the API call.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        url: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Third Party Gateway URL that was invoked.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        customer_handle: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Customer handle used in the API call.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        invoice_handle: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Invoice handle used in the API call.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        transaction_handle: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Transaction handle used in the API call.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        payment_method_handle: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Payment Method handle used in the API call.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        gateway_credential_handle: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Gateway Credential used for the API call.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        payment_attempt_handle: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Payment Attempt handle used in the API call.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        payment_intent_handle: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Payment Intent handle used in the API call.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        operation_name: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Name of the operation performed in the API call.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        operation_type: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Type of the operation performed in the API call.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        source: z
          .object({
            not_in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
            is_not: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
            in: z
              .string()
              .regex(/^\[(.*)(,.*)*\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Source of the API call (e.g., Chargebee App, OpenPay, etc.).',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        invocation_time: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'API invocation time in milliseconds.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        response_received_at: z
          .object({
            after: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            before: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            on: z
              .string()
              .regex(/^\d{10}$/)
              .meta({ examples: [null] })
              .exactOptional(),
            between: z
              .string()
              .regex(/^\[\d{10},\d{10}\]$/)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({
            description: 'Timestamp when response was received from Gateway.',
            examples: [null],
            deprecated: false,
          })
          .exactOptional(),
        sort_by: z
          .looseObject({
            asc: z
              .literal('invocation_time')
              .meta({ examples: [null] })
              .exactOptional(),
            desc: z
              .literal('invocation_time')
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  gateway_request_log: GatewayRequestLogSchema.meta({
                    description: 'Resource object representing gateway_request_log',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
