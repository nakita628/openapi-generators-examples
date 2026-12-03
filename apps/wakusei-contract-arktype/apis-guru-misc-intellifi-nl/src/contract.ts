import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'api_key_id?': type('string').describe(
          'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
        ),
        'auth_method?': type("'user_session' | 'internal' | 'static_api_key'").describe(
          'What kind of authentication was used',
        ),
        'authenticated?': type('boolean').describe('Whether or not you are authenticated'),
        'permissions?': type({
          'mutate?': type('boolean').describe('Whether or not this session can mutate resources'),
        }),
        'url?': UrlSchema,
        'user_id?': type('string').describe(
          'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
        ),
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'hash?': type('string'),
        'blob_key?': type('string'),
        'content_type?': type('string'),
        'filename?': type('string'),
        'time_last_accessed?': type('string'),
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(BlobSchema).array() }))),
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
    .input(type({ id: type('string') }))
    .output(BlobSchema),
  deleteBlobsId: oc
    .route({
      method: 'DELETE',
      path: '/blobs/{id}',
      tags: ['blobs'],
      summary: 'Delete binary large object (blob)',
      successDescription: 'A JSON object containing the deleted resource',
    })
    .input(type({ id: type('string') }))
    .output(ResponseDefaultResourceSchema),
  getBlobsIdDownloadFilename: oc
    .route({
      method: 'GET',
      path: '/blobs/{id}/download/{filename}',
      tags: ['blobs'],
      summary: 'Download a binary large object (blob)',
      successDescription: 'The stored binary blob',
    })
    .input(type({ id: type('string'), filename: type('string') })),
  postBlobsIdUpload: oc
    .route({
      method: 'POST',
      path: '/blobs/{id}/upload',
      tags: ['blobs'],
      summary: 'Create binary large object (blob)',
      successDescription: 'Upload was successful',
    })
    .input(type({ id: type('string') })),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['events'],
      summary: 'Get all events',
      successDescription: 'A JSON object containing a list of events',
    })
    .input(
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'topic.resource_type?': EventTopicResourceTypeSchema,
        'topic.action?': EventTopicActionSchema,
        'topic.resource?': IdReadOnlySchema,
        'time_event?': TimeExpireSchema,
        'time_expire?': TimeExpireSchema,
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(EventSchema).array() }))),
  getEventsId: oc
    .route({
      method: 'GET',
      path: '/events/{id}',
      tags: ['events'],
      summary: 'Get event',
      successDescription: 'A JSON object containing the event',
    })
    .input(type({ id: type('string') }))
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'after_code?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'before_code?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'from_code?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'until_code?': type('string'),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'code_hex?': CodeHexSchema,
        'is_present?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'label?': LabelSchema,
        'location?': IdReadOnlySchema,
        'metadata?': type('string'),
        'move_count?': MoveCountSchema,
        'protocol?': ItemProtocolSchema,
        'sets?': IdReadOnlySchema,
        'technology?': TechnologySchema,
        'text?': type('string'),
        'time_last_present?': type('string'),
        'time_moved?': TimeMovedSchema,
        'type?': ItemTypeSchema,
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(ItemSchema).array() }))),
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'config_request?': ConfigRequestSchema,
        'custom?': CustomSchema,
        'label?': LabelSchema,
        'location_request?': LocationRequestSchema,
        'metadata?': MetadataSchema,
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
    .input(type({ id: type('string') }))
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'secret?': type('string'),
        'label?': type('string'),
        'is_read_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(KeySchema).array() }))),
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'is_read_only?': type('boolean').describe(
          'Whether or not this key can only read and not write.',
        ),
        'label?': type('string').describe('Custom label for this API key.'),
        'secret?': type('string').describe('The secret token for authentication.'),
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'url?': UrlSchema,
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
    .input(type({ id: type('string') }))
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'kv_key?': type('string'),
      }),
    )
    .output(
      type(ResponseEnvelopeSchema).and(type({ 'results?': type(KeyValuePairSchema).array() })),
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'kv_value?': type('unknown | null').describe('The value of the key value pair.'),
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
    .input(type({ id: type('string') }))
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'label?': LabelSchema,
        'type?': LocationRuleTypeSchema,
        'enabled?': RuleEnabledSchema,
      }),
    )
    .output(
      type(ResponseEnvelopeSchema).and(type({ 'results?': type(LocationRuleSchema).array() })),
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'conditions?': type({ 'from_location?': IdSchema, 'to_location?': IdSchema }).describe(
          'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
        ),
        'enabled?': RuleEnabledSchema,
        'label?': LabelSchema,
        'parameters?': LocationRuleParametersSchema,
        'type?': LocationRuleTypeSchema,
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
    .input(type({ id: type('string') }))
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'label?': LabelSchema,
        'metadata?': type('string'),
        'text?': type('string'),
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(LocationSchema).array() }))),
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'custom?': CustomSchema,
        'label?': LabelSchema,
        'metadata?': MetadataSchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'url?': UrlSchema,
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
    .input(type({ id: type('string') }))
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'item?': IdReadOnlySchema,
        'location?': IdReadOnlySchema,
        'proximity?': ProximitySchema,
        'technology?': TechnologySchema,
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(PresenceSchema).array() }))),
  getPresencesId: oc
    .route({
      method: 'GET',
      path: '/presences/{id}',
      tags: ['presences'],
      summary: 'Get presence',
      successDescription: 'A JSON object containing the presence',
    })
    .input(type({ id: type('string') }))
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'name?': NameSchema,
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(ServiceSchema).array() }))),
  getServicesId: oc
    .route({
      method: 'GET',
      path: '/services/{id}',
      tags: ['services'],
      summary: 'Get service',
      successDescription: 'A JSON object containing the service',
    })
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'boot_count?': BootCountSchema,
        'config?': ConfigSchema,
        'config_request?': ConfigRequestSchema,
        'name?': NameSchema,
        'restart_request?': RestartRequestSchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'url?': UrlSchema,
        'version?': VersionSchema,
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'label?': LabelSchema,
        'metadata?': type('string'),
        'text?': type('string'),
        'total?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sha1?': type('string'),
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(ItemListSchema).array() }))),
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'custom?': CustomSchema,
        'label?': LabelSchema,
        'list?': UrlSchema,
        'metadata?': MetadataSchema,
        'sha1?': type('string').describe(
          'The sha1 checksum of the list. This will change when the list is mutated.',
        ),
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'total?': type('number.integer').describe('Total amount of items in this set'),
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
    .input(type({ id: type('string') }))
    .output(ResponseDefaultResourceSchema),
  getSetsItemlistsIdIds: oc
    .route({
      method: 'GET',
      path: '/sets/itemlists/{id}/ids',
      tags: ['sets'],
      summary: 'Get item ids for this list',
      successDescription: 'An array object containing the item ids for this list',
    })
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string'), itemId: type('string') }))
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'label?': LabelSchema,
        'metadata?': type('string'),
        'text?': type('string'),
        'total?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(SpotListSchema).array() }))),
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'custom?': CustomSchema,
        'label?': LabelSchema,
        'list?': UrlSchema,
        'metadata?': MetadataSchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'total?': type('number.integer').describe('Total amount of spots in this set'),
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
    .input(type({ id: type('string') }))
    .output(ResponseDefaultResourceSchema),
  getSetsSpotlistsIdIds: oc
    .route({
      method: 'GET',
      path: '/sets/spotlists/{id}/ids',
      tags: ['sets'],
      summary: 'Get spot ids for this list',
      successDescription: 'An array object containing the item ids for this list',
    })
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string'), itemId: type('string') }))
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'is_online?': IsOnlineSchema,
        'request_counter?': RequestCounterSchema,
        'serial_number?': SerialNumberSchema,
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(SpotGetSchema).array() }))),
  getSpotsId: oc
    .route({
      method: 'GET',
      path: '/spots/{id}',
      tags: ['spots'],
      summary: 'Get spot',
      successDescription: 'A JSON object containing the spot',
    })
    .input(type({ id: type('string') }))
    .output(SpotGetSchema),
  putSpotsId: oc
    .route({
      method: 'PUT',
      path: '/spots/{id}',
      tags: ['spots'],
      summary: 'Update existing spot',
      successDescription: 'A JSON object containing the modified resource',
    })
    .input(type({ id: type('string') }))
    .output(ResponseDefaultResourceSchema),
  getSpotsIdSets: oc
    .route({
      method: 'GET',
      path: '/spots/{id}/sets',
      tags: ['spots'],
      summary: 'Get spotsets',
      successDescription: 'A JSON object containing the spotset',
    })
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string') }))
    .output(ResponseDefaultResourceSchema),
  getSpotsIdSetsSetId: oc
    .route({
      method: 'GET',
      path: '/spots/{id}/sets/{setId}',
      tags: ['spots'],
      summary: 'Get spotset',
      successDescription: 'A JSON object containing the spotset',
    })
    .input(type({ id: type('string'), setId: type('string') }))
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
      type({
        id: type('string'),
        setId: type('string'),
        'delete?': type('boolean').describe(
          'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'delete?': type('boolean').describe(
          'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'topic_filter?': type('string'),
        'description?': type('string'),
        'database_hold_time_h?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate_events?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'verify_target_certificate?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type(ResponseEnvelopeSchema).and(type({ 'results?': type(SubscriptionSchema).array() })),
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'custom?': CustomSchema,
        'database_hold_time_h?': type('number.integer').describe(
          'The number of hours this event is retained in the database. *Only use larger numbers if you know what you are doing.* A couple of hours is enough for most use cases.',
        ),
        'description?': type('string | null').describe(
          'Additional field to add some notes about this subscription.',
        ),
        'events_url?': UrlSchema,
        'populate_events?': type('boolean').describe(
          'If set to `true`, resource references in an event (e.g. the location an item moved to) are resolved and populated with data instead of giving just an ID.',
        ),
        'target_delivery_last_failure?': type({}).describe(
          'If `target_url` is set or has been set before, and delivery to the target URL failed at least once, this contains debugging information about the nature of the most recent failure.',
        ),
        'target_delivery_status?': type({}).describe(
          'If `target_url` is set, `target_delivery_status.ok` will be `true` or `false` depending on whether events are being succesfully delivered. `target_delivery_status.since` indicates when t his status last changed.',
        ),
        'target_retry?': type('boolean').describe(
          'Set to `true` if you want our server to retry if `target_url` is not giving back a `2xx` success code.',
        ),
        'target_url?': type('string').describe(
          "Url to an external service that all applicable events are pushed to (webhook). Configure to `null` if you don't wish to use this (default).",
        ),
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'topic_filter?': type('string').describe(
          'MQTT filter that is applied to all events. Allows you to select and filter events. See [Event filtering](https://intellifi.zendesk.com/hc/en-us/articles/360008791494) for more information',
        ),
        'url?': UrlSchema,
        'verify_target_certificate?': type('boolean').describe(
          'Whether or not the `target_url` endpoint TLS certificate is verified to be valid.',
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'time_created?': TimeCreatedSchema,
        'topic.resource_type?': EventTopicResourceTypeSchema,
        'topic.action?': EventTopicActionSchema,
        'topic.resource?': IdReadOnlySchema,
        'time_event?': TimeExpireSchema,
        'time_expire?': TimeExpireSchema,
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(EventSchema).array() }))),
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
      type({
        'after?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'after_id?': type('string'),
        'before?': type('string'),
        'before_id?': type('string'),
        'from?': type('string'),
        'from_id?': type('string'),
        'id_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'populate?': type('string'),
        'results_only?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ),
        'select?': type('string'),
        'sort?': type('string'),
        'until?': type('string'),
        'until_id?': type('string'),
        'timeout_s?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'id?': IdReadOnlySchema,
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeUpdatedSchema,
        'email?': type('string'),
        'first_name?': type('string'),
        'last_name?': type('string'),
        'is_admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_locked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(UserSchema).array() }))),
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'email?': type('string').describe('Email address'),
        'first_name?': type('string').describe('First name'),
        'is_admin?': type('boolean').describe('Whether or not this is an administrator.'),
        'is_locked?': type('boolean').describe(
          "Whether or not this user is locked and can't change the password.",
        ),
        'last_name?': type('string').describe('Last name'),
        'password?': type('string').describe('Password of the user'),
        'time_created?': TimeCreatedSchema,
        'time_updated?': TimeCreatedSchema,
        'url?': UrlSchema,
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
    .input(type({ id: type('string') }))
    .output(ResponseDefaultResourceSchema),
}
