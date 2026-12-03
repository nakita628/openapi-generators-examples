import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileSchema, FullItemSchema, ItemSchema, PatchSchema, VaultSchema } from '../components'

const t = initTRPC.create()

export const vaultsRouter = t.router({
  getVaults: t.procedure
    .input(
      z.object({
        filter: z
          .string()
          .meta({ examples: ['name eq "Some Vault Name"'] })
          .exactOptional(),
      }),
    )
    .output(z.array(VaultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuid: t.procedure
    .input(z.object({ vaultUuid: z.string().regex(/^[\da-z]{26}$/) }))
    .output(VaultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItems: t.procedure
    .input(
      z.object({
        vaultUuid: z.string().regex(/^[\da-z]{26}$/),
        filter: z
          .string()
          .meta({ examples: ['title eq "Some Item Name"'] })
          .exactOptional(),
      }),
    )
    .output(z.array(ItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultsVaultUuidItems: t.procedure
    .input(z.object({ vaultUuid: z.string().regex(/^[\da-z]{26}$/), body: FullItemSchema }))
    .output(FullItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      z.object({
        vaultUuid: z.string().regex(/^[\da-z]{26}$/),
        itemUuid: z.string().regex(/^[\da-z]{26}$/),
      }),
    )
    .output(FullItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      z.object({
        vaultUuid: z.string().regex(/^[\da-z]{26}$/),
        itemUuid: z.string().regex(/^[\da-z]{26}$/),
        body: FullItemSchema,
      }),
    )
    .output(FullItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      z.object({
        vaultUuid: z.string().regex(/^[\da-z]{26}$/),
        itemUuid: z.string().regex(/^[\da-z]{26}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      z.object({
        vaultUuid: z.string().regex(/^[\da-z]{26}$/),
        itemUuid: z.string().regex(/^[\da-z]{26}$/),
        body: PatchSchema,
      }),
    )
    .output(FullItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuidFiles: t.procedure
    .input(
      z.object({
        vaultUuid: z.uuid(),
        itemUuid: z.uuid(),
        inline_files: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(z.array(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuidFilesFileUuid: t.procedure
    .input(
      z.object({
        vaultUuid: z.uuid(),
        itemUuid: z.uuid(),
        fileUuid: z.uuid(),
        inline_files: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuidFilesFileUuidContent: t.procedure
    .input(z.object({ vaultUuid: z.uuid(), itemUuid: z.uuid(), fileUuid: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
