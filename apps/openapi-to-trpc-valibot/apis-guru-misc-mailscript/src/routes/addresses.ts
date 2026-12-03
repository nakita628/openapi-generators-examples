import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
  deleteAddressesAddress: t.procedure.input(v.object({ address: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAddressesAddressKeys: t.procedure
    .input(v.object({ address: v.string() }))
    .output(GetAllKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddressesAddressKeys: t.procedure
    .input(
      v.object({ address: v.string(), name: v.string(), read: v.boolean(), write: v.boolean() }),
    )
    .output(AddKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesAddressKeysKey: t.procedure
    .input(v.object({ address: v.string(), key: v.string() }))
    .output(KeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAddressesAddressKeysKey: t.procedure
    .input(
      v.object({
        address: v.string(),
        key: v.string(),
        name: v.string(),
        read: v.boolean(),
        write: v.boolean(),
      }),
    )
    .output(KeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddressesAddressKeysKey: t.procedure
    .input(v.object({ address: v.string(), key: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
