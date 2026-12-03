import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NestedAddressSchema, PaginatedUserListSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
        cursor: z.int().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedUserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']).exactOptional(),
        address: NestedAddressSchema.exactOptional(),
        display_name: z.string().meta({ readOnly: true }),
        email: z.email(),
        first_name: z.string().max(30).exactOptional(),
        id: z.uuid().meta({ readOnly: true }),
        last_name: z.string().max(30).exactOptional(),
        password: z.string().meta({ writeOnly: true }).exactOptional(),
        phone: z.string().max(128).exactOptional(),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional(), id: z.uuid() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']).exactOptional(),
        id: z.uuid(),
        address: NestedAddressSchema.exactOptional(),
        display_name: z.string().meta({ readOnly: true }),
        email: z.email(),
        first_name: z.string().max(30).exactOptional(),
        last_name: z.string().max(30).exactOptional(),
        phone: z.string().max(128).exactOptional(),
        url: z.url().meta({ readOnly: true }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional(), id: z.uuid() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']).exactOptional(),
        id: z.uuid(),
        address: NestedAddressSchema.exactOptional(),
        display_name: z.string().meta({ readOnly: true }).exactOptional(),
        email: z.email().exactOptional(),
        first_name: z.string().max(30).exactOptional(),
        last_name: z.string().max(30).exactOptional(),
        phone: z.string().max(128).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdActivate: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']).exactOptional(),
        id: z.uuid(),
        password: z.string().meta({ writeOnly: true }).exactOptional(),
        token: z.uuid().meta({ writeOnly: true }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOnDuty: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional(), id: z.uuid() }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdOnDuty: t.procedure
    .input(
      z.object({ format: z.enum(['json', 'xml']).exactOptional(), id: z.uuid(), account: z.url() }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdOnDuty: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional(), id: z.uuid() }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
