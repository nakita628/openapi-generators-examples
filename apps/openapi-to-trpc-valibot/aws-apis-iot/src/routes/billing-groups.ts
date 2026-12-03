import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddThingToBillingGroupResponseSchema,
  BillingGroupDescriptionSchema,
  CreateBillingGroupResponseSchema,
  DeleteBillingGroupResponseSchema,
  DescribeBillingGroupResponseSchema,
  ListBillingGroupsResponseSchema,
  ListThingsInBillingGroupResponseSchema,
  RemoveThingFromBillingGroupResponseSchema,
  TagSchema,
  UpdateBillingGroupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const billingGroupsRouter = t.router({
  putBillingGroupsAddThingToBillingGroup: t.procedure
    .input(
      v.partial(
        v.object({
          billingGroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description(
              '<p>The name of the billing group.</p> <note> <p>This call is asynchronous. It might take several seconds for the detachment to propagate.</p> </note>',
            ),
          ),
          billingGroupArn: v.pipe(v.string(), v.description('The ARN of the billing group.')),
          thingName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the thing to be added to the billing group.'),
          ),
          thingArn: v.pipe(
            v.string(),
            v.description('The ARN of the thing to be added to the billing group.'),
          ),
        }),
      ),
    )
    .output(AddThingToBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupsBillingGroupName: t.procedure
    .input(
      v.object({
        billingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(DescribeBillingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroupsBillingGroupName: t.procedure
    .input(
      v.object({
        billingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        billingGroupProperties: v.optional(
          v.pipe(
            v.partial(
              v.object({
                billingGroupDescription: v.intersect([
                  BillingGroupDescriptionSchema,
                  v.pipe(v.any(), v.description('The description of the billing group.')),
                ]),
              }),
            ),
            v.description('The properties of a billing group.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(TagSchema),
            v.description('Metadata which can be used to manage the billing group.'),
          ),
        ),
      }),
    )
    .output(CreateBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingGroupsBillingGroupName: t.procedure
    .input(
      v.object({
        billingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        expectedVersion: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(DeleteBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillingGroupsBillingGroupName: t.procedure
    .input(
      v.object({
        billingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        billingGroupProperties: v.pipe(
          v.partial(
            v.object({
              billingGroupDescription: v.intersect([
                BillingGroupDescriptionSchema,
                v.pipe(v.any(), v.description('The description of the billing group.')),
              ]),
            }),
          ),
          v.description('The properties of a billing group.'),
        ),
        expectedVersion: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The expected version of the billing group. If the version of the billing group does not match the expected version specified in the request, the <code>UpdateBillingGroup</code> request is rejected with a <code>VersionConflictException</code>.',
            ),
          ),
        ),
      }),
    )
    .output(UpdateBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroups: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          namePrefixFilter: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9:_-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
        }),
      ),
    )
    .output(ListBillingGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupsBillingGroupNameThings: t.procedure
    .input(
      v.object({
        billingGroupName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(ListThingsInBillingGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBillingGroupsRemoveThingFromBillingGroup: t.procedure
    .input(
      v.partial(
        v.object({
          billingGroupName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the billing group.'),
          ),
          billingGroupArn: v.pipe(v.string(), v.description('The ARN of the billing group.')),
          thingName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9:_-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(128),
            ),
            v.description('The name of the thing to be removed from the billing group.'),
          ),
          thingArn: v.pipe(
            v.string(),
            v.description('The ARN of the thing to be removed from the billing group.'),
          ),
        }),
      ),
    )
    .output(RemoveThingFromBillingGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
