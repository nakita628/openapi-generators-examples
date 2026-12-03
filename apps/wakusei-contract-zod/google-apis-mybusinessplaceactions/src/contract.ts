import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  EmptySchema,
  ListPlaceActionLinksResponseSchema,
  ListPlaceActionTypeMetadataResponseSchema,
  PlaceActionLinkSchema,
} from './components'

export const contract = {
  getV1PlaceActionTypeMetadata: oc
    .route({
      method: 'GET',
      path: '/v1/placeActionTypeMetadata',
      tags: ['placeActionTypeMetadata'],
      description: 'Returns the list of available place action types for a location or country.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        languageCode: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPlaceActionTypeMetadataResponseSchema),
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['locations'],
      description: 'Gets the specified place action link.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(PlaceActionLinkSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['locations'],
      description: 'Deletes a place action link from the specified location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['locations'],
      description: 'Updates the specified place action link and returns it.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the place action link was created.',
            readOnly: true,
          })
          .exactOptional(),
        isEditable: z
          .boolean()
          .meta({
            description: 'Output only. Indicates whether this link can be edited by the client.',
            readOnly: true,
          })
          .exactOptional(),
        isPreferred: z
          .boolean()
          .meta({
            description:
              'Optional. Whether this link is preferred by the merchant. Only one link can be marked as preferred per place action type at a location. If a future request marks a different link as preferred for the same place action type, then the current preferred link (if any exists) will lose its preference.',
          })
          .exactOptional(),
        placeActionType: z
          .enum([
            'PLACE_ACTION_TYPE_UNSPECIFIED',
            'APPOINTMENT',
            'ONLINE_APPOINTMENT',
            'DINING_RESERVATION',
            'FOOD_ORDERING',
            'FOOD_DELIVERY',
            'FOOD_TAKEOUT',
            'SHOP_ONLINE',
          ])
          .meta({
            description:
              'Required. The type of place action that can be performed using this link.',
          })
          .exactOptional(),
        providerType: z
          .enum(['PROVIDER_TYPE_UNSPECIFIED', 'MERCHANT', 'AGGREGATOR_3P'])
          .meta({ description: 'Output only. Specifies the provider type.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the place action link was last modified.',
            readOnly: true,
          })
          .exactOptional(),
        uri: z
          .string()
          .meta({
            description:
              'Required. The link uri. The same uri can be reused for different action types across different locations. However, only one place action link is allowed for each unique combination of (uri, place action type, location).',
          })
          .exactOptional(),
      }),
    )
    .output(PlaceActionLinkSchema),
  getV1ParentPlaceActionLinks: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/placeActionLinks',
      tags: ['locations'],
      description: 'Lists the place action links for the specified location.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListPlaceActionLinksResponseSchema),
  postV1ParentPlaceActionLinks: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/placeActionLinks',
      tags: ['locations'],
      description:
        'Creates a place action link associated with the specified location, and returns it. The request is considered duplicate if the `parent`, `place_action_link.uri` and `place_action_link.place_action_type` are the same as a previous request.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. The time when the place action link was created.',
            readOnly: true,
          })
          .exactOptional(),
        isEditable: z
          .boolean()
          .meta({
            description: 'Output only. Indicates whether this link can be edited by the client.',
            readOnly: true,
          })
          .exactOptional(),
        isPreferred: z
          .boolean()
          .meta({
            description:
              'Optional. Whether this link is preferred by the merchant. Only one link can be marked as preferred per place action type at a location. If a future request marks a different link as preferred for the same place action type, then the current preferred link (if any exists) will lose its preference.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Optional. The resource name, in the format `locations/{location_id}/placeActionLinks/{place_action_link_id}`. The name field will only be considered in UpdatePlaceActionLink and DeletePlaceActionLink requests for updating and deleting links respectively. However, it will be ignored in CreatePlaceActionLink request, where `place_action_link_id` will be assigned by the server on successful creation of a new link and returned as part of the response.',
          })
          .exactOptional(),
        placeActionType: z
          .enum([
            'PLACE_ACTION_TYPE_UNSPECIFIED',
            'APPOINTMENT',
            'ONLINE_APPOINTMENT',
            'DINING_RESERVATION',
            'FOOD_ORDERING',
            'FOOD_DELIVERY',
            'FOOD_TAKEOUT',
            'SHOP_ONLINE',
          ])
          .meta({
            description:
              'Required. The type of place action that can be performed using this link.',
          })
          .exactOptional(),
        providerType: z
          .enum(['PROVIDER_TYPE_UNSPECIFIED', 'MERCHANT', 'AGGREGATOR_3P'])
          .meta({ description: 'Output only. Specifies the provider type.', readOnly: true })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Output only. The time when the place action link was last modified.',
            readOnly: true,
          })
          .exactOptional(),
        uri: z
          .string()
          .meta({
            description:
              'Required. The link uri. The same uri can be reused for different action types across different locations. However, only one place action link is allowed for each unique combination of (uri, place action type, location).',
          })
          .exactOptional(),
      }),
    )
    .output(PlaceActionLinkSchema),
}
