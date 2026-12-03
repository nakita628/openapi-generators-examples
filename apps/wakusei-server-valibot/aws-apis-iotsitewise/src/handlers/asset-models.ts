import { os } from '@orpc/server'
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

export const getAssetModels = os
  .route({
    method: 'GET',
    path: '/asset-models',
    description: 'Retrieves a paginated list of summaries of all asset models.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
    }),
  )
  .output(ListAssetModelsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAssetModels = os
  .route({
    method: 'POST',
    path: '/asset-models',
    description:
      'Creates an asset model from specified property and hierarchy definitions. You create assets from asset models. With asset models, you can easily create assets of the same type that have standardized definitions. Each asset created from a model inherits the asset model\'s property and hierarchy definitions. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/define-models.html">Defining asset models</a> in the <i>IoT SiteWise User Guide</i>.',
    successStatus: 202,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetModelsAssetModelId = os
  .route({
    method: 'GET',
    path: '/asset-models/{assetModelId}',
    description: 'Retrieves information about an asset model.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      assetModelId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      excludeProperties: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(DescribeAssetModelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAssetModelsAssetModelId = os
  .route({
    method: 'PUT',
    path: '/asset-models/{assetModelId}',
    description:
      '<p>Updates an asset model and all of the assets that were created from the model. Each asset created from the model inherits the updated asset model\'s property and hierarchy definitions. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/update-assets-and-models.html">Updating assets and models</a> in the <i>IoT SiteWise User Guide</i>.</p> <important> <p>This operation overwrites the existing model with the provided model. To avoid deleting your asset model\'s properties or hierarchies, you must include their IDs and definitions in the updated asset model payload. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/APIReference/API_DescribeAssetModel.html">DescribeAssetModel</a>.</p> <p>If you remove a property from an asset model, IoT SiteWise deletes all previous data for that property. If you remove a hierarchy definition from an asset model, IoT SiteWise disassociates every asset associated with that hierarchy. You can\'t change the type or data type of an existing property.</p> </important>',
    successStatus: 202,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAssetModelsAssetModelId = os
  .route({
    method: 'DELETE',
    path: '/asset-models/{assetModelId}',
    description:
      'Deletes an asset model. This action can\'t be undone. You must delete all assets created from an asset model before you can delete the model. Also, you can\'t delete an asset model if a parent asset model exists that contains a property formula expression that depends on the asset model that you want to delete. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/delete-assets-and-models.html">Deleting assets and models</a> in the <i>IoT SiteWise User Guide</i>.',
    successStatus: 202,
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetModelsAssetModelIdProperties = os
  .route({
    method: 'GET',
    path: '/asset-models/{assetModelId}/properties',
    description:
      'Retrieves a paginated list of properties associated with an asset model. If you update properties associated with the model before you finish listing all the properties, you need to start all over again.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      assetModelId: v.pipe(
        v.string(),
        v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
        v.codePoints(36),
      ),
      nextToken: v.optional(
        v.pipe(v.string(), v.regex(/[A-Za-z0-9+\/=]+/), v.minCodePoints(1), v.maxCodePoints(4096)),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(250),
        ),
      ),
      filter: v.optional(v.picklist(['ALL', 'BASE'])),
    }),
  )
  .output(ListAssetModelPropertiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
