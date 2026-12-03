import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FileSchema, FullItemSchema, ItemSchema, PatchSchema, VaultSchema } from '../components'

const t = initTRPC.create()

export const vaultsRouter = t.router({
  getVaults: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.pipe(v.string(), v.metadata({ examples: ['name eq "Some Vault Name"'] })),
        }),
      ),
    )
    .output(v.array(VaultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuid: t.procedure
    .input(v.object({ vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) }))
    .output(VaultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItems: t.procedure
    .input(
      v.object({
        vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        filter: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['title eq "Some Item Name"'] })),
        ),
      }),
    )
    .output(v.array(ItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVaultsVaultUuidItems: t.procedure
    .input(
      v.object({ vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)), body: FullItemSchema }),
    )
    .output(FullItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      v.object({
        vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
      }),
    )
    .output(FullItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      v.object({
        vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        body: FullItemSchema,
      }),
    )
    .output(FullItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      v.object({
        vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVaultsVaultUuidItemsItemUuid: t.procedure
    .input(
      v.object({
        vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        body: PatchSchema,
      }),
    )
    .output(FullItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuidFiles: t.procedure
    .input(
      v.object({
        vaultUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        inline_files: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .output(v.array(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuidFilesFileUuid: t.procedure
    .input(
      v.object({
        vaultUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        fileUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        inline_files: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVaultsVaultUuidItemsItemUuidFilesFileUuidContent: t.procedure
    .input(
      v.object({
        vaultUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        itemUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        fileUuid: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
