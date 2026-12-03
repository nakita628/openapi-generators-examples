import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphGroupLifecyclePolicyCollectionResponseSchema,
  MicrosoftGraphGroupLifecyclePolicySchema,
} from '../components'

const t = initTRPC.create()

export const groupLifecyclePoliciesRouter = t.router({
  getGroupLifecyclePolicies: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'alternateNotificationEmails',
              'alternateNotificationEmails desc',
              'groupLifetimeInDays',
              'groupLifetimeInDays desc',
              'managedGroupTypes',
              'managedGroupTypes desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
              'id',
              'alternateNotificationEmails',
              'groupLifetimeInDays',
              'managedGroupTypes',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGroupLifecyclePoliciesGroupLifecyclePolicyId: t.procedure
    .input(
      z.object({
        'groupLifecyclePolicy-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'alternateNotificationEmails',
              'groupLifetimeInDays',
              'managedGroupTypes',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphGroupLifecyclePolicySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGroupLifecyclePoliciesGroupLifecyclePolicyId: t.procedure
    .input(z.object({ 'groupLifecyclePolicy-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupLifecyclePoliciesGroupLifecyclePolicyId: t.procedure
    .input(
      z.object({
        'groupLifecyclePolicy-id': z.string(),
        body: MicrosoftGraphGroupLifecyclePolicySchema,
      }),
    )
    .output(MicrosoftGraphGroupLifecyclePolicySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphAddGroup: t.procedure
    .input(z.object({ 'groupLifecyclePolicy-id': z.string(), groupId: z.string().exactOptional() }))
    .output(z.object({ value: z.boolean().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupLifecyclePoliciesGroupLifecyclePolicyIdMicrosoftGraphRemoveGroup: t.procedure
    .input(z.object({ 'groupLifecyclePolicy-id': z.string(), groupId: z.string().exactOptional() }))
    .output(z.object({ value: z.boolean().default(false).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
