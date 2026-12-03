import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssetModelCompositeModelDefinitionSchema,
  AssetModelCompositeModelSchema,
  AssetModelHierarchyDefinitionSchema,
  AssetModelHierarchySchema,
  AssetModelPropertyDefinitionSchema,
  AssetModelPropertySchema,
  CreateAssetModelResponseSchema,
  DeleteAssetModelResponseSchema,
  DescribeAssetModelResponseSchema,
  ListAssetModelPropertiesResponseSchema,
  ListAssetModelsResponseSchema,
  TagValueSchema,
  UpdateAssetModelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assetModelsRouter = t.router({
  getAssetModels: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListAssetModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetModels: t.procedure
    .input(
      z.object({
        assetModelName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A unique, friendly name for the asset model.' }),
        assetModelDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A description for the asset model.' })
          .exactOptional(),
        assetModelProperties: z
          .array(AssetModelPropertyDefinitionSchema)
          .meta({
            description:
              '<p>The property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
          })
          .exactOptional(),
        assetModelHierarchies: z
          .array(AssetModelHierarchyDefinitionSchema)
          .meta({
            description:
              '<p>The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
          })
          .exactOptional(),
        assetModelCompositeModels: z
          .array(AssetModelCompositeModelDefinitionSchema)
          .meta({
            description:
              'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A list of key-value pairs that contain metadata for the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateAssetModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetModelsAssetModelId: t.procedure
    .input(
      z.object({
        assetModelId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        excludeProperties: z.boolean().exactOptional(),
      }),
    )
    .output(DescribeAssetModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssetModelsAssetModelId: t.procedure
    .input(
      z.object({
        assetModelId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        assetModelName: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(256)
          .meta({ description: 'A unique, friendly name for the asset model.' }),
        assetModelDescription: z
          .string()
          .regex(/[^\u0000-\u001F\u007F]+/)
          .min(1)
          .max(2048)
          .meta({ description: 'A description for the asset model.' })
          .exactOptional(),
        assetModelProperties: z
          .array(AssetModelPropertySchema)
          .meta({
            description:
              '<p>The updated property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
          })
          .exactOptional(),
        assetModelHierarchies: z
          .array(AssetModelHierarchySchema)
          .meta({
            description:
              '<p>The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
          })
          .exactOptional(),
        assetModelCompositeModels: z
          .array(AssetModelCompositeModelSchema)
          .meta({
            description:
              'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
          })
          .exactOptional(),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .meta({
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateAssetModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssetModelsAssetModelId: t.procedure
    .input(
      z.object({
        assetModelId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        clientToken: z
          .string()
          .regex(/\S{36,64}/)
          .min(36)
          .max(64)
          .exactOptional(),
      }),
    )
    .output(DeleteAssetModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetModelsAssetModelIdProperties: t.procedure
    .input(
      z.object({
        assetModelId: z
          .string()
          .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .length(36),
        nextToken: z
          .string()
          .regex(/[A-Za-z0-9+\/=]+/)
          .min(1)
          .max(4096)
          .exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
        filter: z.enum(['ALL', 'BASE']).exactOptional(),
      }),
    )
    .output(ListAssetModelPropertiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
