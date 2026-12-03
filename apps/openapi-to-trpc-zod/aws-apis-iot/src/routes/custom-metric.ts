import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateCustomMetricResponseSchema,
  DeleteCustomMetricResponseSchema,
  DescribeCustomMetricResponseSchema,
  TagSchema,
  UpdateCustomMetricResponseSchema,
} from '../components'

const t = initTRPC.create()

export const customMetricRouter = t.router({
  getCustomMetricMetricName: t.procedure
    .input(
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DescribeCustomMetricResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCustomMetricMetricName: t.procedure
    .input(
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        displayName: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(128)
          .meta({
            description:
              " The friendly name in the console for the custom metric. This name doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. You can update the friendly name after you define it.",
          })
          .exactOptional(),
        metricType: z
          .enum(['string-list', 'ip-address-list', 'number-list', 'number'])
          .meta({
            description:
              '<p> The type of the custom metric. </p> <important> <p>The type <code>number</code> only takes a single metric value as an input, but when you submit the metrics value in the DeviceMetrics report, you must pass it as an array with a single value.</p> </important>',
          }),
        tags: z
          .array(TagSchema)
          .meta({ description: ' Metadata that can be used to manage the custom metric. ' })
          .exactOptional(),
        clientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each custom metric must have a unique client request token. If you try to create a new custom metric that already exists with a different token, an exception occurs. If you omit this value, Amazon Web Services SDKs will automatically generate a unique client request. ',
          }),
      }),
    )
    .output(CreateCustomMetricResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCustomMetricMetricName: t.procedure
    .input(
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
      }),
    )
    .output(DeleteCustomMetricResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCustomMetricMetricName: t.procedure
    .input(
      z.object({
        metricName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        displayName: z
          .string()
          .regex(/[\p{Graph}\x20]*/u)
          .max(128)
          .meta({
            description:
              " Field represents a friendly name in the console for the custom metric, it doesn't have to be unique. Don't use this name as the metric identifier in the device metric report. Can be updated. ",
          }),
      }),
    )
    .output(UpdateCustomMetricResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
