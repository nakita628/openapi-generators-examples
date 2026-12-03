import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          api_key_id: v.pipe(
            v.string(),
            v.description(
              'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
            ),
            v.metadata({ examples: ['5b7d6cbd7503c445552a1664'] }),
          ),
          auth_method: v.pipe(
            v.picklist(['user_session', 'internal', 'static_api_key']),
            v.description('What kind of authentication was used'),
          ),
          authenticated: v.pipe(v.boolean(), v.description('Whether or not you are authenticated')),
          permissions: v.partial(
            v.object({
              mutate: v.pipe(
                v.boolean(),
                v.description('Whether or not this session can mutate resources'),
              ),
            }),
          ),
          url: UrlSchema,
          user_id: v.pipe(
            v.string(),
            v.description(
              'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
            ),
            v.metadata({ examples: ['5b7d6cbd7503c445552a1664'] }),
          ),
        }),
      ),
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        hash: v.optional(v.string()),
        blob_key: v.optional(v.string()),
        content_type: v.optional(v.string()),
        filename: v.optional(v.string()),
        time_last_accessed: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(BlobSchema) }))]),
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
    .input(v.object({ id: v.string() }))
    .output(BlobSchema),
  deleteBlobsId: oc
    .route({
      method: 'DELETE',
      path: '/blobs/{id}',
      tags: ['blobs'],
      summary: 'Delete binary large object (blob)',
      successDescription: 'A JSON object containing the deleted resource',
    })
    .input(v.object({ id: v.string() }))
    .output(ResponseDefaultResourceSchema),
  getBlobsIdDownloadFilename: oc
    .route({
      method: 'GET',
      path: '/blobs/{id}/download/{filename}',
      tags: ['blobs'],
      summary: 'Download a binary large object (blob)',
      successDescription: 'The stored binary blob',
    })
    .input(v.object({ id: v.string(), filename: v.string() })),
  postBlobsIdUpload: oc
    .route({
      method: 'POST',
      path: '/blobs/{id}/upload',
      tags: ['blobs'],
      summary: 'Create binary large object (blob)',
      successDescription: 'Upload was successful',
    })
    .input(v.object({ id: v.string() })),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['events'],
      summary: 'Get all events',
      successDescription: 'A JSON object containing a list of events',
    })
    .input(
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        'topic.resource_type': v.optional(EventTopicResourceTypeSchema),
        'topic.action': v.optional(EventTopicActionSchema),
        'topic.resource': v.optional(IdReadOnlySchema),
        time_event: v.optional(TimeExpireSchema),
        time_expire: v.optional(TimeExpireSchema),
      }),
    )
    .output(
      v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(EventSchema) }))]),
    ),
  getEventsId: oc
    .route({
      method: 'GET',
      path: '/events/{id}',
      tags: ['events'],
      summary: 'Get event',
      successDescription: 'A JSON object containing the event',
    })
    .input(v.object({ id: v.string() }))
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        after_code: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        before_code: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        from_code: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        until_code: v.optional(v.string()),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        code_hex: v.optional(CodeHexSchema),
        is_present: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        label: v.optional(LabelSchema),
        location: v.optional(IdReadOnlySchema),
        metadata: v.optional(v.string()),
        move_count: v.optional(MoveCountSchema),
        protocol: v.optional(ItemProtocolSchema),
        sets: v.optional(IdReadOnlySchema),
        technology: v.optional(TechnologySchema),
        text: v.optional(v.string()),
        time_last_present: v.optional(v.string()),
        time_moved: v.optional(TimeMovedSchema),
        type: v.optional(ItemTypeSchema),
      }),
    )
    .output(
      v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(ItemSchema) }))]),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        config_request: v.optional(ConfigRequestSchema),
        custom: v.optional(CustomSchema),
        label: v.optional(LabelSchema),
        location_request: v.optional(LocationRequestSchema),
        metadata: v.optional(MetadataSchema),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        secret: v.optional(v.string()),
        label: v.optional(v.string()),
        is_read_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(KeySchema) }))]),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        is_read_only: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not this key can only read and not write.'),
          ),
        ),
        label: v.optional(v.pipe(v.string(), v.description('Custom label for this API key.'))),
        secret: v.optional(
          v.pipe(
            v.string(),
            v.description('The secret token for authentication.'),
            v.metadata({ examples: ['59cb1e86-a08d-44c9-9b37-c27f4ccd97f4'], readOnly: true }),
          ),
        ),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        url: v.optional(UrlSchema),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        kv_key: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        ResponseEnvelopeSchema,
        v.partial(v.object({ results: v.array(KeyValuePairSchema) })),
      ]),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        kv_value: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description('The value of the key value pair.'),
            v.metadata({ examples: ['all the bars'] }),
          ),
        ),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        label: v.optional(LabelSchema),
        type: v.optional(LocationRuleTypeSchema),
        enabled: v.optional(RuleEnabledSchema),
      }),
    )
    .output(
      v.intersect([
        ResponseEnvelopeSchema,
        v.partial(v.object({ results: v.array(LocationRuleSchema) })),
      ]),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        conditions: v.optional(
          v.pipe(
            v.partial(v.object({ from_location: IdSchema, to_location: IdSchema })),
            v.description(
              'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
            ),
          ),
        ),
        enabled: v.optional(RuleEnabledSchema),
        label: v.optional(LabelSchema),
        parameters: v.optional(LocationRuleParametersSchema),
        type: v.optional(LocationRuleTypeSchema),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        label: v.optional(LabelSchema),
        metadata: v.optional(v.string()),
        text: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        ResponseEnvelopeSchema,
        v.partial(v.object({ results: v.array(LocationSchema) })),
      ]),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        custom: v.optional(CustomSchema),
        label: v.optional(LabelSchema),
        metadata: v.optional(MetadataSchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        url: v.optional(UrlSchema),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        item: v.optional(IdReadOnlySchema),
        location: v.optional(IdReadOnlySchema),
        proximity: v.optional(ProximitySchema),
        technology: v.optional(TechnologySchema),
      }),
    )
    .output(
      v.intersect([
        ResponseEnvelopeSchema,
        v.partial(v.object({ results: v.array(PresenceSchema) })),
      ]),
    ),
  getPresencesId: oc
    .route({
      method: 'GET',
      path: '/presences/{id}',
      tags: ['presences'],
      summary: 'Get presence',
      successDescription: 'A JSON object containing the presence',
    })
    .input(v.object({ id: v.string() }))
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        name: v.optional(NameSchema),
      }),
    )
    .output(
      v.intersect([
        ResponseEnvelopeSchema,
        v.partial(v.object({ results: v.array(ServiceSchema) })),
      ]),
    ),
  getServicesId: oc
    .route({
      method: 'GET',
      path: '/services/{id}',
      tags: ['services'],
      summary: 'Get service',
      successDescription: 'A JSON object containing the service',
    })
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        boot_count: v.optional(BootCountSchema),
        config: v.optional(ConfigSchema),
        config_request: v.optional(ConfigRequestSchema),
        name: v.optional(NameSchema),
        restart_request: v.optional(RestartRequestSchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        url: v.optional(UrlSchema),
        version: v.optional(VersionSchema),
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        label: v.optional(LabelSchema),
        metadata: v.optional(v.string()),
        text: v.optional(v.string()),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sha1: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        ResponseEnvelopeSchema,
        v.partial(v.object({ results: v.array(ItemListSchema) })),
      ]),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        custom: v.optional(CustomSchema),
        label: v.optional(LabelSchema),
        list: v.optional(UrlSchema),
        metadata: v.optional(MetadataSchema),
        sha1: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The sha1 checksum of the list. This will change when the list is mutated.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        total: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total amount of items in this set'),
            v.metadata({ examples: [2], readOnly: true }),
          ),
        ),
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
    .input(v.object({ id: v.string() }))
    .output(ResponseDefaultResourceSchema),
  getSetsItemlistsIdIds: oc
    .route({
      method: 'GET',
      path: '/sets/itemlists/{id}/ids',
      tags: ['sets'],
      summary: 'Get item ids for this list',
      successDescription: 'An array object containing the item ids for this list',
    })
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string(), itemId: v.string() }))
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        label: v.optional(LabelSchema),
        metadata: v.optional(v.string()),
        text: v.optional(v.string()),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        ResponseEnvelopeSchema,
        v.partial(v.object({ results: v.array(SpotListSchema) })),
      ]),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        custom: v.optional(CustomSchema),
        label: v.optional(LabelSchema),
        list: v.optional(UrlSchema),
        metadata: v.optional(MetadataSchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        total: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total amount of spots in this set'),
            v.metadata({ examples: [2], readOnly: true }),
          ),
        ),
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
    .input(v.object({ id: v.string() }))
    .output(ResponseDefaultResourceSchema),
  getSetsSpotlistsIdIds: oc
    .route({
      method: 'GET',
      path: '/sets/spotlists/{id}/ids',
      tags: ['sets'],
      summary: 'Get spot ids for this list',
      successDescription: 'An array object containing the item ids for this list',
    })
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string(), itemId: v.string() }))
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        is_online: v.optional(IsOnlineSchema),
        request_counter: v.optional(RequestCounterSchema),
        serial_number: v.optional(SerialNumberSchema),
      }),
    )
    .output(
      v.intersect([
        ResponseEnvelopeSchema,
        v.partial(v.object({ results: v.array(SpotGetSchema) })),
      ]),
    ),
  getSpotsId: oc
    .route({
      method: 'GET',
      path: '/spots/{id}',
      tags: ['spots'],
      summary: 'Get spot',
      successDescription: 'A JSON object containing the spot',
    })
    .input(v.object({ id: v.string() }))
    .output(SpotGetSchema),
  putSpotsId: oc
    .route({
      method: 'PUT',
      path: '/spots/{id}',
      tags: ['spots'],
      summary: 'Update existing spot',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(v.object({ id: v.string() }))
    .output(ResponseDefaultResourceSchema),
  getSpotsIdSets: oc
    .route({
      method: 'GET',
      path: '/spots/{id}/sets',
      tags: ['spots'],
      summary: 'Get spotsets',
      successDescription: 'A JSON object containing the spotset',
    })
    .input(v.object({ id: v.string() }))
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
    .input(v.object({ id: v.string() }))
    .output(ResponseDefaultResourceSchema),
  getSpotsIdSetsSetId: oc
    .route({
      method: 'GET',
      path: '/spots/{id}/sets/{setId}',
      tags: ['spots'],
      summary: 'Get spotset',
      successDescription: 'A JSON object containing the spotset',
    })
    .input(v.object({ id: v.string(), setId: v.string() }))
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
      v.object({
        id: v.string(),
        setId: v.string(),
        delete: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
            ),
          ),
        ),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        delete: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
            ),
          ),
        ),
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        topic_filter: v.optional(v.string()),
        description: v.optional(v.string()),
        database_hold_time_h: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        populate_events: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        verify_target_certificate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        ResponseEnvelopeSchema,
        v.partial(v.object({ results: v.array(SubscriptionSchema) })),
      ]),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        custom: v.optional(CustomSchema),
        database_hold_time_h: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Additional field to add some notes about this subscription.'),
            v.metadata({ examples: ['Item events'] }),
          ),
        ),
        events_url: v.optional(UrlSchema),
        populate_events: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
            ),
          ),
        ),
        target_delivery_last_failure: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        target_delivery_status: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        target_retry: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
            ),
          ),
        ),
        target_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
            ),
          ),
        ),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        topic_filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
            ),
            v.metadata({ examples: ['items/#'] }),
          ),
        ),
        url: v.optional(UrlSchema),
        verify_target_certificate: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
            ),
          ),
        ),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        time_created: v.optional(TimeCreatedSchema),
        'topic.resource_type': v.optional(EventTopicResourceTypeSchema),
        'topic.action': v.optional(EventTopicActionSchema),
        'topic.resource': v.optional(IdReadOnlySchema),
        time_event: v.optional(TimeExpireSchema),
        time_expire: v.optional(TimeExpireSchema),
      }),
    )
    .output(
      v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(EventSchema) }))]),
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
      v.object({
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        after_id: v.optional(v.string()),
        before: v.optional(v.string()),
        before_id: v.optional(v.string()),
        from: v.optional(v.string()),
        from_id: v.optional(v.string()),
        id_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        populate: v.optional(v.string()),
        results_only: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
          ),
        ),
        select: v.optional(v.string()),
        sort: v.optional(v.optional(v.string(), '-id')),
        until: v.optional(v.string()),
        until_id: v.optional(v.string()),
        timeout_s: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        id: v.optional(IdReadOnlySchema),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeUpdatedSchema),
        email: v.optional(v.string()),
        first_name: v.optional(v.string()),
        last_name: v.optional(v.string()),
        is_admin: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        is_locked: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(UserSchema) }))]),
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
    .input(v.object({ id: v.string() }))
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
      v.object({
        id: v.string(),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('Email address'),
            v.metadata({ examples: ['user@intellifi.nl'] }),
          ),
        ),
        first_name: v.optional(
          v.pipe(v.string(), v.description('First name'), v.metadata({ examples: ['Foo'] })),
        ),
        is_admin: v.optional(
          v.pipe(v.boolean(), v.description('Whether or not this is an administrator.')),
        ),
        is_locked: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Whether or not this user is locked and can't change the password."),
          ),
        ),
        last_name: v.optional(
          v.pipe(v.string(), v.description('Last name'), v.metadata({ examples: ['Bar'] })),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description('Password of the user'),
            v.metadata({ examples: ['password1'], writeOnly: true }),
          ),
        ),
        time_created: v.optional(TimeCreatedSchema),
        time_updated: v.optional(TimeCreatedSchema),
        url: v.optional(UrlSchema),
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
    .input(v.object({ id: v.string() }))
    .output(ResponseDefaultResourceSchema),
}
