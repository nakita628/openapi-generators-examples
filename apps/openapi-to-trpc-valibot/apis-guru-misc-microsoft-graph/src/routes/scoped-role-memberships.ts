import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphScopedRoleMembershipCollectionResponseSchema,
  MicrosoftGraphScopedRoleMembershipSchema,
} from '../components'

const t = initTRPC.create()

export const scopedRoleMembershipsRouter = t.router({
  getScopedRoleMemberships: t.procedure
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
                'administrativeUnitId',
                'administrativeUnitId desc',
                'roleId',
                'roleId desc',
                'roleMemberInfo',
                'roleMemberInfo desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
          $select: v.pipe(
            v.array(v.picklist(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo'])),
            v.check((input) => new Set(input).size === input.length),
          ),
          $expand: v.pipe(
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    )
    .output(MicrosoftGraphScopedRoleMembershipCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScopedRoleMemberships: t.procedure
    .input(MicrosoftGraphScopedRoleMembershipSchema)
    .output(MicrosoftGraphScopedRoleMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopedRoleMembershipsCount: t.procedure
    .input(v.partial(v.object({ $search: v.string(), $filter: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopedRoleMembershipsScopedRoleMembershipId: t.procedure
    .input(
      v.object({
        'scopedRoleMembership-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.array(v.picklist(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo'])),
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
    .output(MicrosoftGraphScopedRoleMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScopedRoleMembershipsScopedRoleMembershipId: t.procedure
    .input(v.object({ 'scopedRoleMembership-id': v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScopedRoleMembershipsScopedRoleMembershipId: t.procedure
    .input(
      v.object({
        'scopedRoleMembership-id': v.string(),
        body: MicrosoftGraphScopedRoleMembershipSchema,
      }),
    )
    .output(MicrosoftGraphScopedRoleMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
