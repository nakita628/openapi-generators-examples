import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BatchDisableStandardsResponseSchema,
  BatchEnableStandardsResponseSchema,
  DescribeStandardsControlsResponseSchema,
  DescribeStandardsResponseSchema,
  GetEnabledStandardsResponseSchema,
  NonEmptyStringSchema,
  StandardsSubscriptionRequestSchema,
  UpdateStandardsControlResponseSchema,
} from '../components'

const t = initTRPC.create()

export const standardsRouter = t.router({
  postStandardsDeregister: t.procedure
    .input(
      z.object({
        StandardsSubscriptionArns: z
          .array(NonEmptyStringSchema)
          .min(1)
          .max(25)
          .meta({ description: 'The ARNs of the standards subscriptions to disable.' }),
      }),
    )
    .output(BatchDisableStandardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStandardsRegister: t.procedure
    .input(
      z.object({
        StandardsSubscriptionRequests: z
          .array(StandardsSubscriptionRequestSchema)
          .min(1)
          .max(25)
          .meta({ description: 'The list of standards checks to enable.' }),
      }),
    )
    .output(BatchEnableStandardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandards: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(DescribeStandardsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandardsControlsStandardsSubscriptionArn: t.procedure
    .input(
      z.object({
        StandardsSubscriptionArn: z.string().regex(/.*\S.*/),
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(DescribeStandardsControlsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStandardsGet: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        StandardsSubscriptionArns: z
          .array(NonEmptyStringSchema)
          .min(1)
          .max(25)
          .meta({
            description:
              'The list of the standards subscription ARNs for the standards to retrieve.',
          })
          .exactOptional(),
      }),
    )
    .output(GetEnabledStandardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStandardsControlStandardsControlArn: t.procedure
    .input(
      z.object({
        StandardsControlArn: z.string().regex(/.*\S.*/),
        ControlStatus: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({ description: 'The updated status of the security standard control.' })
          .exactOptional(),
        DisabledReason: z
          .string()
          .regex(/.*\S.*/)
          .meta({
            description:
              'A description of the reason why you are disabling a security standard control. If you are disabling a control, then this is required.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdateStandardsControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
