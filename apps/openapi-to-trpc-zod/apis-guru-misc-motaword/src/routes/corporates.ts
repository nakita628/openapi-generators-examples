import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CorporateAccountSchema,
  PermissionListSchema,
  UserGroupListSchema,
  UserGroupSchema,
  UserListSchema,
} from '../components'

const t = initTRPC.create()

export const corporatesRouter = t.router({
  getCorporatesAll: t.procedure.output(z.array(CorporateAccountSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCorporatesCorporateId: t.procedure
    .input(
      z.object({
        corporateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(CorporateAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporatesCorporateIdPermissions: t.procedure
    .input(
      z.object({
        corporateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(PermissionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporatesCorporateIdUserGroups: t.procedure
    .input(
      z.object({
        corporateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserGroupListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCorporatesCorporateIdUserGroups: t.procedure
    .input(
      z.object({
        corporateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        corporate_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        name: z.string().exactOptional(),
        permissions: z.array(z.string()).exactOptional(),
      }),
    )
    .output(UserGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCorporatesCorporateIdUsers: t.procedure
    .input(
      z.object({
        corporateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
