import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IdSchema,
  PaginationCountSchema,
  PaginationLengthSchema,
  PaginationPageSchema,
  PaginationPageTotalSchema,
  UserEmailSchema,
  UserIsAdminSchema,
  UserNameSchema,
  UserSchema,
  UserTitleSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        length: z.int().default(10).exactOptional(),
        ordering: z
          .string()
          .meta({ examples: ['-changed'] })
          .exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        count: PaginationCountSchema.exactOptional(),
        length: PaginationLengthSchema.exactOptional(),
        page: PaginationPageSchema.exactOptional(),
        page_total: PaginationPageTotalSchema.exactOptional(),
        results: z.array(UserSchema).meta({ description: 'User objects' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      z.object({
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(z.object({ id: IdSchema }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      z.object({
        id: IdSchema,
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure.input(z.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersId: t.procedure
    .input(
      z.object({
        id: IdSchema,
        email: UserEmailSchema,
        is_admin: UserIsAdminSchema.exactOptional(),
        name: UserNameSchema,
        title: UserTitleSchema.exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
