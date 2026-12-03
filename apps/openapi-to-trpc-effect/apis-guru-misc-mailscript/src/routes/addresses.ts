import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddAddressRequestSchema,
  AddKeyResponseSchema,
  GetAllAddressesResponseSchema,
  GetAllKeysResponseSchema,
  KeySchema,
} from '../components'

const t = initTRPC.create()

export const addressesRouter = t.router({
  getAddresses: t.procedure
    .output(Schema.toStandardSchemaV1(GetAllAddressesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddresses: t.procedure
    .input(Schema.toStandardSchemaV1(AddAddressRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddressesAddress: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesAddressKeys: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetAllKeysResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAddressesAddressKeys: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String,
          name: Schema.String,
          read: Schema.Boolean,
          write: Schema.Boolean,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddressesAddressKeysKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String, key: Schema.String })))
    .output(Schema.toStandardSchemaV1(KeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAddressesAddressKeysKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.String,
          key: Schema.String,
          name: Schema.String,
          read: Schema.Boolean,
          write: Schema.Boolean,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(KeySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAddressesAddressKeysKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address: Schema.String, key: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
