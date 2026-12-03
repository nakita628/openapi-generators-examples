import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddAddressRequestSchema,
  AddKeyResponseSchema,
  GetAllAddressesResponseSchema,
  GetAllKeysResponseSchema,
  KeySchema,
} from '../components'

const t = initTRPC.create()

export const addressesRouter = t.router({
  getAddresses: t.procedure.output(GetAllAddressesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAddresses: t.procedure.input(AddAddressRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAddressesAddress: t.procedure.input(z.object({ address: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAddressesAddressKeys: t.procedure
    .input(z.object({ address: z.string() }))
    .output(GetAllKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddressesAddressKeys: t.procedure
    .input(
      z.object({ address: z.string(), name: z.string(), read: z.boolean(), write: z.boolean() }),
    )
    .output(AddKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesAddressKeysKey: t.procedure
    .input(z.object({ address: z.string(), key: z.string() }))
    .output(KeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAddressesAddressKeysKey: t.procedure
    .input(
      z.object({
        address: z.string(),
        key: z.string(),
        name: z.string(),
        read: z.boolean(),
        write: z.boolean(),
      }),
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddressesAddressKeysKey: t.procedure
    .input(z.object({ address: z.string(), key: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
