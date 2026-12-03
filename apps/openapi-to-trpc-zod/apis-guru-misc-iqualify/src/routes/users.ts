import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        $top: z.string().default('50').exactOptional(),
        $orderby: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({ progress: z.array(LearnerResponseSchema).exactOptional() })
          .exactOptional(),
        top: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmail: t.procedure
    .input(z.object({ userEmail: z.email() }))
    .output(UserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserEmail: t.procedure
    .input(
      z.object({
        userEmail: z.email(),
        email: z.email().min(1).exactOptional(),
        firstName: z.string().min(1).exactOptional(),
        lastName: z.string().min(1).exactOptional(),
        metadata: UserMetadataSchema.exactOptional(),
        personId: z.string().min(1).exactOptional(),
        profile: UserProfileRequestSchema.exactOptional(),
        sendInvite: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmailBadges: t.procedure
    .input(z.object({ userEmail: z.email() }))
    .output(z.array(UserBadgeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserEmailInviteEmail: t.procedure
    .input(z.object({ userEmail: z.email() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmailOfferings: t.procedure
    .input(z.object({ userEmail: z.email() }))
    .output(z.array(OfferingMetadataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserEmailOfferings: t.procedure
    .input(z.object({ userEmail: z.email(), body: z.array(z.string()) }))
    .output(z.array(OfferingMetadataResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmailOfferingsOfferingIdProgress: t.procedure
    .input(z.object({ userEmail: z.email(), offeringId: z.string() }))
    .output(
      z.object({
        completion: z.string().exactOptional(),
        email: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        id: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserEmailPermissionsPermissionName: t.procedure
    .input(z.object({ userEmail: z.email(), permissionName: z.enum(['builder', 'manager']) }))
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserEmailProgress: t.procedure
    .input(z.object({ userEmail: z.email() }))
    .output(LearnerResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserEmailSuspend: t.procedure
    .input(z.object({ userEmail: z.email(), suspended: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserEmailTransfer: t.procedure
    .input(
      z.object({
        userEmail: z.email(),
        fromOfferingId: z.string().exactOptional(),
        sendInvite: z.boolean().exactOptional(),
        toOfferingId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
