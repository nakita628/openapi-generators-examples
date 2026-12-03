import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AlbumSchema,
  ContextPhotoSchema,
  GroupSchema,
  PersonSchema,
  PhotoSchema,
  SizeSchema,
  StatSchema,
  TopicReplySchema,
  TopicSchema,
} from './components'

export const contract = {
  getOauthAccessToken: oc
    .route({
      method: 'GET',
      path: '/oauth/access_token',
      tags: ['Public'],
      description: 'Returns an access token',
    })
    .input(
      type({
        oauth_consumer_key: type('string'),
        oauth_nonce: type('string'),
        oauth_timestamp: type('string').and(/^[0-9]+$/),
        oauth_signature_method: type('string'),
        oauth_version: type('string'),
        oauth_signature: type('string'),
        oauth_verifier: type('string'),
        oauth_token: type('string'),
      }),
    )
    .output(type('string')),
  getOauthRequestToken: oc
    .route({
      method: 'GET',
      path: '/oauth/request_token',
      tags: ['Public'],
      description: 'Returns an oauth token and oauth token secret',
    })
    .input(
      type({
        oauth_consumer_key: type('string'),
        oauth_nonce: type('string'),
        oauth_timestamp: type('string').and(/^[0-9]+$/),
        oauth_signature_method: type('string'),
        oauth_version: type('string'),
        oauth_signature: type('string'),
        oauth_callback: type('string').and(/^http.*$/),
      }),
    )
    .output(type('string')),
  getRestMethodFlickrFavoritesGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.favorites.getContext',
      tags: ['Public'],
      description: "Returns next and previous favorites for a photo in a user's favorites",
    })
    .input(
      type({
        api_key: type('string'),
        photo_id: type('string').and(/^[0-9]+$/),
        'user_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      }),
    )
    .output(
      type({
        'count?': type({ '_content?': 'string' }),
        'nextphoto?': ContextPhotoSchema,
        'prevphoto?': ContextPhotoSchema,
        'stat?': StatSchema,
      }),
    ),
  getRestMethodFlickrFavoritesGetList: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.favorites.getList',
      tags: ['Public'],
      description:
        "Returns a list of the user's favorite photos. Only photos which the calling user has permission to see are returned.",
    })
    .input(
      type({
        api_key: type('string'),
        user_id: type('string'),
        'min_fave_date?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'max_fave_date?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'pages?': 'number',
        'perpage?': 'number',
        'photos?': type(PhotoSchema).array(),
        'total?': 'number',
      }),
    ),
  getRestMethodFlickrGalleriesGetPhotos: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.galleries.getPhotos',
      tags: ['Public'],
      description: 'Returns a list of photos in a gallery.',
    })
    .input(type({ api_key: type('string'), gallery_id: type('string') }))
    .output(type({ 'photos?': type(PhotoSchema).array() })),
  getRestMethodFlickrGroupsDiscussRepliesGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.discuss.replies.getInfo',
      tags: ['Public'],
      description: 'Get information on a group topic reply',
    })
    .input(
      type({
        api_key: type('string'),
        'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
        topic_id: type('string').and(/^[0-9]+$/),
        reply_id: type('string').and(/^[0-9]+$/),
      }),
    )
    .output(type({ 'reply?': TopicReplySchema, 'stat?': StatSchema })),
  getRestMethodFlickrGroupsDiscussTopicsGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.discuss.topics.getInfo',
      tags: ['Public'],
      description: 'Get information about a group discussion topic',
    })
    .input(
      type({
        api_key: type('string'),
        'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
        topic_id: type('string').and(/^[0-9]+$/),
      }),
    )
    .output(type({ 'stat?': StatSchema, 'topic?': TopicSchema })),
  getRestMethodFlickrGroupsDiscussTopicsGetList: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.discuss.topics.getList',
      tags: ['Public'],
      description: 'Get a list of discussion topics in a group.',
    })
    .input(
      type({
        api_key: type('string'),
        'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'iconfarm?': 'number',
        'iconserver?': 'number',
        'ispoolmoderated?': 'boolean',
        'lang?': 'string',
        'members?': 'number',
        'name?': 'string',
        'page?': 'number',
        'pages?': 'number',
        'per_page?': 'number',
        'privacy?': 'number',
        'topics?': type(TopicSchema).array(),
        'total?': 'number',
      }),
    ),
  getRestMethodFlickrGroupsGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.getInfo',
      tags: ['Public'],
      description: 'Get information about a group',
    })
    .input(
      type({
        api_key: type('string'),
        'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
        'group_path_alias?': type('string'),
        'lang?': type('string'),
      }),
    )
    .output(type({ 'group?': GroupSchema, 'stat?': StatSchema })),
  getRestMethodFlickrGroupsPoolsGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.pools.getContext',
      tags: ['Public'],
      description: 'Returns next and previous photos for a photo in a group pool',
    })
    .input(
      type({
        api_key: type('string'),
        photo_id: type('string').and(/^[0-9]+$/),
        'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      }),
    )
    .output(
      type({
        'count?': type({ '_content?': 'string' }),
        'nextphoto?': ContextPhotoSchema,
        'prevphoto?': ContextPhotoSchema,
        'stat?': StatSchema,
      }),
    ),
  getRestMethodFlickrGroupsPoolsGetPhotos: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.pools.getPhotos',
      tags: ['Public'],
      description: 'Returns a list of pool photos for a given group',
    })
    .input(
      type({
        api_key: type('string'),
        'group_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      }),
    )
    .output(type({ 'photos?': type(PhotoSchema).array() })),
  getRestMethodFlickrPeopleGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.people.getInfo',
      tags: ['Public'],
      description: 'Returns a person',
    })
    .input(
      type({
        api_key: type('string'),
        'user_id?': type('string').and(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/),
      }),
    )
    .output(type({ 'person?': PersonSchema, 'stat?': StatSchema })),
  getRestMethodFlickrPeopleGetPhotos: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.people.getPhotos',
      tags: ['Public'],
      description: "Return photos from the given user's photostream",
    })
    .input(
      type({
        api_key: type('string'),
        user_id: type('string'),
        'safe_search?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'min_upload_date?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'max_upload_date?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'min_taken_date?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'max_taken_date?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'content_type?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'privacy_filter?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'pages?': 'number',
        'perpage?': 'number',
        'photos?': type(PhotoSchema).array(),
        'total?': 'number',
      }),
    ),
  getRestMethodFlickrPhotolistGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photolist.getContext',
      tags: ['Public'],
      description: 'Returns next and previous photos in a photo list',
    })
    .input(
      type({
        api_key: type('string'),
        photo_id: type('string').and(/^[0-9]+$/),
        photolist_id: type('string'),
      }),
    )
    .output(
      type({
        'count?': type({ '_content?': 'string' }),
        'nextphoto?': ContextPhotoSchema,
        'prevphoto?': ContextPhotoSchema,
        'stat?': StatSchema,
      }),
    ),
  getRestMethodFlickrPhotosGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.getContext',
      tags: ['Public'],
      description: 'Returns next and previous photos for a photo in a photostream',
    })
    .input(type({ api_key: type('string'), photo_id: type('string').and(/^[0-9]+$/) }))
    .output(
      type({
        'count?': type({ '_content?': 'string' }),
        'nextphoto?': ContextPhotoSchema,
        'prevphoto?': ContextPhotoSchema,
        'stat?': StatSchema,
      }),
    ),
  getRestMethodFlickrPhotosGetExif: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.getExif',
      tags: ['Public'],
      description:
        'Retrieves a list of EXIF/TIFF/GPS tags for a given photo. The calling user must have permission to view the photo.',
    })
    .input(
      type({
        api_key: type('string'),
        photo_id: type('string').and(/^[0-9]+$/),
        'secret?': type('string'),
      }),
    )
    .output(
      type({
        'photo?': type({
          'camera?': 'string',
          'exif?': type(
            type({
              'label?': 'string',
              'raw?': type({ '_content?': 'string' }),
              'tag?': 'string',
              'tagspace?': 'string',
              'tagspaceid?': 'string',
            }),
          ).array(),
          'farm?': 'string',
          'id?': 'string',
          'secret?': 'string',
          'server?': 'string',
        }),
        'stat?': StatSchema,
      }),
    ),
  getRestMethodFlickrPhotosGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.getInfo',
      tags: ['Public'],
      description: 'Returns a photo',
      successDescription: 'a photo',
    })
    .input(type({ api_key: type('string'), photo_id: type('string').and(/^[0-9]+$/) }))
    .output(type({ 'photo?': PhotoSchema, 'stat?': StatSchema })),
  getRestMethodFlickrPhotosGetSizes: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.getSizes',
      tags: ['Public'],
      description: 'Returns photo sizes',
      successDescription: 'Photo sizes',
    })
    .input(type({ api_key: type('string'), photo_id: type('string').and(/^[0-9]+$/) }))
    .output(
      type({
        'sizes?': type({
          'canblog?': 'number',
          'candownload?': 'number',
          'canprint?': 'number',
          'sizes?': type(SizeSchema).array(),
        }),
        'stat?': StatSchema,
      }),
    ),
  getRestMethodFlickrPhotosLicensesGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.licenses.getInfo',
      tags: ['Public'],
      description: 'Fetches a list of available photo licenses for Flickr',
    })
    .input(type({ api_key: type('string') }))
    .output(
      type({
        'licenses?': type({
          'license?': type(
            type({ 'id?': 'number.integer', 'name?': 'string', 'url?': 'string' }),
          ).array(),
        }),
        'stat?': StatSchema,
      }),
    ),
  getRestMethodFlickrPhotosSearch: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.search',
      tags: ['Public'],
      description: 'Return a list of photos matching some criteria.',
    })
    .input(
      type({
        api_key: type('string'),
        'text?': type('string'),
        'tags?': type('string'),
        'user_id?': type('string'),
        'min_upload_date?': type('string'),
        'max_upload_date?': type('string'),
        'min_taken_date?': type('string'),
        'max_taken_date?': type('string'),
        'license?': type('string'),
        'sort?': type('string'),
        'privacy_filter?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'bbox?': type('string'),
        'accuracy?': type('string'),
        'safe_search?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'content_type?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'machine_tags?': type('string'),
        'machine_tag_mode?': type('string'),
        'group_id?': type('string'),
        'contacts?': type('string'),
        'woe_id?': type('string'),
        'place_id?': type('string'),
        'media?': type('string'),
        'has_geo?': type('string'),
        'geo_context?': type('string'),
        'lat?': type('string'),
        'lon?': type('string'),
        'radius?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'radius_units?': type('string'),
        'is_commons?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'in_gallery?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_getty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'pages?': 'number',
        'perpage?': 'number',
        'photos?': type(PhotoSchema).array(),
        'total?': 'number',
      }),
    ),
  getRestMethodFlickrPhotosetsGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photosets.getContext',
      tags: ['Public'],
      description: 'Returns next and previous photos for a photo in a set',
    })
    .input(
      type({
        api_key: type('string'),
        photo_id: type('string').and(/^[0-9]+$/),
        'photoset_id?': type('string').and(/^[0-9]+$/),
      }),
    )
    .output(
      type({
        'count?': type({ '_content?': 'string' }),
        'nextphoto?': ContextPhotoSchema,
        'prevphoto?': ContextPhotoSchema,
        'stat?': StatSchema,
      }),
    ),
  getRestMethodFlickrPhotosetsGetList: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photosets.getList',
      tags: ['Public'],
      description: 'Returns the albums belonging to the specified user',
    })
    .input(
      type({
        api_key: type('string'),
        user_id: type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(
      type({
        'page?': 'number',
        'pages?': 'number',
        'perpage?': 'number',
        'photosets?': type(AlbumSchema).array(),
        'total?': 'number',
      }),
    ),
  getRestMethodFlickrPhotosetsGetPhotos: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photosets.getPhotos',
      tags: ['Public'],
      description: 'Returns a list of photos in an album.',
    })
    .input(type({ api_key: type('string'), photoset_id: type('string').and(/^[0-9]+$/) }))
    .output(type({ 'photoset?': type(PhotoSchema).array() })),
  getRestMethodFlickrTestEcho: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.test.echo',
      tags: ['Public'],
      description: 'Echos the input parameters back in the response',
    })
    .input(type({ api_key: type('string'), 'echo?': type('string') }))
    .output(type({ 'echo?': type({ '_content?': 'string' }) })),
  postUpload: oc
    .route({
      method: 'POST',
      path: '/upload',
      tags: ['Public'],
      description: 'Uploads a new photo to Flickr',
    })
    .output(type({})),
}
