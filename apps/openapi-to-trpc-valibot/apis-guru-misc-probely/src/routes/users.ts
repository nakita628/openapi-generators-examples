import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        page: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
        length: v.optional(v.pipe(v.number(), v.integer()), 10),
        ordering: v.optional(v.pipe(v.string(), v.metadata({ examples: ['-changed'] }))),
        search: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: PaginationCountSchema,
          length: PaginationLengthSchema,
          page: PaginationPageSchema,
          page_total: PaginationPageTotalSchema,
          results: v.pipe(v.array(UserSchema), v.description('User objects')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      v.object({
        email: UserEmailSchema,
        is_admin: v.optional(UserIsAdminSchema),
        name: UserNameSchema,
        title: v.optional(UserTitleSchema),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(v.object({ id: IdSchema }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      v.object({
        id: IdSchema,
        email: UserEmailSchema,
        is_admin: v.optional(UserIsAdminSchema),
        name: UserNameSchema,
        title: v.optional(UserTitleSchema),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure.input(v.object({ id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersId: t.procedure
    .input(
      v.object({
        id: IdSchema,
        email: UserEmailSchema,
        is_admin: v.optional(UserIsAdminSchema),
        name: UserNameSchema,
        title: v.optional(UserTitleSchema),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
