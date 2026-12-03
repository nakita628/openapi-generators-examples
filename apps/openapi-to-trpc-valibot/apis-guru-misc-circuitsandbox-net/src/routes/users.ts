import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LabelSchema, PresenceSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersLabels: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUsersLabels: t.procedure.output(LabelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersLabelsLabelId: t.procedure
    .input(v.object({ labelId: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersList: t.procedure
    .input(
      v.object({
        name: v.array(v.pipe(v.string(), v.maxCodePoints(2048))),
        returnFullUserInfo: v.optional(v.boolean(), false),
        secondaryLookup: v.optional(v.boolean(), false),
      }),
    )
    .output(v.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersPresence: t.procedure
    .input(v.object({ userIds: v.array(v.pipe(v.string(), v.maxCodePoints(6500))) }))
    .output(v.array(PresenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersPresence: t.procedure.output(PresenceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersProfile: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUsersProfile: t.procedure.output(UserSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersSupportinfo: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersEmailAddressGetUserByEmail: t.procedure
    .input(
      v.object({
        emailAddress: v.pipe(v.string(), v.maxCodePoints(2048)),
        secondaryLookup: v.optional(v.boolean()),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdPresence: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(2048)) }))
    .output(PresenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
