import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  MicrosoftGraphScopedRoleMembershipCollectionResponseSchema,
  MicrosoftGraphScopedRoleMembershipSchema,
} from '../components'

const t = initTRPC.create()

export const scopedRoleMembershipsRouter = t.router({
  getScopedRoleMemberships: t.procedure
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
              'administrativeUnitId',
              'administrativeUnitId desc',
              'roleId',
              'roleId desc',
              'roleMemberInfo',
              'roleMemberInfo desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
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
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopedRoleMembershipsScopedRoleMembershipId: t.procedure
    .input(
      z.object({
        'scopedRoleMembership-id': z.string(),
        $select: z
          .array(z.enum(['id', 'administrativeUnitId', 'roleId', 'roleMemberInfo']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphScopedRoleMembershipSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScopedRoleMembershipsScopedRoleMembershipId: t.procedure
    .input(z.object({ 'scopedRoleMembership-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScopedRoleMembershipsScopedRoleMembershipId: t.procedure
    .input(
      z.object({
        'scopedRoleMembership-id': z.string(),
        body: MicrosoftGraphScopedRoleMembershipSchema,
      }),
    )
    .output(MicrosoftGraphScopedRoleMembershipSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
