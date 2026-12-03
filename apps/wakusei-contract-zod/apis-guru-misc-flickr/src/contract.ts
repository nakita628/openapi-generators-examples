import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        oauth_consumer_key: z.string(),
        oauth_nonce: z.string(),
        oauth_timestamp: z.string().regex(/^[0-9]+$/),
        oauth_signature_method: z.string(),
        oauth_version: z.string(),
        oauth_signature: z.string(),
        oauth_verifier: z.string(),
        oauth_token: z.string(),
      }),
    )
    .output(z.string()),
  getOauthRequestToken: oc
    .route({
      method: 'GET',
      path: '/oauth/request_token',
      tags: ['Public'],
      description: 'Returns an oauth token and oauth token secret',
    })
    .input(
      z.object({
        oauth_consumer_key: z.string(),
        oauth_nonce: z.string(),
        oauth_timestamp: z.string().regex(/^[0-9]+$/),
        oauth_signature_method: z.string(),
        oauth_version: z.string(),
        oauth_signature: z.string(),
        oauth_callback: z.string().regex(/^http.*$/),
      }),
    )
    .output(z.string()),
  getRestMethodFlickrFavoritesGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.favorites.getContext',
      tags: ['Public'],
      description: "Returns next and previous favorites for a photo in a user's favorites",
    })
    .input(
      z.object({
        api_key: z.string(),
        photo_id: z.string().regex(/^[0-9]+$/),
        user_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
        nextphoto: ContextPhotoSchema.exactOptional(),
        prevphoto: ContextPhotoSchema.exactOptional(),
        stat: StatSchema.exactOptional(),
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
      z.object({
        api_key: z.string(),
        user_id: z.string(),
        min_fave_date: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_fave_date: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z.number().exactOptional(),
        pages: z.number().exactOptional(),
        perpage: z.number().exactOptional(),
        photos: z.array(PhotoSchema).exactOptional(),
        total: z.number().exactOptional(),
      }),
    ),
  getRestMethodFlickrGalleriesGetPhotos: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.galleries.getPhotos',
      tags: ['Public'],
      description: 'Returns a list of photos in a gallery.',
    })
    .input(z.object({ api_key: z.string(), gallery_id: z.string() }))
    .output(z.object({ photos: z.array(PhotoSchema).exactOptional() })),
  getRestMethodFlickrGroupsDiscussRepliesGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.discuss.replies.getInfo',
      tags: ['Public'],
      description: 'Get information on a group topic reply',
    })
    .input(
      z.object({
        api_key: z.string(),
        group_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
        topic_id: z.string().regex(/^[0-9]+$/),
        reply_id: z.string().regex(/^[0-9]+$/),
      }),
    )
    .output(
      z.object({ reply: TopicReplySchema.exactOptional(), stat: StatSchema.exactOptional() }),
    ),
  getRestMethodFlickrGroupsDiscussTopicsGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.discuss.topics.getInfo',
      tags: ['Public'],
      description: 'Get information about a group discussion topic',
    })
    .input(
      z.object({
        api_key: z.string(),
        group_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
        topic_id: z.string().regex(/^[0-9]+$/),
      }),
    )
    .output(z.object({ stat: StatSchema.exactOptional(), topic: TopicSchema.exactOptional() })),
  getRestMethodFlickrGroupsDiscussTopicsGetList: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.discuss.topics.getList',
      tags: ['Public'],
      description: 'Get a list of discussion topics in a group.',
    })
    .input(
      z.object({
        api_key: z.string(),
        group_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        iconfarm: z.number().exactOptional(),
        iconserver: z.number().exactOptional(),
        ispoolmoderated: z.boolean().exactOptional(),
        lang: z.string().exactOptional(),
        members: z.number().exactOptional(),
        name: z.string().exactOptional(),
        page: z.number().exactOptional(),
        pages: z.number().exactOptional(),
        per_page: z.number().exactOptional(),
        privacy: z.number().exactOptional(),
        topics: z.array(TopicSchema).exactOptional(),
        total: z.number().exactOptional(),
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
      z.object({
        api_key: z.string(),
        group_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
        group_path_alias: z.string().exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(z.object({ group: GroupSchema.exactOptional(), stat: StatSchema.exactOptional() })),
  getRestMethodFlickrGroupsPoolsGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.groups.pools.getContext',
      tags: ['Public'],
      description: 'Returns next and previous photos for a photo in a group pool',
    })
    .input(
      z.object({
        api_key: z.string(),
        photo_id: z.string().regex(/^[0-9]+$/),
        group_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
        nextphoto: ContextPhotoSchema.exactOptional(),
        prevphoto: ContextPhotoSchema.exactOptional(),
        stat: StatSchema.exactOptional(),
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
      z.object({
        api_key: z.string(),
        group_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
      }),
    )
    .output(z.object({ photos: z.array(PhotoSchema).exactOptional() })),
  getRestMethodFlickrPeopleGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.people.getInfo',
      tags: ['Public'],
      description: 'Returns a person',
    })
    .input(
      z.object({
        api_key: z.string(),
        user_id: z
          .string()
          .regex(/^([0-9]+@N[0-9]+)|([0-9a-zA-Z-_]+)$/)
          .exactOptional(),
      }),
    )
    .output(z.object({ person: PersonSchema.exactOptional(), stat: StatSchema.exactOptional() })),
  getRestMethodFlickrPeopleGetPhotos: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.people.getPhotos',
      tags: ['Public'],
      description: "Return photos from the given user's photostream",
    })
    .input(
      z.object({
        api_key: z.string(),
        user_id: z.string(),
        safe_search: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        min_upload_date: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_upload_date: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        min_taken_date: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        max_taken_date: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        content_type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        privacy_filter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z.number().exactOptional(),
        pages: z.number().exactOptional(),
        perpage: z.number().exactOptional(),
        photos: z.array(PhotoSchema).exactOptional(),
        total: z.number().exactOptional(),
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
      z.object({
        api_key: z.string(),
        photo_id: z.string().regex(/^[0-9]+$/),
        photolist_id: z.string(),
      }),
    )
    .output(
      z.object({
        count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
        nextphoto: ContextPhotoSchema.exactOptional(),
        prevphoto: ContextPhotoSchema.exactOptional(),
        stat: StatSchema.exactOptional(),
      }),
    ),
  getRestMethodFlickrPhotosGetContext: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.getContext',
      tags: ['Public'],
      description: 'Returns next and previous photos for a photo in a photostream',
    })
    .input(z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) }))
    .output(
      z.object({
        count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
        nextphoto: ContextPhotoSchema.exactOptional(),
        prevphoto: ContextPhotoSchema.exactOptional(),
        stat: StatSchema.exactOptional(),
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
      z.object({
        api_key: z.string(),
        photo_id: z.string().regex(/^[0-9]+$/),
        secret: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        photo: z
          .object({
            camera: z.string().exactOptional(),
            exif: z
              .array(
                z.object({
                  label: z.string().exactOptional(),
                  raw: z.object({ _content: z.string().exactOptional() }).exactOptional(),
                  tag: z.string().exactOptional(),
                  tagspace: z.string().exactOptional(),
                  tagspaceid: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            farm: z.string().exactOptional(),
            id: z.string().exactOptional(),
            secret: z.string().exactOptional(),
            server: z.string().exactOptional(),
          })
          .exactOptional(),
        stat: StatSchema.exactOptional(),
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
    .input(z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) }))
    .output(z.object({ photo: PhotoSchema.exactOptional(), stat: StatSchema.exactOptional() })),
  getRestMethodFlickrPhotosGetSizes: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.getSizes',
      tags: ['Public'],
      description: 'Returns photo sizes',
      successDescription: 'Photo sizes',
    })
    .input(z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) }))
    .output(
      z.object({
        sizes: z
          .object({
            canblog: z.number().exactOptional(),
            candownload: z.number().exactOptional(),
            canprint: z.number().exactOptional(),
            sizes: z.array(SizeSchema).exactOptional(),
          })
          .exactOptional(),
        stat: StatSchema.exactOptional(),
      }),
    ),
  getRestMethodFlickrPhotosLicensesGetInfo: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photos.licenses.getInfo',
      tags: ['Public'],
      description: 'Fetches a list of available photo licenses for Flickr',
    })
    .input(z.object({ api_key: z.string() }))
    .output(
      z.object({
        licenses: z
          .object({
            license: z
              .array(
                z.object({
                  id: z.int().exactOptional(),
                  name: z.string().exactOptional(),
                  url: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        stat: StatSchema.exactOptional(),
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
      z.object({
        api_key: z.string(),
        text: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        min_upload_date: z.string().exactOptional(),
        max_upload_date: z.string().exactOptional(),
        min_taken_date: z.string().exactOptional(),
        max_taken_date: z.string().exactOptional(),
        license: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        privacy_filter: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        bbox: z.string().exactOptional(),
        accuracy: z.string().exactOptional(),
        safe_search: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        content_type: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        machine_tags: z.string().exactOptional(),
        machine_tag_mode: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        contacts: z.string().exactOptional(),
        woe_id: z.string().exactOptional(),
        place_id: z.string().exactOptional(),
        media: z.string().exactOptional(),
        has_geo: z.string().exactOptional(),
        geo_context: z.string().exactOptional(),
        lat: z.string().exactOptional(),
        lon: z.string().exactOptional(),
        radius: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        radius_units: z.string().exactOptional(),
        is_commons: z.stringbool().exactOptional(),
        in_gallery: z.stringbool().exactOptional(),
        is_getty: z.stringbool().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z.number().exactOptional(),
        pages: z.number().exactOptional(),
        perpage: z.number().exactOptional(),
        photos: z.array(PhotoSchema).exactOptional(),
        total: z.number().exactOptional(),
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
      z.object({
        api_key: z.string(),
        photo_id: z.string().regex(/^[0-9]+$/),
        photoset_id: z
          .string()
          .regex(/^[0-9]+$/)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.object({ _content: z.string().exactOptional() }).exactOptional(),
        nextphoto: ContextPhotoSchema.exactOptional(),
        prevphoto: ContextPhotoSchema.exactOptional(),
        stat: StatSchema.exactOptional(),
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
      z.object({
        api_key: z.string(),
        user_id: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        page: z.number().exactOptional(),
        pages: z.number().exactOptional(),
        perpage: z.number().exactOptional(),
        photosets: z.array(AlbumSchema).exactOptional(),
        total: z.number().exactOptional(),
      }),
    ),
  getRestMethodFlickrPhotosetsGetPhotos: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.photosets.getPhotos',
      tags: ['Public'],
      description: 'Returns a list of photos in an album.',
    })
    .input(z.object({ api_key: z.string(), photoset_id: z.string().regex(/^[0-9]+$/) }))
    .output(z.object({ photoset: z.array(PhotoSchema).exactOptional() })),
  getRestMethodFlickrTestEcho: oc
    .route({
      method: 'GET',
      path: '/rest?method=flickr.test.echo',
      tags: ['Public'],
      description: 'Echos the input parameters back in the response',
    })
    .input(z.object({ api_key: z.string(), echo: z.string().exactOptional() }))
    .output(z.object({ echo: z.object({ _content: z.string().exactOptional() }).exactOptional() })),
  postUpload: oc
    .route({
      method: 'POST',
      path: '/upload',
      tags: ['Public'],
      description: 'Uploads a new photo to Flickr',
    })
    .output(z.object({})),
}
