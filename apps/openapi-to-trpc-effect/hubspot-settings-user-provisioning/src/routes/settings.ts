import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicUserForwardPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSettingsUsers202609: t.procedure
    .input(Schema.toStandardSchemaV1(UserProvisionRequestSchema))
    .output(Schema.toStandardSchemaV1(PublicUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUsers202609Roles: t.procedure
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicPermissionSetNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUsers202609Seats: t.procedure
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicSeatNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUsers202609Teams: t.procedure
    .output(Schema.toStandardSchemaV1(CollectionResponsePublicTeamNoPagingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsUsers202609UserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          idProperty: Schema.optionalKey(
            Schema.Literals(['EMAIL', 'USER_ID']).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsUsers202609UserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          idProperty: Schema.optionalKey(
            Schema.Literals(['EMAIL', 'USER_ID']).annotate({ jsonSchemaExamples: [null] }),
          ),
          firstName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The first name of the user. It is a string value.',
              jsonSchemaExamples: [null],
            }),
          ),
          lastName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The last name of the user. It is a string value.',
              jsonSchemaExamples: [null],
            }),
          ),
          primaryTeamId: Schema.optionalKey(
            Schema.String.annotate({
              description: "The identifier for the user's primary team. It is a string value.",
              jsonSchemaExamples: [null],
            }),
          ),
          roleId: Schema.optionalKey(
            Schema.String.annotate({
              description: "The identifier for the user's role. It is a string value.",
              jsonSchemaExamples: [null],
            }),
          ),
          seatNames: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                'An array of seat names associated with the user. Each item in the array is a string.',
              jsonSchemaExamples: [null],
            }),
          ),
          secondaryTeamIds: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
              description:
                "An array of identifiers for the user's secondary teams. Each item in the array is a string.",
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsUsers202609UserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          idProperty: Schema.optionalKey(
            Schema.Literals(['EMAIL', 'USER_ID']).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
