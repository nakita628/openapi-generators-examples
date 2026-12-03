import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApiKeyCreateDtoSchema,
  ApiKeyCreateResponseDtoSchema,
  ApiKeyResponseDtoSchema,
  PermissionSchema,
} from '../components'

const t = initTRPC.create()

export const apiKeysRouter = t.router({
  getApiKeys: t.procedure.output(z.array(ApiKeyResponseDtoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiKeys: t.procedure
    .input(ApiKeyCreateDtoSchema)
    .output(ApiKeyCreateResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiKeysMe: t.procedure.output(ApiKeyResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiKeysId: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(ApiKeyResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiKeysId: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        name: z.string().meta({ description: 'API key name' }).exactOptional(),
        permissions: z
          .array(PermissionSchema)
          .min(1)
          .meta({ description: 'List of permissions' })
          .exactOptional(),
      }),
    )
    .output(ApiKeyResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiKeysId: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiKeysIdRotate: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
      }),
    )
    .output(ApiKeyCreateResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
