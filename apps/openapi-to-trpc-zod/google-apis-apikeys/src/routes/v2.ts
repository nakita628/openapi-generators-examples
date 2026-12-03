import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OperationSchema,
  V2GetKeyStringResponseSchema,
  V2KeySchema,
  V2ListKeysResponseSchema,
  V2LookupKeyResponseSchema,
  V2RestrictionsSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2KeysLookupKey: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        keyString: z.string().exactOptional(),
      }),
    )
    .output(V2LookupKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(V2KeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        etag: z.string().exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Annotations is an unstructured key-value map stored with a policy that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. A timestamp identifying the time this key was originally created.',
            readOnly: true,
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description:
              'Output only. A timestamp when this key was deleted. If the resource is not deleted, this must be empty.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Human-readable display name of this key that you can modify. The maximum length is 63 characters.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Output only. A checksum computed by the server based on the current value of the Key resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. See https://google.aip.dev/154.',
            readOnly: true,
          })
          .exactOptional(),
        keyString: z
          .string()
          .meta({
            description:
              'Output only. An encrypted and signed value held by this key. This field can be accessed only through the `GetKeyString` method.',
            readOnly: true,
          })
          .exactOptional(),
        restrictions: V2RestrictionsSchema.meta({
          description: 'Key restrictions.',
        }).exactOptional(),
        uid: z
          .string()
          .meta({ description: 'Output only. Unique id in UUID4 format.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. A timestamp identifying the time this key was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2NameKeyString: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(V2GetKeyStringResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NameUndelete: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ParentKeys: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        showDeleted: z.boolean().exactOptional(),
      }),
    )
    .output(V2ListKeysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ParentKeys: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        keyId: z.string().exactOptional(),
        annotations: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Annotations is an unstructured key-value map stored with a policy that may be set by external tools to store and retrieve arbitrary metadata. They are not queryable and should be preserved when modifying objects.',
          })
          .exactOptional(),
        createTime: z
          .string()
          .meta({
            description:
              'Output only. A timestamp identifying the time this key was originally created.',
            readOnly: true,
          })
          .exactOptional(),
        deleteTime: z
          .string()
          .meta({
            description:
              'Output only. A timestamp when this key was deleted. If the resource is not deleted, this must be empty.',
            readOnly: true,
          })
          .exactOptional(),
        displayName: z
          .string()
          .meta({
            description:
              'Human-readable display name of this key that you can modify. The maximum length is 63 characters.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              'Output only. A checksum computed by the server based on the current value of the Key resource. This may be sent on update and delete requests to ensure the client has an up-to-date value before proceeding. See https://google.aip.dev/154.',
            readOnly: true,
          })
          .exactOptional(),
        keyString: z
          .string()
          .meta({
            description:
              'Output only. An encrypted and signed value held by this key. This field can be accessed only through the `GetKeyString` method.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the key. The `name` has the form: `projects//locations/global/keys/`. For example: `projects/123456867718/locations/global/keys/b7ff1f9f-8275-410a-94dd-3855ee9b5dd2` NOTE: Key is a global resource; hence the only supported value for location is `global`.',
            readOnly: true,
          })
          .exactOptional(),
        restrictions: V2RestrictionsSchema.meta({
          description: 'Key restrictions.',
        }).exactOptional(),
        uid: z
          .string()
          .meta({ description: 'Output only. Unique id in UUID4 format.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. A timestamp identifying the time this key was last updated.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
