import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  LearnerResponseSchema,
  OfferingMetadataResponseSchema,
  UserBadgeSchema,
  UserMetadataSchema,
  UserProfileRequestSchema,
  UserResponseSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  postUsers: t.procedure
    .input(UserSchema)
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersAllProgress: t.procedure
    .input(
      v.object({
        $top: v.optional(v.string(), '50'),
        $orderby: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(v.object({ progress: v.array(LearnerResponseSchema) })),
          top: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmail: t.procedure
    .input(v.object({ userEmail: v.pipe(v.string(), v.email()) }))
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserEmail: t.procedure
    .input(
      v.object({
        userEmail: v.pipe(v.string(), v.email()),
        email: v.optional(v.pipe(v.string(), v.email(), v.minCodePoints(1))),
        firstName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        lastName: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        metadata: v.optional(UserMetadataSchema),
        personId: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        profile: v.optional(UserProfileRequestSchema),
        sendInvite: v.optional(v.boolean(), true),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmailBadges: t.procedure
    .input(v.object({ userEmail: v.pipe(v.string(), v.email()) }))
    .output(v.array(UserBadgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserEmailInviteEmail: t.procedure
    .input(v.object({ userEmail: v.pipe(v.string(), v.email()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmailOfferings: t.procedure
    .input(v.object({ userEmail: v.pipe(v.string(), v.email()) }))
    .output(v.array(OfferingMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserEmailOfferings: t.procedure
    .input(v.object({ userEmail: v.pipe(v.string(), v.email()), body: v.array(v.string()) }))
    .output(v.array(OfferingMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmailOfferingsOfferingIdProgress: t.procedure
    .input(v.object({ userEmail: v.pipe(v.string(), v.email()), offeringId: v.string() }))
    .output(
      v.partial(
        v.object({
          completion: v.string(),
          email: v.string(),
          firstName: v.string(),
          id: v.string(),
          lastName: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserEmailPermissionsPermissionName: t.procedure
    .input(
      v.object({
        userEmail: v.pipe(v.string(), v.email()),
        permissionName: v.picklist(['builder', 'manager']),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmailProgress: t.procedure
    .input(v.object({ userEmail: v.pipe(v.string(), v.email()) }))
    .output(LearnerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserEmailSuspend: t.procedure
    .input(
      v.object({ userEmail: v.pipe(v.string(), v.email()), suspended: v.optional(v.boolean()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserEmailTransfer: t.procedure
    .input(
      v.object({
        userEmail: v.pipe(v.string(), v.email()),
        fromOfferingId: v.optional(v.string()),
        sendInvite: v.optional(v.boolean()),
        toOfferingId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
