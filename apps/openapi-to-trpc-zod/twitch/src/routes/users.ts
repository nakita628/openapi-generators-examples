import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(
      z.object({
        id: z.array(z.string()).exactOptional(),
        login: z.array(z.string()).exactOptional(),
      }),
    )
    .output(GetUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsers: t.procedure
    .input(z.object({ description: z.string().exactOptional() }))
    .output(UpdateUserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersBlocks: t.procedure
    .input(
      z.object({
        broadcaster_id: z.string(),
        first: z.int32().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(GetUserBlockListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersBlocks: t.procedure
    .input(
      z.object({
        target_user_id: z.string(),
        source_context: z.enum(['chat', 'whisper']).exactOptional(),
        reason: z.enum(['harassment', 'spam', 'other']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersBlocks: t.procedure.input(z.object({ target_user_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExtensionsList: t.procedure.output(GetUserExtensionsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersExtensions: t.procedure
    .input(z.object({ user_id: z.string().exactOptional() }))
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
