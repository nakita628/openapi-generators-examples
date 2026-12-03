import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphGroupLifecyclePolicyCollectionResponseSchema,
  MicrosoftGraphGroupLifecyclePolicySchema,
} from '../components'

const t = initTRPC.create()

export const groupLifecyclePoliciesRouter = t.router({
  getGroupLifecyclePolicies: t.procedure
    .input(
      v.partial(
        v.object({
          $top: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $skip: v.pipe(v.number(), v.integer(), v.minValue(0)),
          $search: v.string(),
          $filter: v.string(),
          $count: v.boolean(),
          $orderby: v.pipe(
            v.array(
              v.picklist([
                'id',
                'id desc',
                'alternateNotificationEmails',
                'alternateNotificationEmails desc',
                'groupLifetimeInDays',
                'groupLifetimeInDays desc',
                'managedGroupTypes',
                'managedGroupTypes desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(
              v.picklist([
                'id',
                'alternateNotificationEmails',
                'groupLifetimeInDays',
                'managedGroupTypes',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphGroupLifecyclePolicyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupLifecyclePolicies: t.procedure
    .input(MicrosoftGraphGroupLifecyclePolicySchema)
    .output(MicrosoftGraphGroupLifecyclePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupLifecyclePoliciesCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupLifecyclePoliciesGroupLifecyclePolicyId: t.procedure
    .input(
      v.object({
        'groupLifecyclePolicy-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(
              v.picklist([
                'id',
                'alternateNotificationEmails',
                'groupLifetimeInDays',
                'managedGroupTypes',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .output(MicrosoftGraphGroupLifecyclePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupLifecyclePoliciesGroupLifecyclePolicyId: t.procedure
    .input(v.object({ 'groupLifecyclePolicy-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupLifecyclePoliciesGroupLifecyclePolicyId: t.procedure
    .input(
      v.object({
        'groupLifecyclePolicy-id': v.string(),
        body: MicrosoftGraphGroupLifecyclePolicySchema,
      }),
    )
    .output(MicrosoftGraphGroupLifecyclePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphAddGroup: t.procedure
    .input(v.object({ 'groupLifecyclePolicy-id': v.string(), groupId: v.optional(v.string()) }))
    .output(v.object({ value: v.optional(v.boolean(), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphRemoveGroup: t.procedure
    .input(v.object({ 'groupLifecyclePolicy-id': v.string(), groupId: v.optional(v.string()) }))
    .output(v.object({ value: v.optional(v.boolean(), false) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
