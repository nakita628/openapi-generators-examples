import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LinkCollectionSchema, PermissionSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const PermissionRouter = t.router({
  getPermissionPermissionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PermissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPermissionPermissionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionPermissionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPermissionPermissionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(PermissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionPermissionIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ PermissionId: Schema.String, TagId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPermissionPermissionIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ PermissionId: Schema.String, TagId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePermissionPermissionIdTagTagId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ PermissionId: Schema.String, TagId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPermissionPermissionIdTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(LinkCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
