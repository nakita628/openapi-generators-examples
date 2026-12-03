import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionResponsePublicPermissionSetNoPagingSchema,
  CollectionResponsePublicSeatNoPagingSchema,
  CollectionResponsePublicTeamNoPagingSchema,
  CollectionResponsePublicUserForwardPagingSchema,
  PublicUserSchema,
  UserProvisionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsUsers202609: t.procedure
    .input(
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .int32()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(CollectionResponsePublicUserForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsUsers202609: t.procedure
    .input(UserProvisionRequestSchema)
    .output(PublicUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUsers202609Roles: t.procedure
    .output(CollectionResponsePublicPermissionSetNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUsers202609Seats: t.procedure
    .output(CollectionResponsePublicSeatNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUsers202609Teams: t.procedure
    .output(CollectionResponsePublicTeamNoPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUsers202609UserId: t.procedure
    .input(
      z.object({
        userId: z.string().meta({ examples: [null] }),
        idProperty: z
          .enum(['EMAIL', 'USER_ID'])
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .output(PublicUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsUsers202609UserId: t.procedure
    .input(
      z.object({
        userId: z.string().meta({ examples: [null] }),
        idProperty: z
          .enum(['EMAIL', 'USER_ID'])
          .meta({ examples: [null] })
          .exactOptional(),
        firstName: z
          .string()
          .meta({
            description: 'The first name of the user. It is a string value.',
            examples: [null],
          })
          .exactOptional(),
        lastName: z
          .string()
          .meta({
            description: 'The last name of the user. It is a string value.',
            examples: [null],
          })
          .exactOptional(),
        primaryTeamId: z
          .string()
          .meta({
            description: "The identifier for the user's primary team. It is a string value.",
            examples: [null],
          })
          .exactOptional(),
        roleId: z
          .string()
          .meta({
            description: "The identifier for the user's role. It is a string value.",
            examples: [null],
          })
          .exactOptional(),
        seatNames: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              'An array of seat names associated with the user. Each item in the array is a string.',
            examples: [null],
          })
          .exactOptional(),
        secondaryTeamIds: z
          .array(z.string().meta({ examples: [null] }))
          .meta({
            description:
              "An array of identifiers for the user's secondary teams. Each item in the array is a string.",
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(PublicUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsUsers202609UserId: t.procedure
    .input(
      z.object({
        userId: z.string().meta({ examples: [null] }),
        idProperty: z
          .enum(['EMAIL', 'USER_ID'])
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
