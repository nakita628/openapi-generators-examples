import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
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
      v.object({
        userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        idProperty: v.optional(
          v.pipe(v.picklist(['EMAIL', 'USER_ID']), v.metadata({ examples: [null] })),
        ),
      }),
    )
    .output(PublicUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsUsers202609UserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        idProperty: v.optional(
          v.pipe(v.picklist(['EMAIL', 'USER_ID']), v.metadata({ examples: [null] })),
        ),
        firstName: v.optional(
          v.pipe(
            v.string(),
            v.description('The first name of the user. It is a string value.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        lastName: v.optional(
          v.pipe(
            v.string(),
            v.description('The last name of the user. It is a string value.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        primaryTeamId: v.optional(
          v.pipe(
            v.string(),
            v.description("The identifier for the user's primary team. It is a string value."),
            v.metadata({ examples: [null] }),
          ),
        ),
        roleId: v.optional(
          v.pipe(
            v.string(),
            v.description("The identifier for the user's role. It is a string value."),
            v.metadata({ examples: [null] }),
          ),
        ),
        seatNames: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An array of seat names associated with the user. Each item in the array is a string.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        secondaryTeamIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              "An array of identifiers for the user's secondary teams. Each item in the array is a string.",
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PublicUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsUsers202609UserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        idProperty: v.optional(
          v.pipe(v.picklist(['EMAIL', 'USER_ID']), v.metadata({ examples: [null] })),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
