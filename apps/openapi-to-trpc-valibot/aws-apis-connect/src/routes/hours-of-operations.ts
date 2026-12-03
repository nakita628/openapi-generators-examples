import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
          v.description('The name of the hours of operation.'),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
            v.description('The description of the hours of operation.'),
          ),
        ),
        TimeZone: v.pipe(v.string(), v.description('The time zone of the hours of operation.')),
        Config: v.pipe(
          v.pipe(v.array(HoursOfOperationConfigSchema), v.minLength(0), v.maxLength(100)),
          v.description(
            'Configuration information for the hours of operation: day, start time, and end time.',
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            ),
          ),
        ),
      }),
    )
    .output(CreateHoursOfOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHoursOfOperationsInstanceIdHoursOfOperationId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        HoursOfOperationId: v.string(),
      }),
    )
    .output(DescribeHoursOfOperationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHoursOfOperationsInstanceIdHoursOfOperationId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        HoursOfOperationId: v.string(),
        Name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(127)),
            v.description('The name of the hours of operation.'),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(250)),
            v.description('The description of the hours of operation.'),
          ),
        ),
        TimeZone: v.optional(
          v.pipe(v.string(), v.description('The time zone of the hours of operation.')),
        ),
        Config: v.optional(
          v.pipe(
            v.pipe(v.array(HoursOfOperationConfigSchema), v.minLength(0), v.maxLength(100)),
            v.description('Configuration information of the hours of operation.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHoursOfOperationsInstanceIdHoursOfOperationId: t.procedure
    .input(
      v.object({
        InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        HoursOfOperationId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
