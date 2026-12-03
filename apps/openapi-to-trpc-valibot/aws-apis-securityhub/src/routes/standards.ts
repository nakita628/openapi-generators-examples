import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        StandardsSubscriptionArns: v.pipe(
          v.pipe(v.array(NonEmptyStringSchema), v.minLength(1), v.maxLength(25)),
          v.description('The ARNs of the standards subscriptions to disable.'),
        ),
      }),
    )
    .output(BatchDisableStandardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStandardsRegister: t.procedure
    .input(
      v.object({
        StandardsSubscriptionRequests: v.pipe(
          v.pipe(v.array(StandardsSubscriptionRequestSchema), v.minLength(1), v.maxLength(25)),
          v.description('The list of standards checks to enable.'),
        ),
      }),
    )
    .output(BatchEnableStandardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandards: t.procedure
    .input(
      v.partial(
        v.object({
          NextToken: v.string(),
          MaxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
        }),
      ),
    )
    .output(DescribeStandardsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandardsControlsStandardsSubscriptionArn: t.procedure
    .input(
      v.object({
        StandardsSubscriptionArn: v.pipe(v.string(), v.regex(/.*\S.*/)),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
      }),
    )
    .output(DescribeStandardsControlsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStandardsGet: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          StandardsSubscriptionArns: v.pipe(
            v.pipe(v.array(NonEmptyStringSchema), v.minLength(1), v.maxLength(25)),
            v.description(
              'The list of the standards subscription ARNs for the standards to retrieve.',
            ),
          ),
        }),
      ),
    )
    .output(GetEnabledStandardsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchStandardsControlStandardsControlArn: t.procedure
    .input(
      v.object({
        StandardsControlArn: v.pipe(v.string(), v.regex(/.*\S.*/)),
        ControlStatus: v.optional(
          v.pipe(
            v.picklist(['ENABLED', 'DISABLED']),
            v.description('The updated status of the security standard control.'),
          ),
        ),
        DisabledReason: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/)),
            v.description(
              'A description of the reason why you are disabling a security standard control. If you are disabling a control, then this is required.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateStandardsControlResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
