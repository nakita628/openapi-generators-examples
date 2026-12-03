import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  BlobSchema,
  BootCountSchema,
  CodeHexSchema,
  ConfigRequestSchema,
  ConfigSchema,
  CustomSchema,
  EventSchema,
  EventTopicActionSchema,
  EventTopicResourceTypeSchema,
  IdReadOnlySchema,
  IdSchema,
  IsOnlineSchema,
  ItemListSchema,
  ItemProtocolSchema,
  ItemSchema,
  ItemTypeSchema,
  KeySchema,
  KeyValuePairSchema,
  LabelSchema,
  ListOfItemIdsSchema,
  LocationRequestSchema,
  LocationRuleParametersSchema,
  LocationRuleSchema,
  LocationRuleTypeSchema,
  LocationRuleUpdateSchema,
  LocationSchema,
  MetadataSchema,
  MoveCountSchema,
  NameSchema,
  PresenceSchema,
  ProximitySchema,
  RequestCounterSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  ResponseListResourceSchema,
  RestartRequestSchema,
  RuleEnabledSchema,
  SerialNumberSchema,
  ServiceSchema,
  SpotGetSchema,
  SpotListSchema,
  SpotSetCreateSchema,
  SpotSetSchema,
  SubscriptionSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeExpireSchema,
  TimeMovedSchema,
  TimeUpdatedSchema,
  UrlSchema,
  UserSchema,
  VersionSchema,
} from './components'

export const contract = {
  getAuthinfo: oc
    .route({
      method: 'GET',
      path: '/authinfo',
      tags: ['authinfo'],
      summary: 'Authentication information',
      successDescription: 'A JSON object containing the authentication information',
    })
    .output(
      z.object({
        api_key_id: z
          .string()
          .meta({
            description:
              'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
            examples: ['5b7d6cbd7503c445552a1664'],
          })
          .exactOptional(),
        auth_method: z
          .enum(['user_session', 'internal', 'static_api_key'])
          .meta({ description: 'What kind of authentication was used' })
          .exactOptional(),
        authenticated: z
          .boolean()
          .meta({ description: 'Whether or not you are authenticated' })
          .exactOptional(),
        permissions: z
          .object({
            mutate: z
              .boolean()
              .meta({ description: 'Whether or not this session can mutate resources' })
              .exactOptional(),
          })
          .exactOptional(),
        url: UrlSchema.exactOptional(),
        user_id: z
          .string()
          .meta({
            description:
              'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
            examples: ['5b7d6cbd7503c445552a1664'],
          })
          .exactOptional(),
      }),
    ),
  getBlobs: oc
    .route({
      method: 'GET',
      path: '/blobs',
      tags: ['blobs'],
      summary: 'Get all binary large objects (blob)',
      successDescription: 'A JSON object containing a list of blobs',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        hash: z.string().exactOptional(),
        blob_key: z.string().exactOptional(),
        content_type: z.string().exactOptional(),
        filename: z.string().exactOptional(),
        time_last_accessed: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(BlobSchema).exactOptional() }),
      ),
    ),
  postBlobs: oc
    .route({
      method: 'POST',
      path: '/blobs',
      tags: ['blobs'],
      summary: 'Create binary large object (blob) metadata',
      successStatus: 201,
      successDescription: 'A JSON object containing the newly added resource',
    })
    .input(BlobSchema)
    .output(ResponseDefaultResourceSchema),
  getBlobsId: oc
    .route({
      method: 'GET',
      path: '/blobs/{id}',
      tags: ['blobs'],
      summary: 'Get binary large object (blob)',
      successDescription: 'A JSON object containing the blob',
    })
    .input(z.object({ id: z.string() }))
    .output(BlobSchema),
  deleteBlobsId: oc
    .route({
      method: 'DELETE',
      path: '/blobs/{id}',
      tags: ['blobs'],
      summary: 'Delete binary large object (blob)',
      successDescription: 'A JSON object containing the deleted resource',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema),
  getBlobsIdDownloadFilename: oc
    .route({
      method: 'GET',
      path: '/blobs/{id}/download/{filename}',
      tags: ['blobs'],
      summary: 'Download a binary large object (blob)',
      successDescription: 'The stored binary blob',
    })
    .input(z.object({ id: z.string(), filename: z.string() })),
  postBlobsIdUpload: oc
    .route({
      method: 'POST',
      path: '/blobs/{id}/upload',
      tags: ['blobs'],
      summary: 'Create binary large object (blob)',
      successDescription: 'Upload was successful',
    })
    .input(z.object({ id: z.string() })),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['events'],
      summary: 'Get all events',
      successDescription: 'A JSON object containing a list of events',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        'topic.resource_type': EventTopicResourceTypeSchema.exactOptional(),
        'topic.action': EventTopicActionSchema.exactOptional(),
        'topic.resource': IdReadOnlySchema.exactOptional(),
        time_event: TimeExpireSchema.exactOptional(),
        time_expire: TimeExpireSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(EventSchema).exactOptional() }),
      ),
    ),
  getEventsId: oc
    .route({
      method: 'GET',
      path: '/events/{id}',
      tags: ['events'],
      summary: 'Get event',
      successDescription: 'A JSON object containing the event',
    })
    .input(z.object({ id: z.string() }))
    .output(EventSchema),
  getItems: oc
    .route({
      method: 'GET',
      path: '/items',
      tags: ['items'],
      summary: 'Get all items',
      successDescription: 'A JSON object containing a list of items',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        after_code: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        before_code: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        from_code: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        until_code: z.string().exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        code_hex: CodeHexSchema.exactOptional(),
        is_present: z.stringbool().exactOptional(),
        label: LabelSchema.exactOptional(),
        location: IdReadOnlySchema.exactOptional(),
        metadata: z.string().exactOptional(),
        move_count: MoveCountSchema.exactOptional(),
        protocol: ItemProtocolSchema.exactOptional(),
        sets: IdReadOnlySchema.exactOptional(),
        technology: TechnologySchema.exactOptional(),
        text: z.string().exactOptional(),
        time_last_present: z.string().exactOptional(),
        time_moved: TimeMovedSchema.exactOptional(),
        type: ItemTypeSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(ItemSchema).exactOptional() }),
      ),
    ),
  postItems: oc
    .route({
      method: 'POST',
      path: '/items',
      tags: ['items'],
      summary: 'Create item',
      successDescription: 'A JSON object containing the newly added resource',
    })
    .input(ItemSchema)
    .output(ResponseDefaultResourceSchema),
  getItemsId: oc
    .route({
      method: 'GET',
      path: '/items/{id}',
      tags: ['items'],
      summary: 'Get item',
      successDescription: 'A JSON object containing the items',
    })
    .input(z.object({ id: z.string() }))
    .output(ItemSchema),
  putItemsId: oc
    .route({
      method: 'PUT',
      path: '/items/{id}',
      tags: ['items'],
      summary: 'Update existing item',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(
      z.object({
        id: z.string(),
        config_request: ConfigRequestSchema.exactOptional(),
        custom: CustomSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        location_request: LocationRequestSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema),
  deleteItemsId: oc
    .route({
      method: 'DELETE',
      path: '/items/{id}',
      tags: ['items'],
      summary: 'Delete item',
      successDescription: 'A JSON object containing the deleted resource',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema),
  getKeys: oc
    .route({
      method: 'GET',
      path: '/keys',
      tags: ['keys'],
      summary: 'Get all keys',
      description: 'Can only be used by an **administrative** user.',
      successDescription: 'A JSON object containing a list of keys',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        secret: z.string().exactOptional(),
        label: z.string().exactOptional(),
        is_read_only: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(KeySchema).exactOptional() }),
      ),
    ),
  postKeys: oc
    .route({
      method: 'POST',
      path: '/keys',
      tags: ['keys'],
      summary: 'Create key',
      description: 'Can only be used by an **administrative** user.',
      successStatus: 201,
      successDescription: 'A JSON object containing the newly added resource',
    })
    .input(KeySchema)
    .output(ResponseDefaultResourceSchema),
  getKeysId: oc
    .route({
      method: 'GET',
      path: '/keys/{id}',
      tags: ['keys'],
      summary: 'Get key',
      description: 'Can only be used by an **administrative** user.',
      successDescription: 'A JSON object containing the key',
    })
    .input(z.object({ id: z.string() }))
    .output(KeySchema),
  putKeysId: oc
    .route({
      method: 'PUT',
      path: '/keys/{id}',
      tags: ['keys'],
      summary: 'Update existing key',
      description: 'Can only be used by an **administrative** user.',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(
      z.object({
        id: z.string(),
        is_read_only: z
          .boolean()
          .meta({ description: 'Whether or not this key can only read and not write.' })
          .exactOptional(),
        label: z.string().meta({ description: 'Custom label for this API key.' }).exactOptional(),
        secret: z
          .string()
          .meta({
            description: 'The secret token for authentication.',
            examples: ['59cb1e86-a08d-44c9-9b37-c27f4ccd97f4'],
            readOnly: true,
          })
          .exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        url: UrlSchema.exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema),
  deleteKeysId: oc
    .route({
      method: 'DELETE',
      path: '/keys/{id}',
      tags: ['keys'],
      summary: 'Delete key',
      description: 'Can only be used by an **administrative** user.',
      successDescription: 'A JSON object containing the deleted resource',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema),
  getKvpairs: oc
    .route({
      method: 'GET',
      path: '/kvpairs',
      tags: ['kvpairs'],
      summary: 'Get all key-value pairs',
      successDescription: 'A JSON object containing a list of key-value pairs',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        kv_key: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(KeyValuePairSchema).exactOptional() }),
      ),
    ),
  postKvpairs: oc
    .route({
      method: 'POST',
      path: '/kvpairs',
      tags: ['kvpairs'],
      summary: 'Create key-value pair',
      successStatus: 201,
      successDescription: 'A JSON object containing the newly added resource',
    })
    .input(KeyValuePairSchema)
    .output(ResponseDefaultResourceSchema),
  getKvpairsId: oc
    .route({
      method: 'GET',
      path: '/kvpairs/{id}',
      tags: ['kvpairs'],
      summary: 'Get key-value pair',
      successDescription: 'A JSON object containing the subscription',
    })
    .input(z.object({ id: z.string() }))
    .output(KeyValuePairSchema),
  putKvpairsId: oc
    .route({
      method: 'PUT',
      path: '/kvpairs/{id}',
      tags: ['kvpairs'],
      summary: 'Update existing Key-value pair',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(
      z.object({
        id: z.string(),
        kv_value: z
          .any()
          .nullable()
          .meta({ description: 'The value of the key value pair.', examples: ['all the bars'] })
          .exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema),
  deleteKvpairsId: oc
    .route({
      method: 'DELETE',
      path: '/kvpairs/{id}',
      tags: ['kvpairs'],
      summary: 'Delete key-value pair',
      successDescription: 'A JSON object containing the deleted resource',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema),
  getLocationrules: oc
    .route({
      method: 'GET',
      path: '/locationrules',
      tags: ['locationrules'],
      summary: 'Get all location rules',
      successDescription: 'A JSON object containing a list of location rules',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        type: LocationRuleTypeSchema.exactOptional(),
        enabled: RuleEnabledSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(LocationRuleSchema).exactOptional() }),
      ),
    ),
  postLocationrules: oc
    .route({
      method: 'POST',
      path: '/locationrules',
      tags: ['locationrules'],
      summary: 'Create location rule',
      successDescription: 'A JSON object containing the newly added resource',
    })
    .input(LocationRuleUpdateSchema)
    .output(ResponseDefaultResourceSchema),
  getLocationrulesId: oc
    .route({
      method: 'GET',
      path: '/locationrules/{id}',
      tags: ['locationrules'],
      summary: 'Get location rule',
      successDescription: 'A JSON object containing the location rule',
    })
    .input(z.object({ id: z.string() }))
    .output(LocationRuleSchema),
  putLocationrulesId: oc
    .route({
      method: 'PUT',
      path: '/locationrules/{id}',
      tags: ['locationrules'],
      summary: 'Update existing location rule',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(
      z.object({
        id: z.string(),
        conditions: z
          .object({
            from_location: IdSchema.exactOptional(),
            to_location: IdSchema.exactOptional(),
          })
          .meta({
            description:
              'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
          })
          .exactOptional(),
        enabled: RuleEnabledSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        parameters: LocationRuleParametersSchema.exactOptional(),
        type: LocationRuleTypeSchema.exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema),
  deleteLocationrulesId: oc
    .route({
      method: 'DELETE',
      path: '/locationrules/{id}',
      tags: ['locationrules'],
      summary: 'Delete location rule',
      successDescription: 'A JSON object containing the deleted resource',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema),
  getLocations: oc
    .route({
      method: 'GET',
      path: '/locations',
      tags: ['locations'],
      summary: 'Get all locations',
      successDescription: 'A JSON object containing a list of locations',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        metadata: z.string().exactOptional(),
        text: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(LocationSchema).exactOptional() }),
      ),
    ),
  postLocations: oc
    .route({
      method: 'POST',
      path: '/locations',
      tags: ['locations'],
      summary: 'Create location',
      successStatus: 201,
      successDescription: 'A JSON object containing the newly added resource',
    })
    .input(LocationSchema)
    .output(ResponseDefaultResourceSchema),
  getLocationsId: oc
    .route({
      method: 'GET',
      path: '/locations/{id}',
      tags: ['locations'],
      summary: 'Get location',
      successDescription: 'A JSON object containing the location',
    })
    .input(z.object({ id: z.string() }))
    .output(LocationSchema),
  putLocationsId: oc
    .route({
      method: 'PUT',
      path: '/locations/{id}',
      tags: ['locations'],
      summary: 'Update existing location',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(
      z.object({
        id: z.string(),
        custom: CustomSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        url: UrlSchema.exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema),
  deleteLocationsId: oc
    .route({
      method: 'DELETE',
      path: '/locations/{id}',
      tags: ['locations'],
      summary: 'Delete location',
      successDescription: 'A JSON object containing the deleted resource',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema),
  getPresences: oc
    .route({
      method: 'GET',
      path: '/presences',
      tags: ['presences'],
      summary: 'Get all presences',
      successDescription: 'A JSON object containing a list of presences',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        item: IdReadOnlySchema.exactOptional(),
        location: IdReadOnlySchema.exactOptional(),
        proximity: ProximitySchema.exactOptional(),
        technology: TechnologySchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(PresenceSchema).exactOptional() }),
      ),
    ),
  getPresencesId: oc
    .route({
      method: 'GET',
      path: '/presences/{id}',
      tags: ['presences'],
      summary: 'Get presence',
      successDescription: 'A JSON object containing the presence',
    })
    .input(z.object({ id: z.string() }))
    .output(PresenceSchema),
  getServices: oc
    .route({
      method: 'GET',
      path: '/services',
      tags: ['services'],
      summary: 'Get all services',
      successDescription: 'A JSON object containing a list of services',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        name: NameSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(ServiceSchema).exactOptional() }),
      ),
    ),
  getServicesId: oc
    .route({
      method: 'GET',
      path: '/services/{id}',
      tags: ['services'],
      summary: 'Get service',
      successDescription: 'A JSON object containing the service',
    })
    .input(z.object({ id: z.string() }))
    .output(ServiceSchema),
  putServicesId: oc
    .route({
      method: 'PUT',
      path: '/services/{id}',
      tags: ['services'],
      summary: 'Update existing service',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(
      z.object({
        id: z.string(),
        boot_count: BootCountSchema.exactOptional(),
        config: ConfigSchema.exactOptional(),
        config_request: ConfigRequestSchema.exactOptional(),
        name: NameSchema.exactOptional(),
        restart_request: RestartRequestSchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        url: UrlSchema.exactOptional(),
        version: VersionSchema.exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema),
  getSetsItemlists: oc
    .route({
      method: 'GET',
      path: '/sets/itemlists',
      tags: ['sets'],
      summary: 'Get all item lists',
      successDescription: 'A JSON object containing a list of item lists',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        metadata: z.string().exactOptional(),
        text: z.string().exactOptional(),
        total: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sha1: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(ItemListSchema).exactOptional() }),
      ),
    ),
  postSetsItemlists: oc
    .route({
      method: 'POST',
      path: '/sets/itemlists',
      tags: ['sets'],
      summary: 'Create item list',
      successStatus: 201,
      successDescription: 'A JSON object containing the newly added resource',
    })
    .input(ItemListSchema)
    .output(ResponseDefaultResourceSchema),
  getSetsItemlistsId: oc
    .route({
      method: 'GET',
      path: '/sets/itemlists/{id}',
      tags: ['sets'],
      summary: 'Get item list',
      successDescription: 'A JSON object containing the item list',
    })
    .input(z.object({ id: z.string() }))
    .output(ItemListSchema),
  putSetsItemlistsId: oc
    .route({
      method: 'PUT',
      path: '/sets/itemlists/{id}',
      tags: ['sets'],
      summary: 'Update existing item list',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(
      z.object({
        id: z.string(),
        custom: CustomSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        list: UrlSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        sha1: z
          .string()
          .meta({
            description:
              'The sha1 checksum of the list. This will change when the list is mutated.',
            readOnly: true,
          })
          .exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        total: z
          .int()
          .meta({ description: 'Total amount of items in this set', examples: [2], readOnly: true })
          .exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema),
  deleteSetsItemlistsId: oc
    .route({
      method: 'DELETE',
      path: '/sets/itemlists/{id}',
      tags: ['sets'],
      summary: 'Delete item list',
      successDescription: 'A JSON object containing the deleted resource',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema),
  getSetsItemlistsIdIds: oc
    .route({
      method: 'GET',
      path: '/sets/itemlists/{id}/ids',
      tags: ['sets'],
      summary: 'Get item ids for this list',
      successDescription: 'An array object containing the item ids for this list',
    })
    .input(z.object({ id: z.string() }))
    .output(ListOfItemIdsSchema),
  postSetsItemlistsIdIds: oc
    .route({
      method: 'POST',
      path: '/sets/itemlists/{id}/ids',
      tags: ['sets'],
      summary: 'Add items to an existing list',
      successDescription:
        'A JSON object containing the status and the total amount of items in the newly added list',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseListResourceSchema),
  deleteSetsItemlistsIdIdsItemId: oc
    .route({
      method: 'DELETE',
      path: '/sets/itemlists/{id}/ids/{itemId}',
      tags: ['sets'],
      summary: 'Delete item from list',
      successDescription:
        'A JSON object containing the status and the total amount of items in the list',
    })
    .input(z.object({ id: z.string(), itemId: z.string() }))
    .output(ResponseListResourceSchema),
  getSetsSpotlists: oc
    .route({
      method: 'GET',
      path: '/sets/spotlists',
      tags: ['sets'],
      summary: 'Get all spot lists',
      successDescription: 'A JSON object containing a list of spot lists',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        metadata: z.string().exactOptional(),
        text: z.string().exactOptional(),
        total: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(SpotListSchema).exactOptional() }),
      ),
    ),
  postSetsSpotlists: oc
    .route({
      method: 'POST',
      path: '/sets/spotlists',
      tags: ['sets'],
      summary: 'Create spot list',
      successStatus: 201,
      successDescription: 'A JSON object containing the newly added resource',
    })
    .input(ItemListSchema)
    .output(ResponseDefaultResourceSchema),
  getSetsSpotlistsId: oc
    .route({
      method: 'GET',
      path: '/sets/spotlists/{id}',
      tags: ['sets'],
      summary: 'Info for a specific spot list',
      successDescription: 'A JSON object containing the spot list',
    })
    .input(z.object({ id: z.string() }))
    .output(SpotListSchema),
  putSetsSpotlistsId: oc
    .route({
      method: 'PUT',
      path: '/sets/spotlists/{id}',
      tags: ['sets'],
      summary: 'Update existing spot list',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(
      z.object({
        id: z.string(),
        custom: CustomSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        list: UrlSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        total: z
          .int()
          .meta({ description: 'Total amount of spots in this set', examples: [2], readOnly: true })
          .exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema),
  deleteSetsSpotlistsId: oc
    .route({
      method: 'DELETE',
      path: '/sets/spotlists/{id}',
      tags: ['sets'],
      summary: 'Delete spot list',
      successDescription: 'A JSON object containing the deleted resource',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema),
  getSetsSpotlistsIdIds: oc
    .route({
      method: 'GET',
      path: '/sets/spotlists/{id}/ids',
      tags: ['sets'],
      summary: 'Get spot ids for this list',
      successDescription: 'An array object containing the item ids for this list',
    })
    .input(z.object({ id: z.string() }))
    .output(ListOfItemIdsSchema),
  postSetsSpotlistsIdIds: oc
    .route({
      method: 'POST',
      path: '/sets/spotlists/{id}/ids',
      tags: ['sets'],
      summary: 'Add spots to an existing list',
      successDescription:
        'A JSON object containing the status and the total amount of items in the newly added list',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseListResourceSchema),
  deleteSetsSpotlistsIdIdsItemId: oc
    .route({
      method: 'DELETE',
      path: '/sets/spotlists/{id}/ids/{itemId}',
      tags: ['sets'],
      summary: 'Delete spot from list',
      successDescription:
        'A JSON object containing the status and the total amount of items in the list',
    })
    .input(z.object({ id: z.string(), itemId: z.string() }))
    .output(ResponseListResourceSchema),
  getSpots: oc
    .route({
      method: 'GET',
      path: '/spots',
      tags: ['spots'],
      summary: 'Get all spots',
      successDescription: 'A JSON object containing a list of spots',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        is_online: IsOnlineSchema.exactOptional(),
        request_counter: RequestCounterSchema.exactOptional(),
        serial_number: SerialNumberSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(SpotGetSchema).exactOptional() }),
      ),
    ),
  getSpotsId: oc
    .route({
      method: 'GET',
      path: '/spots/{id}',
      tags: ['spots'],
      summary: 'Get spot',
      successDescription: 'A JSON object containing the spot',
    })
    .input(z.object({ id: z.string() }))
    .output(SpotGetSchema),
  putSpotsId: oc
    .route({
      method: 'PUT',
      path: '/spots/{id}',
      tags: ['spots'],
      summary: 'Update existing spot',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema),
  getSpotsIdSets: oc
    .route({
      method: 'GET',
      path: '/spots/{id}/sets',
      tags: ['spots'],
      summary: 'Get spotsets',
      successDescription: 'A JSON object containing the spotset',
    })
    .input(z.object({ id: z.string() }))
    .output(SpotSetSchema),
  postSpotsIdSets: oc
    .route({
      method: 'POST',
      path: '/spots/{id}/sets',
      tags: ['spots'],
      summary: 'Create spotset',
      successStatus: 201,
      successDescription: 'A JSON object containing the newly added resource',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema),
  getSpotsIdSetsSetId: oc
    .route({
      method: 'GET',
      path: '/spots/{id}/sets/{setId}',
      tags: ['spots'],
      summary: 'Get spotset',
      successDescription: 'A JSON object containing the spotset',
    })
    .input(z.object({ id: z.string(), setId: z.string() }))
    .output(SpotSetSchema),
  putSpotsIdSetsSetId: oc
    .route({
      method: 'PUT',
      path: '/spots/{id}/sets/{setId}',
      tags: ['spots'],
      summary: 'Update existing spotset',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(
      z.object({
        id: z.string(),
        setId: z.string(),
        delete: z
          .boolean()
          .meta({
            description:
              'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
          })
          .exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema),
  getSpotsets: oc
    .route({
      method: 'GET',
      path: '/spotsets',
      tags: ['spotsets'],
      summary: 'Get spotsets',
      successDescription: 'A JSON object containing the spotset',
    })
    .output(SpotSetSchema),
  postSpotsets: oc
    .route({
      method: 'POST',
      path: '/spotsets',
      tags: ['spotsets'],
      summary: 'Create spotset',
      successStatus: 201,
      successDescription: 'A JSON object containing the newly added resource',
    })
    .input(SpotSetCreateSchema)
    .output(ResponseDefaultResourceSchema),
  getSpotsetsId: oc
    .route({
      method: 'GET',
      path: '/spotsets/{id}',
      tags: ['spotsets'],
      summary: 'Get spotset',
      successDescription: 'A JSON object containing the spotset',
    })
    .input(z.object({ id: z.string() }))
    .output(SpotSetSchema),
  putSpotsetsId: oc
    .route({
      method: 'PUT',
      path: '/spotsets/{id}',
      tags: ['spotsets'],
      summary: 'Update existing spotset',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(
      z.object({
        id: z.string(),
        delete: z
          .boolean()
          .meta({
            description:
              'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
          })
          .exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema),
  getSubscriptions: oc
    .route({
      method: 'GET',
      path: '/subscriptions',
      tags: ['subscriptions'],
      summary: 'Get all subscriptions',
      successDescription: 'A JSON object containing a list of subscriptions',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        topic_filter: z.string().exactOptional(),
        description: z.string().exactOptional(),
        database_hold_time_h: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        populate_events: z.stringbool().exactOptional(),
        verify_target_certificate: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(SubscriptionSchema).exactOptional() }),
      ),
    ),
  postSubscriptions: oc
    .route({
      method: 'POST',
      path: '/subscriptions',
      tags: ['subscriptions'],
      summary: 'Create subscription',
      successStatus: 201,
      successDescription: 'A JSON object containing the newly added resource',
    })
    .input(SubscriptionSchema)
    .output(ResponseDefaultResourceSchema),
  getSubscriptionsId: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{id}',
      tags: ['subscriptions'],
      summary: 'Get subscription',
      successDescription: 'A JSON object containing the subscription',
    })
    .input(z.object({ id: z.string() }))
    .output(SubscriptionSchema),
  putSubscriptionsId: oc
    .route({
      method: 'PUT',
      path: '/subscriptions/{id}',
      tags: ['subscriptions'],
      summary: 'Update existing subscription',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(
      z.object({
        id: z.string(),
        custom: CustomSchema.exactOptional(),
        database_hold_time_h: z
          .int()
          .meta({
            description:
              'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
            examples: [2],
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'Additional field to add some notes about this subscription.',
            examples: ['Item events'],
          })
          .exactOptional(),
        events_url: UrlSchema.exactOptional(),
        populate_events: z
          .boolean()
          .meta({
            description:
              'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
          })
          .exactOptional(),
        target_delivery_last_failure: z
          .object({})
          .meta({
            description:
              'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
            readOnly: true,
          })
          .exactOptional(),
        target_delivery_status: z
          .object({})
          .meta({
            description:
              'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
            readOnly: true,
          })
          .exactOptional(),
        target_retry: z
          .boolean()
          .meta({
            description:
              'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
          })
          .exactOptional(),
        target_url: z
          .string()
          .meta({
            description:
              "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
          })
          .exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        topic_filter: z
          .string()
          .meta({
            description:
              'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
            examples: ['items/#'],
          })
          .exactOptional(),
        url: UrlSchema.exactOptional(),
        verify_target_certificate: z
          .boolean()
          .meta({
            description:
              'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
          })
          .exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema),
  deleteSubscriptionsId: oc
    .route({
      method: 'DELETE',
      path: '/subscriptions/{id}',
      tags: ['subscriptions'],
      summary: 'Delete subscription',
      successDescription: 'A JSON object containing the deleted resource',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema),
  getSubscriptionsIdEvents: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{id}/events',
      tags: ['subscriptions'],
      summary: 'Get subscription events',
      successDescription: 'A JSON object containing the events for a specific subscription',
    })
    .input(
      z.object({
        id: z.string(),
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        'topic.resource_type': EventTopicResourceTypeSchema.exactOptional(),
        'topic.action': EventTopicActionSchema.exactOptional(),
        'topic.resource': IdReadOnlySchema.exactOptional(),
        time_event: TimeExpireSchema.exactOptional(),
        time_expire: TimeExpireSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(EventSchema).exactOptional() }),
      ),
    ),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['users'],
      summary: 'Get all users',
      description: 'Can only be used by an **administrative** user.',
      successDescription: 'A JSON object containing a list of users',
    })
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z
          .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
          .exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        email: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
        is_admin: z.stringbool().exactOptional(),
        is_locked: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(UserSchema).exactOptional() }),
      ),
    ),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['users'],
      summary: 'Create user',
      description: 'Can only be used by an **administrative** user.',
      successStatus: 201,
      successDescription: 'A JSON object containing the newly added resource',
    })
    .input(UserSchema)
    .output(ResponseDefaultResourceSchema),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}',
      tags: ['users'],
      summary: 'Get user',
      description: 'Can only be used by an **administrative** user.',
      successDescription: 'A JSON object containing the user',
    })
    .input(z.object({ id: z.string() }))
    .output(UserSchema),
  putUsersId: oc
    .route({
      method: 'PUT',
      path: '/users/{id}',
      tags: ['users'],
      summary: 'Update existing user',
      description: 'Can only be used by an **administrative** user.',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(
      z.object({
        id: z.string(),
        email: z
          .string()
          .meta({ description: 'Email address', examples: ['user@intellifi.nl'] })
          .exactOptional(),
        first_name: z
          .string()
          .meta({ description: 'First name', examples: ['Foo'] })
          .exactOptional(),
        is_admin: z
          .boolean()
          .meta({ description: 'Whether or not this is an administrator.' })
          .exactOptional(),
        is_locked: z
          .boolean()
          .meta({
            description: "Whether or not this user is locked and can't change the password.",
          })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'Last name', examples: ['Bar'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password of the user', examples: ['password1'], writeOnly: true })
          .exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeCreatedSchema.exactOptional(),
        url: UrlSchema.exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema),
  deleteUsersId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}',
      tags: ['users'],
      summary: 'Delete user',
      description: 'Can only be used by an **administrative** user.',
      successDescription: 'A JSON object containing the deleted resource',
    })
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema),
}
