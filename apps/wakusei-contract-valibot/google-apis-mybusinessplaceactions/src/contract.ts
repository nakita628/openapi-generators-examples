import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        languageCode: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the place action link was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isEditable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Indicates whether this link can be edited by the client.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isPreferred: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Whether this link is preferred by the merchant. Only one link can be marked as preferred per place action type at a location. If a future request marks a different link as preferred for the same place action type, then the current preferred link (if any exists) will lose its preference.',
            ),
          ),
        ),
        placeActionType: v.optional(
          v.pipe(
            v.picklist([
              'PLACE_ACTION_TYPE_UNSPECIFIED',
              'APPOINTMENT',
              'ONLINE_APPOINTMENT',
              'DINING_RESERVATION',
              'FOOD_ORDERING',
              'FOOD_DELIVERY',
              'FOOD_TAKEOUT',
              'SHOP_ONLINE',
            ]),
            v.description(
              'Required. The type of place action that can be performed using this link.',
            ),
          ),
        ),
        providerType: v.optional(
          v.pipe(
            v.picklist(['PROVIDER_TYPE_UNSPECIFIED', 'MERCHANT', 'AGGREGATOR_3P']),
            v.description('Output only. Specifies the provider type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the place action link was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The link uri. The same uri can be reused for different action types across different locations. However, only one place action link is allowed for each unique combination of (uri, place action type, location).',
            ),
          ),
        ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        filter: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        createTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the place action link was created.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isEditable: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Output only. Indicates whether this link can be edited by the client.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        isPreferred: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Optional. Whether this link is preferred by the merchant. Only one link can be marked as preferred per place action type at a location. If a future request marks a different link as preferred for the same place action type, then the current preferred link (if any exists) will lose its preference.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The resource name, in the format `locations/{location_id}/placeActionLinks/{place_action_link_id}`. The name field will only be considered in UpdatePlaceActionLink and DeletePlaceActionLink requests for updating and deleting links respectively. However, it will be ignored in CreatePlaceActionLink request, where `place_action_link_id` will be assigned by the server on successful creation of a new link and returned as part of the response.',
            ),
          ),
        ),
        placeActionType: v.optional(
          v.pipe(
            v.picklist([
              'PLACE_ACTION_TYPE_UNSPECIFIED',
              'APPOINTMENT',
              'ONLINE_APPOINTMENT',
              'DINING_RESERVATION',
              'FOOD_ORDERING',
              'FOOD_DELIVERY',
              'FOOD_TAKEOUT',
              'SHOP_ONLINE',
            ]),
            v.description(
              'Required. The type of place action that can be performed using this link.',
            ),
          ),
        ),
        providerType: v.optional(
          v.pipe(
            v.picklist(['PROVIDER_TYPE_UNSPECIFIED', 'MERCHANT', 'AGGREGATOR_3P']),
            v.description('Output only. Specifies the provider type.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Output only. The time when the place action link was last modified.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        uri: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Required. The link uri. The same uri can be reused for different action types across different locations. However, only one place action link is allowed for each unique combination of (uri, place action type, location).',
            ),
          ),
        ),
      }),
    )
    .output(PlaceActionLinkSchema),
}
