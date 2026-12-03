import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
        }),
      ),
    )
    .output(ListAssetModelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAssetModels: t.procedure
    .input(
      v.object({
        assetModelName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A unique, friendly name for the asset model.'),
        ),
        assetModelDescription: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('A description for the asset model.'),
          ),
        ),
        assetModelProperties: v.optional(
          v.pipe(
            v.array(AssetModelPropertyDefinitionSchema),
            v.description(
              '<p>The property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
            ),
          ),
        ),
        assetModelHierarchies: v.optional(
          v.pipe(
            v.array(AssetModelHierarchyDefinitionSchema),
            v.description(
              '<p>The hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
            ),
          ),
        ),
        assetModelCompositeModels: v.optional(
          v.pipe(
            v.array(AssetModelCompositeModelDefinitionSchema),
            v.description(
              'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A list of key-value pairs that contain metadata for the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
            ),
          ),
        ),
      }),
    )
    .output(CreateAssetModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetModelsAssetModelId: t.procedure
    .input(
      v.object({
        assetModelId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        excludeProperties: v.optional(v.boolean()),
      }),
    )
    .output(DescribeAssetModelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssetModelsAssetModelId: t.procedure
    .input(
      v.object({
        assetModelId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        assetModelName: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[^\u0000-\u001F\u007F]+/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('A unique, friendly name for the asset model.'),
        ),
        assetModelDescription: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[^\u0000-\u001F\u007F]+/),
              v.minCodePoints(1),
              v.maxCodePoints(2048),
            ),
            v.description('A description for the asset model.'),
          ),
        ),
        assetModelProperties: v.optional(
          v.pipe(
            v.array(AssetModelPropertySchema),
            v.description(
              '<p>The updated property definitions of the asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-properties.html">Asset properties</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 200 properties per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
            ),
          ),
        ),
        assetModelHierarchies: v.optional(
          v.pipe(
            v.array(AssetModelHierarchySchema),
            v.description(
              '<p>The updated hierarchy definitions of the asset model. Each hierarchy specifies an asset model whose assets can be children of any other assets created from this asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/asset-hierarchies.html">Asset hierarchies</a> in the <i>IoT SiteWise User Guide</i>.</p> <p>You can specify up to 10 hierarchies per asset model. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/quotas.html">Quotas</a> in the <i>IoT SiteWise User Guide</i>.</p>',
            ),
          ),
        ),
        assetModelCompositeModels: v.optional(
          v.pipe(
            v.array(AssetModelCompositeModelSchema),
            v.description(
              'The composite asset models that are part of this asset model. Composite asset models are asset models that contain specific properties. Each composite model has a type that defines the properties that the composite model supports. Use composite asset models to define alarms on this asset model.',
            ),
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
            v.description(
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
            ),
          ),
        ),
      }),
    )
    .output(UpdateAssetModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAssetModelsAssetModelId: t.procedure
    .input(
      v.object({
        assetModelId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        clientToken: v.optional(
          v.pipe(v.string(), v.regex(/\S{36,64}/), v.minCodePoints(36), v.maxCodePoints(64)),
        ),
      }),
    )
    .output(DeleteAssetModelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAssetModelsAssetModelIdProperties: t.procedure
    .input(
      v.object({
        assetModelId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
        filter: v.optional(v.picklist(['ALL', 'BASE'])),
      }),
    )
    .output(ListAssetModelPropertiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
