import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateHoursOfOperationResponseSchema,
  DescribeHoursOfOperationResponseSchema,
  HoursOfOperationConfigSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const hoursOfOperationsRouter = t.router({
  putHoursOfOperationsInstanceId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({ description: 'The name of the hours of operation.' }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the hours of operation.' })
          .exactOptional(),
        TimeZone: z.string().meta({ description: 'The time zone of the hours of operation.' }),
        Config: z
          .array(HoursOfOperationConfigSchema)
          .min(0)
          .max(100)
          .meta({
            description:
              'Configuration information for the hours of operation: day, start time, and end time.',
          }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateHoursOfOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHoursOfOperationsInstanceIdHoursOfOperationId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100), HoursOfOperationId: z.string() }))
    .output(DescribeHoursOfOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHoursOfOperationsInstanceIdHoursOfOperationId: t.procedure
    .input(
      z.object({
        InstanceId: z.string().min(1).max(100),
        HoursOfOperationId: z.string(),
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({ description: 'The name of the hours of operation.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(250)
          .meta({ description: 'The description of the hours of operation.' })
          .exactOptional(),
        TimeZone: z
          .string()
          .meta({ description: 'The time zone of the hours of operation.' })
          .exactOptional(),
        Config: z
          .array(HoursOfOperationConfigSchema)
          .min(0)
          .max(100)
          .meta({ description: 'Configuration information of the hours of operation.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHoursOfOperationsInstanceIdHoursOfOperationId: t.procedure
    .input(z.object({ InstanceId: z.string().min(1).max(100), HoursOfOperationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
