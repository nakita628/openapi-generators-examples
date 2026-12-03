import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  GetUserActiveExtensionsResponseSchema,
  GetUserBlockListResponseSchema,
  GetUserExtensionsResponseSchema,
  GetUsersResponseSchema,
  UpdateUserExtensionsBodySchema,
  UpdateUserExtensionsResponseSchema,
  UpdateUserResponseSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(v.partial(v.object({ id: v.array(v.string()), login: v.array(v.string()) })))
    .output(GetUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsers: t.procedure
    .input(v.partial(v.object({ description: v.string() })))
    .output(UpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersBlocks: t.procedure
    .input(
      v.object({
        broadcaster_id: v.string(),
        first: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        after: v.optional(v.string()),
      }),
    )
    .output(GetUserBlockListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersBlocks: t.procedure
    .input(
      v.object({
        target_user_id: v.string(),
        source_context: v.optional(v.picklist(['chat', 'whisper'])),
        reason: v.optional(v.picklist(['harassment', 'spam', 'other'])),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersBlocks: t.procedure.input(v.object({ target_user_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExtensionsList: t.procedure.output(GetUserExtensionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExtensions: t.procedure
    .input(v.partial(v.object({ user_id: v.string() })))
    .output(GetUserActiveExtensionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersExtensions: t.procedure
    .input(UpdateUserExtensionsBodySchema)
    .output(UpdateUserExtensionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
