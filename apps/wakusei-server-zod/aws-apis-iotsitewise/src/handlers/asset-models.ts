import { os } from '@orpc/server'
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

export const getAssetModels = os
  .route({
    method: 'GET',
    path: '/asset-models',
    description: 'Retrieves a paginated list of summaries of all asset models.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z
        .string()
        .regex(/[A-Za-z0-9+\/=]+/)
        .min(1)
        .max(4096)
        .exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAssetModelsAssetModelId = os
  .route({
    method: 'GET',
    path: '/asset-models/{assetModelId}',
    description: 'Retrieves information about an asset model.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      assetModelId: z
        .string()
        .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
        .length(36),
      excludeProperties: z.stringbool().exactOptional(),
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
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .exactOptional(),
      filter: z.enum(['ALL', 'BASE']).exactOptional(),
    }),
  )
  .output(ListAssetModelPropertiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
