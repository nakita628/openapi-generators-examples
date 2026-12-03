import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LabelSchema, PresenceSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(z.object({ name: z.string().max(2048) }))
    .output(z.array(UserSchema))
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
    .input(z.object({ labelId: z.string().max(2048) }))
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersList: t.procedure
    .input(
      z.object({
        name: z.array(z.string().max(2048)),
        returnFullUserInfo: z.boolean().default(false).exactOptional(),
        secondaryLookup: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.array(UserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersPresence: t.procedure
    .input(z.object({ userIds: z.array(z.string().max(6500)) }))
    .output(z.array(PresenceSchema))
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
      z.object({
        emailAddress: z.string().max(2048),
        secondaryLookup: z.boolean().exactOptional(),
      }),
    )
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdPresence: t.procedure
    .input(z.object({ id: z.string().max(2048) }))
    .output(PresenceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
